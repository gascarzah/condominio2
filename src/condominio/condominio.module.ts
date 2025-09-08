import { Module } from '@nestjs/common';
import { CondominioService } from './condominio.service';
import { CondominioController } from './condominio.controller';
import { PrismaService } from 'src/service/PrismaService';

@Module({
  controllers: [CondominioController],
  providers: [CondominioService, PrismaService],
})
export class CondominioModule {}
