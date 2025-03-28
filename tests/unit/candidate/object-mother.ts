import { CreateCandidateCommand } from '#domain/candidate/create-candidate.command';
import { faker } from '@faker-js/faker';

export class CreateCandidateCommandMother {

    constructor(private readonly params: {
        uuid?: string,
        first_name?: string,
        last_name?: string,
        age?: number,
        residence_country?: string
    } = {}) {}


    public get() {
        return new CreateCandidateCommand(
            this.params.uuid || faker.string.uuid(),
            this.params.first_name || faker.person.firstName(),
            this.params.last_name || faker.person.lastName(),
            this.params.age || faker.number.int({max: 99}),
            this.params.residence_country || faker.location.countryCode('alpha-2')
        )
    }
}