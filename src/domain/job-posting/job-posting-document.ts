import { BaseModel, column } from '@adonisjs/lucid/orm';
import { DateTime } from 'luxon';
import { JobPostingDocumentType } from './document-type.js';

export class JobPostingDocument extends BaseModel {

    @column({ isPrimary: true })
    declare id: number;

    @column()
    declare jobPostingId: number;

    @column()
    declare documentType: JobPostingDocumentType;

    @column()
    declare fileMetadata: {
        originalName: string;
        fileName: string;
        mimetype: string;
        extension: string;
        path: string;
    };

    @column.dateTime({ autoCreate: true })
    declare createdAt: DateTime;
}