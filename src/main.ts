import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { ApiKeyGuard } from './shared/guards/api-key.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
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
  const config = new DocumentBuilder().setTitle('Nest App').build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/doc', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
