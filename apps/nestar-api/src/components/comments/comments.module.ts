import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import CommentSchema from '../../schemas/Comment.model.js';
import { AuthModule } from '../auth/auth.module.js';
import { BoardArticleModule } from '../board-article/board-article.module.js';
import { MemberModule } from '../member/member.module.js';
import { PropertyModule } from '../property/property.module.js';
import { CommentResolver } from './comments.resolver.js';
import { CommentService } from './comments.service.js';

@Module({
	imports: [
		MongooseModule.forFeature([
			{
				name: 'Comment',
				schema: CommentSchema,
			},
		]),
		AuthModule,
		MemberModule,
		PropertyModule,
		BoardArticleModule,
	],
	providers: [CommentResolver, CommentService],
})
export class CommentModule {}