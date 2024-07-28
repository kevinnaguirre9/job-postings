import { JobPosting } from "#domain/job-posting/job-posting";
import db from '@adonisjs/lucid/services/db';
import { PublishJobPostingCommand } from "./publish-job-posting.command.js";

export class PublishJobPostingHandler {

    // constructor(
    //     //private readonly messageBus: MessageBus,
    // ) {}
    
    async handle(command: PublishJobPostingCommand): Promise<void> {

        await db.transaction(async (trx) => {
            
            const jobPosting = await JobPosting.findByOrFail('uuid', command.jobPostingId);
    
            jobPosting.publish();

            jobPosting.useTransaction(trx);
    
            await jobPosting.save();

            //await this.messageBus.publish(jobPosting.events);
        });
    }
}