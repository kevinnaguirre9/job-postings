import { HttpContext, ResponseStatus } from "@adonisjs/core/http";
import { GetJobPostingDetailsHandler } from "./get-job-posting-details.handler.js";
import { GetJobPostingDetailsQuery, getJobPostingDetailsQueryValidator as validator } from "./get-job-posting-details.query.js";
import { inject } from "@adonisjs/core";
import { ResourceManager } from "#infrastructure/http/resource-manager";
import { JobPosting } from "#domain/job-posting/job-posting";
import { JobPostingTransformer } from "#infrastructure/http/transformers/job-posting-transformer";

@inject()
export default class GetJobPostingDetailsController {
    
    constructor(
        private readonly handler: GetJobPostingDetailsHandler,
        private resourceManager: ResourceManager,
    ) {}

    async handle({ request, response }: HttpContext): Promise<void> {
        
        const query = new GetJobPostingDetailsQuery(request.param('uuid'));

        await validator.validate(query);

        const jobPosting = await this.handler.handle(query);

        const resource = this.resourceManager.item<JobPosting>(jobPosting, new JobPostingTransformer());

        return response
            .status(ResponseStatus.Ok)
            .send(resource);
    }
}