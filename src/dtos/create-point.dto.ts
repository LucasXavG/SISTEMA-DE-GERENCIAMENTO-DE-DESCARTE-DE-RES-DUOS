export class CreatePointDto {
  name: string;
  neighborhood: string;
  type: 'public' | 'private';
  residueCategories: string[];
  latitude: number;
  longitude: number;
}
