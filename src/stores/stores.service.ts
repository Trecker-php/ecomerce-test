import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Stores } from './stores.entity';
import { Repository } from 'typeorm';

@Injectable()
export class StoresService {
    constructor(
        @InjectRepository(Stores)
        private readonly storesRepository: Repository<Stores>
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
            const store = await this.storesRepository.findOne({ where: { store_id: store_id } });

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
}
