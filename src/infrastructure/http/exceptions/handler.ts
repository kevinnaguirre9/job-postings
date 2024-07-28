import app from '@adonisjs/core/services/app';
import { HttpContext, ExceptionHandler } from '@adonisjs/core/http';
import { errors } from '@vinejs/vine';
import * as jobPostingExceptions from '#domain/job-posting/exceptions/exceptions';

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = !app.inProduction;

  private badRequestErrors = [
    errors.E_VALIDATION_ERROR,
    jobPostingExceptions.JobPostingMustBePublishedForArchiving,
    jobPostingExceptions.JobPostingAlreadyArchived,
    jobPostingExceptions.JobPostingAlreadyPublished,
  ]

  /**
   * The method is used for handling errors and returning
   * response to the client
   */
  async handle(error: Error, ctx: HttpContext) {
    if (this.badRequestErrors.some( errorType => error instanceof errorType )) {
      ctx.response.status(422).send({message: error.message});
      return;
    }

    return super.handle(error, ctx);
  }

  /**
   * The method is used to report error to the logging service or
   * the third party error monitoring service.
   *
   * @note You should not attempt to send a response from this method.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}
