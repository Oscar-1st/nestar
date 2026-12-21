import { Module } from '@nestjs/common';
import { LikeService } from './like.service.js';

@Module({
  providers: [ LikeService]
})
export class LikeModule {}
