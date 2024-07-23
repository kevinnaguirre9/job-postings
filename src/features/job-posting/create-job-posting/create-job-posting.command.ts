import vine from '@vinejs/vine';

export class CreateJobPostingCommand {
    constructor(
        public readonly uuid: string,
    ) {}
}

export const createJobPostingCommandValidator = vine.compile(
    vine.object({ 
        uuid: vine.string().uuid(),
    })
);