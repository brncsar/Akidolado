// usuario.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsuarioService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    // Usa o findMany() do Prisma para buscar todos os registros de usuário
    return this.prisma.usuario.findMany();
  }
  
  async findByEmail(email: string) {
    return this.prisma.usuario.findUnique({ where: { email }});
  }

  async findById(id: number) {
    return this.prisma.usuario.findUnique({ where: { id }});
  }

  async create(data: { nome: string, email: string, senha: string }) {
    const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS) || 10;
    const hashed = await bcrypt.hash(data.senha, saltRounds);
    return this.prisma.usuario.create({
      data: { ...data, senha: hashed },
    });
  }
}
