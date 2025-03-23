import { DomainEvent } from "./domain-event.js";

export class JobPostingArchived implements DomainEvent {

    constructor(
        public readonly jobPostingId: string,
    ) {}
}