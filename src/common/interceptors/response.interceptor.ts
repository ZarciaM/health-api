import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';

@Injectable()
export class ResponseInterceptor<T>
  implements NestInterceptor<T, { success: boolean; data: T; meta?: any }>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<{ success: boolean; data: T; meta?: any }> {
    return next.handle().pipe(
      map((data) => {
        const response: { success: boolean; data: T; meta?: any } = {
          success: true,
          data,
        };

        if (data && typeof data === 'object' && 'meta' in data) {
          const { meta, ...rest } = data as any;
          response.data = rest;
          response.meta = meta;
        }

        return response;
      }),
    );
  }
}
