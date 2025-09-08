import { Injectable } from '@nestjs/common';

import { CreateUnidadDto } from './dto/create-unidad.dto';
import { UpdateUnidadDto } from './dto/update-unidad.dto';
import { PrismaService } from 'src/service/PrismaService';

@Injectable()
export class UnidadService {
  constructor(private prisma: PrismaService) {}

  // Método para crear una nueva unidad
  async create(createUnidadDto: CreateUnidadDto) {
    return await this.prisma.unidad.create({
      data: createUnidadDto,
    });
  }

  // Método para obtener todas las unidades
  async findAll() {
    return await this.prisma.unidad.findMany();
  }

  // Método para obtener una unidad por ID
  async findOne(id: number) {
    return await this.prisma.unidad.findUnique({
      where: { id },
    });
  }

  // Método para actualizar una unidad
  async update(id: number, updateUnidadDto: UpdateUnidadDto) {
    return await this.prisma.unidad.update({
      where: { id },
      data: updateUnidadDto,
    });
  }

  // Método para eliminar una unidad
  async remove(id: number) {
    return await this.prisma.unidad.delete({
      where: { id },
    });
  }
}
