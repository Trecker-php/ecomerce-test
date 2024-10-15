import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Sessions } from './sessions.entity';
import { Repository } from 'typeorm';


@Injectable()
export class SessionsService {
    constructor(@InjectRepository(Sessions)
    private readonly sessionsRepository: Repository<Sessions>
    ) { }

    async createSession(session: any): Promise<any> {
        return await this.sessionsRepository.save(session);
    }
}
