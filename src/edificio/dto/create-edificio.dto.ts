import { Type } from 'class-transformer';
import { IsString, IsNotEmpty, IsInt, IsOptional, ValidateNested } from 'class-validator';
import { CreateUnidadDto } from 'src/unidad/dto/create-unidad.dto';


export class CreateEdificioDto {
  @IsString()
  @IsNotEmpty()
  readonly nombreEdificio: string;

  @IsInt()
  @IsNotEmpty()
  readonly numPisos: number;

  @IsInt()
  @IsNotEmpty()
  readonly condominioId?: number 

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateUnidadDto)
  readonly unidades?: CreateUnidadDto[];
}
