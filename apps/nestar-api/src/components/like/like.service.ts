import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Like } from '../../libs/dto/like/like.js';

@Injectable()
export class LikeService {
    constructor(
      @InjectModel('Like') private readonly likeModel: Model<Like>,
    ) {}

}
