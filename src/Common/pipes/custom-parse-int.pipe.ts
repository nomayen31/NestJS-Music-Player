import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class CustomParseIntPipe implements PipeTransform {
  transform(value: string) {
    // 1) Check if value contains ONLY digits
    const isValidNumber = /^[0-9]+$/.test(value);

    if (!isValidNumber) {
      throw new BadRequestException({
        statusCode: 400,
        message: `Invalid ID '${value}'. ID must contain only numbers.`,
        error: 'Bad Request',
      });
    }

    // 2) Convert string to number
    return parseInt(value, 10);
  }
}
