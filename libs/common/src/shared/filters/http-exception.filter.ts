import { ArgumentsHost, Catch, HttpException, Logger } from '@nestjs/common';
import { BaseRpcExceptionFilter } from '@nestjs/microservices';

interface IErrorResponse {
  statusCode: number;
  message: string | string[];
  error?: string;
}

@Catch(HttpException)
export class HttpExceptionFilter extends BaseRpcExceptionFilter {
  private readonly logger = new Logger('Exception');

  catch(exception: HttpException, host: ArgumentsHost) {
    const statusCode = exception.getStatus();
    const errorResponse = exception.getResponse() as IErrorResponse;

    this.logger.error(
      `Kafka Exception: ${statusCode} - ${JSON.stringify(errorResponse)}`
    );

    // ส่ง error กลับไปหา producer
    return {
      status: 'error',
      statusCode,
      message: Array.isArray(errorResponse.message)
        ? errorResponse.message
        : [errorResponse.message],
      error: errorResponse.error || 'RpcException',
    };
  }
}
