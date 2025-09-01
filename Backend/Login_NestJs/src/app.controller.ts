import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { AppService } from './app.service';
import { AzureAuthGuard } from './auth/azure-auth.guard';
import { ConfigService } from '@nestjs/config';
import { ScopesGuard } from './auth/scopes.guard';
import { Scopes } from './auth/scopes.decorator';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly configService: ConfigService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @UseGuards(AzureAuthGuard, ScopesGuard)
  @Scopes('api.read')
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }
}
