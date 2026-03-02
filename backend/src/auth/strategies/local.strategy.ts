import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({
      usernameField: 'email', // por padrão seria "username", mas você usa email
      passwordField: 'senha',
    });
  }

  async validate(email: string, senha: string) {
    const user = await this.authService.validateUser(email, senha);

    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    return user; // volta para o AuthController gerar o JWT
  }
}
