import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { ApiKeyGuard } from './shared/guards/api-key.guard';
import { IdPipe } from './shared/pipes/id.pipe';
import { DuplicateFilter } from './shared/filters/duplicate.filter';
import helmet from 'helmet';
const csrf = require('als-csrf')
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(helmet());
  app.use(csrf());
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  // برای اینکه هر بار نیایم برای تست  درخواست ها مقدار ای پی ای کی رو وارد نکنم این کد رو کاممنت کردم
  // app.useGlobalGuards(new ApiKeyGuard());
  app.useGlobalPipes(new IdPipe());
  app.useGlobalFilters(new DuplicateFilter());
  const config = new DocumentBuilder()
    .setTitle('Nest App')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/doc', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
