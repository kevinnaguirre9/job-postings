import { JobPostingDocumentType } from "#domain/job-posting/document-type";
import { JobPosting } from "#domain/job-posting/job-posting";
import { ICommandHandler } from "#features/common/message-handler";
import { AttachJobPostingDocumentCommand } from "#features/job-postings/attach-document/attach-job-posting-document.command";

export class AttachJobPostingDocumentHandler implements ICommandHandler<AttachJobPostingDocumentCommand> {
    
    async handle(command: AttachJobPostingDocumentCommand): Promise<void> {

        const jobPosting = await JobPosting.findByOrFail('uuid', command.jobPostingId);

        jobPosting.related('documents').create({
            documentType: JobPostingDocumentType[command.documentType as keyof typeof JobPostingDocumentType],
            fileMetadata: command.fileMetadata,
        });
    }
}