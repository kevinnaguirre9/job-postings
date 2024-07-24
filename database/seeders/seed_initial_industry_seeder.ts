import { Industry } from '#domain/industry/industry';
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const industries = [
      "Aerospace & Defense",
      "Education",
      "Financial Services",
      "Government & Public Administration",
      "Healthcare",
      "Human Resources & Staffing",
      "Information Technology",
      "Insurance",
      "Management & Consulting",
      "Manufacturing",
      "Media & Communication",
      "Pharmaceutical & Biotechnology"
  ];
    await Industry.createMany(
      industries.map((name) => ({ name }))
    );
  }
}