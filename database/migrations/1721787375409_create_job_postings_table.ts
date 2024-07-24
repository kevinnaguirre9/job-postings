import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'job_postings'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id');

      table.uuid('uuid').unique().notNullable();
      

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}