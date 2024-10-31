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
        const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoxMjA5OTEsImV4cCI6MTczMDgzNTkwN30.QDdd3d95a-9HJlHl3hwQ-d6D7_dJcsI64PExfyjPqZY";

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

    // metodo para obtener productos y guardarlos en la base de datos
    async getProducts(): Promise<any> {
        try {
            const products = await this.getData('products');

            products.forEach(async (product) => {
                const productExists = await this.productRepository.findOne({ where: { odoo_id: product.id } });
                if (!productExists) {
                    await this.productRepository.save({
                        name: product.name,
                        default_code: product.default_code,
                        list_price: product.list_price,
                        uom_id: product.uom_id,
                        categ_id: product.categ_id,
                        odoo_id: product.id,
                        created_at: new Date(),
                        updated_at: new Date(),
                    });
                }
            });
            return {
                message: 'Products saved successfully',
            };
        } catch (error) {
            return {
                message: 'Error saving products',     
                error: error.message,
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
