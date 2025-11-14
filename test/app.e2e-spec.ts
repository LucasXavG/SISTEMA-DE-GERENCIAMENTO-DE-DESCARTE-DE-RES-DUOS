import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Waste Management System (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Points', () => {
    it('POST /points - should create a point', async () => {
      const createPointDto = {
        name: 'Ponto de Reciclagem Central',
        neighborhood: 'Centro',
        type: 'public',
        residueCategories: ['plástico', 'papel', 'vidro'],
        latitude: -23.5505,
        longitude: -46.6333,
      };

      const res = await request(app.getHttpServer()).post('/points').send(createPointDto);
      expect(res.status).toBe(201);
      expect(res.body.name).toBe('Ponto de Reciclagem Central');
    });

    it('GET /points - should return all points', async () => {
      const res = await request(app.getHttpServer()).get('/points');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('Discards', () => {
    it('POST /discards - should create a discard', async () => {
      const createDiscardDto = {
        userName: 'João Silva',
        pointId: 'ponto-1',
        residueType: 'plástico',
      };

      const res = await request(app.getHttpServer()).post('/discards').send(createDiscardDto);
      expect(res.status).toBe(201);
      expect(res.body.userName).toBe('João Silva');
    });

    it('GET /discards - should return all discards', async () => {
      const res = await request(app.getHttpServer()).get('/discards');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });

    it('GET /discards?userName=João Silva - should filter by user name', async () => {
      const res = await request(app.getHttpServer())
        .get('/discards')
        .query({ userName: 'João Silva' });
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('Reports', () => {
    it('GET /relatorio - should return report summary', async () => {
      const res = await request(app.getHttpServer()).get('/relatorio');
      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('topDiscardLocation');
      expect(res.body).toHaveProperty('mostFrequentResidueType');
      expect(res.body).toHaveProperty('averageDiscardsPerDay');
      expect(res.body).toHaveProperty('totalUsers');
      expect(res.body).toHaveProperty('totalDiscardsPoints');
      expect(res.body).toHaveProperty('growthPercentageVsLastMonth');
    });
  });
});
