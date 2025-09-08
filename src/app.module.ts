import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CondominioModule } from './condominio/condominio.module';
import { EdificioModule } from './edificio/edificio.module';
import { UnidadModule } from './unidad/unidad.module';
import { PropietarioModule } from './propietario/propietario.module';
import { ResidenteModule } from './residente/residente.module';
import { PagoModule } from './pago/pago.module';
import { ServicioModule } from './servicio/servicio.module';
import { IncidenteModule } from './incidente/incidente.module';


@Module({
  imports: [CondominioModule, EdificioModule, UnidadModule, PropietarioModule, ResidenteModule, PagoModule, ServicioModule, IncidenteModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
