import { inject } from "@adonisjs/core";
import { HttpContext } from "@adonisjs/core/http";
// import { LucidModel } from "@adonisjs/lucid/types/model";
import { Transformer } from "#infrastructure/http/transformers/transformer";
import { SimplePaginator } from "@adonisjs/lucid/database";
import { Operation } from "#infrastructure/http/transformers/operation";

@inject()
export class ResourceManager {

    constructor(private readonly httpContext: HttpContext) {}

    collection<T>(data: T[] | SimplePaginator, resource_name: string, transformer: Transformer<T>) {

        const items = data instanceof SimplePaginator ? data.all() : data;

        console.log(items);

        let response: { _links: Array<Operation>, _embedded: object, pagination?: object } = {
            _links: [
                {
                    operation_id: "self",
                    uri: this.httpContext.request.url(true),
                    method: this.httpContext.request.method()
                }
            ],
            _embedded: {
                [resource_name]: items.map(item => transformer.transform(item))
            }
        };

        if (data instanceof SimplePaginator) {
            response["pagination"] = data.getMeta();
        }

        return response;
    }
    
    item<T>(data: T, transformer: Transformer<T>) {
        return transformer.transform(data);
    }
}