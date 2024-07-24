import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
import { JobPostingStatus } from './job-posting-status.js';
import { SalaryAmount, SalaryRange } from './salary-range.js';
import { SeniorityLevel } from './seniority-level.js';
import type { Location } from './location.js';
import { WorkType } from './work-type.js';
import { JobPostingCreated } from './events/job-posting-created.js';

export class JobPosting extends BaseModel {

    events: Array<object> = [];

    @column({ isPrimary: true })
    declare id: number;

    @column()
    declare uuid: string;

    @column()
    declare title: string;

    @column()
    declare description: string;

    @column()
    declare companyId: string;

    @column()
    declare location: Location;

    @column()
    declare status: JobPostingStatus;

    @column()
    declare jobTypeId: number;

    @column({
        consume: (value: string) => WorkType[value as keyof typeof WorkType],
    })
    declare workType: WorkType;

    @column({
        serializeAs: null,
        consume: (value: string): SalaryRange => {
            const parsedValue = JSON.parse(value);
            return SalaryRange.fromPrimitives(parsedValue);
        },
        prepare: (value: SalaryRange) => value.toPrimitives()
    })
    declare salaryRange: SalaryRange;

    @column({
        serializeAs: null,
        consume: (value: string) => SeniorityLevel[value as keyof typeof SeniorityLevel],
    })
    declare seniorityLevel: SeniorityLevel;

    @column()
    declare jobFunctionId: number;

    @column()
    declare industryId: number;

    @column.dateTime()
    declare postedAt: DateTime | null;

    @column.dateTime()
    declare archivedAt: DateTime | null;

    @column.dateTime({ autoCreate: true })
    declare createdAt: DateTime;

    @column.dateTime({ autoCreate: true, autoUpdate: true })
    declare updatedAt: DateTime;

    public static createNew(
        uuid: string,
        title: string,
        description: string,
        companyId: string,
        location: Location,
        jobTypeId: number,
        workType: WorkType,
        salaryRange: SalaryRange,
        seniorityLevel: SeniorityLevel,
        jobFunctionId: number,
        industryId: number,
    ): JobPosting {
        const jobPosting = new JobPosting();
        
        jobPosting.fill({
            uuid,
            title,
            description,
            companyId,
            location,
            status: JobPostingStatus.DRAFT,
            jobTypeId,
            workType,
            salaryRange,
            seniorityLevel,
            jobFunctionId,
            industryId,
        });

        jobPosting.events.push(new JobPostingCreated());

        return jobPosting;
    }

    getEvents() {
        const events = this.events;
        this.events = [];
        return events;
    }


}