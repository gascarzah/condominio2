import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateServicioDto {
  @IsString()
  @IsNotEmpty()
  readonly nombreServicio: string;

  @IsString()
  @IsNotEmpty()
  readonly descripcion: string;

  @IsNumber()
  @IsNotEmpty()
  readonly costo: number;

  @IsString()
  @IsNotEmpty()
  readonly frecuencia: string; // Diario, Semanal, Mensual, etc.
}
