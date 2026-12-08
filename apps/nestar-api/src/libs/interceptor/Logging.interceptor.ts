import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { GqlContextType, GqlExecutionContext } from '@nestjs/graphql';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
	private readonly logger: Logger = new Logger();

	intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		const recordTime = Date.now();
		const requestType = context.getType<GqlContextType>();

		if (requestType === 'http') {
			/*Develop if needed*/
		} else if (requestType === 'graphql') {

			/* (1) Print request*/
			const gqlContext = GqlExecutionContext.create(context);
			console.log('gqlContext:=>', gqlContext.getContext().req.body);
			this.logger.log(`${this.stringify(gqlContext.getContext().req.body)}`, 'REQUEST');

			/* (2)  Errors handling via GraphQL*/

			/* (3)  No Errors, giving response below*/
			return next.handle().pipe(
				tap((context) => {
					const reponseTime = Date.now() - recordTime;
					this.logger.log(`${this.stringify(context)} - ${reponseTime}ms \n\n`, 'RESPONSE');
				}),
			);
		}

		return next.handle();
	}

	private stringify(context: ExecutionContext): string {
		return JSON.stringify(context).slice(0, 75); // Limit the length of the logged string to avoid cluttering the logs
	}
}
