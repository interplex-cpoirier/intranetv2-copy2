import React from 'react';
import { Card, Badge } from '../components/UI';
import { MOCK_BUILDINGS, MOCK_TENANTS, MOCK_UNITS } from '../mockData';
import { Building2, MapPin, Home, Car } from 'lucide-react';

export const Reports: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col space-y-1">
        <h2 className="text-2xl font-black text-brand-charcoal uppercase tracking-tighter">Rapports & Statistiques</h2>
        <p className="text-brand-neutral font-bold text-sm">Aperçu global de la performance du parc immobilier</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {MOCK_BUILDINGS.map(building => {
          const buildingUnits = MOCK_UNITS.filter(u => u.buildingId === building.id);
          const activeUnits = buildingUnits.filter(u => u.status === 'occupied').length;
          
          const buildingTenants = MOCK_TENANTS.filter(t => t.buildingId === building.id);
          const activeParkings = buildingTenants.filter(t => t.parkingSpot).length;

          return (
            <Card key={building.id} className="overflow-hidden group hover:border-brand-bilodeau/30 transition-all">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-48 h-32 md:h-auto relative">
                  <img 
                    src={building.photo} 
                    alt={building.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-brand-charcoal/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-black text-brand-charcoal">{building.name}</h3>
                      <Badge variant="outline" className="bg-white border-brand-bilodeau/20 text-brand-bilodeau">
                        {building.occupancyRate}% OCCUPATION
                      </Badge>
                    </div>
                    
                    <div className="flex items-center text-xs font-bold text-brand-neutral mt-1 space-x-4">
                      <div className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1 text-brand-bilodeau" />
                        {building.neighborhood || 'N/A'}
                      </div>
                      <div className="flex items-center">
                        <Building2 className="w-3 h-3 mr-1 text-brand-bilodeau" />
                        {building.address}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="flex items-center text-[10px] font-black uppercase text-brand-neutral tracking-widest mb-1">
                        <Home className="w-3 h-3 mr-1 px-0" /> Logements actifs
                      </div>
                      <div className="flex items-baseline space-x-1">
                        <span className="text-lg font-black text-brand-charcoal">{activeUnits}</span>
                        <span className="text-[10px] font-bold text-brand-neutral">/ {building.unitsCount}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="flex items-center text-[10px] font-black uppercase text-brand-neutral tracking-widest mb-1">
                        <Car className="w-3 h-3 mr-1" /> Stationnements actifs
                      </div>
                      <div className="text-lg font-black text-brand-charcoal">{activeParkings}</div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                      <div className="flex items-center text-[10px] font-black uppercase text-brand-neutral tracking-widest mb-1">
                        Disponibilités
                      </div>
                      <div className="text-lg font-black text-brand-bilodeau">
                        {building.unitsCount - activeUnits}
                      </div>
                    </div>

                    <div className="p-3 bg-brand-bilodeau/5 rounded-lg border border-brand-bilodeau/10">
                      <div className="flex items-center text-[10px] font-black uppercase text-brand-neutral tracking-widest mb-1">
                        Revenu mensuel est.
                      </div>
                      <div className="text-lg font-black text-brand-bilodeau">
                        {new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 0 }).format(buildingUnits.reduce((acc, u) => acc + (u.status === 'occupied' ? u.rent : 0), 0))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
