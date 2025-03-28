import { Candidate } from "#domain/candidate/candidate";
import { CreateCandidateCommand } from "#domain/candidate/create-candidate.command";
import db from "@adonisjs/lucid/services/db";

export class CreateCandidateHandler {

    async handle(command: CreateCandidateCommand): Promise<void> {

        await db.transaction(async (trx) => {

            const candidate = await Candidate.createNew(command);

            candidate.useTransaction(trx);

            await candidate.save();
            
        });
    }
}