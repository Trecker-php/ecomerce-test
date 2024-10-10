import { Body, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from '../dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { VerificationCode } from 'src/verification_code/verification_code.entity'; 

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        @InjectRepository(VerificationCode)
        private readonly verificationCodeRepository: Repository<VerificationCode>,
    ) {}

    async create(createUserDto: CreateUserDto, code: string): Promise<any> {
        console.log('Verifying code:', code, 'for email:', createUserDto.email);
    
        const codeVerification = await this.verificationCodeRepository.findOne({
            where: { code, email: createUserDto.email },
        });
    
        if (!codeVerification) {
            console.log('Verification failed');
            return { message: 'Invalid email or verification code' };
        }
    
        console.log('Verification passed');
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const user = this.userRepository.create({ ...createUserDto, password: hashedPassword });
    
        await this.verificationCodeRepository.remove(codeVerification);
        return this.userRepository.save(user);
    }
    
    
    
}