import React, { useState } from 'react';
import { Search, Filter, Phone, Mail, FileText, History, DollarSign, User as UserIcon, ChevronRight, Building2, Layout, DoorOpen, Bath, Layers, Sparkles, Box, Archive, Car, Pencil, Plus, Users, ShieldCheck, Bike, ExternalLink } from 'lucide-react';
import { MOCK_TENANTS, MOCK_BUILDINGS, MOCK_UNITS } from '../mockData';
import { Card, Badge, Button, SlideOver } from '../components/UI';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { Tenant } from '../types';

export const Tenants: React.FC = () => {
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [activeTab, setActiveTab] = useState('Informations');

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active': return 'Locataire';
      case 'former': return 'Ancien locataire';
      case 'upcoming': return 'Bientôt locataire';
      case 'not_renewed': return 'Locataire non renouvelé';
      case 'to_renew': return 'Locataire à renouveler';
      default: return status;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'former': return 'neutral';
      case 'upcoming': return 'info';
      case 'not_renewed': return 'error';
      case 'to_renew': return 'warning';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-brand-charcoal">Locataires</h2>
          <p className="text-sm text-brand-neutral">Gestion des résidents et candidats</p>
        </div>
        <div className="flex space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-neutral" />
            <input 
              type="text" 
              placeholder="Rechercher un locataire..." 
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-bilodeau/20 w-64"
            />
          </div>
          <Button variant="secondary" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filtres
          </Button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest">Statut</th>
              <th className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest">Nom Complet</th>
              <th className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest">Unité</th>
              <th className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest">Immeuble</th>
              <th className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest">Fin de Bail</th>
              <th className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest text-right">Colocataires</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_TENANTS.map(tenant => {
              const building = MOCK_BUILDINGS.find(b => b.id === tenant.buildingId);
              const unit = MOCK_UNITS.find(u => u.id === tenant.unitId);
              
              return (
                <tr 
                  key={tenant.id} 
                  onClick={() => setSelectedTenant(tenant)}
                  className="hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4">
                    <Badge variant={getStatusVariant(tenant.status)}>
                      {getStatusLabel(tenant.status).toUpperCase()}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 font-bold text-brand-charcoal">{tenant.firstName} {tenant.lastName}</td>
                  <td className="px-6 py-4 text-brand-neutral font-medium">#{unit?.number}</td>
                  <td className="px-6 py-4 text-brand-neutral">{building?.name}</td>
                  <td className="px-6 py-4 text-brand-neutral">{formatDate(tenant.leaseEnd)}</td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-bold text-brand-neutral">
                      {tenant.roommateCount}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <SlideOver 
        isOpen={!!selectedTenant} 
        onClose={() => setSelectedTenant(null)} 
        title={`${selectedTenant?.firstName} ${selectedTenant?.lastName}`}
      >
        {selectedTenant && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-brand-bilodeau/10 text-brand-bilodeau rounded-full flex items-center justify-center text-xl font-black border-2 border-brand-bilodeau/20">
                  {selectedTenant.firstName[0]}{selectedTenant.lastName[0]}
                </div>
                <div>
                  <h3 className="text-xl font-black text-brand-charcoal">{selectedTenant.firstName} {selectedTenant.lastName}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge variant={getStatusVariant(selectedTenant.status)}>
                      {getStatusLabel(selectedTenant.status).toUpperCase()}
                    </Badge>
                    <span className="text-[10px] font-black text-brand-neutral uppercase tracking-widest">
                      {MOCK_BUILDINGS.find(b => b.id === selectedTenant.buildingId)?.name} — App. {MOCK_UNITS.find(u => u.id === selectedTenant.unitId)?.number}
                    </span>
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm" className="h-9 px-4 text-[10px] uppercase font-black tracking-widest flex items-center shadow-sm">
                <FileText className="w-3.5 h-3.5 mr-2 text-brand-bilodeau" />
                Voir le bail
              </Button>
            </div>

            <div className="flex border-b border-gray-100">
              {['Informations', 'Bail', 'Documents', `Colocataires (${selectedTenant.roommateCount})`].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-4 py-2 text-xs font-bold border-b-2 transition-colors",
                    activeTab === tab ? "border-brand-bilodeau text-brand-bilodeau" : "border-transparent text-brand-neutral"
                  )}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="space-y-6 animate-in fade-in duration-300">
              {activeTab === 'Informations' && (
                <div className="space-y-6">
                  {/* Coordonnées */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <p className="text-[10px] uppercase font-black text-brand-neutral tracking-widest mb-1">Téléphone</p>
                        <p className="text-sm font-bold flex items-center text-brand-charcoal">
                          <Phone className="w-3.5 h-3.5 mr-2 text-brand-bilodeau" />
                          {selectedTenant.phone}
                        </p>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <p className="text-[10px] uppercase font-black text-brand-neutral tracking-widest mb-1">Courriel</p>
                        <p className="text-sm font-bold flex items-center text-brand-charcoal">
                          <Mail className="w-3.5 h-3.5 mr-2 text-brand-bilodeau" />
                          {selectedTenant.email}
                        </p>
                      </div>
                    </div>

                    {/* Garant & Contact d'urgence */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between px-1">
                        <h5 className="text-[10px] font-black uppercase tracking-widest text-brand-neutral">Garant & Contact d'urgence</h5>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Garant */}
                        <div className="p-4 bg-amber-50/50 border border-amber-100 rounded-xl space-y-3">
                          <div className="flex items-center space-x-2">
                            <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                            <h5 className="text-[9px] font-black uppercase tracking-widest text-amber-800">Information du Garant</h5>
                          </div>
                          {selectedTenant.guarantorName ? (
                            <div className="space-y-2">
                              <div>
                                <p className="text-[8px] uppercase font-bold text-amber-600 tracking-wider">Nom</p>
                                <p className="text-xs font-bold text-brand-charcoal">{selectedTenant.guarantorName}</p>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <p className="text-[8px] uppercase font-bold text-amber-600 tracking-wider">Téléphone</p>
                                  <p className="text-xs font-bold text-brand-charcoal">{selectedTenant.guarantorPhone}</p>
                                </div>
                                <div>
                                  <p className="text-[8px] uppercase font-bold text-amber-600 tracking-wider">Courriel</p>
                                  <p className="text-xs font-bold text-brand-charcoal truncate">{selectedTenant.guarantorEmail}</p>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <p className="text-[10px] text-amber-700 italic">Aucun garant renseigné</p>
                          )}
                        </div>

                        {/* Contact d'urgence */}
                        <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl space-y-3">
                          <div className="flex items-center space-x-2">
                            <Phone className="w-3.5 h-3.5 text-blue-600" />
                            <h5 className="text-[9px] font-black uppercase tracking-widest text-blue-800">Contact d'urgence</h5>
                          </div>
                          {selectedTenant.emergencyName ? (
                            <div className="space-y-2">
                              <div>
                                <p className="text-[8px] uppercase font-bold text-blue-600 tracking-wider">Nom</p>
                                <p className="text-xs font-bold text-brand-charcoal">{selectedTenant.emergencyName}</p>
                              </div>
                              <div>
                                <p className="text-[8px] uppercase font-bold text-blue-600 tracking-wider">Téléphone</p>
                                <p className="text-xs font-bold text-brand-charcoal">{selectedTenant.emergencyPhone}</p>
                              </div>
                            </div>
                          ) : (
                            <p className="text-[10px] text-blue-700 italic">Aucun contact d'urgence</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Détails de l'unité */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] uppercase font-black text-brand-neutral tracking-widest border-b pb-2">Détails de l'unité</h4>
                    
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                      <div className="flex items-start space-x-3">
                        <Layout className="w-4 h-4 text-brand-bilodeau mt-0.5" />
                        <div>
                          <p className="text-[10px] font-bold text-brand-neutral uppercase">Type d'unité</p>
                          <p className="text-sm font-bold text-brand-charcoal">Studio</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Layers className="w-4 h-4 text-brand-bilodeau mt-0.5" />
                        <div>
                          <p className="text-[10px] font-bold text-brand-neutral uppercase">Étage</p>
                          <p className="text-sm font-bold text-brand-charcoal">4</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <DoorOpen className="w-4 h-4 text-brand-bilodeau mt-0.5" />
                        <div>
                          <p className="text-[10px] font-bold text-brand-neutral uppercase">Chambres</p>
                          <p className="text-sm font-bold text-brand-charcoal">0</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Bath className="w-4 h-4 text-brand-bilodeau mt-0.5" />
                        <div>
                          <p className="text-[10px] font-bold text-brand-neutral uppercase">Salle de bain</p>
                          <p className="text-sm font-bold text-brand-charcoal">1</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                       <button className="flex items-center text-[10px] font-black uppercase tracking-widest text-brand-bilodeau hover:underline">
                         <FileText className="w-3 h-3 mr-1.5" /> Plan de l'unité
                       </button>
                       <button className="flex items-center text-[10px] font-black uppercase tracking-widest text-brand-bilodeau hover:underline">
                         <Layers className="w-3 h-3 mr-1.5" /> Plan de l'étage
                       </button>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div className="flex items-start space-x-3">
                        <Sparkles className="w-4 h-4 text-brand-bilodeau mt-0.5" />
                        <div>
                          <p className="text-[10px] font-bold text-brand-neutral uppercase">Particularités</p>
                          <p className="text-sm font-bold text-brand-charcoal">Balcon, climatisation, douche, lit escamotable</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Archive className="w-4 h-4 text-brand-bilodeau mt-0.5" />
                        <div>
                          <p className="text-[10px] font-bold text-brand-neutral uppercase">Électroménagers</p>
                          <p className="text-sm font-bold text-brand-charcoal">Poêle et frigo</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Services & Équipements */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-[10px] uppercase font-black text-brand-neutral tracking-widest border-b pb-2">Services & Équipements</h4>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-center space-x-3">
                          <Phone className="w-4 h-4 text-brand-neutral" />
                          <span className="text-xs font-bold text-brand-charcoal">Intercom</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-black text-brand-bilodeau">{selectedTenant.intercomName || '155'}</span>
                          <button className="text-[10px] font-black uppercase tracking-widest text-brand-neutral hover:text-brand-bilodeau flex items-center">
                            <Pencil className="w-2.5 h-2.5 mr-1" /> Modifier
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-center space-x-3">
                          <Box className="w-4 h-4 text-brand-neutral" />
                          <span className="text-xs font-bold text-brand-charcoal">Expedibox</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-black text-brand-bilodeau">{selectedTenant.expediboxName || '2'}</span>
                          <button className="text-[10px] font-black uppercase tracking-widest text-brand-neutral hover:text-brand-bilodeau flex items-center">
                            <Plus className="w-2.5 h-2.5 mr-1" /> Ajouter
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-center space-x-3">
                          <Archive className="w-4 h-4 text-brand-neutral" />
                          <span className="text-xs font-bold text-brand-charcoal">Rangement</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-black text-brand-bilodeau">17</span>
                          <button className="text-[10px] font-black uppercase tracking-widest text-brand-neutral hover:text-brand-bilodeau flex items-center">
                            <Plus className="w-2.5 h-2.5 mr-1" /> Ajouter
                          </button>
                        </div>
                      </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <div className="flex items-center space-x-3">
                            <Bike className="w-4 h-4 text-brand-neutral" />
                            <span className="text-xs font-bold text-brand-charcoal">Case de vélo</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="text-sm font-black text-brand-bilodeau">{selectedTenant.bikeLockerNumber || '—'}</span>
                            <button className="text-[10px] font-black uppercase tracking-widest text-brand-neutral hover:text-brand-bilodeau flex items-center">
                              {selectedTenant.bikeLockerNumber ? <Pencil className="w-2.5 h-2.5 mr-1" /> : <Plus className="w-2.5 h-2.5 mr-1" />}
                              {selectedTenant.bikeLockerNumber ? 'Modifier' : 'Ajouter'}
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                          <div className="flex items-center space-x-3">
                            <Car className="w-4 h-4 text-brand-neutral" />
                            <span className="text-xs font-bold text-brand-charcoal">Stationnement</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="text-sm font-black text-brand-bilodeau">457</span>
                            <button className="text-[10px] font-black uppercase tracking-widest text-brand-neutral hover:text-brand-bilodeau flex items-center">
                              <Plus className="w-2.5 h-2.5 mr-1" /> Ajouter
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-2">
                        {selectedTenant.bikeLockerFee && (
                          <div className="p-3 bg-brand-bilodeau/5 rounded-lg border border-brand-bilodeau/10">
                            <p className="text-[10px] uppercase font-black text-brand-neutral tracking-widest mb-1">Coût Vélo</p>
                            <p className="text-lg font-black text-brand-bilodeau">{formatCurrency(selectedTenant.bikeLockerFee)}</p>
                          </div>
                        )}
                        <div className="p-3 bg-brand-bilodeau/5 rounded-lg border border-brand-bilodeau/10">
                          <p className="text-[10px] uppercase font-black text-brand-neutral tracking-widest mb-1">Coût Stationnement</p>
                          <p className="text-lg font-black text-brand-bilodeau">250$</p>
                        </div>
                        <div className={cn("p-3 bg-gray-50 rounded-lg border border-gray-100", !selectedTenant.bikeLockerFee && "col-start-2")}>
                          <p className="text-[10px] uppercase font-black text-brand-neutral tracking-widest mb-1">Véhicule</p>
                          <p className="text-xs font-bold text-brand-charcoal">Tucson 2021 blanc</p>
                          <p className="text-[10px] font-black text-brand-neutral font-mono uppercase">w99wyp</p>
                        </div>
                      </div>
                    </div>

                    {/* Appartements précédents */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-[10px] uppercase font-black text-brand-neutral tracking-widest border-b pb-2">Appartements précédents</h4>
                      {selectedTenant.previousUnits && selectedTenant.previousUnits.length > 0 ? (
                        <div className="space-y-2">
                          {selectedTenant.previousUnits.map((unit, idx) => (
                            <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div className="p-2 bg-white border border-gray-100 rounded-lg">
                                  <Building2 className="w-4 h-4 text-brand-neutral" />
                                </div>
                                <div>
                                  <p className="text-xs font-bold text-brand-charcoal">{unit.buildingName} — App. {unit.unitNumber}</p>
                                  <p className="text-[10px] text-brand-neutral font-medium">Entrée: {unit.leaseStart} • Sortie: {unit.leaseEnd}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[10px] text-brand-neutral italic px-1">Aucun historique d'appartement</p>
                      )}
                    </div>

                    <div className="space-y-2 pt-4">
                      <p className="text-[10px] uppercase font-black text-brand-neutral tracking-widest">Notes internes</p>
                      <textarea 
                        className="w-full h-24 p-3 text-sm bg-gray-50 rounded-lg border border-gray-100 focus:outline-none focus:ring-1 focus:ring-brand-bilodeau/20"
                        placeholder="Commentaires sur le locataire..."
                      ></textarea>
                    </div>

                    {/* Lien vers Vigile */}
                    <div className="pt-6 border-t border-gray-100">
                      <a 
                        href="#" 
                        onClick={(e) => e.preventDefault()} // Normalement un lien vers vigile.ca ou similaire
                        className="flex items-center justify-center space-x-2 p-3 bg-gray-50 rounded-xl border border-dashed border-gray-200 text-brand-neutral hover:text-brand-bilodeau hover:border-brand-bilodeau/50 transition-all group"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Accéder à la plateforme Vigile</span>
                      </a>
                    </div>
                  </div>
                )}

              {activeTab === 'Bail' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="bg-gray-50 border-none">
                      <p className="text-[10px] uppercase font-bold text-brand-neutral">Loyer Actuel</p>
                      <p className="text-xl font-black text-brand-bilodeau">{formatCurrency(1450)}</p>
                    </Card>
                    <Card className="bg-gray-50 border-none">
                      <p className="text-[10px] uppercase font-bold text-brand-neutral">Date fin de bail</p>
                      <p className="text-xl font-black">{formatDate(selectedTenant.leaseEnd)}</p>
                    </Card>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Button variant="outline" className="w-full flex items-center justify-center">
                      <FileText className="w-4 h-4 mr-2" />
                      Voir le bail complet (PDF)
                    </Button>
                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1">Générer avis de renouvellement</Button>
                      <Button className="flex-1">Renouveler bail</Button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab.toUpperCase().includes('COLOCATAIRES') && (
                <div className="space-y-4">
                  <h4 className="text-[10px] uppercase font-black text-brand-neutral tracking-widest border-b pb-2">Colocataires liés</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {selectedTenant.roommateIds && selectedTenant.roommateIds.length > 0 ? (
                      selectedTenant.roommateIds.map(rmId => {
                        const roommate = MOCK_TENANTS.find(t => t.id === rmId);
                        if (!roommate) return null;
                        return (
                          <button
                            key={roommate.id}
                            onClick={() => {
                              setSelectedTenant(roommate);
                              setActiveTab('Informations');
                            }}
                            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-brand-bilodeau hover:bg-brand-bilodeau/5 transition-all group text-left"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center font-bold text-brand-charcoal active:scale-95 transition-transform">
                                {roommate.firstName[0]}{roommate.lastName[0]}
                              </div>
                              <div>
                                <p className="text-sm font-black text-brand-charcoal group-hover:text-brand-bilodeau transition-colors">
                                  {roommate.firstName} {roommate.lastName}
                                </p>
                                <p className="text-[10px] text-brand-neutral uppercase tracking-widest">Voir le profil</p>
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-brand-neutral group-hover:text-brand-bilodeau group-hover:translate-x-1 transition-all" />
                          </button>
                        );
                      })
                    ) : (
                      <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        <Users className="w-8 h-8 text-brand-neutral mx-auto mb-2 opacity-20" />
                        <p className="text-xs text-brand-neutral">Aucun colocataire enregistré</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'Paiements' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-green-50 p-4 rounded-lg border border-green-100 text-green-800">
                    <span className="text-sm font-bold">Compte à jour</span>
                    <span className="text-xl font-black">{formatCurrency(0)}</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between p-3 border-b">
                      <div>
                        <p className="text-sm font-bold">Loyer Mai 2024</p>
                        <p className="text-xs text-brand-neutral">1er Mai 2024</p>
                      </div>
                      <Badge variant="success">PAYÉ</Badge>
                    </div>
                    <div className="flex justify-between p-3 border-b">
                      <div>
                        <p className="text-sm font-bold">Loyer Avril 2024</p>
                        <p className="text-xs text-brand-neutral">1er Avril 2024</p>
                      </div>
                      <Badge variant="success">PAYÉ</Badge>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </SlideOver>
    </div>
  );
};
