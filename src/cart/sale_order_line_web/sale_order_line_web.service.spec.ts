import { Test, TestingModule } from '@nestjs/testing';
import { SaleOrderLineWebService } from './sale_order_line_web.service';

describe('SaleOrderLineWebService', () => {
  let service: SaleOrderLineWebService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SaleOrderLineWebService],
    }).compile();

    service = module.get<SaleOrderLineWebService>(SaleOrderLineWebService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
