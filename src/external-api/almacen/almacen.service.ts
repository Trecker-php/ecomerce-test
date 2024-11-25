import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';

interface Line {
    id: number;
    product_odoo_id: number;
    quantity: number;
}

interface LocationData {
    warehouse_id: number;
    lines: Line[];
}

@Injectable()
export class AlmacenService {
    constructor() { }


    private createAxiosInstance(token: string, product_odoo_id?: number): AxiosInstance {
        const headers: any = {
            Authorization: `Bearer ${token}`,
            ContentType: 'application/json',            
        };

        if (product_odoo_id) {
            headers.product_odoo_id = `${product_odoo_id}`;
        }

        return axios.create({
            baseURL: 'https://db96d690ad3a3a6e.ngrok.app/api/',
            headers: headers,
        });
    }

    private async getData(path: string, token: string, product_odoo_id?: number): Promise<any> {
        let axiosInstance: AxiosInstance

        if (product_odoo_id) {
            axiosInstance = this.createAxiosInstance(token, product_odoo_id);
        } else {
            axiosInstance = this.createAxiosInstance(token);
        }

        try {
            const response = await axiosInstance.get(path);
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getAlmacen(token: string, product_odoo_id: number): Promise<any> {
        try {
            const response = await this.getData('existence', token, product_odoo_id);

            return {
                status: response.status,
                data: response.data,
                message: response.message
            }
        } catch (error) {
            return {
                status: error.status,
                message: error.message,
            }
        }
    }

    async getExisteByLocation(token: string, data: LocationData): Promise<any> {
        try {                        
            const response = await this.createAxiosInstance(token).post('existe_by_location', data);

            return {
                status: response.status,
                data: response.data,
            }
        } catch (error) {
            return {
                status: error.status,
                message: error.message,
                m: error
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
