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
            return await this.addressRepository.save(address);
       } catch (error) {
            return error;
       }
    }


}
