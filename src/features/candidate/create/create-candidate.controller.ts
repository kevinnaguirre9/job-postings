import type { HttpContext } from '@adonisjs/core/http'
import { inject } from '@adonisjs/core';
import { CreateCandidateCommand } from '#domain/candidate/create-candidate.command';
import { CreateCandidateHandler } from './create-candidate.handler.js';

@inject()   
export default class CreateCandidateController {

    public constructor(private handler: CreateCandidateHandler) {}
    
    async handle({ request, response }: HttpContext) {

        const command = new CreateCandidateCommand(
            request.input('uuid'),
            request.input('first_name'),
            request.input('last_name'),
            request.input('age'),
            request.input('residence_country'),

        );

        await this.handler.handle(command);

        return response
            .status(201)
            .send({'message': 'Candidate created successfully'});
    }
}