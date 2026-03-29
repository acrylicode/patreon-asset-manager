import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-oauth2';
import { ConfigService } from '@nestjs/config';
import { PatreonService } from '../patreon/patreon.service';

@Injectable()
export class PatreonStrategy extends PassportStrategy(Strategy, 'patreon') {
  constructor(
    private readonly config: ConfigService,
    private readonly patreonService: PatreonService,
  ) {
    super({
      authorizationURL: 'https://www.patreon.com/oauth2/authorize',
      tokenURL: 'https://www.patreon.com/api/oauth2/token',
      clientID: config.get<string>('PATREON_CLIENT_ID')!,
      clientSecret: config.get<string>('PATREON_CLIENT_SECRET')!,
      callbackURL: config.get<string>('PATREON_CALLBACK_URL')!,
      scope: [
        'identity',
        'identity[email]',
        'identity.memberships',
        'campaigns',
        'campaigns.members',
        'campaigns.members[email]',
      ],
    });
  }

  // passport-oauth2 passes (accessToken, refreshToken, profile, done)
  // but Patreon always returns an empty profile object — use accessToken directly.
  async validate(accessToken: string): Promise<any> {
    const user = await this.patreonService.fetchIdentity(accessToken);
    const requiredUrl = this.config.get<string>('CREATOR_PROFILE_URL');
    const isSupporter = user.memberships.some(
      (m) => m.creatorProfileUrl === requiredUrl,
    );
    if (!isSupporter) {
      return { accessDenied: true };
    }
    return { ...user, accessToken };
  }
}
