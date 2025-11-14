import { Controller, Post, Get, Query, Body } from '@nestjs/common';
import { DiscardsService } from './discards.service';
import { CreateDiscardDto } from '../dtos/create-discard.dto';

@Controller('discards')
export class DiscardsController {
  constructor(private discardsService: DiscardsService) {}

  @Post()
  create(@Body() createDiscardDto: CreateDiscardDto) {
    return this.discardsService.create(createDiscardDto);
  }

  @Get()
  findAll(
    @Query('pointId') pointId?: string,
    @Query('userName') userName?: string,
    @Query('residueType') residueType?: string,
  ) {
    if (pointId) {
      return this.discardsService.findByPointId(pointId);
    }
    if (userName) {
      return this.discardsService.findByUserName(userName);
    }
    if (residueType) {
      return this.discardsService.findByResidueType(residueType);
    }
    return this.discardsService.findAll();
  }
}
