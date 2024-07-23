import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { JobType } from '#domain/job-type/job-type'

export default class SeedInitialJobTypes extends BaseSeeder {
  
  async run() {
    await JobType.createMany([
      {
        name: 'Full-time',
      },
      {
        name: 'Contract',
      },
      {
        name: 'Permanent',
      },
      {
        name: 'Part-time',
      },
      {
        name: 'Temporary',
      }
    ])
  }
}