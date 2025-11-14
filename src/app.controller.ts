import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('converter')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get(':valor/:origem/:destino')
  converter(
    @Param('valor') valor: string,
    @Param('origem') origem: string,
    @Param('destino') destino: string,
  ): string {
    const num = Number(valor.replace(',', '.')); // suporta "1,5"
    return this.appService.converter(num, origem, destino);
  }
}
