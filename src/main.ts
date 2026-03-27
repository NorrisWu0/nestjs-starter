import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Logger } from 'nestjs-pino';
import { cleanupOpenApiDoc } from 'nestjs-zod';
import { AppModule } from './app.module';
import { ConfigService } from './config/config.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.useLogger(app.get(Logger));

  const config = app.get(ConfigService);
  const { port, nodeEnv } = config.system;

  const document = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle('My API')
      .setVersion('1.0')
      .build(),
  );
  SwaggerModule.setup('docs', app, cleanupOpenApiDoc(document), {
    jsonDocumentUrl: 'docs/json',
  });

  await app.listen(port);
  app.get(Logger).log(`Server running on port ${port} in ${nodeEnv} environment`, 'Bootstrap');
  app.get(Logger).log(`Swagger UI available at http://localhost:${port}/docs`, 'Bootstrap');
}
bootstrap();
