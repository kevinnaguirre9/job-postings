import vine from "@vinejs/vine";

export class PublishJobPostingCommand {
  constructor(
    public readonly jobPostingId: string,
  ) {}
}

export const publishJobPostingCommandValidator = vine.compile(
    vine.object({jobPostingId: vine.string().uuid()}),
);