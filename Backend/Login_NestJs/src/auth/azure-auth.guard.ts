import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CanActivate } from '@nestjs/common';
import { jwtDecode } from 'jwt-decode';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AzureAuthGuard implements CanActivate {
  constructor(private configService: ConfigService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    if (!token) {
      throw new UnauthorizedException('No token found');
    }

    try {
      const decodedToken: { iss?: string } = jwtDecode(token);
      const issuer = decodedToken.iss;

      if (!issuer) {
        throw new UnauthorizedException('Issuer not found in token');
      }

      const adTenantId = this.configService.get('AZURE_AD_TENANT_ID');
      const b2cTenantId = this.configService.get('AZURE_B2C_TENANT_ID');
      
      const adIssuer = `https://login.microsoftonline.com/${adTenantId}/v2.0`;
      const b2cIssuerPattern = `https://${this.configService.get('AZURE_B2C_TENANT_NAME')}.b2clogin.com/${b2cTenantId}/v2.0/`;


      let guard: CanActivate;

      if (issuer === adIssuer) {
        guard = new (AuthGuard('azure-ad'))();
      } else if (issuer === b2cIssuerPattern) {
        guard = new (AuthGuard('azure-b2c'))();
      } else {
        throw new UnauthorizedException('Untrusted token issuer');
      }
      
      const canActivate = (await guard.canActivate(context)) as boolean;
      return canActivate;

    } catch (err) {
      console.error('Error during authentication:', err);
      if (err instanceof UnauthorizedException) {
        throw err;
      }
      throw new UnauthorizedException('Authentication failed', err.message);
    }
  }

  private extractTokenFromHeader(request: any): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
