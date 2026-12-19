import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, ObjectId } from 'mongoose';
import { lookupMember } from '../../libs/config.js';
import { CommentInput, CommentsInquiry } from '../../libs/dto/comment/comment.input.js';
import { Comment, Comments } from '../../libs/dto/comment/comment.js';
import { CommentUpdate } from '../../libs/dto/comment/comment.update.js';
import { CommentGroup, CommentStatus } from '../../libs/enums/comment.enum.js';
import { Direction, Message } from '../../libs/enums/common.enum.js';
import { BoardArticleService } from '../board-article/board-article.service.js';
import { MemberService } from '../member/member.service.js';
import { PropertyService } from '../property/property.service.js';
import { T } from '../../libs/types/commons.js';

@Injectable()
export class CommentService {
	constructor(
		@InjectModel('Comment') private readonly commentModel: Model<Comment>,
		private readonly memberService: MemberService,
		private readonly propertyService: PropertyService,
		private readonly boardArticleService: BoardArticleService,
	) {}

	
}