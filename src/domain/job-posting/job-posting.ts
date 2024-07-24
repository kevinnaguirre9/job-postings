import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'
import { JobPostingStatus } from './job-posting-status.js';
import { SalaryRange } from './salary-range.js';
import { SeniorityLevel } from './seniority-level.js';
import { Location } from './location.js';

export class JobPosting extends BaseModel {

    @column({ isPrimary: true })
    declare id: number;

    @column()
    declare uuid: string;

    @column()
    declare title: string;

    @column()
    declare description: string | null;

    @column()
    declare companyId: number;

    @column()
    declare location: Location;

    @column()
    declare status: JobPostingStatus;

    @column()
    declare jobTypeId: number;

    @column()
    declare workTypeId: number;

    @column({
        serializeAs: null,
        consume: (value: string) => new SalaryRange(JSON.parse(value)),
        prepare: (value: SalaryRange) => JSON.stringify(value)
    })
    declare salaryRange: SalaryRange;

    @column({
        serializeAs: null,
        consume: (value: string) => SeniorityLevel[value as keyof typeof SeniorityLevel],
        prepare: (value: SeniorityLevel) => SeniorityLevel[value]
    })
    declare seniority: SeniorityLevel;

    @column()
    declare jobFunctionId: number;

    @column()
    declare industryId: number;

    @column.dateTime()
    declare postedAt: DateTime;

    @column.dateTime()
    declare archivedAt: DateTime | null;

    @column.dateTime({ autoCreate: true })
    declare createdAt: DateTime;

    @column.dateTime({ autoCreate: true, autoUpdate: true })
    declare updatedAt: DateTime;
}