import { Body, Controller, Delete, Post, Put } from '@nestjs/common';
import { AddressService } from './address.service';
import { CreateAddressDto } from 'src/dto/address.dto';

@Controller('address')
export class AddressController {
    constructor(private readonly addressService: AddressService) {}

    @Post()
    async create(@Body() createAddress: CreateAddressDto): Promise<any> {
        return this.addressService.create(createAddress); 
    }

    @Post('new')
    async createNewAddress(@Body() createAddress: CreateAddressDto, @Body('token') token: string): Promise<any> {
        return this.addressService.createNewAddress(createAddress, token);
    }

    @Post('all')
    async allAddresses(@Body('token') token: string): Promise<any> {
        return this.addressService.allAddresses(token);
    }

    @Put()
    async updateAddress(@Body('address_id') address_id: number, @Body() address: CreateAddressDto, @Body('token') token: string): Promise<any> {
        return this.addressService.updateAddress(address_id, address, token);
    }

    @Delete()
    async deleteAddress(@Body('address_id') address_id: number, @Body('token') token: string): Promise<any> {
        return this.addressService.deleteAddress(address_id, token);
    }
}
