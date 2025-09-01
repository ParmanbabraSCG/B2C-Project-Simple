import { ConfigService } from '@nestjs/config';
declare const AzureB2CStrategy_base: new (...args: any) => any;
export declare class AzureB2CStrategy extends AzureB2CStrategy_base {
    private configService;
    constructor(configService: ConfigService);
    validate(payload: any): Promise<{
        userId: any;
        name: any;
        authMethod: string;
        scp: any;
    }>;
}
export {};
