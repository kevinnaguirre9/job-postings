import type { HttpContext } from '@adonisjs/core/http'
import { inject } from '@adonisjs/core';
import { AttachJobPostingDocumentHandler } from './attach-job-posting-document.handler.js';
import { AttachJobPostingDocumentCommand, attachJobPostingDocumentCommandValidator as validator } from './attach-job-posting-document.command.js';
import vine from '@vinejs/vine';
import app from '@adonisjs/core/services/app';

@inject()
export default class AttachJobPostingDocumentController {

    constructor(private handler: AttachJobPostingDocumentHandler) {}

    async handle({ request, response }: HttpContext): Promise<void> {

        const { job_posting_document } = await request.validateUsing(
            updateAvatarValidator
        );

        await job_posting_document.move(app.makePath('storage/job-postings-documents'), {
            name: `${request.param('uuid')}-${request.input('document_type')}.${job_posting_document.extname}`
        });
        
        const command = new AttachJobPostingDocumentCommand(
            request.param('uuid'),
            request.input('document_type'),
            {
                originalName: job_posting_document.clientName,
                fileName: job_posting_document.fileName as string,
                mimetype: job_posting_document.type as string,
                extension: job_posting_document.extname as string,
                path: job_posting_document.filePath as string,
            }
        );

        await validator.validate(command);

        await this.handler.handle(command);

        return response
            .status(200)
            .send({'message': 'Job posting document attached successfully'});
    }
}

export const updateAvatarValidator = vine.compile(
    vine.object({
        job_posting_document: vine.file({
            size: '2mb',
            extnames: ['jpg', 'png', 'pdf', 'docx', 'doc'],
        })
    })
  )