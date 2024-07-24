import { JobPosting } from "#domain/job-posting/job-posting";
import { SalaryRange } from "#domain/job-posting/salary-range";
import { SeniorityLevel } from "#domain/job-posting/seniority-level";
import { WorkType } from "#domain/job-posting/work-type";
import { CreateJobPostingCommand } from "./create-job-posting.command.js";
import db from '@adonisjs/lucid/services/db';

export class CreateJobPostHandler {

    public async handle(command: CreateJobPostingCommand): Promise<void> {

        await db.transaction(async (trx) => {
            
            const jobPosting = JobPosting.createNew(
                command.uuid,
                command.title,
                command.description,
                command.companyId,
                command.location,
                command.jobTypeId,
                WorkType[command.workType as keyof typeof WorkType],
                SalaryRange.fromPrimitives(command.salaryRange),
                SeniorityLevel[command.seniorityLevel as keyof typeof SeniorityLevel],
                command.jobFunctionId,
                command.industryId,
            );

            jobPosting.useTransaction(trx);
            
            await jobPosting.save();

            //await this.messageBus.publish(jobPosting.events);
        });
    }
}