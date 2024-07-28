import { ErrorMapper, DefaultErrorMapper } from 'http-problem-details-mapper';
import { ProblemDocument, ProblemDocumentExtension } from 'http-problem-details';
import * as jobPostingExceptions from '#domain/job-posting/exceptions/exceptions';
import { errors } from '@vinejs/vine'
import { ResponseStatus } from '@adonisjs/core/http';
import router from '@adonisjs/core/services/router';

export class JobPostingAlreadyPublishedMapper extends ErrorMapper {

    constructor() {
        super(jobPostingExceptions.JobPostingAlreadyPublished);
    }
    
    mapError(error: Error): ProblemDocument {
        return new ProblemDocument({
            type: '/problems/job-posting-already-published',
            title: 'Cannot publish job posting.',
            detail: error.message,
            status: ResponseStatus.BadRequest,
            instance: router.find('job-postings.publish')?.pattern, //Not the best way to get current route.
        });
    }
}

export class JobPostingMustBePublishedForArchivingMapper extends ErrorMapper {

    constructor() {
        super(jobPostingExceptions.JobPostingMustBePublishedForArchiving);
    }
    
    mapError(error: Error): ProblemDocument {
        return new ProblemDocument({
            type: '/problems/job-posting-must-be-published-for-archiving',
            title: 'Cannot archive job posting.',
            detail: error.message,
            status: ResponseStatus.BadRequest,
            instance: router.find('job-postings.archive')?.pattern,
        });
    }
}

export class JobPostingAlreadyArchivedMapper extends ErrorMapper {

    constructor() {
        super(jobPostingExceptions.JobPostingAlreadyArchived);
    }
    
    mapError(error: Error): ProblemDocument {
        //Jus in case you want to add some extra information to the response.
        // e.g. a constant that can be used to identify the error 
        // in the client, which can be used for translations 
        // if no problem documentation url is available.
        const extension = new ProblemDocumentExtension({
            type_constant: 'job_posting_already_archived',
        });

        return new ProblemDocument({
            type: '/problems/job-posting-already-archived',
            title: 'Cannot archive job posting.',
            detail: error.message,
            status: ResponseStatus.BadRequest,
            instance: router.find('job-postings.archive')?.pattern,
        }, extension);
    }
}


export class ValidationErrorMapper extends ErrorMapper {

    constructor() {
        super(errors.E_VALIDATION_ERROR);
    }
    
    mapError(error: Error): ProblemDocument {

        const extension = new ProblemDocumentExtension({
            invalid_params: error instanceof errors.E_VALIDATION_ERROR ? error.messages : null,
        });

        return new ProblemDocument({
            type: '/problems/validation-error',
            title: 'Your request parameters did not validate.',
            detail: error.message,
            status: ResponseStatus.UnprocessableEntity,
        }, extension);
    }
}