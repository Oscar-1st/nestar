import { Resolver } from '@nestjs/graphql';
import { FollowService } from './follow.service.js';

@Resolver()
export class FollowResolver {
	constructor(private readonly followService: FollowService) {}
}
