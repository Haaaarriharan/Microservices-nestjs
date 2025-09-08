import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.connectMicroservice({
    transport: Transport.TCP,
    options: {
      host: '127.0.0.1', // or '0.0.0.0' if you want external access
      port: 5000,
    },
  });
  await app.startAllMicroservices(); // Starts all connected microservices (in this case, only the TCP one).
  await app.listen(5001);
}
bootstrap();

// This means your app now works both as:

// An HTTP API server (default port unless changed in app.listen).

// A TCP microservice for message-based communication.
