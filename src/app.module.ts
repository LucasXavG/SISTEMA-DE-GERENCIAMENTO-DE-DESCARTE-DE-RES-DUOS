import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PointsController } from './points/points.controller';
import { PointsService } from './points/points.service';
import { DiscardsController } from './discards/discards.controller';
import { DiscardsService } from './discards/discards.service';
import { ReportsController } from './reports/reports.controller';
import { ReportsService } from './reports/reports.service';

@Module({
  imports: [],
  controllers: [AppController, PointsController, DiscardsController, ReportsController],
  providers: [AppService, PointsService, DiscardsService, ReportsService],
})
export class AppModule {}
