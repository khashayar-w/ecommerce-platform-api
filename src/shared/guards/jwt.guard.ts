import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();

    try {
      const authHeader = request?.headers?.authorization;
      if (!authHeader || typeof authHeader !== 'string') {
        throw new Error('Authorization header missing');
      }
      const token = authHeader.split(' ')[1];

      const payload = await this.jwtService.verifyAsync(token);
      request['user'] = {
        _id: payload?._id,
        role: payload?.role,
      };
      return true;
    } catch (error) {
      return false;
    }
  }
}
