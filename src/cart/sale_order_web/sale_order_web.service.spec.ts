import { Test, TestingModule } from '@nestjs/testing';
import { SaleOrderWebService } from './sale_order_web.service';

describe('SaleOrderWebService', () => {
  let service: SaleOrderWebService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SaleOrderWebService],
    }).compile();

    service = module.get<SaleOrderWebService>(SaleOrderWebService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
