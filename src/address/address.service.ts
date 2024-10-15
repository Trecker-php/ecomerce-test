import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Address } from './address.entity';
import { Repository } from 'typeorm';
import { CreateAddressDto } from 'src/dto/address.dto';
import { Sessions } from 'src/sessions/sessions.entity';

@Injectable()
export class AddressService {
    constructor(
        @InjectRepository(Address)
        private readonly addressRepository: Repository<Address>,
        @InjectRepository(Sessions)
        private readonly sessionsRepository: Repository<Sessions>,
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

    async createNewAddress(address: CreateAddressDto, token: string): Promise<any> {
        try {
            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });
            if (!session) {
                return {
                    success: false,
                    message: 'Session not found',
                }
            }

            const user_id = session.user_id;

            return {
                success: true,
                data: await this.addressRepository.save({ ...address, user_id }),
                message: 'Address created',
            }

        } catch (error) {
            return {
                success: false,
                message: 'Error creating address',
            }
        }
    }

    async allAddresses(token: string): Promise<any> {
        try {
            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });
            if (!session) {
                return {
                    success: false,
                    message: 'Session not found',
                }
            }

            const user_id = session.user_id;

            return {
                success: true,
                data: await this.addressRepository.find({ where: { user_id } }),
                message: 'All addresses',
            }

        } catch (error) {
            return {
                success: false,
                message: 'Error fetching addresses',
            }
        }
    }

    async updateAddress(address_id: number, address: CreateAddressDto, token: string): Promise<any> {
        try {
            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });
            if (!session) {
                return {
                    success: false,
                    message: 'Session not found',
                }
            }

            const user_id = session.user_id;

            const addressFound = await this.addressRepository.findOne({ where: { address_id, user_id } });
            if (!addressFound) {
                return {
                    success: false,
                    message: 'Address not found',
                }
            }

            return {
                success: true,
                data: await this.addressRepository.save({ ...addressFound, ...address }),
                message: 'Address updated',
            }

        } catch (error) {
            return {
                success: false,
                message: 'Error updating address',
            }
        }
    }

    async deleteAddress(address_id: number, token: string): Promise<any> {
        try {
            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });
            if (!session) {
                return {
                    success: false,
                    message: 'Session not found',
                }
            }

            const user_id = session.user_id;

            const addressFound = await this.addressRepository.findOne({ where: { address_id, user_id } });
            if (!addressFound) {
                return {
                    success: false,
                    message: 'Address not found',
                }
            }

            await this.addressRepository.delete({ address_id, user_id });

            return {
                success: true,
                message: 'Address deleted',
            }

        } catch (error) {
            return {
                success: false,
                message: 'Error deleting address',
            }
        }
    }
}
