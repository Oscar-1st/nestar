import { Module } from '@nestjs/common';
import { MemberModule } from './member/member.module.js';
import { PropertyModule } from './property/property.module.js';
import { AuthModule } from './auth/auth.module.js';
import { CommentModule } from './comment/comment.module.js';
import { LikeModule } from './like/like.module.js';
import { ViewModule } from './view/view.module.js';
import { FollowModule } from './follow/follow.module.js';
import { BoardArticleModule } from './board-article/board-article.module.js';
import { CommentsResolver } from './comments/comments.resolver';
import { CommentsService } from './comments/comments.service';

@Module({
	imports: [
		MemberModule,
		AuthModule,
		PropertyModule,
		BoardArticleModule,
		LikeModule,
		ViewModule,
		CommentModule,
		FollowModule,
	],
	providers: [CommentsResolver, CommentsService],
})
export class ComponentsModule {}
