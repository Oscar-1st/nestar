import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { BoardArticleService } from './board-article.service.js';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { BoardArticle, BoardArticles } from '../../libs/dto/board-article/board-article.js';
import {
	AllBoardArticlesInquiry,
	BoardArticleInput,
	BoardArticlesInquiry,
} from '../../libs/dto/board-article/board-article.input.js';
import { AuthMember } from '../auth/decorators/authMember.decorator.js';
import type { ObjectId } from 'mongoose';
import { WithoutGuard } from '../auth/guards/without.guard.js';
import { shapeIntoMongoObjectId } from '../../libs/config.js';
import { BoardArticleUpdate } from '../../libs/dto/board-article/board-article.update.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { MemberType } from '../../libs/enums/member.enum.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Resolver()
export class BoardArticleResolver {
	constructor(private readonly boardArticleService: BoardArticleService) {}

	@UseGuards(AuthGuard)
	@Mutation(() => BoardArticle)
	public async createBoardArticle(
		@Args('input') input: BoardArticleInput,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<BoardArticle> {
		console.log(' Mutation: createBoardArticle ');
		return await this.boardArticleService.createBoardArticle(memberId, input);
	}

	@UseGuards(WithoutGuard)
	@Query(() => BoardArticle)
	public async getBoardArticle(
		@Args('articleId') input: String,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<BoardArticle> {
		console.log(' Query: getBoardArticle ');
		const articleId = shapeIntoMongoObjectId(input);
		return await this.boardArticleService.getBoardArticle(memberId, articleId);
	}

	@UseGuards(AuthGuard)
	@Mutation(() => BoardArticle)
	public async updateBoardArticle(
		@Args('input') input: BoardArticleUpdate,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<BoardArticle> {
		console.log(' Mutation: updateBoardArticle ');
		input._id = shapeIntoMongoObjectId(input._id);
		return await this.boardArticleService.updateBoardArticle(memberId, input);
	}

	@UseGuards(WithoutGuard)
	@Query(() => BoardArticles)
	public async getBoardArticles(
		@Args('input') input: BoardArticlesInquiry,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<BoardArticles> {
		console.log(' Query: getBoardArticles ');
		return await this.boardArticleService.getBoardArticles(memberId, input);
	}


			@UseGuards(AuthGuard)
			@Mutation(() => BoardArticle)
			public async likeTargetArticle(
				@Args('articleId') input: string,
				@AuthMember('_id') memberId: ObjectId
			): Promise<BoardArticle>{
				console.log('Mutation likeTargetArticle');
				const likeRefID =shapeIntoMongoObjectId(input);
				return await this.boardArticleService.likeTargetArticle(memberId, likeRefID)
			}

	/*ADMIN*/
	@Roles(MemberType.ADMIN)
	@UseGuards(RolesGuard)
	@Query(() => BoardArticles)
	public async getBoardArticlesByAdmin(
		@Args('input') input: AllBoardArticlesInquiry,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<BoardArticles> {
		console.log(' Query: getBoardArticlesByAdmin ');
		return await this.boardArticleService.getBoardArticlesByAdmin(memberId, input);
	}

	@Roles(MemberType.ADMIN)
	@UseGuards(RolesGuard)
	@Mutation(() => BoardArticle)
	public async updateBoardArticleByAdmin(
		@Args('input') input: BoardArticleUpdate,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<BoardArticle> {
		console.log(' Mutation: updateBoardArticleByAdmin ');
		input._id = shapeIntoMongoObjectId(input._id);
		return await this.boardArticleService.updateBoardArticleByAdmin(input);
	}

	@Roles(MemberType.ADMIN)
	@UseGuards(RolesGuard)
	@Mutation(() => BoardArticle)
	public async removeBoardArticleByAdmin(
		@Args('articleID') input: string,
		@AuthMember('_id') memberId: ObjectId,
	): Promise<BoardArticle> {
		console.log(' Mutation: removeBoardArticleByAdmin ');
		const articleID = shapeIntoMongoObjectId(input);
		return await this.boardArticleService.removeBoardArticleByAdmin(articleID);
	}
}
