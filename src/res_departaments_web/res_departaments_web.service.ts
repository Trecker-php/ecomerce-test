import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { res_departaments_web } from './res_departaments_web.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DepartamentsService {
    constructor(
        @InjectRepository(res_departaments_web)
        private readonly departamentsRepository: Repository<res_departaments_web>
    ) { }

    async findAll() {
        try {
            const departaments = await this.departamentsRepository.find();

            return {
                status: 200,
                message: 'Departamentos encontrados',
                data: departaments
            }
        } catch (error) {
            return {
                status: 500,
                message: 'Error',
                data: error
            }
        }
    }

    async findOne(departament_id: number) {
        try {           
            const departament = await this.departamentsRepository.findOne({ where: { departament_id: departament_id } });

            if (!departament) {
                return {
                    status: 404,
                    message: 'Departamento no encontrado',
                    data: null
                }
            }

            return {
                status: 200,
                message: 'Departamento encontrado',
                data: departament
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
