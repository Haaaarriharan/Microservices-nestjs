import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    // The ClientsModule lets us register microservice clients so that one NestJS app can communicate with another.
    ClientsModule.register([
      {
        name: 'COMMUNICATION',       
        transport: Transport.TCP,     
        options: { port: 4000 },
      },
      {
        name: 'ANALYTICS',
        transport: Transport.TCP,
        options: { port:  5000 },
      },
    ]),
  ],
  controllers: [AppController], // importing controller file here
  providers: [AppService], // importing service files here
})
export class AppModule {}

// TCP/IP (Transmission Control Protocol / Internet Protocol) is the foundational communication protocol of the internet. 
// It defines how data is packaged, transmitted, and received across networks.
