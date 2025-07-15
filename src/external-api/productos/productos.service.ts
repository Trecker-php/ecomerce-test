import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import axios, { AxiosInstance } from 'axios';
import { product_product_web } from './product_product_web.entity';
import { Repository, In } from 'typeorm';
import { product_category_web } from '../categorias/category.entity';

@Injectable()
export class ProductosService {
    constructor(
        @InjectRepository(product_product_web)
        private productRepository: Repository<product_product_web>,
        @InjectRepository(product_category_web)
        private categoryRepository: Repository<product_category_web>,
    ) { }

    private createAxiosInstance(token: string): AxiosInstance {
        return axios.create({
            baseURL: 'https://db96d690ad3a3a6e.ngrok.app/api/',
            timeout: 5000,
            headers: {
                Authorization: `Bearer ${token}`, // Usa el token recibido
                ContentType: 'application/json',
            },
        });
    }

    // Método genérico para GET
    private async getData(path: string, token: string): Promise<any> {
        const axiosInstance = this.createAxiosInstance(token); // Crear una instancia con el token

        try {
            const response = await axiosInstance.get(path);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    // Método genérico para POST
    private async postData(path: string, data: any, token: string): Promise<any> {
        const axiosInstance = this.createAxiosInstance(token); // Crear una instancia con el token

        try {
            const response = await axiosInstance.post(path, data);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    // metodo genetico para PUT
    private async putData(path: string, data: any, token: string): Promise<any> {
        const axiosInstance = this.createAxiosInstance(token); // Crear una instancia con el token

        try {
            const response = await axiosInstance.put(path, data);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getProducts(token: string): Promise<any> {
        try {
            const response = await this.getData('products', token); // Llama a la API externa usando el token
            const productsData = Array.isArray(response) ? response : response.data;

            if (!Array.isArray(productsData)) {
                throw new Error('Invalid response format: expected array of products');
            }

            const savePromises = productsData.map(async (product: any) => {
                try {
                    if (!product?.id || !product?.name) {
                        throw new Error(`Invalid product data: missing required fields for product ${product?.id}`);
                    }

                    const productExists = await this.productRepository.findOne({
                        where: { odoo_product_id: product.id },
                    });

                    const productData = {
                        name: product.name,
                        default_code: product.default_code || null,
                        list_price: typeof product.list_price === 'number' ?
                            product.list_price :
                            parseFloat(product.list_price) || 0,
                        uom_id: product.uom_id || null,
                        categ_id: product.categ_id || null,
                        odoo_product_id: product.id,
                        barcode: product.barcode === false ? null : product.barcode,
                        updated_at: new Date(),
                    };

                    if (!productExists) {
                        await this.productRepository.save({
                            ...productData,
                            created_at: new Date(),
                        });
                    }
                    // } else { 
                    //     await this.productRepository.update(
                    //         { odoo_product_id: product.id },
                    //         productData,
                    //     );
                    // }

                    return {
                        success: true,
                        productId: product.id,
                        action: productExists ? 'updated' : 'created',
                    };

                } catch (error) {
                    console.error(`Error processing product ${product?.id}:`, error);
                    return {
                        success: false,
                        productId: product?.id,
                        error: error.message,
                        productData: product,
                    };
                }
            });

            const results = await Promise.all(savePromises);
            const errors = results.filter(result => !result.success);
            const successCount = results.filter(result => result.success).length;

            const summary = {
                total: results.length,
                successful: successCount,
                failed: errors.length,
                created: results.filter(r => r.success && r.action === 'created').length,
                updated: results.filter(r => r.success && r.action === 'updated').length,
            };

            if (errors.length > 0) {
                return {
                    success: false,
                    message: `${successCount} products saved successfully, ${errors.length} failed`,
                    summary,
                    errors: errors.map(error => ({
                        productId: error.productId,
                        error: error.error,
                        data: error.productData,
                    })),
                };
            }

            return {
                success: true,
                message: `${successCount} products saved successfully`,
                summary,
            };

        } catch (error) {
            console.error('Critical error in getProducts:', error);
            return {
                success: false,
                message: 'Error saving products',
                error: error.message,
            };
        }
    }

    async getAllProductsOdoo(token: string): Promise<any> {
        try {
            const products = await this.getProducts(token);

            return {
                success: true,
                data: products,
                message: 'All products retrieved',
            }
        } catch (error) {
            return {
                success: false,
                message: error.message,
                error: error
            }
        }
    }

    async getAllProductsDB(): Promise<any> {
        try {
            const productos = await this.productRepository.find();
            // Calcular el iva antes de mostrar
            const productosConIVA = productos.map(p => ({ ...p, list_price: p.list_price * 1.16 }));
            return {
                status: 200,
                message: 'Productos encontrados',
                data: productosConIVA
            }
        } catch (error) {
            return {
                status: 500,
                message: 'Error',
                data: error
            }
        }
    }
    //buscar los productos
    async searchProductsDB(): Promise<any[]> {
        try {
            const response = await this.getAllProductsDB();

            if (response.status === 200) {
                return response.data;
            } else {
                return [];
            }
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    }

    async getAllCategoriesDB(): Promise<any> {
        try {
            const cat = await this.categoryRepository.find();

            return {
                status: 200,
                message: 'categorias encontradas',
                data: cat
            }
        } catch (error) {
            return {
                status: 500,
                message: 'Error',
                data: error
            }
        }
    }
    async SearchCategoriesDB(): Promise<any[]> {
        try {
            const response = await this.getAllCategoriesDB();

            if (response.status === 200) {
                return response.data;
            } else {
                return [];
            }
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    }

    async getColors(): Promise<any[]> {
        return [
            { name: "Off Whites", tailwind: "bg-gray-100", variants: ["#f8f8f8", "#f0f0f0", "#e8e8e8"] },
            { name: "Grises", tailwind: "bg-gray-600", variants: ["#4b5563", "#6b7280", "#9ca3af"] },
            { name: "Azules", tailwind: "bg-blue-500", variants: ["#3b82f6", "#2563eb", "#60a5fa"] },
            { name: "Amarillos", tailwind: "bg-yellow-400", variants: ["#facc15", "#fde047", "#fcd34d"] },
            { name: "Magentas", tailwind: "bg-pink-300", variants: ["#f472b6", "#ec4899", "#db2777"] },
            { name: "Naranjas", tailwind: "bg-orange-500", variants: ["#f97316", "#fb923c", "#fdba74"] },
            { name: "Turquesas", tailwind: "bg-blue-200", variants: ["#bae6fd", "#7dd3fc", "#38bdf8"] },
            { name: "Violetas", tailwind: "bg-purple-300", variants: ["#c4b5fd", "#a78bfa", "#8b5cf6"] },
            { name: "Rojos", tailwind: "bg-red-500", variants: ["#ef4444", "#dc2626", "#f87171"] },
            { name: "Verdes", tailwind: "bg-green-300", variants: ["#86efac", "#4ade80", "#22c55e"] },
            { name: "Blancos", tailwind: "bg-white", variants: ["#ffffff", "#f9fafb", "#f3f4f6"] }
        ];
    }

    // get product by id
    async getProductById(product_id: number): Promise<any> {
        try {
            const product = await this.productRepository.findOne({ where: { product_id: product_id } });
            const variants = await this.productRepository.find({ where: { name: product.name, uom_id: In([11, 589, 518]) } });
            // Calcular el iva y agrgar muestras antes de mostrar
            product.list_price = product.list_price * 1.16;
            product.img.push("/assets/colorTester/livingRoom.webp", "/assets/colorTester/livingRoom_1.png", "/assets/colorTester/livingRoom_2.png");
            // Calcular el iva y agrgar muestras a las variantes
            const variantsWithIVA = variants.map(v => ({
                ...v,
                list_price: +(Number(v.list_price) * 1.16).toFixed(2),
                img: [...v.img, "/assets/colorTester/livingRoom.webp", "/assets/colorTester/livingRoom_1.png", "/assets/colorTester/livingRoom_2.png"
                ]
            }));
            if (!product) {
                throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
            }

            return {
                success: true,
                data: product,
                variants: variantsWithIVA,
                message: 'Product retrieved successfully',
            };
        } catch (error) {
            this.handleError(error);
        }
    }
    async getProductByCateg(categ_id: number): Promise<any> {
        try {
            const product = await this.productRepository.find({ where: { categ_id: categ_id } });
            if (!product) {
                throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
            }

            return {
                success: true,
                data: product,
                message: 'Product retrieved successfully',
            };
        } catch (error) {
            this.handleError(error);
        }
    }

    // update product by id
    async updateProduct(product_id: number, updateData: any): Promise<any> {
        try {
            const product = await this.productRepository.findOne({ where: { product_id: product_id } });
            if (!product) {
                throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
            }

            if (!updateData.name) {
                throw new HttpException('Product name is required', HttpStatus.BAD_REQUEST);
            }

            if (!updateData.list_price) {
                throw new HttpException('Product list_price is required', HttpStatus.BAD_REQUEST
                );
            }

            if (!updateData.default_code) {
                throw new HttpException('Product default_code is required', HttpStatus.BAD_REQUEST);
            }

            if (!updateData.barcode) {
                throw new HttpException('Product barcode is required', HttpStatus.BAD_REQUEST);
            }

            await this.productRepository.update({ product_id: product_id }, updateData);

            const updatedProduct = await this.productRepository.findOne({ where: { product_id: product_id } });

            return {
                success: true,
                data: updatedProduct,
                message: 'Product updated successfully',
            };
        } catch (error) {
            return {
                success: false,
                message: error.message,
            }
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
