import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          fontSrc: ["'self'", 'data:'],
          imgSrc: ["'self'", 'data:','https://www.teleportalabs.com'],
          scriptSrc: ["'self'"],
          connectSrc: ["'self'", 'https://api.teleportalabs.com'],
          frameSrc: ["'none'"],
          frameAncestors: ["'none'"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'", 'https://api.teleportalabs.com/contact'],
        },
      },
      hsts: {
        maxAge: 31536000, // 1 año, en segundos
        includeSubDomains: true,
        preload: true,
      },
    })
  );

  app.enableCors({ 
    origin: process.env.FRONTEND_URL,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'x-api-key'],
  });
  app.useGlobalPipes(  
    new ValidationPipe({ 
      whitelist: true, 
      forbidNonWhitelisted: true, 
    }) 
  );

  // 1. CRUCIAL PARA PRODUCCIÓN: Permite un apagado limpio en la nube (Docker/K8s/AWS)
  app.enableShutdownHooks();

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
