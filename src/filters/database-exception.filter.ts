import {
  ArgumentsHost,
  Catch,
  ConflictException,
  ExceptionFilter,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { DatabaseError } from 'pg';

const logger = new Logger('DatabaseExceptionFilter');

const PG_ERROR_CODES: Record<string, new (message: string) => Error> = {
  '23505': ConflictException,       // unique violation
  '23503': InternalServerErrorException, // foreign key violation
  '23502': InternalServerErrorException, // not null violation
};

@Catch(DatabaseError)
export class DatabaseExceptionFilter implements ExceptionFilter {
  catch(exception: DatabaseError, host: ArgumentsHost) {
    logger.error(
      { code: exception.code, detail: exception.detail },
      'Database error',
    );

    const httpException = PG_ERROR_CODES[exception.code ?? '']
      ? new PG_ERROR_CODES[exception.code!]('Database constraint violation')
      : new InternalServerErrorException('Database error');

    throw httpException;
  }
}
