import { Module } from '@nestjs/common';
import { ImagesService } from './images.service';
import { ImagesController } from './images.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  controllers: [ImagesController],
  providers: [ImagesService],
  imports: [
    ClientsModule.register([
      {
        name: 'IMAGE_GEN_SERVICE',
        transport: Transport.TCP,
        options: { host: 'localhost', port: 3002 },
      },
    ]),
  ],
})
export class ImagesModule {}
