import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Follower, Following } from '../../libs/dto/follow/follow.js';
import { MemberService } from '../member/member.service.js';

@Injectable()
export class FollowService {
  constructor(
      @InjectModel('Member') private readonly memberModel: Model<Follower | Following>,
      private readonly memberService: MemberService,
    ) {}
}
