import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class ClientesService {
    private readonly axiosInstance: AxiosInstance;

    constructor() {       
        this.axiosInstance = axios.create({
            baseURL: 'https://db96d690ad3a3a6e.ngrok.app/api/',
            timeout: 5000,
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

    async getToken(odoo_id: number): Promise<any> {
        return this.postData(`/token/`, { odoo_id });
    }

    async postClient(data: any): Promise<any> {
        console.log('Data:', data);
        return this.postData('/partner', data);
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
