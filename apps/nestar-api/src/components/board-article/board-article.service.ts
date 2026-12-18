import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { MemberService } from '../member/member.service.js';
import { ViewService } from '../view/view.service.js';
import { Model } from 'mongoose';
import { BoardArticle } from '../../libs/dto/board-article/board-article.js';
import { AuthService } from '../auth/auth.service.js';

@Injectable()
export class BoardArticleService {
  constructor(
      @InjectModel('BoardArticle') private readonly boardArticleModel: Model<BoardArticle>,
      private memberService: MemberService,
      private readonly viewService: ViewService,
      private readonly authService: AuthService,
    ) {}
}
