import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {}

  // Passport intercepts this and issues the redirect to Patreon automatically.
  // The handler body is never reached.
  @Get('patreon')
  @UseGuards(AuthGuard('patreon'))
  patreonLogin() {}

  // Patreon redirects here with ?code=...; Passport exchanges it for a token,
  // calls PatreonStrategy.validate(), and populates req.user.
  @Get('patreon/callback')
  @UseGuards(AuthGuard('patreon'))
  patreonCallback(@Req() req: Request, @Res() res: Response) {
    const user = req.user as any;
    const frontendUrl = this.config.get<string>('FRONTEND_URL')!;
    if (user?.accessDenied) {
      const creatorUrl = this.config.get<string>('CREATOR_PROFILE_URL')!;
      res.redirect(
        `${frontendUrl}?error=not_supporter&creatorUrl=${encodeURIComponent(creatorUrl)}`,
      );
      return;
    }
    const token = this.authService.generateJwt(user);
    res.redirect(`${frontendUrl}?token=${token}`);
  }
}
