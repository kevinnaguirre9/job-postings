import { JobPostingDocumentType } from "#domain/job-posting/document-type";
import vine from "@vinejs/vine";

export class AttachJobPostingDocumentCommand {
    constructor(
        public readonly jobPostingId: string,
        public readonly documentType: string,
        public readonly fileMetadata: {
            originalName: string;
            fileName: string;
            mimetype: string;
            extension: string;
            path: string;
        },
    ) {}
}

export const attachJobPostingDocumentCommandValidator = vine.compile(
    vine.object({
        jobPostingId: vine.string().uuid(),
        documentType: vine.string().in(Object.values(JobPostingDocumentType)),
        fileMetadata: vine.object({
            originalName: vine.string(),
            fileName: vine.string(),
            mimetype: vine.string(),
            extension: vine.string(),
            path: vine.string(),
        })
    })
);

