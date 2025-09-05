import { Controller, Get, Param } from '@nestjs/common';
import {Request} from 'express';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
      return 'nice';
}


}
