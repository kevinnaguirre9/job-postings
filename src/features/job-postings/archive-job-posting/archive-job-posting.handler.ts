import { JobPosting } from "#domain/job-posting/job-posting";
import db from "@adonisjs/lucid/services/db";
import { ArchiveJobPostingCommand } from "./archive-job-posting.command.js";

export class ArchiveJobPostingHandler {
    
    async handle(command: ArchiveJobPostingCommand): Promise<void> {
        
        await db.transaction(async (trx) => {
            
            const jobPosting = await JobPosting.findByOrFail('uuid', command.jobPostingId);

            jobPosting.archive();

            jobPosting.useTransaction(trx);

            await jobPosting.save();

            //await this.messageBus.publish(jobPosting.events);
        });
    }
}