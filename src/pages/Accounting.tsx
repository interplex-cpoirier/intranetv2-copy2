import React, { useState } from 'react';
import { 
  CircleDollarSign, 
  UserPlus, 
  FileText, 
  BarChart3, 
  Send, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight,
  Search,
  Building2,
  Trash2,
  Save,
  CloudLightning,
  ExternalLink,
  Upload
} from 'lucide-react';
import { PENDING_ACCOUNTING_TENANTS, MOCK_BUILDINGS } from '../mockData';
import { Card, Badge, Button, SlideOver } from '../components/UI';
import { cn, formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Accounting: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pending' | 'renewals'>('pending');
  const [selectedTenant, setSelectedTenant] = useState<any | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isBatchSending, setIsBatchSending] = useState(false);

  // Stats for the overview
  const stats = {
    pendingFinalization: PENDING_ACCOUNTING_TENANTS.length,
    renewalNoticesDue: 8
  };

  const handleSyncHopem = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-brand-charcoal">Administration</h2>
          <p className="text-sm text-brand-neutral">Validation de baux, rapports financiers et gabarits</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Send className="w-4 h-4 mr-2" />
            Envoyer un avis manuellement
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Tout exporter (CSV)
          </Button>
          <Button size="sm">
            <BarChart3 className="w-4 h-4 mr-2" />
            Nouveau rapport
          </Button>
        </div>
      </div>

      {/* Tabs Layout */}
      <div className="space-y-6">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'pending', label: 'Nouvelles fiches à créer', icon: UserPlus },
            { id: 'renewals', label: 'Avis de renouvellement', icon: Send },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "px-6 py-4 flex items-center space-x-3 text-xs font-black uppercase tracking-widest border-b-2 transition-all",
                activeTab === tab.id 
                  ? "border-brand-bilodeau text-brand-bilodeau bg-brand-bilodeau/5" 
                  : "border-transparent text-brand-neutral hover:text-brand-charcoal hover:bg-gray-50"
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.id === 'pending' && stats.pendingFinalization > 0 && (
                <span className="ml-2 w-5 h-5 bg-brand-bilodeau text-brand-charcoal text-[10px] flex items-center justify-center rounded-full">
                  {stats.pendingFinalization}
                </span>
              )}
            </button>
          ))}
        </div>

        {activeTab === 'pending' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              {PENDING_ACCOUNTING_TENANTS.map((tenant) => (
                <Card key={tenant.id} className="p-0 overflow-hidden border-gray-100 hover:border-brand-bilodeau/30 transition-all shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center p-6 gap-6">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-brand-bilodeau/10 flex items-center justify-center text-brand-bilodeau font-black">
                            {tenant.firstName[0]}{tenant.lastName[0]}
                          </div>
                          <div>
                            <h4 className="text-sm font-black text-brand-charcoal">{tenant.firstName} {tenant.lastName}</h4>
                            <p className="text-[10px] font-medium text-brand-neutral uppercase tracking-wider">Bail signé • Unité {tenant.unitId}</p>
                          </div>
                        </div>
                        <Badge variant="warning" className="text-[9px]">ATTENTE VALIDATION</Badge>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div>
                          <p className="text-[10px] font-black uppercase text-brand-neutral tracking-tight">Immeuble</p>
                          <div className="flex items-center mt-1">
                            <Building2 className="w-3 h-3 mr-1.5 text-brand-bilodeau" />
                            <span className="text-xs font-bold text-brand-charcoal">
                              {MOCK_BUILDINGS.find(b => b.id === tenant.buildingId)?.name || 'N/A'}
                            </span>
                          </div>
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase text-brand-neutral tracking-tight">Montant du bail</p>
                          <p className="text-sm font-black text-brand-charcoal mt-1">{formatCurrency(tenant.leaseAmount)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase text-brand-neutral tracking-tight">Spécimen chèque</p>
                          <div className="flex items-center mt-1">
                            {tenant.specimenCheckUploaded ? (
                              <Badge variant="success" className="text-[9px]">TÉLÉVERSÉ</Badge>
                            ) : (
                              <Badge variant="error" className="text-[9px]">MANQUANT</Badge>
                            )}
                          </div>
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase text-brand-neutral tracking-tight">Terminaison</p>
                          <p className="text-sm font-bold text-brand-charcoal mt-1">{tenant.leaseEnd}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex md:flex-col gap-2">
                      <Button size="sm" onClick={() => setSelectedTenant(tenant)} className="flex-1">
                        Vérifier & Créer
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        Voir bail
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'renewals' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                <div className="space-y-1">
                  <h4 className="text-sm font-black uppercase tracking-widest text-brand-charcoal">Filtres de batch</h4>
                  <p className="text-[10px] text-brand-neutral font-bold uppercase">Affinez la liste des avis avant l'envoi massif</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1 max-w-4xl">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-brand-neutral">Immeuble</label>
                    <select className="w-full text-[10px] font-bold p-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:border-brand-bilodeau transition-colors">
                      <option>Tous les immeubles</option>
                      {MOCK_BUILDINGS.map(b => <option key={b.id}>{b.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-brand-neutral">Type d'unité</label>
                    <select className="w-full text-[10px] font-bold p-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:border-brand-bilodeau transition-colors">
                      <option>Toutes les tailles</option>
                      <option>Studio</option>
                      <option>3 ½</option>
                      <option>4 ½</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-brand-neutral">Montant min.</label>
                    <input type="number" placeholder="0 $" className="w-full text-[10px] font-bold p-2 bg-gray-50 border border-gray-100 rounded-lg outline-none focus:border-brand-bilodeau" />
                  </div>
                  <div className="flex items-end">
                    <Button variant="outline" size="sm" className="w-full text-[9px] font-black uppercase tracking-widest">
                      Réinitialiser
                    </Button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto -mx-6">
                <table className="w-full text-left border-collapse min-w-[1200px]">
                  <thead>
                    <tr className="bg-gray-50 border-y border-gray-100">
                      <th className="px-6 py-4 w-12 text-center">
                        <input type="checkbox" className="rounded border-gray-300 text-brand-bilodeau focus:ring-brand-bilodeau" defaultChecked />
                      </th>
                      <th className="px-4 py-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Unité</th>
                      <th className="px-4 py-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Immeuble</th>
                      <th className="px-4 py-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Nom</th>
                      <th className="px-4 py-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Courriel</th>
                      <th className="px-4 py-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Date Renouv.</th>
                      <th className="px-4 py-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Ancien Loyer</th>
                      <th className="px-4 py-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Loyer ($)</th>
                      <th className="px-4 py-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Stationnement</th>
                      <th className="px-4 py-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Prix Stat.</th>
                      <th className="px-4 py-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest">Durée</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { unit: '101', building: 'Arborescence P1', name: 'Jean Tremblay', email: 'j.tremblay@email.com', date: '2025-07-01', rent: 1450, parking: 'P-12', parkingPrice: 200, duration: '12 mois' },
                      { unit: '302', building: 'Arborescence P1', name: 'Sophie Gagnon', email: 'sophie.g@email.com', date: '2025-07-01', rent: 1800, parking: '—', parkingPrice: 0, duration: '12 mois' },
                      { unit: '402', building: 'Arborescence P2', name: 'Alex Bilodeau', email: 'alex.b@bilco.com', date: '2025-06-30', rent: 1250, parking: 'P-45', parkingPrice: 200, duration: '24 mois' },
                      { unit: '201', building: 'Arborescence P1', name: 'Marie-Ève Gagnon', email: 'me.gagnon@hotmail.com', date: '2025-07-01', rent: 1600, parking: 'P-08', parkingPrice: 200, duration: '12 mois' },
                      { unit: '505', building: 'Arborescence P2', name: 'Luc Bouchard', email: 'l.bouchard@gmail.com', date: '2025-07-01', rent: 2100, parking: 'P-10 & P-11', parkingPrice: 350, duration: '12 mois' },
                    ].map((notice, idx) => (
                      <tr key={idx} className="hover:bg-brand-bilodeau/5 transition-colors group">
                        <td className="px-6 py-4 text-center">
                          <input type="checkbox" className="rounded border-gray-300 text-brand-bilodeau focus:ring-brand-bilodeau" defaultChecked />
                        </td>
                        <td className="px-4 py-4 text-xs font-black text-brand-charcoal">{notice.unit}</td>
                        <td className="px-4 py-4 text-[10px] font-bold text-brand-neutral uppercase">{notice.building}</td>
                        <td className="px-4 py-4 truncate max-w-[150px]">
                          <input type="text" defaultValue={notice.name} className="w-full bg-transparent border-none p-0 text-xs font-bold text-brand-charcoal focus:ring-0 focus:underline" />
                        </td>
                        <td className="px-4 py-4 truncate max-w-[180px]">
                          <input type="text" defaultValue={notice.email} className="w-full bg-transparent border-none p-0 text-[10px] font-medium text-brand-neutral focus:ring-0 focus:underline" />
                        </td>
                        <td className="px-4 py-4">
                          <input type="date" defaultValue={notice.date} className="bg-transparent border-none p-0 text-[10px] font-bold text-brand-charcoal focus:ring-0" />
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center">
                            <span className="text-[10px] font-bold mr-1">$</span>
                            <input type="number" defaultValue={(notice.rent * 0.96).toFixed(0)} className="w-16 bg-transparent border-none p-0 text-xs font-bold text-gray-400 focus:ring-0" />
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center">
                            <span className="text-[10px] font-bold mr-1">$</span>
                            <input type="number" defaultValue={notice.rent} className="w-16 bg-transparent border-none p-0 text-xs font-black text-brand-bilodeau focus:ring-0" />
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <input type="text" defaultValue={notice.parking} className="w-16 bg-transparent border-none p-0 text-xs font-bold text-brand-charcoal focus:ring-0" />
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center">
                            <span className="text-[10px] font-bold mr-1">$</span>
                            <input type="number" defaultValue={notice.parkingPrice} className="w-12 bg-transparent border-none p-0 text-xs font-bold text-brand-neutral focus:ring-0" />
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <select defaultValue={notice.duration} className="bg-transparent border-none p-0 text-[10px] font-bold text-brand-neutral focus:ring-0 appearance-none cursor-pointer">
                            <option>12 mois</option>
                            <option>24 mois</option>
                            <option>Indéterminée</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <div className="flex items-center justify-between bg-brand-charcoal text-white p-6 rounded-2xl sticky bottom-4 shadow-2xl z-20">
              <div className="space-y-1">
                <h4 className="text-sm font-black uppercase tracking-widest flex items-center">
                  <Send className="w-4 h-4 mr-2 text-brand-bilodeau" />
                  Prêt pour l'envoi (Batch)
                </h4>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">
                  5 avis sélectionnés pour l'envoi par courriel
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="ghost" className="text-white hover:bg-white/10 text-[10px] font-black uppercase tracking-widest">
                  Sauvegarder brouillons
                </Button>
                <Button 
                  onClick={() => setIsBatchSending(true)} 
                  disabled={isBatchSending}
                  className="bg-brand-bilodeau text-brand-charcoal hover:bg-brand-bilodeau/90 min-w-[200px]"
                >
                  {isBatchSending ? (
                    <>
                      <CloudLightning className="w-4 h-4 mr-2 animate-bounce" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Envoyer les avis
                    </>
                  )}
                </Button>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-sm font-black uppercase tracking-widest text-brand-charcoal px-1">Renouvellements envoyés</h4>
              <Card className="p-0 overflow-hidden border-gray-100 shadow-sm opacity-80">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[1000px]">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100">
                        <th className="px-6 py-3 text-[9px] font-black uppercase text-brand-neutral tracking-widest">Unité</th>
                        <th className="px-4 py-3 text-[9px] font-black uppercase text-brand-neutral tracking-widest">Nom</th>
                        <th className="px-4 py-3 text-[9px] font-black uppercase text-brand-neutral tracking-widest">Date Envoi</th>
                        <th className="px-4 py-3 text-[9px] font-black uppercase text-brand-neutral tracking-widest">Nouveau Loyer</th>
                        <th className="px-4 py-3 text-[9px] font-black uppercase text-brand-neutral tracking-widest">Statut Réponse</th>
                        <th className="px-4 py-3 text-[9px] font-black uppercase text-brand-neutral tracking-widest">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {[
                        { unit: '204', name: 'Robert Côté', date: '2024-05-10', rent: 1550, status: 'accepted' },
                        { unit: '105', name: 'Lucie Mailloux', date: '2024-05-08', rent: 1320, status: 'pending' },
                        { unit: '312', name: 'Gérard Deprez', date: '2024-05-05', rent: 1780, status: 'refused' },
                      ].map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 text-xs font-black text-brand-charcoal">{item.unit}</td>
                          <td className="px-4 py-4 text-xs font-bold text-brand-charcoal">{item.name}</td>
                          <td className="px-4 py-4 text-[10px] font-bold text-brand-neutral">{item.date}</td>
                          <td className="px-4 py-4 text-xs font-black text-brand-bilodeau">{formatCurrency(item.rent)}</td>
                          <td className="px-4 py-4">
                            <Badge 
                              variant={item.status === 'accepted' ? 'success' : item.status === 'refused' ? 'error' : 'warning'}
                              className="text-[9px]"
                            >
                              {item.status === 'accepted' ? 'ACCEPTÉ' : item.status === 'refused' ? 'REFUSÉ' : 'EN ATTENTE'}
                            </Badge>
                          </td>
                          <td className="px-4 py-4">
                            <Button variant="ghost" size="sm" className="h-7 text-[9px] font-black uppercase">Voir détails</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>

      {/* Verification Wizard SlideOver */}
      <SlideOver 
        isOpen={!!selectedTenant} 
        onClose={() => setSelectedTenant(null)} 
        title="Validation fiche locataire Hopem"
      >
        {selectedTenant && (
          <div className="space-y-8 pb-32">
            <div className="p-4 bg-brand-bilodeau/10 rounded-2xl flex items-center justify-between border border-brand-bilodeau/20">
               <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center font-black text-brand-bilodeau">
                    {selectedTenant.firstName[0]}{selectedTenant.lastName[0]}
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-brand-charcoal">{selectedTenant.firstName} {selectedTenant.lastName}</h3>
                    <p className="text-[10px] font-bold text-brand-bilodeau uppercase">Bail signé • En attente synchro Hopem</p>
                  </div>
               </div>
               <Badge variant="neutral" className="text-[9px]">ID: {selectedTenant.id}</Badge>
            </div>

            {/* Verification Form */}
            <div className="space-y-6">
              <div className="space-y-4">
                 <h4 className="text-xs font-black uppercase text-brand-neutral tracking-widest border-b pb-2 flex items-center">
                   <CheckCircle2 className="w-3.5 h-3.5 mr-2 text-green-500" />
                   Informations Bancaires
                 </h4>
                 
                 <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                       <div className="p-2 bg-white rounded-lg shadow-sm">
                          <FileText className="w-4 h-4 text-brand-bilodeau" />
                       </div>
                       <div>
                          <p className="text-[10px] font-black uppercase text-brand-neutral">Spécimen de chèques</p>
                          <p className="text-xs font-bold text-brand-charcoal">
                            {selectedTenant.specimenCheckUploaded ? 'specimen_sarah_lavoie.pdf' : 'Aucun fichier téléversé'}
                          </p>
                       </div>
                    </div>
                    <Button variant="outline" size="sm" className="h-8 text-[9px] font-black uppercase bg-white">
                       <Upload className="w-3 h-3 mr-1" /> {selectedTenant.specimenCheckUploaded ? 'Remplacer' : 'Téléverser'}
                    </Button>
                 </div>

                 <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-brand-neutral tracking-tight">N° de Transit</label>
                      <input 
                        type="text" 
                        defaultValue={selectedTenant.transitNumber || ''} 
                        placeholder="Ex: 10001"
                        className="w-full p-2 bg-white border border-gray-200 rounded-xl text-xs font-bold outline-none focus:border-brand-bilodeau"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-brand-neutral tracking-tight">N° Institution</label>
                      <input 
                        type="text" 
                        defaultValue={selectedTenant.institutionNumber || ''} 
                        placeholder="Ex: 001"
                        className="w-full p-2 bg-white border border-gray-200 rounded-xl text-xs font-bold outline-none focus:border-brand-bilodeau"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-brand-neutral tracking-tight">N° de Folio</label>
                      <input 
                        type="text" 
                        defaultValue={selectedTenant.folioNumber || ''} 
                        placeholder="Ex: 1234567"
                        className="w-full p-2 bg-white border border-gray-200 rounded-xl text-xs font-bold outline-none focus:border-brand-bilodeau"
                      />
                    </div>
                 </div>
              </div>

              <div className="space-y-4">
                 <h4 className="text-xs font-black uppercase text-brand-neutral tracking-widest border-b pb-2 flex items-center">
                   <CircleDollarSign className="w-3.5 h-3.5 mr-2 text-brand-bilodeau" />
                   Validation du Bail
                 </h4>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-brand-neutral tracking-tight">Loyer Mensuel</label>
                      <input 
                        type="text" 
                        defaultValue={selectedTenant.leaseAmount || ''} 
                        className="w-full p-2 bg-white border border-gray-200 rounded-xl text-xs font-black text-brand-bilodeau outline-none focus:border-brand-bilodeau"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-brand-neutral tracking-tight">Date de début</label>
                      <input 
                        type="date" 
                        defaultValue="2024-07-01"
                        className="w-full p-2 bg-white border border-gray-200 rounded-xl text-xs font-bold outline-none focus:border-brand-bilodeau"
                      />
                    </div>
                 </div>
              </div>

              <div className="p-4 bg-brand-charcoal rounded-2xl text-white space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CloudLightning className="w-4 h-4 text-brand-bilodeau" />
                    <h5 className="text-xs font-black uppercase tracking-widest">Connecteur Hopem</h5>
                  </div>
                  <Badge variant="outline" className="text-[9px] border-white/20 text-white">ID Hopem non assigné</Badge>
                </div>
                <p className="text-[10px] text-gray-400 font-medium italic">
                  Une fois sauvegardé, ce profil sera automatiquement synchronisé avec votre base de données Hopem.
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                   <span className="text-[10px] font-bold">Synchronisation automatique activée</span>
                   <div className="w-8 h-4 bg-brand-bilodeau rounded-full relative">
                      <div className="absolute right-1 top-1 w-2 h-2 bg-brand-charcoal rounded-full"></div>
                   </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions for SlideOver */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-white via-white to-transparent">
               <div className="flex space-x-3">
                  <Button variant="outline" className="flex-1" onClick={() => setSelectedTenant(null)}>
                    Annuler
                  </Button>
                  <Button 
                    className="flex-3" 
                    onClick={handleSyncHopem}
                    disabled={isSyncing}
                  >
                    {isSyncing ? (
                      <>
                        <CloudLightning className="w-4 h-4 mr-2 animate-bounce" />
                        Synchro Hopem en cours...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Sauvegarder & Créer Contact
                      </>
                    )}
                  </Button>
               </div>
            </div>
          </div>
        )}
      </SlideOver>
    </div>
  );
};
