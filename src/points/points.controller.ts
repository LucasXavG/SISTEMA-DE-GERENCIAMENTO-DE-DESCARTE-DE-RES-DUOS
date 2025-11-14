import { Controller, Post, Get, Delete, Param, Body } from '@nestjs/common';
import { PointsService } from './points.service';
import { CreatePointDto } from '../dtos/create-point.dto';

@Controller('points')
export class PointsController {
  constructor(private pointsService: PointsService) {}

  @Post()
  create(@Body() createPointDto: CreatePointDto) {
    return this.pointsService.create(createPointDto);
  }

  @Get()
  findAll() {
    return this.pointsService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.pointsService.findById(id);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    const result = this.pointsService.delete(id);
    return { success: result, message: result ? 'Ponto deletado com sucesso' : 'Ponto não encontrado' };
  }
}
