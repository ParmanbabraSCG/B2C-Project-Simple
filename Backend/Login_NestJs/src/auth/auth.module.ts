import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule } from '@nestjs/config';
import { AzureADStrategy } from './azure-ad.strategy';
import { AzureB2CStrategy } from './azure-b2c.strategy';
import { ScopesGuard } from './scopes.guard';

@Module({
  imports: [PassportModule, ConfigModule],
  providers: [AzureADStrategy, AzureB2CStrategy, ScopesGuard],
})
export class AuthModule {}
