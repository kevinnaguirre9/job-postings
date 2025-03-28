import { JobPosting } from "#domain/job-posting/job-posting";

export class ListJobPostingsHandler {

    async handle() {
        return await JobPosting
            .query()
            .paginate(1, 2);

        // return await JobPosting.all();
    }
}