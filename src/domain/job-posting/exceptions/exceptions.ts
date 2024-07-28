
export class JobPostingMustBePublishedForArchiving extends Error {
    constructor() {
        super('Job posting must be published to be archived.');
    }
}

export class JobPostingAlreadyArchived extends Error {
    constructor() {
        super('Job posting is already archived.');
    }
}

export class JobPostingAlreadyPublished extends Error {
    constructor() {
        super('Job posting is already published.');
    }
}