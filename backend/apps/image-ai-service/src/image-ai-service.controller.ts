import { Controller } from '@nestjs/common';
import { ImageAiServiceService } from './image-ai-service.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class ImageAiServiceController {
  constructor(private readonly imageAiServiceService: ImageAiServiceService) {}

  @MessagePattern('generate_image')
  generateImage(): string {
    const jobId = `img_${Date.now()}`;
    return jobId;
  }
}
