import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm';
import { CreateCandidateCommand, createCandidateCommandValidator as validator } from './create-candidate.command.js';

export class Candidate extends BaseModel {

    @column({ isPrimary: true })
    declare id: number
    
    @column()
    declare uuid: string;

    @column()
    declare first_name: string;

    @column()
    declare last_name: string;

    @column()
    declare age: number;

    @column()
    declare residence_country: string;
    
    
    static async createNew(command: CreateCandidateCommand): Promise<Candidate> {

        await validator.validate(command);

        const candidate = new Candidate();

        candidate.fill({
            ...command
        })

        return candidate;
    }
}