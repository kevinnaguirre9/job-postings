import { JobFunction } from '#domain/job-function/job-function';
import type { HttpContext } from '@adonisjs/core/http'

export default class CreateJobPostController {

    async handle(ctx: HttpContext) {

        const jobTypes = await JobFunction.query()
            .orderBy('name')
            .exec();

        return ctx.response
            .status(200)
            .send(jobTypes);
    }
}