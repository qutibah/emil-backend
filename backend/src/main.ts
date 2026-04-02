import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  });

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('EMIL Claims API')
    .setDescription('API for managing insurance claims and funnel designer config')
    .setVersion('1.0')
    .addTag('Claims')
    .addTag('Designer')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('Server running at http://localhost:3000');
  console.log('Swagger docs available at http://localhost:3000/api');
}

bootstrap();
