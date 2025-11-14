import { Controller, Get } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('relatorio')
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Get()
  getReport() {
    return this.reportsService.generateReport();
  }
}
