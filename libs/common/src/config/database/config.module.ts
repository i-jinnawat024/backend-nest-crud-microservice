import { Module } from '@nestjs/common';
import { ConfigModule as BaseConfigModule } from '@nestjs/config';
import { DatabaseModule } from '../database/database.module';
import userEnv from '../env/db.user.env';

@Module({
  imports: [
    BaseConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [
       userEnv
      ],
    }),
    DatabaseModule,
  ],
})
export class ConfigModule {}
