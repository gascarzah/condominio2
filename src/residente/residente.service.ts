import { Injectable } from '@nestjs/common';
import { CreateResidenteDto } from './dto/create-residente.dto';
import { UpdateResidenteDto } from './dto/update-residente.dto';

@Injectable()
export class ResidenteService {
  create(createResidenteDto: CreateResidenteDto) {
    return 'This action adds a new residente';
  }

  findAll() {
    return `This action returns all residente`;
  }

  findOne(id: number) {
    return `This action returns a #${id} residente`;
  }

  update(id: number, updateResidenteDto: UpdateResidenteDto) {
    return `This action updates a #${id} residente`;
  }

  remove(id: number) {
    return `This action removes a #${id} residente`;
  }
}
