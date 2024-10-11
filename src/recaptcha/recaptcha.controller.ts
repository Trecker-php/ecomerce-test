import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';
import { env } from 'process';

@Controller('verify-recaptcha')
export class RecaptchaController {
  private readonly RECAPTCHA_SECRET_KEY = "6LdOv1wqAAAAAIKNAkmgKZebarvRqDFc8z5c1BAB"; 

  @Post()
  async verifyRecaptcha(@Body('token') token: string) {
    const url = `https://www.google.com/recaptcha/api/siteverify`;

    const response = await axios.post(url, null, {
        params: {
            secret: this.RECAPTCHA_SECRET_KEY,
            response: token,
        },
    });
    const { success, score, error_codes } = response.data;

    if (!success) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error: 'Invalid reCAPTCHA token',
          errorCodes: error_codes,
        },
        HttpStatus.BAD_REQUEST,
      );
    }

    return { success: true, score }; 
  }
}
