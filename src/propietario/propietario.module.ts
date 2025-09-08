import { Module } from '@nestjs/common';
import { PropietarioService } from './propietario.service';
import { PropietarioController } from './propietario.controller';
import { PrismaService } from 'src/service/PrismaService';

@Module({
  controllers: [PropietarioController],
  providers: [PropietarioService, PrismaService],
})
export class PropietarioModule {}
