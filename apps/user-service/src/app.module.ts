import { DatabaseModule } from './../../../libs/common/src/config/database/database.module';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { UserRepository } from './repositories/user.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { CqrsModule } from '@nestjs/cqrs';
import { GetUserHandler } from './cqrs/queries/handler/get-user.handler';
import { ConfigModule } from '../../../libs/common/src/config/database/config.module';
import dbUserConfig from './../../../libs/common/src/config/env/db.user.env';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserEntity]), 
    CqrsModule, 
    DatabaseModule,
    ConfigModule
  ],
  controllers: [AppController],
  providers: [UserRepository, GetUserHandler],
})
export class AppModule {}
