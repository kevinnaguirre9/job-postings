import { JobType } from "#domain/job-type/job-type";

import type { HttpContext } from '@adonisjs/core/http'

export default class CreateJobPostController {

    async handle(ctx: HttpContext) {

        const jobTypes = await JobType.all();

        return ctx.response
            .status(200)
            .send(jobTypes);
    }
}