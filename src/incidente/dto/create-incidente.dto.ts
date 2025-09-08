import { IsString, IsNotEmpty, IsInt } from 'class-validator';

export class CreateIncidenteDto {
  @IsString()
  @IsNotEmpty()
  readonly descripcion: string;

  @IsNotEmpty()
  readonly fechaReporte: Date;

  @IsString()
  @IsNotEmpty()
  readonly estado: string; // Pendiente, Resuelto, etc.

  @IsInt()
  @IsNotEmpty()
  readonly unidadId: number;
}
