import {
  Catch,
  ExceptionFilter,
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { Response } from 'express';

@Catch(RpcException)
export class RpcExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const error = exception.getError();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    if (typeof error === 'string') {
      message = error;
      if (error.includes('not found')) status = HttpStatus.NOT_FOUND;
      else if (error.includes('already exists')) status = HttpStatus.CONFLICT;
      else if (error.includes('Invalid credentials') || error.includes('Invalid token'))
        status = HttpStatus.UNAUTHORIZED;
      else status = HttpStatus.BAD_REQUEST;
    } else if (typeof error === 'object' && error !== null) {
      const err = error as Record<string, any>;
      message = err.message || message;
      status = err.statusCode || err.status || status;
    }

    response.status(status).json({
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
