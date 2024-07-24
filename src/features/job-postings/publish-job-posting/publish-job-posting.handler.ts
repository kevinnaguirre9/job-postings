import { JobPosting } from "#domain/job-posting/job-posting";
import db from '@adonisjs/lucid/services/db';
import { PublishJobPostingCommand } from "./publish-job-posting.command.js";

export class PublishJobPostingHandler {

    // constructor(
    //     //private readonly messageBus: MessageBus,
    // ) {}
    
    async handle(command: PublishJobPostingCommand): Promise<void> {

        console.log(command);

        await db.transaction(async (trx) => {
            
            const jobPosting = await JobPosting.findByOrFail('uuid', command.jobPostingId);

            console.log(jobPosting);
    
            jobPosting.publish();

            jobPosting.useTransaction(trx);
    
            await jobPosting.save();

            //await this.messageBus.publish(jobPosting.events);
        });
    }
}