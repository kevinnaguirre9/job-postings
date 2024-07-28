import { HttpContext } from "@adonisjs/core/http";
import { GetJobPostingDetailsHandler } from "./get-job-posting-details.handler.js";
import { GetJobPostingDetailsQuery, getJobPostingDetailsQueryValidator as validator } from "./get-job-posting-details.query.js";
import { inject } from "@adonisjs/core";

@inject()
export default class GetJobPostingDetailsController {
    
    constructor(private readonly handler: GetJobPostingDetailsHandler) {}

    async handle({ request, response }: HttpContext): Promise<void> {
        
        const query = new GetJobPostingDetailsQuery(request.param('uuid'));

        await validator.validate(query);

        const jobPosting = await this.handler.handle(query);

        return response
            .status(200)
            .send(jobPosting);
    }
}