import { JobPosting } from "#domain/job-posting/job-posting";
import { NotifyJobSeekersCommand } from "#features/job-alerts/notify-job-seekers-new-open-role/notify-job-seekers.command";
import mail from '@adonisjs/mail/services/main';

export class NotifyJobSeekersHandler {
 
    async handle(command: NotifyJobSeekersCommand) {
        
        const jobPosting = await JobPosting.findByOrFail('uuid', command.jobPostingId);

        console.log(command);

        await mail.send((message) => {
            message
              .to(command.jobSeekersEmails.join(','))
              .bcc(command.bcc)
              .subject('New open role and more update')
              .htmlView('new_open_role_notification', { jobPosting });
          })
    }
}