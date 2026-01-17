export interface Donor {
  id: string;
  name: string;
  amount: number; // Total donation amount ($)
  slogan?: string;
  website: string;
  logoUrl?: string; // Optional URL for logo image
  lastDonationDate: string; // ISO Date String
  recentDonationCount: number; // Number of donations in last 14 days
}

export interface PackedDonor extends Donor {
  x: number;
  y: number;
  w: number;
  h: number;
  rank: number;
}

export interface RankingData {
  myRank: number;
  targetDonor: Donor | null;
  boxesToBeat: number;
}
