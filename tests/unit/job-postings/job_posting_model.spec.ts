import { JobPostingCreated } from '#domain/job-posting/events/job-posting-created';
import { JobPostingPublished } from '#domain/job-posting/events/job-posting-published';
import { JobPosting } from '#domain/job-posting/job-posting';
import { JobPostingStatus } from '#domain/job-posting/job-posting-status';
import { SalaryRange } from '#domain/job-posting/salary-range';
import { SeniorityLevel } from '#domain/job-posting/seniority-level';
import { WorkType } from '#domain/job-posting/work-type';
import { test } from '@japa/runner'
import { DateTime } from 'luxon';

test.group('Job postings job posting model', () => {
  let jobPosting: JobPosting;

  test('Job posting status must be DRAFT after creation', async ({ assert }) => {
      jobPosting = JobPosting.createNew({
          uuid: '1234-5678',
          title: 'Software Engineer',
          description: 'Develop and maintain software applications.',
          companyId: 'company-001',
          location: { city: 'New York', countryIsoCode: 'US', stateIsoCode: 'US-NY' },
          jobTypeId: 1,
          workType: WorkType.ONSITE,
          salaryRange: SalaryRange.fromPrimitives({ min_salary: 50000, max_salary: 100000, currency: 'USD' }),
          seniorityLevel: SeniorityLevel.EXECUTIVE,
          jobFunctionId: 2,
          industryId: 3
      });
      assert.equal(jobPosting.status, JobPostingStatus.DRAFT);
  });

  test('Job posting should raise JobPostingCreated event after creation', async ({ assert }) => {
      const events = jobPosting.getEvents();
      assert.lengthOf(events, 1);
      assert.instanceOf(events[0], JobPostingCreated);
      assert.equal(events[0].jobPostingId, '1234-5678');
  });

  test('Job posting should be published correctly', async ({ assert }) => {
      jobPosting.publish();
      assert.equal(jobPosting.status, JobPostingStatus.PUBLISHED);
      assert.isTrue(DateTime.isDateTime(jobPosting.publishedAt));


      const events = jobPosting.getEvents();
      assert.lengthOf(events, 1);
      assert.instanceOf(events[0], JobPostingPublished);
  });

  test('Job posting should correctly identify if it is archived', async ({ assert }) => {
      assert.isFalse(jobPosting.isArchived());
      jobPosting.archive();
      assert.isTrue(jobPosting.isArchived());
  });
});