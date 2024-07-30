import { HttpContext, ResponseStatus } from "@adonisjs/core/http";
import { ListJobPostingsHandler } from "./list-job-postings.handler.js";
import { inject } from "@adonisjs/core";
import { ResourceManager } from "#infrastructure/http/resource-manager";
import { JobPosting } from "#domain/job-posting/job-posting";
import { JobPostingTransformer } from "#infrastructure/http/transformers/job-posting-transformer";

@inject()
export default class ListJobPostingsController {
  
    constructor(
        private handler: ListJobPostingsHandler,
        private resourceManager: ResourceManager,
    ) {}

  async handle({ request, response }: HttpContext): Promise<void> {
    
    const jobPostings = await this.handler.handle();

    // console.log(jobPostings.all());
    // console.log(jobPostings.toJSON());

    //@todo fetch transformer from config
    const resource = this.resourceManager.collection<JobPosting>(
        jobPostings, 
        "job_postings", 
        new JobPostingTransformer()
    );

    // console.log(resource);

    return response
        .status(ResponseStatus.Ok)
        .json(resource);
  }
}