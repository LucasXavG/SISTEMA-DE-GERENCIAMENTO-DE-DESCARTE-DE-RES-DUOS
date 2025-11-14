import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    converter(valor: string, origem: string, destino: string): string;
}
