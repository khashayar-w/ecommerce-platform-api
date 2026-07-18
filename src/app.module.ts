import { ConfigurableModuleBuilder, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { BlogModule } from './blog/modules/blog.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { LogFilter } from './shared/filters/log.filter';
import { logSchema, Log } from './shared/schemas/log.schema';
import { ConfigModule } from '@nestjs/config';
import { LogInterceptor } from './shared/interceptors/log.interceptor';
import { UserModule } from './user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { SeoModule } from './seo/seo.module';
import { ProductModule } from './product/product.module';
import { TicketModule } from './ticket/ticket.module';
import { ShopModule } from './shop/shop.module';
import { CommentModule } from './comment/comment.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 20,
      },
    ]),
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      global: true,
    }),
    BlogModule,
    //2 Methods for Using ENV but it better to chose what we use here(async one)
    // The problem: environment variables (like process.env.DB_URL) are only available with the value
    // after ConfigModule has run, but top-level "forRoot(process.env.DB_URL)" is called before configs are loaded.
    // Solution: use async forRoot and inject ConfigService!
    // number 1 :  MongooseModule.forRoot(process.env.DB_URL!),
    MongooseModule.forRootAsync({
      useFactory: () => ({
        uri: process.env.DB_URL!,
      }),
    }),

    MongooseModule.forFeature([
      {
        name: Log.name,
        schema: logSchema,
      },
    ]),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'files'),
      serveRoot: '/files',
    }),
    UserModule,
    SeoModule,
    ProductModule,
    TicketModule,
    ShopModule,
    CommentModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: LogFilter,
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: LogInterceptor,
    },
  ],
})
export class AppModule {}
