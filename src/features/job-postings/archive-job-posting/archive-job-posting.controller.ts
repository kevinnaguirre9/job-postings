import { ArchiveJobPostingHandler } from "./archive-job-posting.handler.js";
import type { HttpContext } from '@adonisjs/core/http'
import { inject } from '@adonisjs/core';
import { ArchiveJobPostingCommand, archiveJobPostingCommandValidator as validator } from './archive-job-posting.command.js';

@inject()
export default class ArchiveJobPostingController {
    
    constructor(private readonly handler: ArchiveJobPostingHandler) {}

    async handle({ request, response }: HttpContext): Promise<void> {
        const command = new ArchiveJobPostingCommand(request.param('uuid'));

        await validator.validate(command);

        await this.handler.handle(command);

        return response
            .status(200)
            .send({'message': 'Job posting archived successfully'});
    }
}