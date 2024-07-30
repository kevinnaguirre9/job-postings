import { JobPosting } from "#domain/job-posting/job-posting";
import { Operation } from "#infrastructure/http/transformers/operation";
import { Transformer } from "#infrastructure/http/transformers/transformer";

export class JobPostingTransformer extends Transformer<JobPosting> {
    
    transform(model: JobPosting) {
        return {
            ...model.toJSON(),
            _links: this.getLinks(model)
        }
    }
    
    getLinks(model: JobPosting): Array<Operation> {
        const operations = [
            {
                operation_id: "self",
                uri: `/job-postings/${model.uuid}`,
                method: "GET"
            }
        ];

        if (!model.isArchived()) {
            operations.push({
                operation_id: "archiveJobPosting",
                uri: `/job-postings/${model.uuid}/archive`,
                method: "PATCH"
            });
        }

        return operations;
    }

}