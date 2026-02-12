// auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioService } from '../usuario/usuario.service';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsuarioService,
    private jwtService: JwtService
  ) {}

  async validateUser(email: string, senha: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;
    const isMatch = await bcrypt.compare(senha, user.senha);
    if (!isMatch) return null;
    const { senha: _, ...result } = user;
    return result;
  }

  async login(user: any) {
    // user: objeto retornado pela validateUser (contém id, email, etc.)
    const payload = { sub: user.id, email: user.email };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async register(dto: { nome: string; email: string; senha: string }) {
    // checar se existe, criar, e retornar token ou user
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) throw new UnauthorizedException('Email já cadastrado');
    const user = await this.usersService.create(dto);
    const { senha: _, ...rest } = user;
    return rest;
  }
}
