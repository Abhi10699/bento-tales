import { NestFactory } from '@nestjs/core';
import { ImageAiServiceModule } from './image-ai-service.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.createMicroservice(ImageAiServiceModule, {
    transport: Transport.TCP,
    options: {
      host: 'localhost',
      port: 3002,
    },
  });

  await app.listen();
  console.log('Image AI microservice is listening on TCP port 3002');
}
bootstrap();
