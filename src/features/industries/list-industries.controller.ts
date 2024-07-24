import { Industry } from "#domain/industry/industry";

import type { HttpContext } from '@adonisjs/core/http'

export default class CreateJobPostController {

    async handle(ctx: HttpContext) {

        const industries = await Industry.all();

        return ctx.response
            .status(200)
            .send(industries);
    }
}