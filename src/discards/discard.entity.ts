export class Discard {
  id: string;
  userName: string;
  pointId: string;
  residueType: 'plástico' | 'papel' | 'orgânico' | 'eletrônico' | 'vidro';
  date: Date;

  constructor(
    id: string,
    userName: string,
    pointId: string,
    residueType: 'plástico' | 'papel' | 'orgânico' | 'eletrônico' | 'vidro',
    date: Date,
  ) {
    this.id = id;
    this.userName = userName;
    this.pointId = pointId;
    this.residueType = residueType;
    this.date = date;
  }
}
