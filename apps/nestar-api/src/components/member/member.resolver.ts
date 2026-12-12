import { Mutation, Resolver, Query, Args } from '@nestjs/graphql';
import { MemberService } from './member.service.js';
import { AgentsInquery, LoginInput, MemberInput, MembersInquery } from '../../libs/dto/member/member.input.js';
import { Member, Members } from '../../libs/dto/member/member.js';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { AuthMember } from '../auth/decorators/authMember.decorator.js';
import type { ObjectId } from 'mongoose';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { MemberType } from '../../libs/enums/member.enum.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { MemberUpdate } from '../../libs/dto/member/member.update.js';
import { shapeIntoMongoObjectId } from '../../libs/config.js';
import { WithoutGuard } from '../auth/guards/without.guard.js';

@Resolver()
export class MemberResolver {
	constructor(private readonly memberService: MemberService) {}

	@Mutation(() => Member)
	public async signup(@Args('input') input: MemberInput): Promise<Member> {
		console.log('Mutation signup');
		return await this.memberService.singup(input);
	}

	@Mutation(() => Member)
	public async login(@Args('input') input: LoginInput): Promise<Member> {
		console.log('Mutation login');
		return await this.memberService.login(input);
	}

	@UseGuards(AuthGuard)
	@Mutation(() => Member)
	public async updateMember(
		@Args('input') input: MemberUpdate,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<Member> {
		console.log('Mutation updateMember');
		delete input._id;
		return await this.memberService.updateMember(memberId, input);
	}

	@UseGuards(WithoutGuard)
	@Query(() => Member)
	public async getMember(@Args('memberId') input: string, @AuthMember('_id') memberId: ObjectId): Promise<Member> {
		console.log('Query getMember');
		const targetId = shapeIntoMongoObjectId(input);
		return await this.memberService.getMember(memberId, targetId);
	}

	@UseGuards(WithoutGuard)
	@Query(() => Members)
	public async getAgents(@Args('input') input: AgentsInquery, @AuthMember('_id') memberId: ObjectId): Promise<Members> {
		console.log('Query: getAgents');
		return await this.memberService.getAgents(memberId, input);
	}

	/* ADMIN */

	@Roles(MemberType.ADMIN)
	@UseGuards(RolesGuard)
	@Query(() => Members)
	public async getAllMembersByAdmin(@Args('input') input: MembersInquery): Promise<Members> {
		return this.memberService.getAllMembersByAdmin(input);
	}

	@Roles(MemberType.ADMIN)
	@UseGuards(RolesGuard)
	@Mutation(() => Member)
	public async updateMemberByAdmin(@Args('input') input: MemberUpdate): Promise<Member> {
		console.log('Mutation updateMember');
		return await this.memberService.updateMemberByAdmin(input);
	}
}
