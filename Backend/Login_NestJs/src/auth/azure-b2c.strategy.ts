import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { passportJwtSecret } from 'jwks-rsa';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AzureB2CStrategy extends PassportStrategy(Strategy, 'azure-b2c') {
  constructor(private configService: ConfigService) {
    const b2cTenantName = configService.get('AZURE_B2C_TENANT_NAME');
    const b2cPolicyName = configService.get('AZURE_B2C_POLICY_NAME');
    const b2cTenantId = configService.get('AZURE_B2C_TENANT_ID'); // B2C uses the underlying AAD Tenant ID for issuer

    console.log('AzureB2CStrategy: ', b2cTenantName, b2cPolicyName, b2cTenantId);
    super({
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        jwksUri: `https://${b2cTenantName}.b2clogin.com/${b2cTenantName}.onmicrosoft.com/${b2cPolicyName}/discovery/v2.0/keys`,
      }),
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      audience: configService.get('AZURE_B2C_CLIENT_ID'),
      issuer: `https://${b2cTenantName}.b2clogin.com/${b2cTenantId}/v2.0/`,
      algorithms: ['RS256'],
    });
  }

  async validate(payload: any) {
    console.log('AzureB2CStrategy: ', payload);

    // You can add custom validation logic here
    return {
      userId: payload.sub,
      name: payload.name,
      authMethod: 'azure-b2c',
      scp: payload.scp,
    };
  }
}
