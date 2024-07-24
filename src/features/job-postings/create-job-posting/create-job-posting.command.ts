import { Location } from '#domain/job-posting/location';
import { WorkType } from '#domain/job-posting/work-type';
import vine from '@vinejs/vine';

export class CreateJobPostingCommand {
    constructor(
        public readonly uuid: string,
        public readonly title: string,
        public readonly description: string,
        public readonly companyId: string,
        public readonly location: Location,
        public readonly jobTypeId: number,
        public readonly workType: string,
        public readonly salaryRange: { min_salary: number, max_salary: number, currency: string },
        public readonly seniorityLevel: string,
        public readonly jobFunctionId: number,
        public readonly industryId: number,
    ) {}
}

export const createJobPostingCommandValidator = vine.compile(
    vine.object({ 
        uuid: vine.string().uuid(),
        title: vine.string(),
        description: vine.string(),
        companyId: vine.string().uuid(),
        location: vine.object({
            country_iso_code: vine.string(),
            state_iso_code: vine.string(),
            city: vine.string(),
        }),
        jobTypeId: vine.number(),
        workType: vine.string().in(Object.values(WorkType)),
        salaryRange: vine.object({
            min_salary: vine.number(),
            max_salary: vine.number(),
            currency: vine.string(),
        }),
        seniorityLevel: vine.string(),
        jobFunctionId: vine.number(),
        industryId: vine.number(),
    })
);