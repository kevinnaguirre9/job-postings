import { JobPosting } from "#domain/job-posting/job-posting";
import { SalaryRange } from "#domain/job-posting/salary-range";
import { SeniorityLevel } from "#domain/job-posting/seniority-level";
import { WorkType } from "#domain/job-posting/work-type";
import { CreateJobPostingCommand } from "./create-job-posting.command.js";
import db from '@adonisjs/lucid/services/db';

export class CreateJobPostHandler {

    public async handle(command: CreateJobPostingCommand): Promise<void> {

        await db.transaction(async (trx) => {
            
            const jobPosting = JobPosting.createNew({
                uuid: command.uuid,
                title: command.title,
                description: command.description,
                companyId: command.companyId,
                location: command.location,
                jobTypeId: command.jobTypeId,
                workType: WorkType[command.workType as keyof typeof WorkType],
                salaryRange: SalaryRange.fromPrimitives(command.salaryRange),
                seniorityLevel: SeniorityLevel[command.seniorityLevel as keyof typeof SeniorityLevel],
                jobFunctionId: command.jobFunctionId,
                industryId: command.industryId,
            });

            jobPosting.useTransaction(trx);
            
            await jobPosting.save();

            //await this.messageBus.publish(jobPosting.events);
        });
    }
}