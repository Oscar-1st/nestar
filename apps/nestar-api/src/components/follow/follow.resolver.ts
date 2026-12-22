import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import type { ObjectId } from 'mongoose';
import { FollowService } from './follow.service.js';
import { Follower, Followers, Followings } from '../../libs/dto/follow/follow.js';
import { FollowInquiry } from '../../libs/dto/follow/follow.input.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { WithoutGuard } from '../auth/guards/without.guard.js';
import { AuthMember } from '../auth/decorators/authMember.decorator.js';
import { shapeIntoMongoObjectId } from '../../libs/config.js';

@Resolver()
export class FollowResolver {
	constructor(private readonly followService: FollowService) {}

	@UseGuards(AuthGuard)
	@Mutation(() => Follower)
	public async subscribe(@Args('input') input: string, @AuthMember('_id') memberId: ObjectId): Promise<Follower> {
		console.log('Mutation: subscribe');
		const followingId = shapeIntoMongoObjectId(input);
		return await this.followService.subscribe(memberId, followingId);
	}

	@UseGuards(AuthGuard)
	@Mutation(() => Follower)
	public async unsubscribe(@Args('input') input: string, @AuthMember('_id') memberId: ObjectId): Promise<Follower> {
		console.log('Mutation: unsubscribe');
		const followingId = shapeIntoMongoObjectId(input);
		return await this.followService.unsubscribe(memberId, followingId);
	}

	@UseGuards(WithoutGuard)
	@Query(() => Followings)
	public async getMemberFollowings(
		@Args('input') input: FollowInquiry,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<Followings> {
		console.log('Query: getMemberFollowings');
		const { followerId } =input.search
		input.search.followerId = shapeIntoMongoObjectId(followerId)
		return await this.followService.getMemberFollowings(memberId, input);
	}

	@UseGuards(WithoutGuard)
	@Query(() => Followers)
	public async getMemberFollowers(
		@Args('input') input: FollowInquiry,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<Followers> {
		console.log('Query: getMemberFollowers');
			const { followingId } =input.search
			input.search.followingId = shapeIntoMongoObjectId(followingId)
		return await this.followService.getMemberFollowers(memberId, input);
	}
}
