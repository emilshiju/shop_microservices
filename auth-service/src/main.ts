import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  
   // Bootstrap HTTP server
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
  console.log('HTTP server running on port 3000');

  // Bootstrap Microservice
  const microservice = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.TCP,
    options: {
      host: 'localhost',
      port: 3001,
    },
  });

  await microservice.listen();

  
  console.log('Microservice running on port 3001');


}
bootstrap();
