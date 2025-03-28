import vine from '@vinejs/vine';

export class CreateCandidateCommand {

    constructor(
        public readonly uuid: string,
        public readonly first_name: string,
        public readonly last_name: string,
        public readonly age: number,
        public readonly residence_country: string
    ) {}
}

export const createCandidateCommandValidator = vine.compile(
    vine.object({ 
        uuid: vine.string().uuid(),
        first_name: vine.string(),
        last_name: vine.string(),
        age: vine.number(),
        residence_country: vine.string(),
    })
);