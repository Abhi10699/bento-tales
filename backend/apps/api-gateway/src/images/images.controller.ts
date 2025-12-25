import { Body, Controller, Get, Inject, Post } from '@nestjs/common';
import { ImagesService } from './images.service';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('images')
export class ImagesController {
  constructor(
    private readonly imagesService: ImagesService,
    @Inject('IMAGE_GEN_SERVICE') private readonly imageClient: ClientProxy,
  ) {}

  @Get()
  getImages(): { images: string[] } {
    return {
      images: ['1', '2'],
    };
  }

  @Post('/generate')
  async generateImage(
    @Body()
    requestPayload: {
      gridImage: string;
      prompt: string;
    },
  ): Promise<{ jobId: string; status: string }> {
    const jobId = await firstValueFrom<string>(
      this.imageClient.send('generate_image', {
        gridImage: requestPayload.gridImage,
        prompt: requestPayload.prompt,
      }),
    );
    return {
      jobId: jobId,
      status: 'queued',
    };
  }
}
