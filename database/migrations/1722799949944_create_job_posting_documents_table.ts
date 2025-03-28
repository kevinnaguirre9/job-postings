import { JobPostingDocumentType } from '#domain/job-posting/document-type';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class extends BaseSchema {
  protected tableName = 'job_posting_documents';

  async up() {
    this.schema.createTableIfNotExists(this.tableName, (table) => {
      table.increments('id');

      table.integer('job_posting_id').unsigned().references('job_postings.id');

      table.enum('document_type', Object.values(JobPostingDocumentType)).notNullable();

      table.json('file_metadata').notNullable();

      table.timestamp('created_at');

      table.unique(['job_posting_id', 'document_type']);
    })
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}