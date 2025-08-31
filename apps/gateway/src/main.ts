import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { GatewayModule } from './gateway.module';

async function bootstrap() {
  const app = await NestFactory.create(GatewayModule);

  // Enable CORS
  app.enableCors();

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT')!;

  await app.listen(port);
  console.log(`🚀 API Gateway is running on http://localhost:${port}`);
}
bootstrap().catch((error) => {
  console.error('Failed to start gateway:', error);
  process.exit(1);
});
