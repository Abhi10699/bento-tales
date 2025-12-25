import { Injectable } from '@nestjs/common';

@Injectable()
export class CreditsServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
