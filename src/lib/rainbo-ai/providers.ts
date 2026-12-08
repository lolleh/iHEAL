export type ServiceProvider = {
  id: string;
  name: string;
  category: string;
  district: string;
  chiefdom?: string;
  location: string;
  contact: string;
  services: string[];
  cost: string;
  referralProcedures: string;
  operatingHours: string;
  eligibility: string;
  languages: string[];
  accessibility: string;
  verificationStatus: string;
  lastUpdated: string;
};

export const SERVICE_PROVIDERS: ServiceProvider[] = [
  {
    id: "1",
    name: "Kenema Government Hospital",
    category: "Medical facility",
    district: "Kenema",
    chiefdom: "Kailahun",
    location: "Kenema, Sierra Leone",
    contact: "+232 76 555 555",
    services: ["Outpatient treatment", "Inpatient care", "Emergency care"],
    cost: "Free for SGBV survivors",
    referralProcedures: "Present identification at hospital desk",
    operatingHours: "Mon–Fri 8am–4pm",
    eligibility: "SGBV survivors, no fee",
    languages: ["English", "Krio"],
    accessibility: "Wheelchair accessible",
    verificationStatus: "Verified",
    lastUpdated: "2024-01-15",
  },
  {
    id: "2",
    name: "Rainbo Counselling Centre",
    category: "Psychosocial support",
    district: "Freetown",
    chiefdom: "Western Area Urban",
    location: "Freetown, Congo Street",
    contact: "+232 70 123 456",
    services: ["Individual counselling", "Group therapy"],
    cost: "Free",
    referralProcedures: "Call hotline 116 to book",
    operatingHours: "Mon–Sat 9am–6pm",
    eligibility: "Anyone seeking support",
    languages: ["English", "Krio"],
    accessibility: "Ground floor access",
    verificationStatus: "Verified",
    lastUpdated: "2024-02-20",
  },
  {
    id: "3",
    name: "Legal Aid Network",
    category: "Legal-aid organization",
    district: "Bo",
    chiefdom: "Bo",
    location: "Bo, Junction Road",
    contact: "+232 75 999 888",
    services: ["Legal advice", "Court representation"],
    cost: "Free for survivors",
    referralProcedures: "Submit written request to network",
    operatingHours: "Tue–Sat 9am–5pm",
    eligibility: "SGBV survivors",
    languages: ["English"],
    accessibility: "Step-free entrance",
    verificationStatus: "Verified",
    lastUpdated: "2024-03-01",
  },
];