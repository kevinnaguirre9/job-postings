import { CreateJobPostingCommand } from "./create-job-posting.command.js";

export class CreateJobPostHandler {

    public async handle(command: CreateJobPostingCommand): Promise<void> {
        console.log('Job post created successfully');
        console.log(command);
    }
}