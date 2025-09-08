import { IsString, IsNotEmpty, IsInt, IsOptional } from 'class-validator';

export class CreateUnidadDto {
  @IsString()
  @IsNotEmpty()
  readonly numero: string;

  @IsInt()
  @IsNotEmpty()
  readonly numHabitaciones: number;

  @IsInt()
  @IsNotEmpty()
  readonly areaM2: number;

  @IsString()
  @IsNotEmpty()
  readonly estado: string;

  @IsInt()
  @IsNotEmpty()
  readonly edificioId: number;

  @IsOptional()
  @IsInt()
  readonly propietarioId?: number;
}
