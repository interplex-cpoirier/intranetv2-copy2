import { Building, Unit, Tenant, Ticket, Offer, SystemUser, Reservation } from './types';

export const MOCK_BUILDINGS: Building[] = [
  { id: 'b1', name: 'Le 155', address: '1234 Rue Sherbrooke O, Montréal', unitsCount: 48, occupancyRate: 95, photo: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80', status: 'active', neighborhood: 'Cité-Universitaire' },
  { id: 'b2', name: 'Malmo', address: '5678 Boul. Taschereau, Brossard', unitsCount: 120, occupancyRate: 88, photo: 'https://images.unsplash.com/photo-1460317442991-0ec239397148?auto=format&fit=crop&w=400&q=80', status: 'active', neighborhood: 'Sillery' },
  { id: 'b3', name: 'AM / FM', address: '4500 Av. de la Montagne, Montréal', unitsCount: 32, occupancyRate: 100, photo: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80', status: 'active', neighborhood: 'Myrand' },
  { id: 'b4', name: 'Montmorency', address: '1000 Rue de la Concorde, Laval', unitsCount: 150, occupancyRate: 92, photo: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=400&q=80', status: 'active', neighborhood: 'Cité-Universitaire' },
  { id: 'b5', name: 'Jardins du Vallon', address: '2500 Boul. du Vallon, Québec', unitsCount: 88, occupancyRate: 98, photo: 'https://images.unsplash.com/photo-1560448194-4420ca3f25d9?auto=format&fit=crop&w=400&q=80', status: 'active', neighborhood: 'Sillery' },
  { id: 'b6', name: 'LaFlèche', address: '888 Rue St-Louis, Longueuil', unitsCount: 65, occupancyRate: 85, photo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80', status: 'active', neighborhood: 'Myrand' },
];

export const MOCK_UNITS: Unit[] = [
  { 
    id: 'u1', buildingId: 'b1', number: '101', type: '3 ½', bathrooms: 1, area: 750, tenantId: 't1', status: 'occupied', rent: 1450, phase: 2, floor: 1, 
    availability: 'Occupé', display: 'internal', leasingStatus: 'signed',
    orientation: 'Nord', inclusions: ['Frigo', 'Poêle'], hasAC: false, hasWasherDryer: false,
    marketPrice: 1700, hasMurphyBed: true, hasFridge: true, hasOven: true, hasMicrowave: false, murphyBedCount: 20
  },
  { 
    id: 'u2', buildingId: 'b1', number: '102', type: 'Studio', bathrooms: 1, area: 500, status: 'vacant', rent: 1200, phase: 1, floor: 1, 
    availability: 'Maintenant', display: 'web', leasingStatus: 'planned_visit',
    orientation: 'Sud', inclusions: ['Frigo', 'Poêle', 'Micro-ondes'], hasAC: true, hasWasherDryer: false
  },
  { 
    id: 'u3', buildingId: 'b1', number: '201', type: '4 ½', bathrooms: 1, area: 950, status: 'vacant', rent: 1850, phase: 1, floor: 2, 
    availability: '2026-07-01', display: 'internal', leasingStatus: 'none',
    orientation: 'Est', inclusions: ['Frigo', 'Poêle', 'Lave-vaisselle'], hasAC: true, hasWasherDryer: true
  },
  { 
    id: 'u4', buildingId: 'b1', number: '202', type: 'Studio', bathrooms: 1, area: 500, status: 'reserved', rent: 1150, phase: 1, floor: 2, 
    availability: '2026-06-01', display: 'hidden', leasingStatus: 'signing_in_progress',
    orientation: 'Ouest', inclusions: ['Frigo', 'Poêle', 'Micro-ondes', 'Lit escamotable'], hasAC: false, hasWasherDryer: false
  },
  { 
    id: 'u5', buildingId: 'b1', number: '301', type: '3 ½', bathrooms: 1, area: 750, status: 'renovating', rent: 1500, phase: 2, floor: 3, 
    availability: 'Maintenant', display: 'web', leasingStatus: 'none',
    orientation: 'Sud', inclusions: ['Frigo', 'Poêle'], hasAC: true, hasWasherDryer: true
  },
  { 
    id: 'u6', buildingId: 'b1', number: '302', type: 'Studio', bathrooms: 1, area: 480, status: 'vacant', rent: 1100, phase: 2, floor: 3, 
    availability: 'Maintenant', display: 'web', leasingStatus: 'planned_visit',
    orientation: 'Nord', inclusions: ['Frigo', 'Poêle'], hasAC: false, hasWasherDryer: false
  },
  { 
    id: 'u7', buildingId: 'b1', number: '401', type: '5 ½', bathrooms: 2, area: 1200, status: 'occupied', rent: 2200, phase: 2, floor: 4, 
    availability: '2026-07-01', display: 'internal', leasingStatus: 'signed',
    orientation: 'Sud', inclusions: ['Frigo', 'Poêle', 'Lave-vaisselle', 'Micro-ondes'], hasAC: true, hasWasherDryer: true
  },
  { 
    id: 'u8', buildingId: 'b1', number: '402', type: 'Studio', bathrooms: 1, area: 500, status: 'absent', rent: 1250, phase: 2, floor: 4, tenantId: 't6', 
    availability: 'Occupé', display: 'web', leasingStatus: 'signed',
    orientation: 'Est', inclusions: ['Frigo', 'Poêle', 'Lit escamotable'], hasAC: true, hasWasherDryer: false,
    tags: [
      { id: 'tag1', type: 'absent', startDate: '2024-05-10', endDate: '2024-05-25' }
    ]
  },
];

export const MOCK_TENANTS: Tenant[] = [
  { 
    id: 't1', 
    status: 'active', 
    firstName: 'Jean-Philippe', 
    lastName: 'Tremblay', 
    email: 'jp.tremblay@gmail.com', 
    phone: '514-555-0123', 
    buildingId: 'b1', 
    unitId: 'u1', 
    leaseStart: '2024-07-01',
    leaseEnd: '2025-06-30', 
    roommateCount: 1,
    roommateIds: ['t2'],
    guarantorName: 'Michel Tremblay',
    guarantorPhone: '514-555-9988',
    guarantorEmail: 'm.tremblay@outlook.com',
    emergencyName: 'Lucie Mailloux',
    emergencyPhone: '514-555-4422',
    previousUnits: [
      { buildingName: 'Le 155', unitNumber: '102', leaseStart: '2022-07-01', leaseEnd: '2023-06-30' },
      { buildingName: 'Malmo', unitNumber: '345', leaseStart: '2020-07-01', leaseEnd: '2022-06-30' }
    ],
    intercomName: 'J.P. Tremblay',
    intercomNumber: '155',
    expediboxName: 'Mr. Tremblay',
    wifiPassword: 'bonIntranet2026',
    parkingSpot: 'P-12',
    parkingFee: 200,
    bikeLockerNumber: 'B-12',
    bikeLockerFee: 15,
    vehicleBrand: 'Toyota',
    vehicleModel: 'RAV4',
    vehicleColor: 'Gris',
    vehiclePlate: 'X99 ABC',
    acceptEmergencyAccess: true
  },
  { id: 't2', status: 'upcoming', firstName: 'Marie-Ève', lastName: 'Gagnon', email: 'me.gagnon@hotmail.com', phone: '450-555-9876', buildingId: 'b1', unitId: 'u3', leaseStart: '2025-07-01', leaseEnd: '2026-06-30', roommateCount: 1, roommateIds: ['t1'], intercomName: 'M.E. Gagnon', expediboxName: 'Mme Gagnon', guarantorName: 'Suzanne Gagnon', guarantorPhone: '450-555-1122', guarantorEmail: 'suzanne.g@provider.com' },
  { id: 't3', status: 'to_renew', firstName: 'Luc', lastName: 'Bouchard', email: 'l.bouchard@gmail.com', phone: '514-555-4433', buildingId: 'b1', unitId: 'u7', leaseStart: '2023-07-01', leaseEnd: '2025-07-01', roommateCount: 1, roommateIds: ['t4'], guarantorName: 'Paul Bouchard', guarantorPhone: '514-555-2211', guarantorEmail: 'p.bouchard@gmail.com', bikeLockerNumber: 'B-04', bikeLockerFee: 15 },
  { id: 't4', status: 'not_renewed', firstName: 'Sophie', lastName: 'Lemieux', email: 's.lemieux@gmail.com', phone: '514-555-1122', buildingId: 'b2', unitId: 'u45', leaseEnd: '2025-06-30', roommateCount: 0 },
  { id: 't5', status: 'former', firstName: 'Marc', lastName: 'Perron', email: 'm.perron@gmail.com', phone: '514-555-9988', buildingId: 'b1', unitId: 'u1', leaseStart: '2023-07-01', leaseEnd: '2024-06-30', roommateCount: 0 },
  { id: 't7', status: 'upcoming', firstName: 'Robert', lastName: 'Langdon', email: 'r.langdon@gmail.com', phone: '514-555-7788', buildingId: 'b1', unitId: 'u1', leaseStart: '2025-07-01', leaseEnd: '2026-06-30', roommateCount: 0 },
  { 
    id: 't6', 
    status: 'active', 
    firstName: 'Alex', 
    lastName: 'Bilodeau', 
    email: 'alex.bilodeau@example.com', 
    phone: '514-555-9999', 
    buildingId: 'b1', 
    unitId: 'u8', 
    leaseStart: '2024-05-01',
    leaseEnd: '2025-06-30', 
    roommateCount: 0,
    intercomNumber: '402',
    wifiPassword: 'bonIntranet2026',
    parkingSpot: 'P-45',
    parkingFee: 200,
    vehicleBrand: 'BMW',
    vehicleModel: 'M3',
    vehicleColor: 'Bleu',
    vehiclePlate: 'B1L 0D3'
  },
];

export const MOCK_TICKETS: Ticket[] = [
  { id: 'tk1', buildingId: 'b1', unitId: 'u1', title: 'Fuite sous l\'évier', description: 'Le tuyau d\'évacuation de la cuisine fuit abondamment.', priority: 'urgent', status: 'open', category: 'plumbing', createdAt: '2024-04-28T10:00:00Z' },
  { id: 'tk2', buildingId: 'b2', unitId: 'u45', title: 'Chauffage défectueux', description: 'Le thermostat ne répond plus dans le salon.', priority: 'serious', status: 'in_progress', category: 'heating', assignedTo: 'Luc Martineau', createdAt: '2024-04-29T08:30:00Z' },
  { id: 'tk3', buildingId: 'b1', unitId: 'u8', title: 'Inspection pré-location', description: 'Vérification de l\'état général avant l\'entrée du nouveau locataire.', priority: 'normal', status: 'open', category: 'inspection', createdAt: '2024-05-10T14:00:00Z' },
];

export const MOCK_OFFERS: Offer[] = [
  { id: 'o1', candidateName: 'Marc-André Côté', unitId: 'u2', buildingId: 'b1', date: '2024-04-30', status: 'pending_info', agent: 'Raquel Pelletier' },
  { id: 'o2', candidateName: 'Isabelle Morin', unitId: 'u3', buildingId: 'b1', date: '2024-04-25', status: 'signed', agent: 'Patricia Lapointe' },
  { id: 'o3', candidateName: 'Luc Paquet', unitId: 'u4', buildingId: 'b1', date: '2024-05-01', status: 'drafting_lease', agent: 'Nathalie Ruel' },
  { id: 'o4', candidateName: 'Julie Tremblay', unitId: 'u5', buildingId: 'b1', date: '2024-05-02', status: 'waiting_signature', agent: 'Raquel Pelletier' },
  { id: 'o5', candidateName: 'Robert Langdon', unitId: 'u6', buildingId: 'b1', date: '2024-05-03', status: 'waiting_deposit', agent: 'Patricia Lapointe' },
];

export const MOCK_USERS: SystemUser[] = [
  { id: 'usr1', name: 'Admin Bilodeau', email: 'admin@bilodeau.ca', role: 'admin', assignedBuildings: ['all'], status: 'active' },
  { id: 'usr2', name: 'Marc Dubois', email: 'm.dubois@bilodeau.ca', role: 'leasing', assignedBuildings: ['b1', 'b2'], status: 'active' },
];

export const MOCK_RESERVATIONS: Reservation[] = [
  { id: 'res1', buildingId: 'b1', resourceType: 'salle', resourceName: 'Salle communautaire', tenantName: 'Jean-Philippe Tremblay', unitNumber: '101', date: '2024-05-15', startTime: '18:00', endTime: '21:00', status: 'confirmed' },
  { id: 'res2', buildingId: 'b1', resourceType: 'auto', resourceName: 'Tesla Model 3 (Comobile)', tenantName: 'Alex Bilodeau', unitNumber: '402', date: '2024-05-16', startTime: '09:00', endTime: '17:00', status: 'confirmed' },
  { id: 'res3', buildingId: 'b1', resourceType: 'studio', resourceName: 'Studio invité A', tenantName: 'Marie-Ève Gagnon', unitNumber: '201', date: '2024-05-20', startTime: '15:00', endTime: '11:00 (Le lendemain)', status: 'pending' },
  { id: 'res4', buildingId: 'b1', resourceType: 'commodite', resourceName: 'Simulateur de Golf', tenantName: 'Luc Bouchard', unitNumber: '401', date: '2024-05-14', startTime: '19:00', endTime: '20:30', status: 'confirmed' },
];

export const MOCK_ACCOUNTING_DOCS = [
  { id: 'doc1', name: 'Rapport des loyers impayés - Mai 2024', type: 'report', date: '2024-05-01', status: 'archived' },
  { id: 'doc2', name: 'Avis de renouvellement type', type: 'letter', date: '2024-01-15', status: 'sent' },
  { id: 'doc3', name: 'Rapport d\'occupation trimestriel', type: 'report', date: '2024-04-01', status: 'archived' },
];

export const PENDING_ACCOUNTING_TENANTS = [
  { 
    id: 'pt1', 
    firstName: 'Sarah', 
    lastName: 'Lavoie', 
    email: 'sarah.l@gmail.com', 
    phone: '514-555-0011',
    buildingId: 'b1',
    unitId: 'u5',
    leaseEnd: '2025-07-01',
    leaseAmount: 1450,
    isAccountingValidated: false,
    specimenCheckUploaded: false
  },
  { 
    id: 'pt2', 
    firstName: 'Roberto', 
    lastName: 'Sanchez', 
    email: 'roberto.s@outlook.com', 
    phone: '514-555-2233',
    buildingId: 'b2',
    unitId: 'u45',
    leaseEnd: '2025-07-01',
    leaseAmount: 1850,
    isAccountingValidated: false,
    specimenCheckUploaded: true,
    transitNumber: '10001',
    institutionNumber: '001',
    folioNumber: '1234567'
  }
];
