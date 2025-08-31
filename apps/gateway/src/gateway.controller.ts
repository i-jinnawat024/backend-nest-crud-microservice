import {
  Controller,
  Get,
  Post,
  Body,
  Inject,
  OnModuleInit,
  Logger,
} from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { GatewayService } from './gateway.service';

@Controller()
export class GatewayController implements OnModuleInit {
  private readonly logger = new Logger(GatewayController.name);
  
  constructor(
    private readonly gatewayService: GatewayService,
    @Inject('USER_SERVICE') private readonly userService: ClientKafka,
  ) {}

  @Get()
  getHello(): string {
    return this.gatewayService.getHello();
  }

  onModuleInit() {
    // Subscribe to reply topics
    this.userService.subscribeToResponseOf('user.create');
  }

  @Post('users')
  createUser(@Body() userData: any) {
    this.logger.log(`Sending user creation request: ${JSON.stringify(userData)}`);
    return this.userService.send('user.create', userData);
  }
}
