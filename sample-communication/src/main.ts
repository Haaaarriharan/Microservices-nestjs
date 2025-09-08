import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  // NestFactory.createMicroservice → creates a microservice application instead of a traditional HTTP server.
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        port: 4000,// change from 3000 to any free port
      },
    },
  );

  await app.listen();
}
bootstrap();
