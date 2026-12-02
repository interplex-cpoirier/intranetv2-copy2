import React, { useState, useMemo } from 'react';
import { Search, Plus, MapPin, Building2, LayoutGrid, List as ListIcon, ChevronRight, Filter, Globe, EyeOff, ShieldCheck, Users, ClipboardCheck, Loader2, Compass, Waves, Wind, ChefHat, Bath, ArrowUpDown, ArrowUp, ArrowDown, ChevronDown, Download, Maximize2, FileText, Car, Coffee, Dumbbell, Calendar, History, Layers } from 'lucide-react';
import { MOCK_BUILDINGS, MOCK_UNITS, MOCK_RESERVATIONS, MOCK_TENANTS } from '../mockData';
import { Card, Badge, Button, SlideOver } from '../components/UI';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatCurrency as formatPrice, cn } from '../lib/utils';
import { Unit, Reservation, Tenant } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export const Buildings: React.FC = () => {
  const navigate = useNavigate();
  const [selectedBuilding, setSelectedBuilding] = useState<string | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [unitSearchTerm, setUnitSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Unités');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [showTechnicalSpecs, setShowTechnicalSpecs] = useState(false);
  const [showAddTag, setShowAddTag] = useState(false);
  const [newTagType, setNewTagType] = useState<'renovating' | 'absent'>('absent');
  
  // Grid filters
  const [filterType, setFilterType] = useState<string>('all');
  const [filterPhase, setFilterPhase] = useState<string>('all');
  const [filterFloor, setFilterFloor] = useState<string>('all');
  const [filterAvailability, setFilterAvailability] = useState<string>('all');
  const [filterDisplay, setFilterDisplay] = useState<string>('all');
  
  // Advanced filters
  const [filterOrientation, setFilterOrientation] = useState<string>('all');
  const [filterAC, setFilterAC] = useState<string>('all');
  const [filterWasher, setFilterWasher] = useState<string>('all');
  const [filterBathrooms, setFilterBathrooms] = useState<string>('all');
  const [filterInclusions, setFilterInclusions] = useState<string[]>([]);

  // Sorting
  const [sortConfig, setSortConfig] = useState<{ key: keyof Unit | 'visits', direction: 'asc' | 'desc' } | null>(null);

  const activeBuilding = MOCK_BUILDINGS.find(b => b.id === selectedBuilding);
  
  const filteredUnits = useMemo(() => {
    let units = MOCK_UNITS.filter(u => u.buildingId === selectedBuilding);
    
    if (unitSearchTerm) {
      units = units.filter(u => u.number.toLowerCase().includes(unitSearchTerm.toLowerCase()));
    }
    
    if (filterType !== 'all') {
      units = units.filter(u => u.type === filterType);
    }
    if (filterPhase !== 'all') {
      units = units.filter(u => u.phase.toString() === filterPhase);
    }
    if (filterFloor !== 'all') {
      units = units.filter(u => u.floor.toString() === filterFloor);
    }
    if (filterAvailability !== 'all') {
      if (filterAvailability === 'available_now') {
        units = units.filter(u => u.availability === 'Maintenant');
      } else if (filterAvailability === 'occupied') {
        units = units.filter(u => u.availability === 'Occupé');
      } else if (filterAvailability === 'soon_30') {
        units = units.filter(u => {
          if (u.availability === 'Maintenant') return true;
          if (u.availability === 'Occupé') return false;
          const date = new Date(u.availability);
          const diffDays = Math.ceil((date.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
          return diffDays >= 0 && diffDays <= 30;
        });
      } else if (filterAvailability === 'soon_90') {
        units = units.filter(u => {
          if (u.availability === 'Maintenant' || u.availability === 'Occupé') return false;
          const date = new Date(u.availability);
          const diffDays = Math.ceil((date.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
          return diffDays > 30 && diffDays <= 90;
        });
      }
    }

    // Advanced filters
    if (filterOrientation !== 'all') {
      units = units.filter(u => u.orientation === filterOrientation);
    }
    if (filterAC !== 'all') {
      const needsAC = filterAC === 'yes';
      units = units.filter(u => u.hasAC === needsAC);
    }
    if (filterWasher !== 'all') {
      const needsWasher = filterWasher === 'yes';
      units = units.filter(u => u.hasWasherDryer === needsWasher);
    }
    if (filterBathrooms !== 'all') {
      units = units.filter(u => u.bathrooms.toString() === filterBathrooms);
    }
    if (filterInclusions.length > 0) {
      units = units.filter(u => 
        filterInclusions.every(inc => u.inclusions?.includes(inc))
      );
    }
    
    if (filterDisplay !== 'all') {
      units = units.filter(u => u.display === filterDisplay);
    }
    
    // Sorting logic
    if (sortConfig !== null) {
      units.sort((a, b) => {
        let aValue: any = a[sortConfig.key as keyof Unit];
        let bValue: any = b[sortConfig.key as keyof Unit];

        // Handle specific keys
        if (sortConfig.key === 'visits') {
          aValue = a.leasingStatus;
          bValue = b.leasingStatus;
        } else if (sortConfig.key === 'availability') {
          const getSortValue = (val: string) => {
            if (val === 'Maintenant') return -1; // Earliest
            if (val === 'Occupé') return Number.MAX_SAFE_INTEGER; // Latest
            const date = new Date(val);
            return isNaN(date.getTime()) ? val : date.getTime();
          };
          aValue = getSortValue(a.availability);
          bValue = getSortValue(b.availability);
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return units;
  }, [selectedBuilding, unitSearchTerm, filterType, filterPhase, filterFloor, filterAvailability, filterDisplay, filterOrientation, filterAC, filterWasher, filterBathrooms, filterInclusions, sortConfig]);

  const requestSort = (key: keyof Unit | 'visits') => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getAvailabilityStatus = (availability: string) => {
    if (availability === 'Occupé') return { label: 'Occupé', variant: 'neutral' as const, colorClass: 'bg-gray-100 text-gray-500' };
    if (availability === 'Maintenant') return { label: 'Maintenant', variant: 'info' as const, colorClass: 'bg-purple-100 text-purple-700' };
    
    // Assume it's a date string YYYY-MM-DD
    const availabilityDate = new Date(availability);
    const today = new Date();
    const diffTime = availabilityDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 30) {
      return { label: availability, variant: 'error' as const, colorClass: 'bg-red-100 text-red-700' };
    } else if (diffDays <= 90) {
      return { label: availability, variant: 'warning' as const, colorClass: 'bg-yellow-100 text-yellow-700' };
    }
    
    return { label: availability, variant: 'info' as const, colorClass: 'bg-blue-100 text-blue-700' };
  };

  const SortIcon = ({ column }: { column: keyof Unit | 'visits' }) => {
    if (!sortConfig || sortConfig.key !== column) return <ArrowUpDown className="w-3 h-3 ml-1 opacity-20" />;
    return sortConfig.direction === 'asc' 
      ? <ArrowUp className="w-3 h-3 ml-1 text-brand-bilodeau" /> 
      : <ArrowDown className="w-3 h-3 ml-1 text-brand-bilodeau" />;
  };

  const uniqueTypes = useMemo(() => Array.from(new Set(MOCK_UNITS.filter(u => u.buildingId === selectedBuilding).map(u => u.type))), [selectedBuilding]);
  const uniqueFloors = useMemo(() => Array.from(new Set(MOCK_UNITS.filter(u => u.buildingId === selectedBuilding).map(u => u.floor))).sort((a, b) => a - b), [selectedBuilding]);

  return (
    <div className="space-y-6">
      {!selectedBuilding ? (
        <>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-brand-charcoal">Immeubles</h2>
              <p className="text-sm text-brand-neutral">Gestion du parc immobilier Bilodeau</p>
            </div>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un immeuble
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {MOCK_BUILDINGS.map(building => (
              <Card 
                key={building.id} 
                className="cursor-pointer group hover:border-brand-bilodeau transition-all transform hover:-translate-y-1"
              >
                <div onClick={() => setSelectedBuilding(building.id)} className="space-y-3">
                  <div className="h-40 -mx-5 -mt-4 bg-gray-200 overflow-hidden relative">
                    <img src={building.photo} alt={building.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 right-3">
                      <Badge variant="success" className="bg-white/90 backdrop-blur-sm border-none shadow-sm text-[9px]">{building.occupancyRate}% Occupé</Badge>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-brand-charcoal tracking-tight">{building.name}</h3>
                    <p className="text-[10px] text-brand-neutral flex items-center font-medium">
                      <MapPin className="w-3 h-3 mr-1" />
                      {building.address}
                    </p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-50">
                    <div className="flex space-x-4">
                      <div className="text-left">
                        <span className="block text-sm font-bold">{building.unitsCount}</span>
                        <span className="text-[9px] text-brand-neutral uppercase font-bold tracking-tight">Unités</span>
                      </div>
                      <div className="text-left">
                        <span className="block text-sm font-bold">2</span>
                        <span className="text-[9px] text-brand-neutral uppercase font-bold tracking-tight">Docu.</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="group-hover:text-brand-bilodeau text-[10px] uppercase font-black tracking-widest px-0">
                      Gérer <ChevronRight className="ml-1 w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-6 animate-in slide-in-from-right duration-300">
          <div className="flex items-center space-x-2 text-sm text-brand-neutral">
            <button onClick={() => setSelectedBuilding(null)} className="hover:text-brand-bilodeau font-medium">Immeubles</button>
            <ChevronRight className="w-4 h-4" />
            <span className="text-brand-charcoal font-bold">{activeBuilding?.name}</span>
          </div>

          <div className="relative h-48 rounded-xl overflow-hidden shadow-sm">
            <img src={activeBuilding?.photo} alt={activeBuilding?.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
              <div className="flex items-end justify-between">
                <div>
                  <h2 className="text-3xl font-black text-white">{activeBuilding?.name}</h2>
                  <p className="text-white/80 text-sm flex items-center mt-1">
                    <MapPin className="w-4 h-4 mr-1 text-brand-bilodeau" />
                    {activeBuilding?.address}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-lg text-white">
                    <p className="text-[8px] uppercase font-bold opacity-60">Unités</p>
                    <p className="text-lg font-black">{activeBuilding?.unitsCount}</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-lg text-white">
                    <p className="text-[8px] uppercase font-bold opacity-60">Occupation</p>
                    <p className="text-lg font-black">{activeBuilding?.occupancyRate}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex border-b border-gray-200">
            {['Unités', 'Stationnements', 'Rangements', 'Appartements moyen terme', 'Réservations'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 py-4 text-xs font-black uppercase tracking-widest border-b-2 transition-colors",
                  activeTab === tab ? "border-brand-bilodeau text-brand-bilodeau" : "border-transparent text-brand-neutral hover:text-brand-charcoal"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* New Grid View with Filters */}
          {activeTab === 'Unités' && (
            <div className="space-y-6">
            <div className="space-y-4">
              {/* Barre de recherche d'unités */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-neutral" />
                <input 
                  type="text" 
                  placeholder="Rechercher par numéro d'unité (ex: 101)..." 
                  value={unitSearchTerm}
                  onChange={(e) => setUnitSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-100 rounded-xl text-sm shadow-sm focus:ring-1 focus:ring-brand-bilodeau/20 outline-none transition-all" 
                />
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex flex-col space-y-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm flex-1">
                  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest">Disponibilité</label>
                  <select 
                    value={filterAvailability} 
                    onChange={(e) => setFilterAvailability(e.target.value)}
                    className="w-full text-xs font-bold p-2 bg-gray-50 border border-gray-200 rounded-md outline-none"
                  >
                    <option value="all">Toutes</option>
                    <option value="available_now">Maintenant</option>
                    <option value="soon_30">Bientôt disponibles (30 jours)</option>
                    <option value="soon_90">Sera disponible (30 à 90 jours)</option>
                    <option value="occupied">Occupées</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest">Type</label>
                  <select 
                    value={filterType} 
                    onChange={(e) => setFilterType(e.target.value)}
                    className="w-full text-xs font-bold p-2 bg-gray-50 border border-gray-200 rounded-md outline-none"
                  >
                    <option value="all">Tous les types</option>
                    {uniqueTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest">Phase</label>
                  <select 
                    value={filterPhase} 
                    onChange={(e) => setFilterPhase(e.target.value)}
                    className="w-full text-xs font-bold p-2 bg-gray-50 border border-gray-200 rounded-md outline-none"
                  >
                    <option value="all">Toutes</option>
                    <option value="1">Phase 1</option>
                    <option value="2">Phase 2</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest">Étage</label>
                  <select 
                    value={filterFloor} 
                    onChange={(e) => setFilterFloor(e.target.value)}
                    className="w-full text-xs font-bold p-2 bg-gray-50 border border-gray-200 rounded-md outline-none"
                  >
                    <option value="all">Tous les étages</option>
                    {uniqueFloors.map(f => <option key={f} value={f}>{f}e étage</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest">Affichage</label>
                  <select 
                    value={filterDisplay} 
                    onChange={(e) => setFilterDisplay(e.target.value)}
                    className="w-full text-xs font-bold p-2 bg-gray-50 border border-gray-200 rounded-md outline-none"
                  >
                    <option value="all">S/O (Tout)</option>
                    <option value="web">WEB (Public)</option>
                    <option value="internal">Interne</option>
                    <option value="hidden">Caché</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <Button 
                    variant={showAdvancedFilters ? "secondary" : "outline"}
                    className="w-full h-[34px] text-xs font-black uppercase tracking-widest"
                    onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                  >
                    <Filter className="w-3 h-3 mr-2" />
                    Plus
                  </Button>
                </div>
              </div>

              {showAdvancedFilters && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-gray-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest flex items-center">
                      <Compass className="w-3 h-3 mr-1" /> Orientation
                    </label>
                    <select 
                      value={filterOrientation} 
                      onChange={(e) => setFilterOrientation(e.target.value)}
                      className="w-full text-xs font-bold p-2 bg-gray-50 border border-gray-200 rounded-md outline-none"
                    >
                      <option value="all">Toutes</option>
                      <option value="Nord">Nord</option>
                      <option value="Sud">Sud</option>
                      <option value="Est">Est</option>
                      <option value="Ouest">Ouest</option>
                    </select>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest flex items-center">
                      <Wind className="w-3 h-3 mr-1" /> Air climatisé
                    </label>
                    <select 
                      value={filterAC} 
                      onChange={(e) => setFilterAC(e.target.value)}
                      className="w-full text-xs font-bold p-2 bg-gray-50 border border-gray-200 rounded-md outline-none"
                    >
                      <option value="all">Indifférent</option>
                      <option value="yes">Oui</option>
                      <option value="no">Non</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest flex items-center">
                      <Waves className="w-3 h-3 mr-1" /> Laveuse-sécheuse
                    </label>
                    <select 
                      value={filterWasher} 
                      onChange={(e) => setFilterWasher(e.target.value)}
                      className="w-full text-xs font-bold p-2 bg-gray-50 border border-gray-200 rounded-md outline-none"
                    >
                      <option value="all">Indifférent</option>
                      <option value="yes">Oui</option>
                      <option value="no">Non</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest flex items-center">
                      <Bath className="w-3 h-3 mr-1" /> Salles de bain
                    </label>
                    <select 
                      value={filterBathrooms} 
                      onChange={(e) => setFilterBathrooms(e.target.value)}
                      className="w-full text-xs font-bold p-2 bg-gray-50 border border-gray-200 rounded-md outline-none"
                    >
                      <option value="all">Toutes</option>
                      <option value="1">1 SDB</option>
                      <option value="2">2 SDB</option>
                    </select>
                  </div>

                  <div className="lg:col-span-4 space-y-2">
                    <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest flex items-center">
                      <ChefHat className="w-3 h-3 mr-1" /> Inclusions
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Frigo', 'Poêle', 'Micro-ondes', 'Lit escamotable', 'Lave-vaisselle'].map(inc => (
                        <button
                          key={inc}
                          onClick={() => {
                            setFilterInclusions(prev => 
                              prev.includes(inc) ? prev.filter(x => x !== inc) : [...prev, inc]
                            );
                          }}
                          className={cn(
                            "px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-tight transition-all",
                            filterInclusions.includes(inc)
                              ? "bg-brand-bilodeau text-white shadow-sm"
                              : "bg-gray-100 text-brand-neutral hover:bg-gray-200"
                          )}
                        >
                          {inc}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-stretch space-x-2">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm flex-1">
            <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100">
                        <th 
                          onClick={() => requestSort('number')}
                          className="sticky left-0 z-20 px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap cursor-pointer !bg-gray-50 hover:bg-gray-100 transition-colors border-r border-gray-200"
                        >
                          <div className="flex items-center"># Unité <SortIcon column="number" /></div>
                        </th>
                        <th 
                          onClick={() => requestSort('type')}
                          className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap cursor-pointer hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center">Type <SortIcon column="type" /></div>
                        </th>
                        
                        {showTechnicalSpecs && (
                          <>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">SDB</th>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">Prix Marché</th>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">Superficie</th>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">Phase</th>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">Orientation</th>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">Lit Esc.</th>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">Frigo</th>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">Four</th>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">L/S</th>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">M-O</th>
                            <th className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap">Nb Lits Esc.</th>
                          </>
                        )}

                        <th 
                          onClick={() => requestSort('rent')}
                          className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap cursor-pointer hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center">Loyer <SortIcon column="rent" /></div>
                        </th>
                        <th 
                          onClick={() => requestSort('availability')}
                          className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap cursor-pointer hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center">Disponibilité <SortIcon column="availability" /></div>
                        </th>
                        <th 
                          onClick={() => requestSort('display')}
                          className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap cursor-pointer hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center">Affichage <SortIcon column="display" /></div>
                        </th>
                        <th 
                          onClick={() => requestSort('leasingStatus')}
                          className="px-4 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest whitespace-nowrap cursor-pointer hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center">Visites / Statut <SortIcon column="leasingStatus" /></div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredUnits.length > 0 ? filteredUnits.map(unit => (
                        <tr 
                          key={unit.id}
                          className="hover:bg-brand-bilodeau/5 transition-colors group cursor-pointer"
                          onClick={(e) => {
                            // Prevent triggering details if selecting from dropdown
                            if ((e.target as HTMLElement).tagName === 'SELECT') return;
                            setSelectedUnit(unit);
                          }}
                        >
                          <td className="sticky left-0 z-10 px-4 py-4 font-black text-brand-charcoal bg-white border-r border-gray-100 group-hover:bg-brand-bilodeau/5 transition-colors">
                            <div className="flex items-center space-x-2">
                              <span>#{unit.number}</span>
                              {unit.status === 'renovating' && (
                                <Badge variant="warning" className="text-[8px] bg-amber-100 text-amber-700 border-amber-200">RÉNOVATION</Badge>
                              )}
                              {unit.status === 'absent' && (
                                <Badge variant="info" className="text-[8px] bg-blue-100 text-blue-700 border-blue-200">ABSENT</Badge>
                              )}
                              {unit.tags?.map(tag => (
                                <Badge key={tag.id} variant={tag.type === 'renovating' ? 'warning' : 'info'} className="text-[8px]">
                                  {tag.type === 'renovating' ? 'RÉNO' : 'ABSENCE'} ({tag.startDate})
                                </Badge>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-4 text-xs font-bold text-brand-charcoal">{unit.type}</td>
                          
                          {showTechnicalSpecs && (
                            <>
                              <td className="px-4 py-4 text-xs font-bold text-brand-neutral">{unit.bathrooms}</td>
                              <td className="px-4 py-4 text-xs font-bold text-brand-charcoal">{formatPrice(unit.marketPrice || 1700)}</td>
                              <td className="px-4 py-4 text-xs font-bold text-brand-neutral">{unit.area} pi2</td>
                              <td className="px-4 py-4 text-xs font-bold text-brand-neutral">{unit.phase}</td>
                              <td className="px-4 py-4 text-xs font-bold text-brand-neutral">{unit.orientation || 'S/O'}</td>
                              <td className="px-4 py-4 text-xs font-bold text-brand-neutral">{unit.hasMurphyBed ? 'Oui' : 'Non'}</td>
                              <td className="px-4 py-4 text-xs font-bold text-brand-neutral">{unit.hasFridge ? 'Oui' : 'Non'}</td>
                              <td className="px-4 py-4 text-xs font-bold text-brand-neutral">{unit.hasOven ? 'Oui' : 'Non'}</td>
                              <td className="px-4 py-4 text-xs font-bold text-brand-neutral">{unit.hasWasherDryer ? 'Oui' : 'Non'}</td>
                              <td className="px-4 py-4 text-xs font-bold text-brand-neutral">{unit.hasMicrowave ? 'Oui' : 'Non'}</td>
                              <td className="px-4 py-4 text-xs font-bold text-brand-neutral">{unit.murphyBedCount || 20}</td>
                            </>
                          )}

                          <td className="px-4 py-4 font-black text-brand-charcoal">{formatPrice(unit.rent)}</td>
                          <td className="px-4 py-4">
                            {(() => {
                              const status = getAvailabilityStatus(unit.availability);
                              return (
                                <Badge variant={status.variant} className={cn("text-[9px]", status.colorClass)}>
                                  {status.label.toUpperCase()}
                                </Badge>
                              );
                            })()}
                          </td>
                          <td className="px-4 py-4">
                            <select 
                              defaultValue={unit.display}
                              className="text-[10px] font-bold p-1 bg-gray-50 border border-gray-100 rounded outline-none focus:border-brand-bilodeau/30"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <option value="web">WEB (Public)</option>
                              <option value="internal">Interne</option>
                              <option value="hidden">Non affiché</option>
                            </select>
                          </td>
                          <td className="px-4 py-4">
                            <select 
                              defaultValue={unit.leasingStatus}
                              className="text-[10px] font-bold p-1 bg-gray-50 border border-gray-100 rounded outline-none focus:border-brand-bilodeau/30"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <option value="for_rent">À louer</option>
                              <option value="planned_visit">Visites planifiées</option>
                              <option value="lease_to_produce">Bail à produire</option>
                            </select>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan={showTechnicalSpecs ? 17 : 6} className="py-20 text-center bg-gray-50/50">
                             <Loader2 className="w-8 h-8 text-brand-neutral/20 animate-spin mx-auto mb-3" />
                             <p className="text-sm text-brand-neutral font-medium">Aucune unité ne correspond à vos filtres.</p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              <Button 
                variant={showTechnicalSpecs ? "secondary" : "outline"}
                className="w-10 flex items-center justify-center rounded-xl transition-all border-gray-200"
                onClick={() => setShowTechnicalSpecs(!showTechnicalSpecs)}
                title="Afficher les données techniques"
              >
                <Plus className={cn("w-5 h-5 transition-transform", showTechnicalSpecs && "rotate-45")} />
              </Button>
            </div>
          </div>
          )}

          {activeTab === 'Réservations' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-sm font-black uppercase tracking-widest text-brand-neutral">Réservations en cours</h3>
                  <p className="text-[10px] font-bold text-gray-400">Gérer les accès aux commodités et services</p>
                </div>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Nouvelle réservation
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { type: 'salle', label: 'Salles', icon: Users, color: 'bg-blue-100 text-blue-700' },
                  { type: 'studio', label: 'Studios invité', icon: Building2, color: 'bg-purple-100 text-purple-700' },
                  { type: 'auto', label: 'Comobile', icon: Car, color: 'bg-green-100 text-green-700' },
                  { type: 'commodite', label: 'Commodités', icon: Dumbbell, color: 'bg-amber-100 text-amber-700' },
                ].map((cat) => (
                  <Card key={cat.type} className="p-4 border-none bg-gray-50 flex items-center space-x-4">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", cat.color)}>
                      <cat.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-brand-charcoal">{cat.label}</p>
                      <p className="text-sm font-black text-brand-bilodeau">
                        {MOCK_RESERVATIONS.filter(r => r.buildingId === selectedBuilding && r.resourceType === cat.type).length} actives
                      </p>
                    </div>
                  </Card>
                ))}
              </div>

              <Card className="p-0 border-gray-100 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100">
                        <th className="px-5 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Ressource</th>
                        <th className="px-5 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Locataire</th>
                        <th className="px-5 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Date</th>
                        <th className="px-5 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Heure</th>
                        <th className="px-5 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Statut</th>
                        <th className="px-5 py-3 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {MOCK_RESERVATIONS.filter(r => r.buildingId === selectedBuilding).map((res) => (
                        <tr key={res.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center space-x-3">
                              <div className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center",
                                res.resourceType === 'auto' ? "bg-green-50 text-green-600" :
                                res.resourceType === 'studio' ? "bg-purple-50 text-purple-600" :
                                res.resourceType === 'commodite' ? "bg-amber-50 text-amber-600" :
                                "bg-blue-50 text-blue-600"
                              )}>
                                {res.resourceType === 'auto' ? <Car className="w-4 h-4" /> :
                                 res.resourceType === 'studio' ? <Building2 className="w-4 h-4" /> :
                                 res.resourceType === 'commodite' ? <Dumbbell className="w-4 h-4" /> :
                                 <Users className="w-4 h-4" />}
                              </div>
                              <span className="text-xs font-black text-brand-charcoal">{res.resourceName}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-brand-charcoal">{res.tenantName}</span>
                              <span className="text-[10px] font-medium text-brand-neutral uppercase">App. {res.unitNumber}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center text-xs font-bold text-brand-charcoal">
                              <Calendar className="w-3 h-3 mr-2 text-brand-neutral" />
                              {res.date}
                            </div>
                          </td>
                          <td className="px-5 py-4 text-xs font-black text-brand-charcoal">
                            {res.startTime} - {res.endTime}
                          </td>
                          <td className="px-5 py-4">
                            <Badge variant={res.status === 'confirmed' ? 'success' : res.status === 'pending' ? 'warning' : 'error'} className="text-[9px]">
                              {res.status.toUpperCase()}
                            </Badge>
                          </td>
                          <td className="px-5 py-4">
                            <button className="text-[10px] font-black uppercase tracking-widest text-brand-bilodeau hover:underline">
                              Gérer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {(activeTab === 'Stationnements' || activeTab === 'Rangements' || activeTab === 'Appartements moyen terme') && (
            <div className="py-20 flex flex-col items-center justify-center text-center bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                 <Loader2 className="w-8 h-8 text-brand-neutral/20 animate-spin" />
               </div>
               <p className="text-sm font-bold text-brand-neutral uppercase tracking-widest">Section {activeTab} en cours de chargement</p>
            </div>
          )}
        </div>
      )}

      {/* Unit Detail SlideOver (Keep or update as needed) */}
      <SlideOver 
        isOpen={!!selectedUnit} 
        onClose={() => {
          setSelectedUnit(null);
          setShowTechnicalSpecs(false);
        }} 
        title={`Unité #${selectedUnit?.number} - ${activeBuilding?.name}`}
      >
        {selectedUnit && (
          <div className="space-y-6">
            {/* Blueprint Section */}
            <div className="relative group overflow-hidden rounded-xl border border-gray-100 bg-gray-50 mb-4">
              <img 
                src="https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&q=80&w=800" 
                alt="Plan technique"
                className="w-full h-48 object-contain p-4 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2 left-2">
                <Badge variant="neutral" className="bg-brand-charcoal/80 text-white border-none backdrop-blur-sm text-[8px] tracking-widest">BLUEPRINT TECHNIQUE</Badge>
              </div>
              <div className="absolute bottom-3 right-3">
                <button className="p-2 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200 shadow-sm hover:bg-white transition-colors">
                  <Maximize2 className="w-4 h-4 text-brand-charcoal" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-gray-50 border-none">
                <p className="text-[10px] uppercase font-bold text-brand-neutral leading-relaxed">Statut actuel</p>
                <Badge variant={selectedUnit.status === 'occupied' ? 'success' : 'error'} className="mt-1">
                  {selectedUnit.status.toUpperCase()}
                </Badge>
              </Card>
              <Card className="bg-gray-50 border-none">
                <p className="text-[10px] uppercase font-bold text-brand-neutral leading-relaxed">Loyer mensuel</p>
                <p className="text-xl font-black mt-1">{formatPrice(selectedUnit.rent)}</p>
              </Card>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <h4 className="text-xs font-black uppercase text-brand-neutral tracking-widest">Tags actifs & État</h4>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-6 text-[9px] font-black uppercase tracking-widest text-brand-bilodeau"
                  onClick={() => setShowAddTag(!showAddTag)}
                >
                  <Plus className="w-3 h-3 mr-1" /> {showAddTag ? 'Annuler' : 'Ajouter un tag'}
                </Button>
              </div>

              <AnimatePresence>
                {showAddTag && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden mb-4"
                  >
                    <Card className="bg-brand-bilodeau/5 border-brand-bilodeau/20 p-4 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-brand-neutral">Type de tag</label>
                          <select 
                            value={newTagType}
                            onChange={(e) => setNewTagType(e.target.value as any)}
                            className="w-full text-xs font-bold p-2 bg-white border border-gray-200 rounded-md outline-none"
                          >
                            <option value="absent">Absence prolongée</option>
                            <option value="renovating">Rénovation</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-brand-neutral">Début</label>
                          <input type="date" className="w-full text-xs font-bold p-2 bg-white border border-gray-200 rounded-md outline-none" />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-brand-neutral">Fin prévue</label>
                          <input type="date" className="w-full text-xs font-bold p-2 bg-white border border-gray-200 rounded-md outline-none" />
                        </div>
                        <div className="flex items-end">
                          <Button size="sm" className="w-full h-[34px] text-[10px] uppercase font-black tracking-widest" onClick={() => setShowAddTag(false)}>
                            Confirmer
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {selectedUnit.tags && selectedUnit.tags.length > 0 ? (
                <div className="space-y-2">
                  {selectedUnit.tags.map(tag => (
                    <div key={tag.id} className="p-2 bg-gray-50 rounded-lg flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge variant={tag.type === 'renovating' ? 'warning' : 'info'} className="text-[9px]">
                          {tag.type === 'renovating' ? 'Rénovation' : 'Absence prolongée'}
                        </Badge>
                        <span className="text-[10px] font-bold text-brand-neutral">{tag.startDate} au {tag.endDate}</span>
                      </div>
                      <button className="text-[10px] font-bold text-red-500 hover:underline">Supprimer</button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[10px] text-brand-neutral italic px-1">Aucun tag actif (Rénovation ou Absence) pour cette unité.</p>
              )}

              <div className="grid grid-cols-2 gap-y-4 pt-2">
                <div>
                  <p className="text-xs text-brand-neutral">Type d'unité</p>
                  <p className="text-sm font-bold">{selectedUnit.type}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-neutral">Superficie</p>
                  <p className="text-sm font-bold">{selectedUnit.area} pi²</p>
                </div>
                <div>
                  <p className="text-xs text-brand-neutral">Phase</p>
                  <p className="text-sm font-bold">{selectedUnit.phase}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-neutral">Étage</p>
                  <p className="text-sm font-bold">{selectedUnit.floor}e</p>
                </div>
                <div>
                  <p className="text-xs text-brand-neutral">Salles de bain</p>
                  <p className="text-sm font-bold">{selectedUnit.bathrooms}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-neutral">Orientation</p>
                  <p className="text-sm font-bold">{selectedUnit.orientation || 'Non spécifiée'}</p>
                </div>
              </div>

              {/* Technical Specs Toggle */}
              <div className="pt-2">
                <button 
                  onClick={() => setShowTechnicalSpecs(!showTechnicalSpecs)}
                  className="w-full py-3 px-4 flex items-center justify-between bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
                >
                  <span className="text-xs font-black uppercase tracking-widest text-brand-charcoal">Plus de spécifications</span>
                  <ChevronDown className={cn("w-4 h-4 text-brand-neutral transition-transform duration-300", showTechnicalSpecs && "rotate-180")} />
                </button>
                
                <AnimatePresence>
                  {showTechnicalSpecs && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 space-y-4 border-x border-b border-gray-50 rounded-b-xl">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-[10px] uppercase font-bold text-brand-neutral tracking-tight">Poignée du frigo</p>
                            <p className="text-xs font-bold">À gauche</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase font-bold text-brand-neutral tracking-tight">Fini électros</p>
                            <p className="text-xs font-bold">Inox brossé</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase font-bold text-brand-neutral tracking-tight">Rénovations</p>
                            <p className="text-xs font-bold">Mars 2024</p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase font-bold text-brand-neutral tracking-tight">Couleur parasol</p>
                            <p className="text-xs font-bold">Gris anthracite</p>
                          </div>
                          <div className="col-span-2">
                             <p className="text-[10px] uppercase font-bold text-brand-neutral tracking-tight">Notes techniques</p>
                             <p className="text-xs text-gray-600 mt-1">Plancher chauffant dans la salle de bain. Prises USB-C intégrées dans la cuisine.</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-2 gap-y-4 pt-4 border-t border-gray-100">
                <div>
                  <p className="text-xs text-brand-neutral">Air climatisé</p>
                  <p className="text-sm font-bold">{selectedUnit.hasAC ? 'Oui' : 'Non'}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-neutral">Laveuse-sécheuse</p>
                  <p className="text-sm font-bold">{selectedUnit.hasWasherDryer ? 'Oui' : 'Non'}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-brand-neutral mb-2">Inclusions</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedUnit.inclusions && selectedUnit.inclusions.length > 0 ? (
                      selectedUnit.inclusions.map(inc => (
                        <Badge key={inc} variant="info" className="text-[9px] uppercase tracking-tighter">
                          {inc}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-xs italic text-brand-neutral">Aucune inclusion spécifiée</span>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-brand-neutral">Disponibilité</p>
                  <p className="text-sm font-bold">{selectedUnit.availability}</p>
                </div>
              </div>
            </div>

            {/* Tenants Sections */}
            <div className="space-y-6 pt-6 border-t border-gray-100">
              {/* Locataires Actuels */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-brand-neutral tracking-widest flex items-center">
                  <Users className="w-3 h-3 mr-2" /> Locataires
                </h4>
                {(() => {
                  const currentTenants = MOCK_TENANTS.filter(t => 
                    t.unitId === selectedUnit.id && 
                    ['active', 'to_renew', 'not_renewed'].includes(t.status)
                  );
                  
                  if (currentTenants.length === 0) return <p className="text-[10px] text-brand-neutral italic px-1">Aucun locataire actif</p>;
                  
                  return currentTenants.map(tenant => (
                    <div key={tenant.id} className="p-3 bg-brand-bilodeau/5 rounded-lg border border-brand-bilodeau/10 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-brand-bilodeau text-white rounded-full flex items-center justify-center font-bold text-xs">
                          {tenant.firstName[0]}{tenant.lastName[0]}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-brand-charcoal">{tenant.firstName} {tenant.lastName}</p>
                          <p className="text-[9px] text-brand-neutral font-medium">
                            Arrivée: {tenant.leaseStart || 'S/O'} • Départ: {tenant.leaseEnd || 'S/O'}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="h-7 text-[9px] font-black uppercase tracking-widest hover:text-brand-bilodeau" onClick={() => navigate(`/locataires`)}>
                        Voir profil
                      </Button>
                    </div>
                  ));
                })()}
              </div>

              {/* Locataires Précédents */}
              <div className="space-y-3 opacity-70">
                <h4 className="text-xs font-black uppercase text-brand-neutral tracking-widest flex items-center">
                  <History className="w-3 h-3 mr-2" /> Locataires précédents
                </h4>
                {(() => {
                  const formerTenants = MOCK_TENANTS.filter(t => 
                    t.unitId === selectedUnit.id && t.status === 'former'
                  );
                  
                  if (formerTenants.length === 0) return <p className="text-[10px] text-brand-neutral italic px-1">Aucun locataire précédent</p>;
                  
                  return formerTenants.map(tenant => (
                    <div key={tenant.id} className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center font-bold text-xs text-brand-neutral">
                          {tenant.firstName[0]}{tenant.lastName[0]}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-brand-charcoal">{tenant.firstName} {tenant.lastName}</p>
                          <p className="text-[9px] text-brand-neutral font-medium">
                             Du {tenant.leaseStart || 'S/O'} au {tenant.leaseEnd || 'S/O'}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="h-7 text-[9px] font-black uppercase tracking-widest hover:text-brand-bilodeau" onClick={() => navigate(`/locataires`)}>
                        Profil
                      </Button>
                    </div>
                  ));
                })()}
              </div>

              {/* Prochains Locataires */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-brand-neutral tracking-widest flex items-center">
                  <Calendar className="w-3 h-3 mr-2" /> Prochains locataires
                </h4>
                {(() => {
                  const upcomingTenants = MOCK_TENANTS.filter(t => 
                    t.unitId === selectedUnit.id && t.status === 'upcoming'
                  );
                  
                  if (upcomingTenants.length === 0) return <p className="text-[10px] text-brand-neutral italic px-1">Aucun locataire futur prévu</p>;
                  
                  return upcomingTenants.map(tenant => (
                    <div key={tenant.id} className="p-3 bg-amber-50 rounded-lg border border-amber-100 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold text-xs">
                          {tenant.firstName[0]}{tenant.lastName[0]}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-brand-charcoal">{tenant.firstName} {tenant.lastName}</p>
                          <p className="text-[9px] text-amber-700 font-bold uppercase tracking-tight">
                            Entrée prévue: {tenant.leaseStart || 'S/O'}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="h-7 text-[9px] font-black uppercase tracking-widest hover:text-brand-bilodeau" onClick={() => navigate(`/locataires`)}>
                        Profil
                      </Button>
                    </div>
                  ));
                })()}
              </div>
            </div>

            <div className="flex flex-col space-y-3 pt-6 border-t font-sans">
              <Button className="flex items-center justify-center">
                <ClipboardCheck className="w-4 h-4 mr-2" />
                Générer contrat de bail
              </Button>
              <Button variant="outline" className="flex items-center justify-center border-gray-200 hover:border-brand-bilodeau hover:text-brand-bilodeau">
                <Download className="w-4 h-4 mr-2" />
                Fichier technique (PDF)
              </Button>
              <Button variant="ghost" className="flex items-center justify-center h-8 text-[10px] font-black uppercase tracking-widest text-brand-bilodeau hover:bg-brand-bilodeau/5">
                <Layers className="w-3.5 h-3.5 mr-2" />
                Plan de l'étage
              </Button>
            </div>
          </div>
        )}

      </SlideOver>
    </div>
  );
};
