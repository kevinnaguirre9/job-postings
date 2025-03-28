import { DomainEvent } from "./domain-event.js";

export class JobPostingCreated implements DomainEvent {

    constructor(
        public readonly jobPostingId: string,
    ) {}
}