import { JobFunction } from '#domain/job-function/job-function'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  
  async run() {
    const jobFunctions = [
      'Arts & Design',
      'Business',
      'Consulting',
      'Education',
      'Engineering',
      'Finance & Accounting',
      'Healthcare',
      'Human Resources',
      'Information Technology',
      'Marketing',
      'Media & Communications',
      'Operations',
      'Other',
      'Product & Project Management',
      'Research & Science',
      'Sales',
      'Skilled Labor & Manufacturing',
    ];

    await JobFunction.createMany(
      jobFunctions.map((name) => ({ name }))
    );
  }
}