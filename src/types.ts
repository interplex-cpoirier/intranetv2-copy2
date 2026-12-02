export interface Building {
  id: string;
  name: string;
  address: string;
  unitsCount: number;
  occupancyRate: number;
  photo: string;
  status: 'active' | 'maintenance' | 'construction';
  neighborhood?: 'Myrand' | 'Cité-Universitaire' | 'Sillery';
}

export interface Unit {
  id: string;
  buildingId: string;
  number: string;
  type: string;
  bathrooms: number;
  area: number;
  tenantId?: string;
  status: 'occupied' | 'vacant' | 'reserved' | 'renovating' | 'absent';
  tags?: UnitTag[];
  rent: number;
  leaseEnd?: string;
  phase: 1 | 2;
  floor: number;
  availability: string;
  display: 'web' | 'internal' | 'hidden';
  leasingStatus: 'none' | 'planned_visit' | 'signing_in_progress' | 'signed';
  orientation?: 'Nord' | 'Sud' | 'Est' | 'Ouest';
  inclusions?: string[];
  hasAC?: boolean;
  hasWasherDryer?: boolean;
  marketPrice?: number;
  hasMurphyBed?: boolean;
  hasFridge?: boolean;
  hasOven?: boolean;
  hasMicrowave?: boolean;
  murphyBedCount?: number;
}

export interface Tenant {
  id: string;
  status: 'active' | 'former' | 'upcoming' | 'not_renewed' | 'to_renew';
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  buildingId: string;
  unitId: string;
  leaseStart?: string;
  leaseEnd: string;
  roommateCount: number;
  roommateIds?: string[];
  guarantorName?: string;
  guarantorPhone?: string;
  guarantorEmail?: string;
  emergencyName?: string;
  emergencyPhone?: string;
  previousUnits?: {
    buildingName: string;
    unitNumber: string;
    leaseStart: string;
    leaseEnd: string;
  }[];
  intercomName?: string;
  intercomNumber?: string;
  expediboxName?: string;
  wifiPassword?: string;
  parkingSpot?: string;
  parkingFee?: number;
  bikeLockerNumber?: string;
  bikeLockerFee?: number;
  vehicleBrand?: string;
  vehicleModel?: string;
  vehicleColor?: string;
  vehiclePlate?: string;
  profilePhoto?: string;
  acceptEmergencyAccess?: boolean;
  // Accounting fields
  leaseAmount?: number;
  folioNumber?: string;
  transitNumber?: string;
  institutionNumber?: string;
  specimenCheckUploaded?: boolean;
  isAccountingValidated?: boolean;
  hopemId?: string;
}

export interface AccountingDocument {
  id: string;
  name: string;
  type: 'invoice' | 'report' | 'letter' | 'lease';
  date: string;
  status: 'draft' | 'sent' | 'archived';
}

export interface UnitTag {
  id: string;
  type: 'renovating' | 'absent';
  startDate: string;
  endDate: string;
}

export interface Ticket {
  id: string;
  buildingId: string;
  unitId: string;
  title: string;
  description: string;
  priority: 'urgent' | 'serious' | 'normal';
  status: 'open' | 'in_progress' | 'resolved';
  category?: 'plumbing' | 'electricity' | 'general' | 'heating' | 'cleaning' | 'inspection';
  assignedTo?: string;
  createdAt: string;
}

export interface Offer {
  id: string;
  candidateName: string;
  unitId: string;
  buildingId: string;
  date: string;
  status: 'pending_info' | 'drafting_lease' | 'waiting_signature' | 'waiting_deposit' | 'signed' | 'refused' | 'cancelled';
  agent: string;
}

export interface Reservation {
  id: string;
  buildingId: string;
  resourceType: 'salle' | 'studio' | 'auto' | 'commodite';
  resourceName: string;
  tenantName: string;
  unitNumber: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'leasing' | 'maintenance' | 'accounting' | 'readonly';
  assignedBuildings: string[];
  status: 'active' | 'inactive';
}
