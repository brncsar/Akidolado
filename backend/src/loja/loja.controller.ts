import { Controller, Get } from '@nestjs/common';
import { LojaService } from './loja.service';

@Controller('loja')
export class LojaController {
  constructor(private readonly lojaService: LojaService) {}

  @Get()
  findAll() {
    return this.lojaService.findAll();
  }
}
