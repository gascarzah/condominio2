import { IsString, IsNotEmpty, IsInt, IsEmail, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateEdificioDto } from 'src/edificio/dto/create-edificio.dto';


export class CreateCondominioDto {
  @IsString()
  @IsNotEmpty()
  readonly nombre: string;

  @IsString()
  @IsNotEmpty()
  readonly direccion: string;

  @IsString()
  @IsNotEmpty()
  readonly telefono: string;

  @IsEmail()
  @IsNotEmpty()
  readonly email: string;

  @IsInt()
  @IsNotEmpty()
  readonly numEdificios: number;

  @ValidateNested({ each: true })
  @Type(() => CreateEdificioDto)
  readonly edificios: CreateEdificioDto[];
}
