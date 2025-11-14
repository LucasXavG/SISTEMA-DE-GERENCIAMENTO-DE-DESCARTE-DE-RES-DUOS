export class Point {
  id: string;
  name: string;
  neighborhood: string;
  type: 'public' | 'private';
  residueCategories: string[];
  latitude: number;
  longitude: number;
  createdAt: Date;

  constructor(
    id: string,
    name: string,
    neighborhood: string,
    type: 'public' | 'private',
    residueCategories: string[],
    latitude: number,
    longitude: number,
  ) {
    this.id = id;
    this.name = name;
    this.neighborhood = neighborhood;
    this.type = type;
    this.residueCategories = residueCategories;
    this.latitude = latitude;
    this.longitude = longitude;
    this.createdAt = new Date();
  }
}
