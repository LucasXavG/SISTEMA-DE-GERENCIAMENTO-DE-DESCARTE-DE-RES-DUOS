import { Injectable } from '@nestjs/common';
import { Discard } from './discard.entity';
import { CreateDiscardDto } from '../dtos/create-discard.dto';

@Injectable()
export class DiscardsService {
  private discards: Discard[] = [];

  create(createDiscardDto: CreateDiscardDto): Discard {
    const discard = new Discard(
      this.generateId(),
      createDiscardDto.userName,
      createDiscardDto.pointId,
      createDiscardDto.residueType,
      new Date(),
    );
    this.discards.push(discard);
    return discard;
  }

  findAll(): Discard[] {
    return this.discards;
  }

  findByPointId(pointId: string): Discard[] {
    return this.discards.filter(discard => discard.pointId === pointId);
  }

  findByUserName(userName: string): Discard[] {
    return this.discards.filter(discard => discard.userName === userName);
  }

  findByResidueType(residueType: string): Discard[] {
    return this.discards.filter(discard => discard.residueType === residueType);
  }

  findByDateRange(startDate: Date, endDate: Date): Discard[] {
    return this.discards.filter(
      discard => discard.date >= startDate && discard.date <= endDate,
    );
  }

  getAll(): Discard[] {
    return this.discards;
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 15);
  }
}
