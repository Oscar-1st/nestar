import { Module } from '@nestjs/common';
import { FollowService } from './follow.service.js';
import { FollowResolver } from './follow.resolver.js';
import { AuthModule } from '../auth/auth.module.js';
import FollowSchema from '../../schemas/Follow.model.js';
import { MongooseModule } from '@nestjs/mongoose';
import { MemberModule } from '../member/member.module.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: 'Follow', schema: FollowSchema }]), AuthModule,MemberModule],
  providers: [FollowService, FollowResolver],
  exports: [FollowService]
})
export class FollowModule {}
