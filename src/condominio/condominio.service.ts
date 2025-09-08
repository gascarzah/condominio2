import { Injectable } from '@nestjs/common';
import { CreateCondominioDto } from './dto/create-condominio.dto';
import { UpdateCondominioDto } from './dto/update-condominio.dto';
import { PrismaService } from 'src/service/PrismaService';

@Injectable()
export class CondominioService {

  constructor(private prisma: PrismaService) {}


  async create(createCondominioDto: CreateCondominioDto) {
    const { edificios, ...condominioData } = createCondominioDto;

    // Crea el condominio y, si hay edificios, también los crea
    return await this.prisma.condominio.create({
      data: {
        ...condominioData,
        edificios: {
          create: edificios.map(edificio => ({
            nombreEdificio: edificio.nombreEdificio,
            numPisos: edificio.numPisos
            // No incluyas condominioId aquí
          })),
        },
      },
    });
  }

  findAll() {
    return this.prisma.condominio.findMany()
  }

  findOne(id: number) {
    return this.prisma.condominio.findUnique({
      where: {id}
    })
  }

  update(id: number, updateCondominioDto: UpdateCondominioDto) {
    return this.prisma.condominio.update({
      where: {id},
      data:         {

        "nombre": updateCondominioDto.nombre,
        "direccion": updateCondominioDto.direccion,
        "telefono": updateCondominioDto.telefono,
        "email": updateCondominioDto.email,
        "numEdificios": updateCondominioDto.numEdificios
    }
    })
  }

  remove(id: number) {
    return `This action removes a #${id} condominio`;
  }
}
