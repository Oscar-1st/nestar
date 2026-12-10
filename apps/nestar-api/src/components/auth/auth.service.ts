import { Injectable } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { Member } from '../../libs/dto/member/member.js';
import { T } from '../../libs/types/commons.js';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
	constructor(private jwtService: JwtService) {}

	public async hashPassword(memberPassword: string): Promise<string> {
		const salt = await bcrypt.genSalt();
		return await bcrypt.hash(memberPassword, salt);
	}

	public async comparePassword(password: string, hashedPassword: string): Promise<boolean> {
		return await bcrypt.compare(password, hashedPassword);
	}

	public async createToken(member: Member): Promise<string> {
		const payload: T = {};
		const memberData = member as unknown as Record<string, unknown>;
		const source = (memberData['_doc'] as Record<string, unknown> | undefined) ?? memberData;

		Object.keys(source).forEach((key) => {
			payload[key] = source[key];
		});
		delete payload.memberPassword;
		console.log('payload:', payload);

		return await this.jwtService.signAsync(payload);
	}

	public async verifyToken(token: string): Promise<Member> {
		return await this.jwtService.verifyAsync(token);
	}
}
