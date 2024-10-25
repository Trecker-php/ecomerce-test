import { Module } from '@nestjs/common';
import { VentasService } from './ventas.service';
import { VenatsController } from './ventas.controller';

@Module({
  providers: [VentasService],
  controllers: [VenatsController]
})
export class VentasModule {}
