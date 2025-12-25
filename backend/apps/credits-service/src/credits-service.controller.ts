import { Controller, Get } from '@nestjs/common';
import { CreditsServiceService } from './credits-service.service';

@Controller()
export class CreditsServiceController {
  constructor(private readonly creditsServiceService: CreditsServiceService) {}

  @Get()
  getHello(): string {
    return this.creditsServiceService.getHello();
  }
}
