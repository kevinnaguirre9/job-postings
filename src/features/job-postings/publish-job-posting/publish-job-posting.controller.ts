import { HttpContext } from "@adonisjs/core/http";
import { PublishJobPostingCommand, publishJobPostingCommandValidator as validator } from "./publish-job-posting.command.js";
import { PublishJobPostingHandler } from "./publish-job-posting.handler.js";
import { inject } from "@adonisjs/core";

@inject()
export default class PublishJobPostingController {

    public constructor(private handler: PublishJobPostingHandler) {}

    async handle({ request, response }: HttpContext) {
        
        const command = new PublishJobPostingCommand(request.param('uuid'));

        await validator.validate(command);

        await this.handler.handle(command);

        return response
            .status(201)
            .send({message: 'Job post published successfully'});
    }
}