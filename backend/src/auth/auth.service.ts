import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { FormattedPatreonUser } from '../patreon/patreon.types';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  generateJwt(user: FormattedPatreonUser & { accessToken: string }): string {
    return this.jwtService.sign(user);
  }
}
