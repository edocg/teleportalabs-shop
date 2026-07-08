import { join } from 'path'; //Node
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import {TypeOrmModule } from '@nestjs/typeorm';
import { ContactModule } from './contact/contact.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
   ConfigModule.forRoot({
      isGlobal: true,
      ignoreEnvFile: false, // Docker ya inyecta las variables
    }),

    ServeStaticModule.forRoot({ 
      rootPath: join(__dirname,'..','public'), 
    }), 
   
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // ventana de 60 segundos
        limit: 5,   // máximo 5 peticiones por IP en esa ventana
      },
    ]),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: +(process.env.DB_PORT||5432),
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: String(process.env.DB_PASSWORD||''),
      autoLoadEntities: true,
      synchronize: process.env.NODE_ENV !== 'production',  //No en producción.
    }),
    ContactModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}