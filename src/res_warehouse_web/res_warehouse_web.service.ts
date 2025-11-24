import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { res_warehouse_web } from './res_warehouse_web.entity';
import { IsNull, Not, Repository } from 'typeorm';

@Injectable()
export class StoresService {
    constructor(
        @InjectRepository(res_warehouse_web)
        private readonly storesRepository: Repository<res_warehouse_web>
    ) { }

    async findAll() {
        try {
            const stores = await this.storesRepository.find();

            if (!stores) {
                return {
                    status: 404,
                    message: 'Tiendas no encontradas',
                    data: null
                }
            }

            return {
                status: 200,
                message: 'Tiendas encontradas',
                data: stores
            }
        } catch (error) {
            return {
                status: 500,
                message: 'Error',
                data: error
            }
        }
    }

    async findOne(store_id: number) {
        try {           
            const store = await this.storesRepository.findOne({ where: { stock_warehouse_id: store_id } });

            if (!store) {
                return {
                    status: 404,
                    message: 'Tienda no encontrada',
                    data: null
                }
            }

            return {
                status: 200,
                message: 'Tienda encontrada',
                data: store
            }
        } catch (error) {
            return {
                status: 500,
                message: 'Error',
                data: error
            }
        }
    }
       public async getLocations(): Promise<res_warehouse_web[]> {
        return this.storesRepository.find({ where: {lat:Not(IsNull()), lng:Not(IsNull()) } });
        }   
}
