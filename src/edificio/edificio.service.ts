
import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { CreateEdificioDto } from './dto/create-edificio.dto';
import { UpdateEdificioDto } from './dto/update-edificio.dto';
import { PrismaClient } from '@prisma/client';



@Injectable()
export class EdificioService extends PrismaClient implements OnModuleInit{

  private readonly logger = new Logger('EdificioService')

  onModuleInit() {
    this.$connect()
    this.logger.log('database conectado')
  } 

  async create(createEdificioDto: CreateEdificioDto) {
    this.logger.log('createEdificioDto ',createEdificioDto)
    return await this.$transaction(async (prisma) => {
      // 1️⃣ Crear el edificio primero
      const edificio = await prisma.edificio.create({
        data: {
          nombreEdificio: createEdificioDto.nombreEdificio,
          numPisos: createEdificioDto.numPisos,
          condominioId: createEdificioDto.condominioId,
        },
      });

      this.logger.log('edificio ',edificio)

      // 2️⃣ Si hay unidades, crearlas con el ID del edificio recién creado
      if (createEdificioDto.unidades?.length) {
        await prisma.unidad.createMany({
          data: createEdificioDto.unidades.map((unidad) => ({
            ...unidad,
            edificioId: edificio.id, // Se usa el ID del edificio recién creado
          })),
        });
      }

      // 3️⃣ Retornar el edificio con sus unidades
      return prisma.edificio.findUnique({
        where: { id: edificio.id },
        include: { unidades: true },
      });
    });
  }


  async findAll() {
    return await this.edificio.findMany()
  }

  async findOne(id: number) {
    const edificio = await this.edificio.findUnique({
      where: {id}
    }) 
    if (!edificio) {
      throw new NotFoundException(`Propietario con ID ${id} no encontrado.`);
    }
    return edificio;
  }

  async update(id: number, updateEdificioDto: UpdateEdificioDto) {
   const edificio = await this.edificio.findUnique({
    where: {id}
   })
   
    if (!edificio) {
      throw new NotFoundException(`Propietario con ID ${id} no encontrado.`);
    }

    return await this.edificio.update({
      where: {id},
      data: {
        id,
        condominioId: updateEdificioDto.condominioId, 
        nombreEdificio: updateEdificioDto.nombreEdificio,
        numPisos: updateEdificioDto.numPisos
      }
    })
     
  }

  remove(id: number) {
    return `This action removes a #${id} edificio`;
  }
}
