import vine from "@vinejs/vine";

export class GetJobPostingDetailsQuery {
    
    constructor(public readonly jobPostingId: string) {}
}

export const getJobPostingDetailsQueryValidator = vine.compile(
    vine.object({jobPostingId: vine.string().uuid()}),
);