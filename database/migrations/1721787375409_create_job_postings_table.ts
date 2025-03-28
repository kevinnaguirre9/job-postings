import { JobPostingStatus } from '#domain/job-posting/job-posting-status';
import { SeniorityLevel } from '#domain/job-posting/seniority-level';
import { WorkType } from '#domain/job-posting/work-type';
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'job_postings'

  async up() {
    this.schema.createTableIfNotExists(this.tableName, (table) => {
      table.increments('id');

      table.uuid('uuid').unique().notNullable();

      table.string('title').notNullable();

      table.text('description').notNullable();

      table.uuid('company_id').notNullable();

      table.json('location').notNullable();

      table.enum('status', Object.values(JobPostingStatus)).notNullable();

      table.integer('job_type_id').unsigned().references('job_types.id');

      table.enum('work_type', Object.values(WorkType)).notNullable();

      table.json('salary_range').notNullable();

      table.enum('seniority_level', Object.values(SeniorityLevel)).notNullable();

      table.integer('job_function_id').unsigned().references('job_functions.id');
      
      table.integer('industry_id').unsigned().references('industries.id');

      table.timestamp('published_at').nullable();

      table.timestamp('archived_at').nullable();

      table.timestamp('created_at');
      table.timestamp('updated_at');
    })
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}