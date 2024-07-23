import { CreateJobPostCommand } from "./create-job-post.command.js";

export class CreateJobPostHandler {

    public async handle(command: CreateJobPostCommand): Promise<void> {
        console.log('Job post created successfully');
        console.log(command);
    }
}