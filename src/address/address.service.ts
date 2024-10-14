import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Address } from './address.entity';
import { Repository } from 'typeorm';
import { CreateAddressDto } from 'src/dto/address.dto';

@Injectable()
export class AddressService {
    constructor(
        @InjectRepository(Address)
        private readonly addressRepository: Repository<Address>
    ) {}

    async create(address: CreateAddressDto): Promise<any> {
       try {
            return {
                success: true,
                data: await this.addressRepository.save(address),
                message: 'Address created',
            }
       } catch (error) {
            return {
                success: false,
                message: 'Error creating address',
            }
       }
    }


}
