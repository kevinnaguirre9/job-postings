import type { HttpContext } from '@adonisjs/core/http'
import { inject } from '@adonisjs/core';
import { CreateJobPostingCommand, createJobPostingCommandValidator as validator } 
    from '#features/job-postings/create-job-posting/create-job-posting.command';
import { CreateJobPostHandler } from './create-job-posting.handler.js';
import { Location } from '#domain/job-posting/location';

@inject()   
export default class CreateJobPostController {

    public constructor(private handler: CreateJobPostHandler) {}
    
    async handle({ request, response }: HttpContext) {

        //https://docs.adonisjs.com/guides/basics/validation#creating-validators
        // assuming that your App only uses HTTP requests:
        // const payload = request.validateUsing(validator);

        //If other adapters are used (e.g. custom CLI, event/command handlers) 
        // where you don't have access to the request object,
        // it is a better idea to create command objects 
        // and validate them separately:

        const location: Location = request.input('location');
        const salaryRangeDetails: { 
            min_salary: number, max_salary: number, currency: string 
        } = request.input('salary_range');
        
        const command = new CreateJobPostingCommand(
            request.input('uuid'),
            request.input('title'),
            request.input('description'),
            request.input('company_id'),
            location,
            request.input('job_type_id'),
            request.input('work_type'),
            salaryRangeDetails,
            request.input('seniority_level'),
            request.input('job_function_id'),
            request.input('industry_id'),
        );
        
        awcandidatesait validator.validate(command);

        await this.handler.handle(command);

        return response
            .status(201)
            .send({'message': 'Job post created successfully'});
    }
}