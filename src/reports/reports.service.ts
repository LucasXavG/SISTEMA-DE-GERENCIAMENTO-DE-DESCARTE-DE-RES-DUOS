import { Injectable } from '@nestjs/common';
import { PointsService } from '../points/points.service';
import { DiscardsService } from '../discards/discards.service';

@Injectable()
export class ReportsService {
  constructor(
    private pointsService: PointsService,
    private discardsService: DiscardsService,
  ) {}

  generateReport() {
    const allDiscards = this.discardsService.findAll();
    const allPoints = this.pointsService.findAll();

    // Local de descarte com maior número de registros
    const pointsWithCount = new Map<string, number>();
    allDiscards.forEach(discard => {
      pointsWithCount.set(
        discard.pointId,
        (pointsWithCount.get(discard.pointId) || 0) + 1,
      );
    });

    let topPointId = '';
    let topPointCount = 0;
    let topPointName = 'N/A';

    pointsWithCount.forEach((count, pointId) => {
      if (count > topPointCount) {
        topPointCount = count;
        topPointId = pointId;
        const point = this.pointsService.findById(pointId);
        topPointName = point ? point.name : 'N/A';
      }
    });

    // Tipo de resíduo mais frequentemente descartado
    const residueTypeCount = new Map<string, number>();
    allDiscards.forEach(discard => {
      residueTypeCount.set(
        discard.residueType,
        (residueTypeCount.get(discard.residueType) || 0) + 1,
      );
    });

    let topResidueType = 'N/A';
    let topResidueCount = 0;

    residueTypeCount.forEach((count, type) => {
      if (count > topResidueCount) {
        topResidueCount = count;
        topResidueType = type;
      }
    });

    // Média de descartes por dia nos últimos 30 dias
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    const last30DaysDiscards = this.discardsService.findByDateRange(
      thirtyDaysAgo,
      today,
    );
    const avgDiscardsPerDay =
      last30DaysDiscards.length > 0 ? (last30DaysDiscards.length / 30).toFixed(2) : '0.00';

    // Número total de usuários no sistema
    const userSet = new Set<string>();
    allDiscards.forEach(discard => {
      userSet.add(discard.userName);
    });
    const totalUsers = userSet.size;

    // Total de pontos de descarte cadastrados
    const totalPoints = allPoints.length;

    // Percentual de crescimento ou redução no volume total de descartes comparado ao mês anterior
    const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastMonth = new Date(
      today.getFullYear(),
      today.getMonth() - 1,
      1,
    );
    const nextMonth = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      1,
    );

    const currentMonthDiscards = this.discardsService
      .findByDateRange(currentMonth, nextMonth)
      .filter(d => d.date < nextMonth);

    const lastMonthDiscards = this.discardsService
      .findByDateRange(lastMonth, currentMonth)
      .filter(d => d.date < currentMonth);

    const percentualChange =
      lastMonthDiscards.length === 0
        ? currentMonthDiscards.length > 0
          ? '100'
          : '0'
        : (
            ((currentMonthDiscards.length - lastMonthDiscards.length) /
              lastMonthDiscards.length) *
            100
          ).toFixed(2);

    return {
      topDiscardLocation: {
        name: topPointName,
        registros: topPointCount,
      },
      mostFrequentResidueType: topResidueType,
      averageDiscardsPerDay: parseFloat(avgDiscardsPerDay),
      totalUsers,
      totalDiscardsPoints: totalPoints,
      growthPercentageVsLastMonth: parseFloat(percentualChange),
    };
  }
}
