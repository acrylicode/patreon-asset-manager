import { Injectable } from '@nestjs/common';
import axios from 'axios';
import type {
  PatreonIdentityResponse,
  PatreonIncludedResource,
  PatreonCampaignsResponse,
  PatreonMembersResponse,
  FormattedPatreonUser,
  FormattedMembership,
  FormattedMember,
} from './patreon.types';

const IDENTITY_URL =
  'https://www.patreon.com/api/oauth2/v2/identity' +
  '?include=memberships,memberships.currently_entitled_tiers,memberships.campaign,memberships.campaign.creator' +
  '&fields[user]=email,full_name,url' +
  '&fields[member]=patron_status,last_charge_date,last_charge_status,' +
  'currently_entitled_amount_cents,pledge_relationship_start,next_charge_date,will_pay_amount_cents' +
  '&fields[tier]=title,amount_cents' +
  '&fields[campaign]=creation_name';

@Injectable()
export class PatreonService {
  async fetchActiveMembers(accessToken: string): Promise<FormattedMember[]> {
    const campaigns = await axios.get<PatreonCampaignsResponse>(
      'https://www.patreon.com/api/oauth2/v2/campaigns',
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );

    const campaignId = campaigns.data.data[0]?.id;
    if (!campaignId) return [];

    const members: FormattedMember[] = [];
    let cursor: string | undefined;

    do {
      const url =
        `https://www.patreon.com/api/oauth2/v2/campaigns/${campaignId}/members` +
        '?include=user' +
        '&fields[member]=full_name,email,patron_status,last_charge_date,last_charge_status,' +
        'lifetime_support_cents,currently_entitled_amount_cents,pledge_relationship_start,will_pay_amount_cents' +
        '&fields[user]=image_url' +
        '&page[count]=500' +
        (cursor ? `&page[cursor]=${cursor}` : '');

      const res = await axios.get<PatreonMembersResponse>(url, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      for (const member of res.data.data) {
        if (member.attributes.patron_status !== 'active_patron') continue;

        const userId = member.relationships.user.data.id;
        const userIncluded = res.data.included?.find(
          (u) => u.type === 'user' && u.id === userId,
        );

        members.push({
          id: member.id,
          fullName: member.attributes.full_name,
          email: member.attributes.email,
          imageUrl: userIncluded?.attributes.image_url ?? null,
          patronStatus: member.attributes.patron_status,
          lastChargeDate: member.attributes.last_charge_date,
          lastChargeStatus: member.attributes.last_charge_status,
          lifetimeSupportCents: member.attributes.lifetime_support_cents,
          currentlyEntitledAmountCents:
            member.attributes.currently_entitled_amount_cents,
          pledgeRelationshipStart: member.attributes.pledge_relationship_start,
          willPayAmountCents: member.attributes.will_pay_amount_cents,
        });
      }

      cursor = res.data.meta.pagination.cursors.next;
    } while (cursor);

    return members;
  }

  async fetchIdentity(accessToken: string): Promise<FormattedPatreonUser> {
    const { data } = await axios.get<PatreonIdentityResponse>(IDENTITY_URL, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    console.log('RAW PATREON RESPONSE:', JSON.stringify(data, null, 2));
    const user = data.data;
    const included = data.included ?? [];

    const find = <T extends PatreonIncludedResource>(
      type: T['type'],
      id: string,
    ): T | undefined =>
      included.find((r): r is T => r.type === type && r.id === id);

    const memberships: FormattedMembership[] = [];

    for (const ref of user.relationships.memberships?.data ?? []) {
      const member = find<Extract<PatreonIncludedResource, { type: 'member' }>>(
        'member',
        ref.id,
      );
      if (!member || member.attributes.patron_status !== 'active_patron') continue;

      const tierRef = member.relationships.currently_entitled_tiers.data[0];
      const tier = tierRef
        ? find<Extract<PatreonIncludedResource, { type: 'tier' }>>('tier', tierRef.id)
        : undefined;

      const campaignRef = member.relationships.campaign.data;
      const campaign = find<Extract<PatreonIncludedResource, { type: 'campaign' }>>(
        'campaign',
        campaignRef.id,
      );

      const creatorRef = campaign?.relationships.creator.data;
      const creator = creatorRef
        ? find<Extract<PatreonIncludedResource, { type: 'user' }>>('user', creatorRef.id)
        : undefined;

      memberships.push({
        creatorId: creatorRef?.id ?? '',
        creatorName: creator?.attributes.full_name ?? null,
        creatorProfileUrl: creator?.attributes.url ?? null,
        campaignName: campaign?.attributes.creation_name ?? null,
        tierName: tier?.attributes.title ?? null,
        patronStatus: member.attributes.patron_status,
        lastChargeDate: member.attributes.last_charge_date,
        lastChargeStatus: member.attributes.last_charge_status,
        currentlyEntitledAmountCents:
          member.attributes.currently_entitled_amount_cents,
        nextChargeDate: member.attributes.next_charge_date,
      });
    }

    return {
      id: user.id,
      email: user.attributes.email,
      fullName: user.attributes.full_name,
      profileUrl: user.attributes.url,
      memberships,
    };
  }
}
