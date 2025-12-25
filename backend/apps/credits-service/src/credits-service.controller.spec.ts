import { Test, TestingModule } from '@nestjs/testing';
import { CreditsServiceController } from './credits-service.controller';
import { CreditsServiceService } from './credits-service.service';

describe('CreditsServiceController', () => {
  let creditsServiceController: CreditsServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [CreditsServiceController],
      providers: [CreditsServiceService],
    }).compile();

    creditsServiceController = app.get<CreditsServiceController>(CreditsServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(creditsServiceController.getHello()).toBe('Hello World!');
    });
  });
});
