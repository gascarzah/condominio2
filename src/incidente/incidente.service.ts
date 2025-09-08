import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { CreateIncidenteDto } from './dto/create-incidente.dto';
import { UpdateIncidenteDto } from './dto/update-incidente.dto';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class IncidenteService extends PrismaClient implements OnModuleInit{

  private readonly logger = new Logger('EdificioService')

  onModuleInit() {
    this.$connect()
    this.logger.log('database conectado')
  } 
  create(createIncidenteDto: CreateIncidenteDto) {
    this.incidente.create({
      data: {
        unidadId: createIncidenteDto.unidadId,
        descripcion: createIncidenteDto.descripcion,
        fechaReporte: new Date(),
        estado: '1'
      }

    })
    return 'This action adds a new incidente';
  }

  findAll() {
    return this.incidente.findMany()
  }

  findOne(id: number) {
    return this.incidente.findUnique({
      where: {id}
    })
  }

  update(id: number, updateIncidenteDto: UpdateIncidenteDto) {
    return this.incidente.update({
      where: {id},
      data: {
        descripcion: updateIncidenteDto.descripcion,
        unidadId: updateIncidenteDto.unidadId
      }
    })
  }

  remove(id: number) {
    return `This action removes a #${id} incidente`;
  }
}
