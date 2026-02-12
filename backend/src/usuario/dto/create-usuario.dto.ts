// src/usuario/dto/create-usuario.dto.ts

// Você deve instalar 'class-validator' e 'class-transformer' para produção
// import { IsEmail, IsString, IsNotEmpty } from 'class-validator'; 

export class CreateUsuarioDto {
  // @IsNotEmpty()
  // @IsString()
  nome: string;

  // @IsEmail()
  email: string;

  // @IsNotEmpty()
  // @IsString()
  senha: string;
}