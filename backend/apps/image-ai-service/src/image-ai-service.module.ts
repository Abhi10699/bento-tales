import { Module } from '@nestjs/common';
import { ImageAiServiceController } from './image-ai-service.controller';
import { ImageAiServiceService } from './image-ai-service.service';

@Module({
  imports: [],
  controllers: [ImageAiServiceController],
  providers: [ImageAiServiceService],
})
export class ImageAiServiceModule {}
