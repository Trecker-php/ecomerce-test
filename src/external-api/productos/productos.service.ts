import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import axios, { AxiosInstance } from 'axios';
import { product_product_web } from './product_product_web.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductosService {
    private readonly axiosInstance: AxiosInstance;

    constructor(
        @InjectRepository(product_product_web)
        private productRepository: Repository<product_product_web>,
    ) {
        const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoxMjA5OTEsImV4cCI6MTczMTA4OTgwOH0.6BNfE-fj2fDwDpbaH0IS-4KNx63EY3EGbXmoXxsM2JU";

        this.axiosInstance = axios.create({
            baseURL: 'https://db96d690ad3a3a6e.ngrok.app/api/',
            timeout: 5000,
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }

    // Método genérico para GET
    async getData(path: string): Promise<any> {
        try {
            const response = await this.axiosInstance.get(path);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    // Metodo genetico para POST
    async postData(path: string, data: any): Promise<any> {
        try {
            const response = await this.axiosInstance.post(path, data);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getProducts(): Promise<any> {
        try {
            const a = await this.getData('products');

            const response = a.data;
            
            // Asegurarnos que tenemos un array de productos
            const productsData = Array.isArray(response) ? response : response.data;
            
            if (!Array.isArray(productsData)) {
                throw new Error('Invalid response format: expected array of products');
            }
    
            console.log(`Processing ${productsData.length} products`);
    
            const savePromises = productsData.map(async (product: any) => {
                try {
                    // Validación básica del producto
                    if (!product?.id || !product?.name) {
                        throw new Error(`Invalid product data: missing required fields for product ${product?.id}`);
                    }
    
                    const productExists = await this.productRepository.findOne({
                        where: { odoo_product_id: product.id }
                    });
    
                    // Preparar el objeto de producto con los datos que tenemos
                    const productData = {
                        name: product.name,
                        default_code: product.default_code || null,
                        // Convertir list_price a número y manejar casos especiales
                        list_price: typeof product.list_price === 'number' ? 
                                   product.list_price : 
                                   parseFloat(product.list_price) || 0,
                        uom_id: product.uom_id || null,
                        categ_id: product.categ_id || null,
                        odoo_id: product.id,
                        // Manejar explícitamente el caso donde barcode es false
                        barcode: product.barcode === false ? null : product.barcode,
                        updated_at: new Date()
                    };
    
                    if (!productExists) {
                        // Crear nuevo producto
                        await this.productRepository.save({
                            ...productData,
                            created_at: new Date()
                        });
                    } else {
                        // Actualizar producto existente
                        await this.productRepository.update(
                            { odoo_product_id: product.id },
                            productData
                        );
                    }
    
                    return {
                        success: true,
                        productId: product.id,
                        action: productExists ? 'updated' : 'created'
                    };
    
                } catch (error) {
                    console.error(`Error processing product ${product?.id}:`, error);
                    return {
                        success: false,
                        productId: product?.id,
                        error: error.message,
                        productData: product // Incluir los datos del producto para debugging
                    };
                }
            });
    
            const results = await Promise.all(savePromises);
            const errors = results.filter(result => !result.success);
            const successCount = results.filter(result => result.success).length;
    
            // Crear resumen detallado
            const summary = {
                total: results.length,
                successful: successCount,
                failed: errors.length,
                created: results.filter(r => r.success && r.action === 'created').length,
                updated: results.filter(r => r.success && r.action === 'updated').length
            };
    
            if (errors.length > 0) {
                return {
                    success: false,
                    message: `${successCount} products saved successfully, ${errors.length} failed`,
                    summary,
                    errors: errors.map(error => ({
                        productId: error.productId,
                        error: error.error,
                        data: error.productData
                    }))
                };
            }
    
            return {
                success: true,
                message: `${successCount} products saved successfully`,
                summary
            };
    
        } catch (error) {
            console.error('Critical error in getProducts:', error);
            return {
                success: false,
                message: 'Error saving products',
                error: error.message
            };
        }
    }

    async getAllProducts(): Promise<any> {
        try {
            console.log('Getting all products');
            this.getProducts();
            console.log('All products retrieved');

            console.log('Getting all products from database');
            const response = await this.productRepository.find();
            console.log('All products retrieved from database');

            return {
                success: true,
                data: response,
                message: 'All products retrieved'
            }
        } catch (error) {
            this.handleError(error);
        }
    }

    async getAllProductsDB(): Promise<any> {
        try {
            console.log('Getting all products from database');
            const response = await this.productRepository.find();
            console.log('All products retrieved from database');

            return {
                success: true,
                data: response,
                message: 'All products retrieved'
            }
        } catch (error) {
            this.handleError(error);
        }
    }

    private handleError(error: any) {
        if (error.response) {
            throw new HttpException(error.response.data, error.response.status);
        } else if (error.request) {
            throw new HttpException('No response from external API', HttpStatus.GATEWAY_TIMEOUT);
        } else {
            throw new HttpException('Error setting up request', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
