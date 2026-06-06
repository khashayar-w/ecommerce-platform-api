import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Request } from 'express';
import { Observable, tap } from 'rxjs';
import { AppService } from 'src/app.service';
import { LogType } from '../schemas/log.schema';

@Injectable()
export class LogInterceptor implements NestInterceptor {
  constructor(private readonly appService: AppService) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    return next.handle().pipe(
      tap(async (response) => {
        if (request.method !== 'GET') {
          // Log and do not await the promise to avoid returning a Promise in tap
          //اگه لازم نبود منتظر ذخیره بمونمیم از روش زیر استفاده میکردیم اینجوری سرعت بالا میرفت و یوزر منتظر جواب نمیموند
          //void this.appService.log({
          await this.appService.log({
            content: JSON.stringify(response),
            url: request.url,
            type:
              LogType[request.method as keyof typeof LogType] || LogType.Error,
            user: request['user']?._id || null,
          });
        }
      }),
    );
  }
}
