import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import axios from 'axios';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PatreonService } from './patreon.service';

const IDENTITY_URL =
  'https://www.patreon.com/api/oauth2/v2/identity' +
  '?include=memberships,memberships.currently_entitled_tiers,memberships.campaign,memberships.campaign.creator' +
  '&fields[user]=email,full_name,url' +
  '&fields[member]=patron_status,last_charge_date,last_charge_status,' +
  'currently_entitled_amount_cents,pledge_relationship_start,next_charge_date,will_pay_amount_cents' +
  '&fields[tier]=title,amount_cents' +
  '&fields[campaign]=creation_name';

@Controller('patreon')
export class PatreonController {
  constructor(private readonly patreonService: PatreonService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMe(@Req() req: Request) {
    return (req as any).user;
  }

  @Get('members')
  @UseGuards(JwtAuthGuard)
  getMembers(@Req() req: Request) {
    const { accessToken } = (req as any).user;
    return this.patreonService.fetchActiveMembers(accessToken);
  }

  @Get('debug')
  @UseGuards(JwtAuthGuard)
  async debug(@Req() req: Request) {
    const { accessToken } = (req as any).user;
    const { data } = await axios.get(IDENTITY_URL, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return data;
  }
}
