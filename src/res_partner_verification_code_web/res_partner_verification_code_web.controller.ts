import { Body, Controller, Post } from '@nestjs/common';
import { VerificationCodeService } from './res_partner_verification_code_web.service';

@Controller('verification-code')
export class VerificationCodeController {
    constructor(private readonly VerificationCodeService: VerificationCodeService) {}

    @Post('send')
    async createVerificationCode(@Body() body: { email: string }) {
        return this.VerificationCodeService.sendVerificationCode(body.email);
    }
}
