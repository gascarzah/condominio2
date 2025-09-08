import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class CreatePropietarioDto {
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @IsString()
  @IsNotEmpty()
  readonly telefono: string;

  @IsEmail()
  @IsNotEmpty()
  readonly email: string;
}
