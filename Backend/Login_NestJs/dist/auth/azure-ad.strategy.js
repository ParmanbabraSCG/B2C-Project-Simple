"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AzureADStrategy = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const passport_jwt_1 = require("passport-jwt");
const jwks_rsa_1 = require("jwks-rsa");
const config_1 = require("@nestjs/config");
let AzureADStrategy = class AzureADStrategy extends (0, passport_1.PassportStrategy)(passport_jwt_1.Strategy, 'azure-ad') {
    configService;
    constructor(configService) {
        const tenantId = configService.get('AZURE_AD_TENANT_ID');
        super({
            secretOrKeyProvider: (0, jwks_rsa_1.passportJwtSecret)({
                cache: true,
                rateLimit: true,
                jwksRequestsPerMinute: 5,
                jwksUri: `https://login.microsoftonline.com/${tenantId}/discovery/v2.0/keys`,
            }),
            jwtFromRequest: passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken(),
            audience: configService.get('AZURE_AD_CLIENT_ID'),
            issuer: `https://login.microsoftonline.com/${tenantId}/v2.0`,
            algorithms: ['RS256'],
        });
        this.configService = configService;
    }
    async validate(payload) {
        console.log('AzureADStrategy: ', payload);
        return {
            userId: payload.sub,
            name: payload.name,
            authMethod: 'azure-ad',
            scp: payload.scp,
        };
    }
};
exports.AzureADStrategy = AzureADStrategy;
exports.AzureADStrategy = AzureADStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AzureADStrategy);
//# sourceMappingURL=azure-ad.strategy.js.map