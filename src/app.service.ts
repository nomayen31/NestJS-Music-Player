import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const messages = [
      "Hello Ohin! Hope you're coding well!",
      "Hello Ohin! NestJS is awesome!",
      "Hello Ohin! Keep pushing forward!",
      "Hello Ohin! You're doing great!"
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }
}
