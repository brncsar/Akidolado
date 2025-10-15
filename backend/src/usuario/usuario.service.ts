import { Injectable } from '@nestjs/common';

@Injectable()
export class UsuarioService {
  findAll() {
    return [{ id: 1, nome: 'Br' }];
  }
}