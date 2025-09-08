import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePropietarioDto } from './dto/create-propietario.dto';
import { UpdatePropietarioDto } from './dto/update-propietario.dto';
import { PrismaService } from 'src/service/PrismaService';


@Injectable()
export class PropietarioService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createPropietarioDto: CreatePropietarioDto) {
    return await this.prisma.propietario.create({
      data: createPropietarioDto,
    });
  }

  async findAll() {
    return await this.prisma.propietario.findMany()
  }

  async findOne(id: number) {
    const propietario = await this.prisma.propietario.findUnique({
      where: { id },
    });

    if (!propietario) {
      throw new NotFoundException(`Propietario con ID ${id} no encontrado.`);
    }

    return propietario; // Retorna el objeto directamente
  }

 async update(id: number, updatePropietarioDto: UpdatePropietarioDto) {
    const propietario = await this.prisma.propietario.findUnique({
      where: { id },
    });

    if (!propietario) {
      throw new NotFoundException(`Propietario con ID ${id} no encontrado.`);
    }

    return await this.prisma.propietario.update({
      where: { id },
      data: updatePropietarioDto,
    });
  }

  remove(id: number) {
    return `This action removes a #${id} propietario`;
  }
}
