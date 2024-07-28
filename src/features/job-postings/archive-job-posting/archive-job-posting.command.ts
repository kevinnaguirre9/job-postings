import vine from "@vinejs/vine";

export class ArchiveJobPostingCommand {
  constructor(
    public readonly jobPostingId: string,
  ) {}
}

export const archiveJobPostingCommandValidator = vine.compile(
    vine.object({jobPostingId: vine.string().uuid()}),
);