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
exports.AzureAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const jwt_decode_1 = require("jwt-decode");
const config_1 = require("@nestjs/config");
let AzureAuthGuard = class AzureAuthGuard {
    configService;
    constructor(configService) {
        this.configService = configService;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);
        if (!token) {
            throw new common_1.UnauthorizedException('No token found');
        }
        try {
            const decodedToken = (0, jwt_decode_1.jwtDecode)(token);
            const issuer = decodedToken.iss;
            if (!issuer) {
                throw new common_1.UnauthorizedException('Issuer not found in token');
            }
            const adTenantId = this.configService.get('AZURE_AD_TENANT_ID');
            const b2cTenantId = this.configService.get('AZURE_B2C_TENANT_ID');
            const adIssuer = `https://login.microsoftonline.com/${adTenantId}/v2.0`;
            const b2cIssuerPattern = `https://${this.configService.get('AZURE_B2C_TENANT_NAME')}.b2clogin.com/${b2cTenantId}/v2.0/`;
            let guard;
            if (issuer === adIssuer) {
                guard = new ((0, passport_1.AuthGuard)('azure-ad'))();
            }
            else if (issuer === b2cIssuerPattern) {
                guard = new ((0, passport_1.AuthGuard)('azure-b2c'))();
            }
            else {
                throw new common_1.UnauthorizedException('Untrusted token issuer');
            }
            const canActivate = (await guard.canActivate(context));
            return canActivate;
        }
        catch (err) {
            console.error('Error during authentication:', err);
            if (err instanceof common_1.UnauthorizedException) {
                throw err;
            }
            throw new common_1.UnauthorizedException('Authentication failed', err.message);
        }
    }
    extractTokenFromHeader(request) {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
};
exports.AzureAuthGuard = AzureAuthGuard;
exports.AzureAuthGuard = AzureAuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AzureAuthGuard);
//# sourceMappingURL=azure-auth.guard.js.map