import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { res_partner_session_web } from './res_partner_session_web.entity';
import { Repository } from 'typeorm';


@Injectable()
export class SessionsService {
    constructor(@InjectRepository(res_partner_session_web)
    private readonly sessionsRepository: Repository<res_partner_session_web>
    ) { }

    async createSession(session: any): Promise<any> {
        return await this.sessionsRepository.save(session);
    }
}
