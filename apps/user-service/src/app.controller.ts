import { Controller, Get } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller('users')
export class AppController {
  constructor() { }

  @MessagePattern('user.create')
  createUser(@Payload() message: any) {
    const userData = message.value;
    console.log('Creating user:', userData);
    return { success: true, message: 'User created successfully' };
  }
}
