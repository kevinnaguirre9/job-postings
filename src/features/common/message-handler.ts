
export interface ICommandHandler<TCommand> {

    handle(command: TCommand): Promise<void>;

}

export interface IQueryHandler<TQuery, TResult> {
    
    handle(query: TQuery): Promise<TResult>;
}