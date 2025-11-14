export class CreateDiscardDto {
  userName: string;
  pointId: string;
  residueType: 'plástico' | 'papel' | 'orgânico' | 'eletrônico' | 'vidro';
}
