export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";

export interface UserProfile {
  uid: string;
  displayName: string;
  email?: string;
  phoneNumber: string;
  bloodGroup: BloodGroup;
  area: string;
  lastDonationDate?: string; // ISO string
  isAvailable: boolean;
  location?: {
    lat: number;
    lng: number;
    timestamp: number;
  };
  age?: number;
  gender?: "Male" | "Female" | "Other";
  notificationPreferences?: {
    emergencyAlerts: boolean;
    nearbyRequests: boolean;
  };
  isAdmin?: boolean;
}

export type RequestStatus = "active" | "completed" | "cancelled";
export type TargetDonors = BloodGroup[];

export interface EmergencyRequest {
  id: string;
  hospitalName: string;
  bloodGroup: BloodGroup;
  units: number;
  urgency: "High" | "Normal";
  contactNumber: string;
  patientName?: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  requesterId: string;
  status: RequestStatus;
  createdAt: any; // Firestore timestamp
  acceptedBy?: string[]; // Array of donor UIDs
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "emergency" | "system" | "donor_accept";
  requestId?: string;
  isRead: boolean;
  createdAt: any;
}
