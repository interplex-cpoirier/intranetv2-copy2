import React, { useState } from 'react';
import { Card, Badge, Button, SlideOver } from '../components/UI';
import { ClipboardCheck, TrendingUp, Clock, CheckCircle2, XCircle, Search, ArrowRight, ChevronRight, User, MapPin, Calendar, DollarSign, FileText, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { MOCK_OFFERS, MOCK_BUILDINGS, MOCK_UNITS, MOCK_TENANTS } from '../mockData';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Leasing: React.FC = () => {
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [tenantSearchTerm, setTenantSearchTerm] = useState('');
  const [selectedOffer, setSelectedOffer] = useState<any>(null);
  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' | null }>({ key: 'date', direction: 'desc' });

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortedOffers = () => {
    const sorted = [...MOCK_OFFERS];
    if (sortConfig.key && sortConfig.direction) {
      sorted.sort((a: any, b: any) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];

        // Handle nested unit number if sorting by unit
        if (sortConfig.key === 'unitNumber') {
          aVal = MOCK_UNITS.find(u => u.id === a.unitId)?.number || '';
          bVal = MOCK_UNITS.find(u => u.id === b.unitId)?.number || '';
        }

        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sorted;
  };

  const SortIcon = ({ columnKey }: { columnKey: string }) => {
    if (sortConfig.key !== columnKey) return <ArrowUpDown className="w-3 h-3 ml-1 opacity-20" />;
    return sortConfig.direction === 'asc' ? 
      <ArrowUp className="w-3 h-3 ml-1 text-brand-bilodeau" /> : 
      <ArrowDown className="w-3 h-3 ml-1 text-brand-bilodeau" />;
  };

  const steps = [
    { n: 1, label: "Unité" },
    { n: 2, label: "Candidat" },
    { n: 3, label: "Bail" }
  ];

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending_info': return "En attente d'information";
      case 'drafting_lease': return "Bail en construction";
      case 'waiting_signature': return "En attente de signature";
      case 'waiting_deposit': return "En attente de dépôt";
      case 'signed': return "Signé";
      case 'refused': return "Refusé";
      case 'cancelled': return "Annulé";
      default: return status;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'signed': return 'success';
      case 'refused':
      case 'cancelled': return 'error';
      case 'pending_info': return 'warning';
      case 'drafting_lease': return 'info';
      case 'waiting_signature': return 'primary';
      case 'waiting_deposit': return 'warning';
      default: return 'neutral';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-brand-charcoal">Prospects</h2>
          <p className="text-sm text-brand-neutral">Pipeline commercial et baux</p>
        </div>
        <Button onClick={() => { setShowWizard(true); setWizardStep(1); }}>
          Nouvelle offre
        </Button>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card title="Unités Disponibles" className="bg-white">
          <p className="text-3xl font-black text-brand-charcoal">12</p>
          <p className="text-xs text-brand-neutral mt-1">À louer immédiatement</p>
        </Card>
        <Card title="Offres en cours" className="bg-white">
          <p className="text-3xl font-black text-brand-charcoal">{MOCK_OFFERS.filter(o => o.status !== 'signed' && o.status !== 'refused' && o.status !== 'cancelled').length}</p>
          <p className="text-xs text-brand-neutral mt-1">Pipeline actif</p>
        </Card>
        <Card title="Signées ce mois" className="bg-white">
          <p className="text-3xl font-black text-green-600">{MOCK_OFFERS.filter(o => o.status === 'signed').length}</p>
          <p className="text-xs text-brand-neutral mt-1">Objectif: 10</p>
        </Card>
        <Card title="Délai moyen" className="bg-white">
          <p className="text-3xl font-black text-brand-bilodeau">14 jrs</p>
          <p className="text-xs text-brand-neutral mt-1">De l'offre à la signature</p>
        </Card>
      </div>

      {/* Pipeline Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-tight text-brand-charcoal">Pipeline des offres</h3>
          <div className="flex space-x-2">
            <button className="p-1 px-3 text-xs font-bold bg-gray-100 text-brand-neutral rounded-full">Toutes</button>
            <button className="p-1 px-3 text-xs font-bold text-brand-neutral hover:bg-gray-50 rounded-full">Actives</button>
          </div>
        </div>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100">
              <th 
                className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center">Statut <SortIcon columnKey="status" /></div>
              </th>
              <th 
                className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('candidateName')}
              >
                <div className="flex items-center">Candidat <SortIcon columnKey="candidateName" /></div>
              </th>
              <th 
                className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('unitNumber')}
              >
                <div className="flex items-center">Unité <SortIcon columnKey="unitNumber" /></div>
              </th>
              <th 
                className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest cursor-pointer hover:bg-gray-100 transition-colors"
                onClick={() => handleSort('agent')}
              >
                <div className="flex items-center">Agent responsable <SortIcon columnKey="agent" /></div>
              </th>
              <th 
                className="px-6 py-4 font-bold text-brand-neutral uppercase text-[10px] tracking-widest cursor-pointer hover:bg-gray-100 transition-colors text-right"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center justify-end">Date <SortIcon columnKey="date" /></div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {getSortedOffers().map(offer => (
              <tr 
                key={offer.id} 
                className="hover:bg-gray-50 transition-colors cursor-pointer"
                onClick={() => setSelectedOffer(offer)}
              >
                <td className="px-6 py-4">
                  <Badge variant={getStatusVariant(offer.status)}>
                    {getStatusLabel(offer.status).toUpperCase()}
                  </Badge>
                </td>
                <td className="px-6 py-4 font-bold text-brand-charcoal">{offer.candidateName}</td>
                <td className="px-6 py-4">
                  <span className="text-brand-neutral font-medium">#{MOCK_UNITS.find(u => u.id === offer.unitId)?.number}</span>
                  <span className="text-[10px] text-brand-neutral block uppercase tracking-tighter">{MOCK_BUILDINGS.find(b => b.id === offer.buildingId)?.name}</span>
                </td>
                <td className="px-6 py-4 text-brand-neutral">{offer.agent}</td>
                <td className="px-6 py-4 text-right text-brand-neutral font-medium">{formatDate(offer.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Offer Creation Wizard */}
      <SlideOver isOpen={showWizard} onClose={() => setShowWizard(false)} title="Création d'offre prospect">
        <div className="space-y-8">
          {/* Step Progress Bar */}
          <div className="flex items-center justify-between mb-12">
            {steps.map((s, idx) => (
              <React.Fragment key={s.n}>
                <div className="flex flex-col items-center relative z-10">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all border-2",
                    wizardStep === s.n ? "bg-brand-bilodeau text-white border-brand-bilodeau scale-110 shadow-lg" : 
                    wizardStep > s.n ? "bg-green-500 text-white border-green-500" : "bg-white text-brand-neutral border-gray-200"
                  )}>
                    {wizardStep > s.n ? <CheckCircle2 className="w-4 h-4" /> : s.n}
                  </div>
                  <span className={cn(
                    "text-[10px] uppercase font-black mt-2 tracking-widest absolute -bottom-6 whitespace-nowrap",
                    wizardStep === s.n ? "text-brand-charcoal" : "text-brand-neutral"
                  )}>
                    {s.label}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={cn(
                    "flex-grow h-0.5 transition-all",
                    wizardStep > s.n ? "bg-green-500" : "bg-gray-200"
                  )} />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              {wizardStep === 1 && (
                <motion.div 
                  key="step1" 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <h3 className="text-sm font-black uppercase text-brand-neutral">Sélection de l'unité</h3>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-neutral" />
                      <input type="text" placeholder="Rechercher par immeuble ou numéro..." className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:ring-1 focus:ring-brand-bilodeau/20 outline-none" />
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      <div className="p-4 border-2 border-brand-bilodeau bg-brand-bilodeau/5 rounded-xl cursor-copy">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-lg font-black">#202 - Le 155</p>
                            <p className="text-xs text-brand-neutral">4 ½ - 950 pi² - {formatCurrency(1800)}/mois</p>
                          </div>
                          <Badge variant="success">DISPONIBLE</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {wizardStep === 2 && (
                <motion.div key="step2" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-sm font-black uppercase text-brand-neutral">Chercher un locataire existant</h3>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-neutral" />
                      <input 
                        type="text" 
                        placeholder="Nom, courriel ou téléphone..." 
                        value={tenantSearchTerm}
                        onChange={(e) => setTenantSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:ring-1 focus:ring-brand-bilodeau/20 outline-none" 
                      />
                    </div>

                    {tenantSearchTerm && (
                      <div className="max-h-40 overflow-y-auto border border-gray-100 rounded-xl divide-y divide-gray-100 bg-white">
                        {MOCK_TENANTS.filter(t => 
                          `${t.firstName} ${t.lastName}`.toLowerCase().includes(tenantSearchTerm.toLowerCase()) ||
                          t.email.toLowerCase().includes(tenantSearchTerm.toLowerCase()) ||
                          t.phone.includes(tenantSearchTerm)
                        ).length > 0 ? (
                          MOCK_TENANTS.filter(t => 
                            `${t.firstName} ${t.lastName}`.toLowerCase().includes(tenantSearchTerm.toLowerCase()) ||
                            t.email.toLowerCase().includes(tenantSearchTerm.toLowerCase()) ||
                            t.phone.includes(tenantSearchTerm)
                          ).map(tenant => (
                            <div 
                              key={tenant.id}
                              className="p-3 hover:bg-gray-50 cursor-pointer flex items-center justify-between group"
                              onClick={() => {
                                setTenantSearchTerm(`${tenant.firstName} ${tenant.lastName}`);
                              }}
                            >
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-full bg-brand-bilodeau/10 flex items-center justify-center">
                                  <User className="w-4 h-4 text-brand-bilodeau" />
                                </div>
                                <div>
                                  <p className="text-xs font-bold text-brand-charcoal">{tenant.firstName} {tenant.lastName}</p>
                                  <p className="text-[10px] text-brand-neutral">{tenant.email}</p>
                                </div>
                              </div>
                              <button className="text-[9px] font-black uppercase text-brand-bilodeau opacity-0 group-hover:opacity-100 transition-opacity">Sélectionner</button>
                            </div>
                          ))
                        ) : (
                          <div className="p-4 text-center">
                            <p className="text-[10px] text-brand-neutral font-bold uppercase tracking-widest italic">Aucun locataire trouvé</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="relative py-2 flex items-center">
                    <div className="flex-grow border-t border-gray-100"></div>
                    <span className="flex-shrink mx-4 text-[10px] font-black uppercase text-brand-neutral tracking-widest bg-white">Ou créer un nouveau prospect</span>
                    <div className="flex-grow border-t border-gray-100"></div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Prénom</label>
                      <input type="text" className="w-full p-3 bg-gray-50 border border-gray-100 rounded-lg text-sm outline-none" placeholder="Ex: Marc-André" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Nom</label>
                      <input type="text" className="w-full p-3 bg-gray-50 border border-gray-100 rounded-lg text-sm outline-none" placeholder="Ex: Côté" />
                    </div>
                    <div className="space-y-1 col-span-2">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Courriel</label>
                      <input type="email" className="w-full p-3 bg-gray-50 border border-gray-100 rounded-lg text-sm outline-none" placeholder="m.cote@exemple.com" />
                    </div>
                    <div className="space-y-1 col-span-2">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Agent responsable</label>
                      <select className="w-full p-3 bg-gray-50 border border-gray-100 rounded-lg text-sm outline-none">
                        <option value="">Sélectionnez un agent</option>
                        <option value="Raquel Pelletier">Raquel Pelletier</option>
                        <option value="Patricia Lapointe">Patricia Lapointe</option>
                        <option value="Nathalie Ruel">Nathalie Ruel</option>
                      </select>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm" className="w-full text-[10px] font-black uppercase tracking-widest border border-gray-100 hover:bg-gray-50">
                    + Ajouter un candidat
                  </Button>
                </motion.div>
              )}

              {wizardStep === 3 && (
                <motion.div key="step3" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-6">
                  <h3 className="text-sm font-black uppercase text-brand-neutral">Détails du Bail</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Prénom</label>
                      <input type="text" className="w-full p-2 bg-gray-50 border border-gray-100 rounded text-sm outline-none" placeholder="Marc-André" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Nom</label>
                      <input type="text" className="w-full p-2 bg-gray-50 border border-gray-100 rounded text-sm outline-none" placeholder="Côté" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Immeuble</label>
                      <input type="text" className="w-full p-2 bg-gray-50 border border-gray-100 rounded text-sm outline-none" placeholder="Le 155" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Unité</label>
                      <input type="text" className="w-full p-2 bg-gray-50 border border-gray-100 rounded text-sm outline-none" placeholder="202" />
                    </div>
                    <div className="space-y-1 col-span-2">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Adresse</label>
                      <input type="text" className="w-full p-2 bg-gray-50 border border-gray-100 rounded text-sm outline-none" placeholder="155 rue de la Montagne, Montréal" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Prix Loyer</label>
                      <input type="text" className="w-full p-2 bg-gray-50 border border-gray-100 rounded text-sm outline-none" placeholder="1800$" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Stationnement</label>
                      <input type="text" className="w-full p-2 bg-gray-50 border border-gray-100 rounded text-sm outline-none" placeholder="P-45" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Prix Stat.</label>
                      <input type="text" className="w-full p-2 bg-gray-50 border border-gray-100 rounded text-sm outline-none" placeholder="200$" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Rangement</label>
                      <input type="text" className="w-full p-2 bg-gray-50 border border-gray-100 rounded text-sm outline-none" placeholder="L-12" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-brand-neutral">Prix Rangement</label>
                      <input type="text" className="w-full p-2 bg-gray-50 border border-gray-100 rounded text-sm outline-none" placeholder="50$" />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex justify-between pt-12 border-t">
            <Button variant="secondary" onClick={() => wizardStep > 1 && setWizardStep(wizardStep - 1)} disabled={wizardStep === 1}>
              Précédent
            </Button>
            <Button onClick={() => wizardStep < 3 ? setWizardStep(wizardStep + 1) : setShowWizard(false)}>
              {wizardStep === 3 ? "Envoyer le formulaire de prise d'information" : "Suivant"}
            </Button>
          </div>
        </div>
      </SlideOver>
    </div>
  );
};
