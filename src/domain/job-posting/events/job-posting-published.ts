import { DomainEvent } from "./domain-event.js";

export class JobPostingPublished implements DomainEvent {

    constructor(
        public readonly jobPostingId: string,
    ) {}
}