import { IsString, IsNotEmpty, IsInt } from 'class-validator';

export class CreateResidenteDto {
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @IsString()
  @IsNotEmpty()
  readonly telefono: string;

  @IsString()
  @IsNotEmpty()
  readonly email: string;

  @IsString()
  @IsNotEmpty()
  readonly tipoResidente: string; // Inquilino, Propietario, etc.

  @IsInt()
  @IsNotEmpty()
  readonly unidadId: number;
}
