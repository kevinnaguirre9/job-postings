import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'candidates'

  async up() {
    this.schema.createTableIfNotExists(this.tableName, (table) => {
      table.increments('id');

      table.uuid('uuid').notNullable();
      table.string('first_name').notNullable();
      table.string('last_name').notNullable();
      table.smallint('age').notNullable();
      table.string('residence_country').notNullable();

      table.timestamp('created_at');
      table.timestamp('updated_at');
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}