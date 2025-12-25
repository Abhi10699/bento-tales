import { Injectable } from '@nestjs/common';

@Injectable()
export class ApiGatewayService {
  getHello(): { message: string } {
    return {
      message: 'Hello world',
    };
  }
}
