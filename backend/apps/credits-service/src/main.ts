import { NestFactory } from '@nestjs/core';
import { CreditsServiceModule } from './credits-service.module';

async function bootstrap() {
  const app = await NestFactory.create(CreditsServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
