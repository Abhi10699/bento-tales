import { Test, TestingModule } from '@nestjs/testing';
import { ImageAiServiceController } from './image-ai-service.controller';
import { ImageAiServiceService } from './image-ai-service.service';

describe('ImageAiServiceController', () => {
  let imageAiServiceController: ImageAiServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [ImageAiServiceController],
      providers: [ImageAiServiceService],
    }).compile();

    imageAiServiceController = app.get<ImageAiServiceController>(ImageAiServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(imageAiServiceController.getHello()).toBe('Hello World!');
    });
  });
});
