import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
    // Swagger config
  const config = new DocumentBuilder()
    .setTitle('Invoice API')       // Your API title
    .setDescription('API docs for Invoice CRUD') // Description
    .setVersion('1.0')             // Version
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // docs available at /ap
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
