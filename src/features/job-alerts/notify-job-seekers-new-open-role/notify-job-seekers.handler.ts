import { JobPosting } from "#domain/job-posting/job-posting";
import { NotifyJobSeekersCommand } from "#features/job-alerts/notify-job-seekers-new-open-role/notify-job-seekers.command";
import mail from '@adonisjs/mail/services/main';

export class NotifyJobSeekersHandler {

    private jobSeekers: Array<string> = [
        'philip.mclaren@example.com',
        'john.doe@example.com',
    ];
  
    async handle(command: NotifyJobSeekersCommand) {
        
        const jobPosting = await JobPosting.findByOrFail('uuid', command.josPostingId);

        await mail.send((message) => {
            message
              .to(this.jobSeekers.join(','))
              .from('noreply@jobs.com')
              .subject('New open role and more update')
              .htmlView('new_open_role_notification', { jobPosting });
          })
    }
}