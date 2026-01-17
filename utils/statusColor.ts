import { Donor } from "../types";

export interface StatusColor {
  color: string;
  className: string;
  label: string;
  description: string;
}

export function getDonorStatus(donor: Donor): StatusColor {
  const now = new Date();
  const lastDonationDate = new Date(donor.lastDonationDate);
  const diffTime = Math.abs(now.getTime() - lastDonationDate.getTime());
  const daysSinceDonation = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // 1. Active Donor (Green)
  // Covers all recent donations (< 30 days), including high-frequency ones previously marked as Rising Star
  if (daysSinceDonation <= 30) {
    return { 
      color: "#41ab5d", // Green
      className: "bg-[#41ab5d]",
      label: "Active ✅",
      description: "Donated < 30 days ago"
    };
  }

  // 2. Occasional/Rarely (Orange)
  // "Last donation was 30-90 days ago"
  if (daysSinceDonation <= 90) {
    return { 
      color: "#f59e0b", // Amber-500
      className: "bg-amber-500",
      label: "Rarely ⚠️",
      description: "Donated 30-90 days ago"
    };
  }

  // 3. Inactive (Red)
  // "Last donation was >90 days ago"
  return { 
    color: "#e11d48", // Rose-600
    className: "bg-rose-600",
    label: "Inactive 💤",
    description: "No donation > 90 days"
  };
}