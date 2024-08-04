import type { HttpContext } from '@adonisjs/core/http'
import { inject } from '@adonisjs/core';
import { NotifyJobSeekersHandler } from '#features/job-alerts/notify-job-seekers-new-open-role/notify-job-seekers.handler';
import { NotifyJobSeekersCommand, archiveJobPostingCommandValidator as validator } from './notify-job-seekers.command.js';

@inject()
export default class NotifyJobSeekersController {

    constructor(private handler: NotifyJobSeekersHandler) {}

    async handle({ request, response }: HttpContext): Promise<void> {
        
        const command = new NotifyJobSeekersCommand(
            request.param('uuid'),
            request.input('job_seekers_emails'),
            request.input('bcc')
        );

        await validator.validate(command);

        await this.handler.handle(command);

        return response
            .status(200)
            .send({'message': 'Job seekers notified successfully'});
    }
}