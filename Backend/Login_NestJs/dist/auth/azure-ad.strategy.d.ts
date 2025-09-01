import { ConfigService } from '@nestjs/config';
declare const AzureADStrategy_base: new (...args: any) => any;
export declare class AzureADStrategy extends AzureADStrategy_base {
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
