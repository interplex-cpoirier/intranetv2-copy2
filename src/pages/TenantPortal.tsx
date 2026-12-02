import React, { useState } from 'react';
import { Card, Badge, Button } from '../components/UI';
import { 
  FileText, 
  Settings, 
  Bell, 
  RefreshCw, 
  UserCircle, 
  ChevronRight, 
  Download,
  Info,
  Calendar,
  CreditCard,
  Home,
  Wrench,
  Shield,
  DoorOpen,
  Car,
  Camera,
  Upload,
  User,
  Mail,
  Wifi,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { formatCurrency, formatDate, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_TENANTS, MOCK_BUILDINGS, MOCK_UNITS } from '../mockData';

export const TenantPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Tableau de bord');
  const [showRentBreakdown, setShowRentBreakdown] = useState(false);
  const [renewalStatus, setRenewalStatus] = useState<'pending' | 'accepted' | 'refused'>('pending');
  const [refusalReason, setRefusalReason] = useState('');
  const [showRefusalForm, setShowRefusalForm] = useState(false);
  
  // Use MOCK_TENANTS['t1'] as the current user for demo purposes
  const currentUser = MOCK_TENANTS.find(t => t.id === 't1') || MOCK_TENANTS[0];
  const unit = MOCK_UNITS.find(u => u.id === currentUser.unitId);
  const building = MOCK_BUILDINGS.find(b => b.id === currentUser.buildingId);

  const handleAcceptRenewal = () => setRenewalStatus('accepted');
  const handleRefuseRenewal = () => {
    if (refusalReason.trim()) {
      setRenewalStatus('refused');
      setShowRefusalForm(false);
    } else {
      setShowRefusalForm(true);
    }
  };

  const tabs = [
    { label: 'Tableau de bord', icon: Home },
    { label: 'Documents', icon: FileText },
    { label: 'Baux', icon: RefreshCw },
    { label: 'Mon profil', icon: UserCircle },
  ];

  const notifications = [
    { id: 1, title: "Renouvellement de bail", description: "Votre bail arrive à échéance le 30 juin 2025. Vous pouvez le renouveler dès maintenant.", date: "Il y a 2h", urgent: true },
    { id: 2, title: "Relevé de loyer", description: "Votre reçu pour le mois de mai est disponible.", date: "Hier", urgent: false },
  ];

  return (
    <div className="space-y-8 pb-20">
      {/* Header section with theme transition */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-brand-charcoal">Espace Locataire</h2>
          <p className="text-sm text-[#F59E0B]">Bienvenue sur votre portail sécurisé Bilodeau Immobilier</p>
        </div>
        <div className="flex space-x-3">
           <Button className="bg-[#EF4444] hover:bg-[#DC2626] text-white flex items-center shadow-lg shadow-red-100">
             <Wrench className="w-4 h-4 mr-2" />
             Ticket de maintenance
           </Button>
           <div className="relative">
             <button className="p-2 text-brand-neutral hover:bg-[#FFF7ED] rounded-full transition-colors relative">
               <Bell className="w-6 h-6 text-[#F59E0B]" />
               <span className="absolute top-1.5 right-1.5 w-3 h-3 bg-[#F97316] rounded-full border-2 border-white"></span>
             </button>
           </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 overflow-x-auto pb-px">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.label;
          return (
            <button
              key={tab.label}
              onClick={() => setActiveTab(tab.label)}
              className={cn(
                "px-6 py-4 flex items-center space-x-2 border-b-2 transition-all whitespace-nowrap",
                isActive 
                  ? "border-[#F59E0B] text-[#F97316] font-bold" 
                  : "border-transparent text-brand-neutral hover:text-brand-charcoal"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-[#F59E0B]" : "text-gray-400")} />
              <span className="text-sm tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'Tableau de bord' && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Main Action Card */}
            <div className="lg:col-span-2 space-y-6">
              <AnimatePresence mode="wait">
                {renewalStatus === 'pending' ? (
                  <motion.div
                    key="renewal-pending"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <Card className="border-l-4 border-l-[#F59E0B] bg-gradient-to-br from-white to-[#FFF7ED]">
                      <div className="p-6 space-y-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div className="space-y-2">
                            <Badge variant="warning" className="bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]">RENOUVELLEMENT DISPONIBLE</Badge>
                            <h3 className="text-xl font-black text-brand-charcoal">Prêt pour la prochaine année ?</h3>
                            <p className="text-sm text-brand-neutral leading-relaxed max-w-md">
                              Votre bail pour l'unité <strong>#{unit?.number}</strong> se termine le 30 juin 2025. 
                              L'avis de renouvellement prévoit une augmentation de <strong>3.5% ({formatCurrency((unit?.rent || 0) * 0.035)})</strong>.
                            </p>
                          </div>
                          {!showRefusalForm && (
                            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                              <Button 
                                onClick={() => setShowRefusalForm(true)}
                                variant="outline" 
                                className="border-[#EF4444] text-[#EF4444] hover:bg-[#EF4444]/5"
                              >
                                Refuser
                              </Button>
                              <Button 
                                onClick={handleAcceptRenewal}
                                className="bg-[#F59E0B] hover:bg-[#D97706] text-white shadow-lg shadow-orange-200"
                              >
                                Accepter & Signer
                              </Button>
                            </div>
                          )}
                        </div>

                        {showRefusalForm && (
                          <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            className="pt-6 border-t border-orange-100 space-y-4"
                          >
                            <div className="space-y-2">
                              <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest">Raison du refus (obligatoire)</label>
                              <textarea 
                                value={refusalReason}
                                onChange={(e) => setRefusalReason(e.target.value)}
                                placeholder="Veuillez nous indiquer pourquoi vous ne souhaitez pas renouveler votre bail..."
                                className="w-full h-24 p-4 text-sm font-bold bg-white border border-gray-200 rounded-2xl outline-none focus:border-red-400 transition-colors"
                              />
                            </div>
                            <div className="flex justify-end space-x-3">
                              <Button variant="ghost" size="sm" onClick={() => setShowRefusalForm(false)}>Annuler</Button>
                              <Button 
                                variant="error" 
                                size="sm" 
                                disabled={!refusalReason.trim()}
                                onClick={handleRefuseRenewal}
                                className="bg-red-500 text-white"
                              >
                                Confirmer le refus
                              </Button>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </Card>
                  </motion.div>
                ) : (
                  <motion.div
                    key="renewal-responded"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <Card className={cn(
                      "p-6 border-l-4 flex items-center justify-between",
                      renewalStatus === 'accepted' ? "border-l-green-500 bg-green-50/30" : "border-l-red-500 bg-red-50/30"
                    )}>
                      <div className="flex items-center space-x-4">
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center",
                          renewalStatus === 'accepted' ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                        )}>
                          {renewalStatus === 'accepted' ? <CheckCircle2 className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-brand-charcoal">
                            {renewalStatus === 'accepted' ? 'Renouvellement accepté' : 'Renouvellement refusé'}
                          </h4>
                          <p className="text-[10px] font-bold text-brand-neutral uppercase">
                            Votre réponse a été transmise à la comptabilité • {formatDate(new Date().toISOString())}
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => setRenewalStatus('pending')}>
                        Modifier ma réponse
                      </Button>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-end">
                <Button variant="outline" className="text-[10px] font-black uppercase tracking-widest border-[#F59E0B] text-[#F59E0B] hover:bg-[#F59E0B]/5">
                  <Calendar className="w-3 h-3 mr-2" />
                  Déclarer une absence prolongée
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card 
                  onClick={() => setShowRentBreakdown(!showRentBreakdown)}
                  className={cn(
                    "transition-all cursor-pointer group relative overflow-hidden",
                    showRentBreakdown ? "border-[#FDE68A] ring-1 ring-[#FDE68A]" : "hover:border-[#FDE68A]"
                  )}
                >
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-[#FFF7ED] rounded-xl flex items-center justify-center">
                          <CreditCard className="w-6 h-6 text-[#F59E0B]" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-brand-neutral uppercase tracking-widest">Loyer de Juin</p>
                          <p className="text-lg font-black text-brand-charcoal">{formatCurrency((unit?.rent || 0) + (currentUser.parkingFee || 0))}</p>
                        </div>
                      </div>
                      <ChevronRight className={cn("w-5 h-5 text-gray-300 group-hover:text-[#F59E0B] transition-all", showRentBreakdown && "rotate-90 text-[#F59E0B]")} />
                    </div>
                    
                    <AnimatePresence>
                      {showRentBreakdown && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="mt-4 pt-4 border-t border-gray-100 space-y-2 overflow-hidden"
                        >
                          <div className="flex justify-between text-xs font-bold">
                            <span className="text-brand-neutral uppercase tracking-widest">Appartement</span>
                            <span className="text-brand-charcoal">{formatCurrency(unit?.rent || 0)}</span>
                          </div>
                          {currentUser.parkingFee && (
                            <div className="flex justify-between text-xs font-bold">
                              <span className="text-brand-neutral uppercase tracking-widest">Stationnement</span>
                              <span className="text-brand-charcoal">{formatCurrency(currentUser.parkingFee)}</span>
                            </div>
                          )}
                          {currentUser.bikeLockerFee && (
                            <div className="flex justify-between text-xs font-bold">
                              <span className="text-brand-neutral uppercase tracking-widest">Case de vélo</span>
                              <span className="text-brand-charcoal">{formatCurrency(currentUser.bikeLockerFee)}</span>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Card>

                <Card 
                  onClick={() => setActiveTab('Mon profil')}
                  className="hover:border-[#FDE68A] transition-all cursor-pointer group"
                >
                  <div className="p-5 flex items-center justify-between h-full">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-[#FFF7ED] rounded-xl flex items-center justify-center">
                        <UserCircle className="w-6 h-6 text-[#F59E0B]" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-brand-neutral uppercase tracking-widest">Mon Profil</p>
                        <p className="text-sm font-bold text-brand-charcoal mt-0.5">Modifier mes infos</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-[#F59E0B] transition-colors" />
                  </div>
                </Card>
              </div>

              {/* Mes Accès Section */}
              <div className="space-y-4">
                <h4 className="text-sm font-black uppercase text-brand-neutral tracking-widest flex items-center">
                   <Shield className="w-4 h-4 mr-2 text-[#F59E0B]" />
                   Mes accès
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm space-y-2">
                    <div className="flex items-center text-[10px] font-black uppercase text-brand-neutral tracking-widest">
                      <DoorOpen className="w-3 h-3 mr-1" /> Appartement
                    </div>
                    <div className="text-lg font-black text-brand-charcoal">#{unit?.number}</div>
                  </div>
                  <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm space-y-2">
                    <div className="flex items-center text-[10px] font-black uppercase text-brand-neutral tracking-widest">
                      <Calendar className="w-3 h-3 mr-1" /> Intercom
                    </div>
                    <div className="text-lg font-black text-brand-charcoal">{currentUser.intercomNumber || 'N/A'}</div>
                  </div>
                  <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm space-y-2">
                    <div className="flex items-center text-[10px] font-black uppercase text-brand-neutral tracking-widest">
                      <Wifi className="w-3 h-3 mr-1" /> Mot de passe Wifi
                    </div>
                    <div className="text-lg font-black text-brand-charcoal">{currentUser.wifiPassword || '—'}</div>
                  </div>
                  <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm space-y-2">
                    <div className="flex items-center text-[10px] font-black uppercase text-brand-neutral tracking-widest">
                      <Car className="w-3 h-3 mr-1" /> Stationnement
                    </div>
                    <div className="text-lg font-black text-brand-charcoal">{currentUser.parkingSpot || 'Aucun'}</div>
                  </div>
                  {currentUser.bikeLockerNumber && (
                    <div className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm space-y-2">
                      <div className="flex items-center text-[10px] font-black uppercase text-brand-neutral tracking-widest">
                        Rangement vélo
                      </div>
                      <div className="text-lg font-black text-brand-charcoal">{currentUser.bikeLockerNumber}</div>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-black uppercase text-brand-neutral tracking-widest">Documents récents</h4>
                <div className="space-y-2">
                  {['Copie de bail 2024-2025', 'Règlement d\'immeuble', 'Assurance preuve de réception'].map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:border-[#FDE68A] transition-all group">
                      <div className="flex items-center space-x-3">
                        <FileText className="w-5 h-5 text-[#F59E0B]/60" />
                        <span className="text-sm font-bold text-brand-charcoal">{doc}</span>
                      </div>
                      <button className="p-2 hover:bg-[#FFF7ED] rounded-lg transition-colors text-brand-neutral group-hover:text-[#F59E0B]">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Notifications */}
            <div className="space-y-6">
              <div className="space-y-4">
                 <h4 className="text-sm font-black uppercase tracking-widest text-[#F59E0B]">Notifications</h4>
                 <div className="space-y-3">
                   {notifications.map(notif => (
                     <div key={notif.id} className={cn(
                       "p-4 rounded-2xl border transition-all",
                       notif.urgent 
                         ? "bg-[#FEF3C7]/30 border-[#FDE68A] shadow-sm" 
                         : "bg-white border-gray-100"
                     )}>
                       <div className="flex justify-between items-start mb-1">
                         <h5 className="text-sm font-black text-brand-charcoal">{notif.title}</h5>
                         <span className="text-[10px] text-brand-neutral font-bold">{notif.date}</span>
                       </div>
                       <p className="text-xs text-brand-neutral leading-relaxed">{notif.description}</p>
                     </div>
                   ))}
                 </div>
              </div>

              <Card className="bg-brand-charcoal text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Info className="w-20 h-20" />
                </div>
                <div className="p-6 space-y-4 relative z-10">
                  <h4 className="text-sm font-black uppercase tracking-widest text-brand-bilodeau">Urgence Maintenance</h4>
                  <p className="text-xs text-gray-400">Pour tout dégât d'eau ou urgence mettant en péril l'immeuble après 17h :</p>
                  <p className="text-xl font-black text-white tracking-widest">514-555-0911</p>
                </div>
              </Card>
            </div>
          </motion.div>
        )}

        {activeTab === 'Mon profil' && (
          <motion.div 
            key="profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl space-y-8"
          >
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="h-32 bg-gradient-to-r from-brand-bilodeau/20 to-[#F59E0B]/20 relative">
                <div className="absolute -bottom-10 left-8">
                  <div className="relative group">
                    <div className="w-24 h-24 bg-white rounded-full p-1 shadow-md">
                      <div className="w-full h-full bg-brand-bilodeau/10 text-brand-bilodeau rounded-full flex items-center justify-center text-3xl font-black border-2 border-brand-bilodeau/20 overflow-hidden">
                        {currentUser.firstName[0]}{currentUser.lastName[0]}
                      </div>
                    </div>
                    <button className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-6 h-6 text-white" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="pt-14 pb-8 px-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest flex items-center">
                      <User className="w-3 h-3 mr-1" /> Prénom & Nom
                    </label>
                    <input 
                      type="text" 
                      defaultValue={`${currentUser.firstName} ${currentUser.lastName}`}
                      className="w-full text-sm font-bold p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-brand-bilodeau/20 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-brand-neutral tracking-widest flex items-center">
                      <Mail className="w-3 h-3 mr-1" /> Courriel
                    </label>
                    <input 
                      type="email" 
                      defaultValue={currentUser.email}
                      className="w-full text-sm font-bold p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-brand-bilodeau/20 transition-all"
                    />
                  </div>
                </div>

                <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-[#F59E0B]" />
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-brand-charcoal">Consentement d'accès d'urgence</p>
                      <p className="text-[10px] font-medium text-brand-neutral">J'accepte que Bilodeau Immobilier accède à mon logement en cas d'urgence</p>
                    </div>
                  </div>
                  <button 
                    className={cn(
                      "w-12 h-6 rounded-full transition-colors relative",
                      currentUser.acceptEmergencyAccess ? "bg-[#10B981]" : "bg-gray-300"
                    )}
                  >
                    <div className={cn(
                      "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                      currentUser.acceptEmergencyAccess ? "left-7" : "left-1"
                    )} />
                  </button>
                </div>

                <div className="space-y-4">
                   <h4 className="text-xs font-black uppercase text-brand-neutral tracking-widest border-b pb-2">Informations de véhicule</h4>
                   <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-brand-neutral">Marque</label>
                        <input type="text" defaultValue={currentUser.vehicleBrand} className="w-full text-xs font-bold p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-brand-neutral">Modèle</label>
                        <input type="text" defaultValue={currentUser.vehicleModel} className="w-full text-xs font-bold p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-brand-neutral">Couleur</label>
                        <input type="text" defaultValue={currentUser.vehicleColor} className="w-full text-xs font-bold p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-brand-neutral">Plaque</label>
                        <input type="text" defaultValue={currentUser.vehiclePlate} className="w-full text-xs font-bold p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none font-mono uppercase" />
                      </div>
                   </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                  <Button variant="outline" className="w-full sm:w-auto flex items-center">
                    <Upload className="w-4 h-4 mr-2" />
                    Transfert de documents importants
                  </Button>
                  <Button className="w-full sm:w-auto bg-[#F59E0B] hover:bg-[#D97706] text-white">
                    Enregistrer les modifications
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'Documents' && (
          <motion.div 
            key="documents"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: 'Bail Actuel', color: '#F59E0B' },
                  { name: 'Factures', color: '#10B981' },
                  { name: 'Règlements', color: '#3B82F6' },
                  { name: 'Assurances', color: '#6366F1' }
                ].map((cat, i) => (
                  <Card key={i} className="p-6 flex flex-col items-center text-center space-y-3 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: `${cat.color}15`, color: cat.color }}>
                      <FileText className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-sm text-brand-charcoal">{cat.name}</h3>
                  </Card>
                ))}
             </div>
          </motion.div>
        )}

        {activeTab === 'Baux' && (
           <motion.div 
             key="placeholder"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="flex flex-col items-center justify-center py-20 text-brand-neutral space-y-4"
           >
              <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center">
                <RefreshCw className="w-8 h-8 opacity-20" />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold uppercase tracking-widest">Section {activeTab}</p>
                <p className="text-xs italic mt-1">Sera disponible dans la prochaine mise à jour du portail.</p>
              </div>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

