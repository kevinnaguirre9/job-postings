import { MapperRegistry } from "http-problem-details-mapper";
import * as mappers from "./mappers.js";


export class MapperRegistryFactory {

    static create(): MapperRegistry {
        //@todo: Use reflection to automatically register all mappers?
        return new MapperRegistry({useDefaultErrorMapper: false})
            .registerMapper(new mappers.JobPostingAlreadyPublishedMapper())
            .registerMapper(new mappers.JobPostingAlreadyArchivedMapper())
            .registerMapper(new mappers.JobPostingMustBePublishedForArchivingMapper())
            .registerMapper(new mappers.ValidationErrorMapper());
    }
}