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
exports.AzureB2CStrategy = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const passport_jwt_1 = require("passport-jwt");
const jwks_rsa_1 = require("jwks-rsa");
const config_1 = require("@nestjs/config");
let AzureB2CStrategy = class AzureB2CStrategy extends (0, passport_1.PassportStrategy)(passport_jwt_1.Strategy, 'azure-b2c') {
    configService;
    constructor(configService) {
        const b2cTenantName = configService.get('AZURE_B2C_TENANT_NAME');
        const b2cPolicyName = configService.get('AZURE_B2C_POLICY_NAME');
        const b2cTenantId = configService.get('AZURE_B2C_TENANT_ID');
        console.log('AzureB2CStrategy: ', b2cTenantName, b2cPolicyName, b2cTenantId);
        super({
            secretOrKeyProvider: (0, jwks_rsa_1.passportJwtSecret)({
                cache: true,
                rateLimit: true,
                jwksRequestsPerMinute: 5,
                jwksUri: `https://${b2cTenantName}.b2clogin.com/${b2cTenantName}.onmicrosoft.com/${b2cPolicyName}/discovery/v2.0/keys`,
            }),
            jwtFromRequest: passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken(),
            audience: configService.get('AZURE_B2C_CLIENT_ID'),
            issuer: `https://${b2cTenantName}.b2clogin.com/${b2cTenantId}/v2.0/`,
            algorithms: ['RS256'],
        });
        this.configService = configService;
    }
    async validate(payload) {
        console.log('AzureB2CStrategy: ', payload);
        return {
            userId: payload.sub,
            name: payload.name,
            authMethod: 'azure-b2c',
            scp: payload.scp,
        };
    }
};
exports.AzureB2CStrategy = AzureB2CStrategy;
exports.AzureB2CStrategy = AzureB2CStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AzureB2CStrategy);
//# sourceMappingURL=azure-b2c.strategy.js.map