import { Controller, Logger } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateUserDto } from './dtos/create-user.dto';
import { QueryBus } from '@nestjs/cqrs';
import { GetUserQuery } from './cqrs/queries/impl/get-user.query';
import { first } from 'rxjs';

@Controller('users')
export class AppController {
  private readonly logger = new Logger(AppController.name);
  constructor(private readonly queryBus: QueryBus) {}

  @MessagePattern('user.create')
  createUser(@Payload() message: CreateUserDto) {
    const firstName = message.name ;
    this.logger.log(`Creating user with name: ${firstName}`);
    console.log(message);
    // return firstName;
    return firstName;
    // return this.queryBus.execute(new GetUserQuery(firstName));
  }
}
