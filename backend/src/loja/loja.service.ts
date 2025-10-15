import { Injectable } from '@nestjs/common';

@Injectable()
export class LojaService {
  findAll() {
    return [{ id: 1, nome: 'Loja Teste' }];
  }
}
