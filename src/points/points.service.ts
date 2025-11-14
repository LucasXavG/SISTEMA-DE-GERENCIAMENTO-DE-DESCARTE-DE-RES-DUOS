import { Injectable } from '@nestjs/common';
import { Point } from './point.entity';
import { CreatePointDto } from '../dtos/create-point.dto';

@Injectable()
export class PointsService {
  private points: Point[] = [];

  create(createPointDto: CreatePointDto): Point {
    const point = new Point(
      this.generateId(),
      createPointDto.name,
      createPointDto.neighborhood,
      createPointDto.type,
      createPointDto.residueCategories,
      createPointDto.latitude,
      createPointDto.longitude,
    );
    this.points.push(point);
    return point;
  }

  findAll(): Point[] {
    return this.points;
  }

  findById(id: string): Point | undefined {
    return this.points.find(point => point.id === id);
  }

  delete(id: string): boolean {
    const index = this.points.findIndex(point => point.id === id);
    if (index !== -1) {
      this.points.splice(index, 1);
      return true;
    }
    return false;
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 15);
  }
}
