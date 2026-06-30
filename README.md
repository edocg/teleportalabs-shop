<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

Teleporta Labs API

1. Clonar el repositorio

2. ```yarn install```

3. Clonar el archivo ```.env.template``` y renombrarlo a ```.env```

4. Cambiar las variables de entorno

5. Levantar la base de datos
```docker-compose up -d```

6. ```yarn start:dev```

I. Configurar las variables de entrono
```yarn add @nestjs/config```

En el app.module.ts importar ConfigModule.forRoot() así:
```
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot()],
})
export class AppModule {}

```
II. Ahora instalemos el conector de Nest para la base de datos, usaremos TypeORM
```
yarn add @nestjs/typeorm typeorm pg
```
debemos configurar typeorm y para esto vamos a app.module.ts y agregamos la importación y le pasamos los argumentos de configuración, así:
```
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import {TypeOrmModule } from '@nestjs/typeorm';
@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: 5432,
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      autoLoadEntities: true,
      synchronize: true,  //No en producción.
    }),
  ],
})
export class AppModule {}

```

si al ejecutar hay otro programa pegado al puerto 3000 libera el puerto mediante el comando:
```fuser -k 3000/tcp``` 


III. Generar el módulo contact
```
nest g module contact
nest g controller contact
nest g service contact
```

IV. Crear la entidad (Mapea exactamente los campos del form)

V. Para crear el DTO que controla como luce la información que recibo desde el formulario
dbo instalar las librerías externas útiles así:
``` yarn add class-validator class-transformer```
y agregar al main el siguiente código y su importación respectiva

```
import { ValidationPipe } from '@nestjs/common';

app.useGlobalPipes(  
  new ValidationPipe({ 
    whitelist: true, 
    forbidNonWhitelisted: true, 
  }) 
);
```
VI. Para servir contenido static. Se debe crear la carpeta public en la raiz del proyecto y luego ejecutar el comando:
```yarn add @nestjs/serve-static```
y addicionalmente agreggar al import del app.module.ts las siguientes líneas de configuración
```
  ServeStaticModule.forRoot({ 
    rootPath: join(__dirname,'..','public'), 
  }) 
```