import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import * as mongoose from 'mongoose';
import { shapeIntoMongoObjectId } from '../../libs/config.js';
import { CommentInput, CommentsInquiry } from '../../libs/dto/comment/comment.input.js';
import { Comment, Comments } from '../../libs/dto/comment/comment.js';
import { CommentUpdate } from '../../libs/dto/comment/comment.update.js';
import { MemberType } from '../../libs/enums/member.enum.js';
import { AuthMember } from '../auth/decorators/authMember.decorator.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { WithoutGuard } from '../auth/guards/without.guard.js';
import { CommentService } from './comments.service.js';


@Resolver()
export class CommentResolver {
	constructor(private readonly commentService: CommentService) {}

}