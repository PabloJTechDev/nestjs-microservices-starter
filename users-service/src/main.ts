import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        host: '0.0.0.0',
        port: parseInt(process.env.USERS_SERVICE_PORT || '3002', 10),
      },
    },
  );
  await app.listen();
  console.log('Users Service is listening on port', process.env.USERS_SERVICE_PORT || 3002);
}
bootstrap();
