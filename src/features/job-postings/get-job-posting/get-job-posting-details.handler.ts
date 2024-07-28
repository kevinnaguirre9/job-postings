import { JobPosting } from "#domain/job-posting/job-posting";
import { GetJobPostingDetailsQuery } from "./get-job-posting-details.query.js";

export class GetJobPostingDetailsHandler {

    async handle(query: GetJobPostingDetailsQuery): Promise<JobPosting> {
        
        return await JobPosting.findByOrFail('uuid', query.jobPostingId);
    }
}