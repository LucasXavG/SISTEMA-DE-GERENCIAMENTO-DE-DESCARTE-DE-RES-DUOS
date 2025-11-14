import { Injectable } from '@nestjs/common';

type Unidade = 'm' | 'km' | 'mi';

@Injectable()
export class AppService {
  private readonly fatores: Record<Unidade, number> = {
    m: 1,
    km: 1000,
    mi: 1609.34
  };

  private normalizaUnidade(u: string): Unidade | null {
    const key = (u || '').toLowerCase().trim();
    if (key === 'm' || key === 'km' || key === 'mi') return key;
    return null;
  }

  private nome(unidade: Unidade): string {
    const nomes: Record<Unidade, string> = {
      m: 'metro(s)',
      km: 'quilômetro(s)',
      mi: 'milha(s)'
    };
    return nomes[unidade];
  }

  converter(valor: number, origemRaw: string, destinoRaw: string): string {
    const origem = this.normalizaUnidade(origemRaw);
    const destino = this.normalizaUnidade(destinoRaw);

    if (Number.isNaN(valor)) {
      return 'Valor inválido. Exemplos: /converter/1000/m/km ou /converter/2.5/mi/km';
    }
    if (!origem || !destino) {
      return 'Unidade inválida. Use apenas m, km ou mi.';
    }

    const emMetros = valor * this.fatores[origem];
    const convertido = emMetros / this.fatores[destino];

    return `${valor} ${this.nome(origem)} equivale(m) a ${convertido.toFixed(2)} ${this.nome(destino)}.`;
  }
}
