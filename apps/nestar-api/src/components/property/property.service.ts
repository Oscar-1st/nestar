import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { AuthService } from '../auth/auth.service.js';
import { ViewService } from '../view/view.service.js';
import { Model } from 'mongoose';

@Injectable()
export class PropertyService {
  constructor(
      @InjectModel('Property') private readonly propertyModel: Model<null>,
      private readonly authService: AuthService,
      private readonly viewService: ViewService,
    ) {}
}
