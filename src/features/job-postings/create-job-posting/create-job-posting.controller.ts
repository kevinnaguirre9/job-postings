import type { HttpContext } from '@adonisjs/core/http'
import { inject } from '@adonisjs/core';
import { CreateJobPostingCommand, createJobPostingCommandValidator as validator } 
    from '#features/job-postings/create-job-posting/create-job-posting.command';
import { CreateJobPostHandler } from './create-job-posting.handler.js';

@inject()   
export default class CreateJobPostController {

    public constructor(private handler: CreateJobPostHandler) {}
    
    async handle({ request, response }: HttpContext) {

        const { uuid } = request.all();

        //https://docs.adonisjs.com/guides/basics/validation#creating-validators
        // assuming that your App only uses HTTP requests:
        // const payload = request.validateUsing(validator);

        //If other adapters are used (e.g. custom CLI, event/command handlers) 
        // where you don't have access to the request object,
        // it is a better idea to create command objects 
        // and validate them separately:
        const command = new CreateJobPostingCommand(uuid);
        
        await validator.validate(command);

        await this.handler.handle(command);

        return response
            .status(201)
            .send({'message': 'Job post created successfully'});
    }
}