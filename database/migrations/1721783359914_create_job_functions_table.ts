import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'job_functions'

  async up() {
    this.schema.createTableIfNotExists(this.tableName, (table) => {
      table.increments('id');

      table.string('name', 100).notNullable();
      table.text('description').nullable();

      table.timestamp('created_at');
      table.timestamp('updated_at');
    })
  }

  async down() {
    this.schema.dropTable(this.tableName);
  }
}