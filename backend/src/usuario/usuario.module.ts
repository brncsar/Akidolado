import { Module } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { UsuarioController } from './usuario.controller';
import { PrismaModule } from '../prisma/prisma.module'; // ⬅️ Importe o PrismaModule

@Module({
  imports: [PrismaModule], // ⬅️ Adicione o PrismaModule aqui
  controllers: [UsuarioController],
  providers: [UsuarioService],
  exports: [UsuarioService], // Para que outros módulos (como AuthModule) possam usá-lo
})
export class UsuarioModule {}