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
  patronStatus: string | null;
  lastChargeDate: string | null;
  lastChargeStatus: string | null;
  currentlyEntitledAmountCents: number;
  nextChargeDate: string | null;
}

export interface PatreonUser {
  id: string;
  email: string;
  fullName: string;
  profileUrl: string;
  memberships: FormattedMembership[];
}
