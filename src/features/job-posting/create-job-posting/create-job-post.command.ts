import vine from '@vinejs/vine';

export class CreateJobPostCommand {
    constructor(
        public readonly uuid: string,
    ) {}
}

export const createJobPostCommandValidator = vine.compile(
    vine.object({ 
        uuid: vine.string().uuid(),
    })
);