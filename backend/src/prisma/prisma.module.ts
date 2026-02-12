import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  // O PrismaService é injetável, então é um provedor
  providers: [PrismaService], 
  // ⬅️ O MAIS IMPORTANTE: Exportar para que outros módulos possam usá-lo
  exports: [PrismaService], 
})
export class PrismaModule {}
