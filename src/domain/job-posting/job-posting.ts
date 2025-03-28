import { DateTime } from 'luxon';
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm';
import type { HasMany } from '@adonisjs/lucid/types/relations'
import { JobPostingStatus } from './job-posting-status.js';
import { SalaryRange } from './salary-range.js';
import { SeniorityLevel } from './seniority-level.js';
import type { Location } from './location.js';
import { WorkType } from './work-type.js';
import { JobPostingCreated } from './events/job-posting-created.js';
import { JobPostingPublished } from './events/job-posting-published.js';
import { JobPostingArchived } from './events/job-posting-archived.js';
import { JobPostingAlreadyArchived, JobPostingAlreadyPublished, JobPostingMustBePublishedForArchiving } from './exceptions/exceptions.js';
import { JobPostingDocument } from './job-posting-document.js';
import { DomainEvent } from './events/domain-event.js';

export class JobPosting extends BaseModel {

    events: Array<DomainEvent> = [];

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
        consume: (value: object): SalaryRange => {
            return SalaryRange.fromPrimitives(value as any);
        },
        prepare: (value: SalaryRange) => value.toPrimitives(),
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
    declare publishedAt: DateTime | null;

    @column.dateTime()
    declare archivedAt: DateTime | null;

    @column.dateTime({ autoCreate: true })
    declare createdAt: DateTime;

    @column.dateTime({ autoCreate: true, autoUpdate: true })
    declare updatedAt: DateTime;

    public static createNew(params: {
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
        }
    ): JobPosting {
        const jobPosting = new JobPosting();
        
        jobPosting.fill({
            ...params,
            status: JobPostingStatus.DRAFT,
        });

        jobPosting.events.push(
            new JobPostingCreated(jobPosting.uuid)
        );

        return jobPosting;
    }

    publish(): void {
        if (this.status === JobPostingStatus.PUBLISHED) {
            throw new JobPostingAlreadyPublished();
        }

        this.status = JobPostingStatus.PUBLISHED;
        this.publishedAt = DateTime.now();

        this.events.push(new JobPostingPublished(this.uuid));
    }

    archive(): void {
        if (this.status === JobPostingStatus.ARCHIVED) {
            throw new JobPostingAlreadyArchived();
        }

        if (this.status === JobPostingStatus.DRAFT) {
            throw new JobPostingMustBePublishedForArchiving();
        }

        this.status = JobPostingStatus.ARCHIVED;
        this.archivedAt = DateTime.now();

        this.events.push(new JobPostingArchived(this.uuid));
    }

    isArchived(): boolean {
        return this.status === JobPostingStatus.ARCHIVED;
    }

    getEvents(): Array<DomainEvent> {
        const events = this.events;
        
        this.events = [];
        
        return events;
    }

    @hasMany(() => JobPostingDocument)
    declare documents: HasMany<typeof JobPostingDocument>;
}