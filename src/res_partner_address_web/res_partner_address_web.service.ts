import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { res_partner_address_web } from './res_partner_address_web.entity';
import { Repository } from 'typeorm';
import { CreateAddressDto } from 'src/dto/address.dto';
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';

@Injectable()
export class AddressService {
    constructor(
        @InjectRepository(res_partner_address_web)
        private readonly addressRepository: Repository<res_partner_address_web>,
        @InjectRepository(res_partner_session_web)
        private readonly sessionsRepository: Repository<res_partner_session_web>,
    ) { }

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
                m: error,
            }
        }
    }

    async createNewAddress(address: CreateAddressDto, token: string): Promise<any> {
        try {
            if (!token) {
                return {
                    success: false,
                    message: 'Token is required',
                }
            }

            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });
            if (!session) {
                return {
                    success: false,
                    message: 'Session not found',
                }
            }

            const user_id = session.res_partner_id;

            return {
                success: true,
                data: await this.addressRepository.save({ ...address, user_id }),
                message: 'Address created',
            }

        } catch (error) {
            return {
                success: false,
                message: 'Error creating address',
                e: error,
            }
        }
    }

    async updateAddress(res_partner_address_web_id: number, address: CreateAddressDto, token: string): Promise<any> {
        try {
            if (!res_partner_address_web_id) {
                return {
                    success: false,
                    message: 'Address id is required',
                }
            }

            if (!token) {
                return {
                    success: false,
                    message: 'Token is required',
                }
            }

            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });
            if (!session) {
                return {
                    success: false,
                    message: 'Session not found',
                }
            }

            const res_partner_id = session.res_partner_id;

            const addressFound = await this.addressRepository.findOne({ where: { res_partner_address_web_id, res_partner_id } });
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

    async deleteAddress(res_partner_address_web_id: number, token: string): Promise<any> {
        try {
            if (!token) {
                return {
                    success: false,
                    message: 'Token is required',
                }
            }

            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });
            if (!session) {
                return {
                    success: false,
                    message: 'Session not found',
                }
            }

            const res_partner_id = session.res_partner_id;

            const addressFound = await this.addressRepository.findOne({ where: { res_partner_address_web_id, res_partner_id } });
            if (!addressFound) {
                return {
                    success: false,
                    message: 'Address not found',
                }
            }

            await this.addressRepository.delete({ res_partner_address_web_id, res_partner_id });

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

    async getAddressByUser(token: string): Promise<any> {
        try {
            if (!token) {
                return {
                    success: false,
                    message: 'Token is required',
                }
            }

            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });
            if (!session) {
                return {
                    success: false,
                    message: 'Session not found',
                }
            }

            const res_partner_id = session.res_partner_id;

            const addresses = await this.addressRepository.find({ where: { res_partner_id } });

            return {
                success: true,
                data: addresses,
                message: 'Addresses found',
            }

        } catch (error) {
            return {
                success: false,
                message: 'Error finding addresses',
            }
        }
    }
}
