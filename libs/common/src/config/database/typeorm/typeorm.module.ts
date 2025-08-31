import { join } from 'path';
const rootPath = __dirname + '../../../../../modules';
const entities = [join(rootPath, '**', 'entities', '*.entity.{ts,js}')];
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DB_URL } from '../../env/db.user.env';
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        console.log(configService.getOrThrow(DB_URL));
        return {
          type: 'postgres',
          //   host: configService.getOrThrow(ENV_DB_WEPLUS_HOST),
          //   username: configService.getOrThrow(ENV_DB_WEPLUS_USERNAME),
          //   password: configService.getOrThrow(ENV_DB_WEPLUS_PASSWORD),
          url: configService.getOrThrow(DB_URL),
          entities,
          subscribers: [
            join(rootPath, '**', 'subscribers', '*.subscriber.{ts,js}'),
          ],
          synchronize: false,
          options: {
            encrypt: true,
          },
          logging: false,
        };
      },
    }),
  ],
})
export class TypeOrmDatabaseModule {}
