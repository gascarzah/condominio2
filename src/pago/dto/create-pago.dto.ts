import { IsInt, IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreatePagoDto {
  @IsNotEmpty()
  readonly fechaPago: Date;

  @IsNumber()
  @IsNotEmpty()
  readonly monto: number;

  @IsString()
  @IsNotEmpty()
  readonly estado: string; // Pagado, Pendiente, Vencido

  @IsInt()
  @IsNotEmpty()
  readonly unidadId: number;
}
