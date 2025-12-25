import { Module } from '@nestjs/common';
import { CreditsServiceController } from './credits-service.controller';
import { CreditsServiceService } from './credits-service.service';

@Module({
  imports: [],
  controllers: [CreditsServiceController],
  providers: [CreditsServiceService],
})
export class CreditsServiceModule {}
