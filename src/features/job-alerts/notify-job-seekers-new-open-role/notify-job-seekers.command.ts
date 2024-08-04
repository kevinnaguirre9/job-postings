import vine from "@vinejs/vine";

export class NotifyJobSeekersCommand {
    constructor(
        public readonly jobPostingId: string,
        public readonly jobSeekersEmails: Array<string>,
        public readonly bcc: Array<string>
    ) {}
}

//TODO: probably validators should be applied to requests objects
// or cli arguments, meaning that commands instance is already valid.
export const archiveJobPostingCommandValidator = vine.compile(
    vine.object({
        jobPostingId: vine.string().uuid(),
        jobSeekersEmails: vine.array(vine.string().email()),
        bcc: vine.array(vine.string().email()),
    }),
);