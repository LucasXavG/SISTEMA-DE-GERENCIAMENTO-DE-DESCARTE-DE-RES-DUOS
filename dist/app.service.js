"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppService = void 0;
const common_1 = require("@nestjs/common");
let AppService = class AppService {
    constructor() {
        this.fatores = {
            m: 1,
            km: 1000,
            mi: 1609.34
        };
    }
    normalizaUnidade(u) {
        const key = (u || '').toLowerCase().trim();
        if (key === 'm' || key === 'km' || key === 'mi')
            return key;
        return null;
    }
    nome(unidade) {
        const nomes = {
            m: 'metro(s)',
            km: 'quilômetro(s)',
            mi: 'milha(s)'
        };
        return nomes[unidade];
    }
    converter(valor, origemRaw, destinoRaw) {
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
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)()
], AppService);
//# sourceMappingURL=app.service.js.map