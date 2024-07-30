import { Operation } from "#infrastructure/http/transformers/operation";

export abstract class Transformer<T> {

    abstract transform(model: T): any;

    abstract getLinks(model: T): Array<Operation>;
}