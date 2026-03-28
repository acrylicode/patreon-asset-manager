export type PatreonIncludedResource =
  | { id: string; type: 'member'; attributes: PatreonMemberAttributes; relationships: { currently_entitled_tiers: { data: Array<{ id: string; type: 'tier' }> }; campaign: { data: { id: string; type: 'campaign' } } } }
  | { id: string; type: 'tier'; attributes: { title: string; amount_cents: number } }
  | { id: string; type: 'campaign'; attributes: { creation_name: string }; relationships: { creator: { data: { id: string; type: 'user' } } } }
  | { id: string; type: 'user'; attributes: { email: string; full_name: string; url: string } };

export interface PatreonMemberAttributes {
  patron_status: 'active_patron' | 'declined_patron' | 'former_patron' | null;
  last_charge_date: string | null;
  last_charge_status:
    | 'Paid'
    | 'Declined'
    | 'Deleted'
    | 'Pending'
    | 'Refunded'
    | 'Fraud'
    | 'Other'
    | null;
  currently_entitled_amount_cents: number;
  pledge_relationship_start: string | null;
  next_charge_date: string | null;
  will_pay_amount_cents: number;
}

export interface PatreonIdentityResponse {
  data: {
    id: string;
    type: 'user';
    attributes: {
      email: string;
      full_name: string;
      image_url: string;
      url: string;
    };
    relationships: {
      memberships: {
        data: Array<{ id: string; type: 'member' }>;
      };
    };
  };
  included?: PatreonIncludedResource[];
}

export interface PatreonCampaignsResponse {
  data: Array<{
    id: string;
    type: 'campaign';
  }>;
}

export interface PatreonMembersResponse {
  data: Array<{
    id: string;
    type: 'member';
    attributes: {
      full_name: string;
      email: string | null;
      patron_status: 'active_patron' | 'declined_patron' | 'former_patron' | null;
      last_charge_date: string | null;
      last_charge_status: string | null;
      lifetime_support_cents: number;
      currently_entitled_amount_cents: number;
      pledge_relationship_start: string | null;
      will_pay_amount_cents: number;
    };
    relationships: {
      user: { data: { id: string; type: 'user' } };
    };
  }>;
  included?: Array<{
    id: string;
    type: 'user';
    attributes: { image_url: string };
  }>;
  meta: {
    pagination: {
      cursors: { next?: string };
      total: number;
    };
  };
}

export interface FormattedMember {
  id: string;
  fullName: string;
  email: string | null;
  imageUrl: string | null;
  patronStatus: string | null;
  lastChargeDate: string | null;
  lastChargeStatus: string | null;
  lifetimeSupportCents: number;
  currentlyEntitledAmountCents: number;
  pledgeRelationshipStart: string | null;
  willPayAmountCents: number;
}

export interface FormattedMembership {
  creatorId: string;
  creatorName: string | null;
  creatorProfileUrl: string | null;
  campaignName: string | null;
  tierName: string | null;
  patronStatus: 'active_patron' | 'declined_patron' | 'former_patron' | null;
  lastChargeDate: string | null;
  lastChargeStatus: string | null;
  currentlyEntitledAmountCents: number;
  nextChargeDate: string | null;
}

export interface FormattedPatreonUser {
  id: string;
  email: string;
  fullName: string;
  profileUrl: string;
  memberships: FormattedMembership[];
}
