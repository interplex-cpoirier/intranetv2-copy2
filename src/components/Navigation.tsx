import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Building2, 
  Users, 
  ClipboardCheck, 
  CheckSquare, 
  MessageSquare, 
  CircleDollarSign, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bell,
  Library,
  ArrowRightLeft,
  FileText,
  RefreshCw,
  UserCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Button } from './UI';
import { useViewMode } from '../contexts/ViewContext';

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { mode } = useViewMode();

  const adminItems = [
    { id: 'dashboard', label: 'Tableau de bord', path: '/', icon: Home },
    { id: 'buildings', label: 'Immeubles & Unités', path: '/immeubles', icon: Building2 },
    { id: 'leasing', label: 'Prospects', path: '/location', icon: ClipboardCheck },
    { id: 'tenants', label: 'Locataires', path: '/locataires', icon: Users },
    { id: 'maintenance', label: 'Tâches', path: '/maintenance', icon: (props: any) => (
      <div className={cn("relative", props.className)}>
        <CheckSquare className="w-full h-full" />
        <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-brand-bilodeau rounded-full border-2 border-brand-charcoal animate-pulse"></div>
      </div>
    ) },
    { id: 'communications', label: 'Communications', path: '/communications', icon: MessageSquare },
    { id: 'accounting', label: 'Administration', path: '/comptabilite', icon: CircleDollarSign },
    { id: 'reports', label: 'Rapports', path: '/rapports', icon: BarChart3 },
    { id: 'resources', label: 'Ressources', path: '/ressources', icon: Library },
    { id: 'settings', label: 'Paramètres & Accès', path: '/parametres', icon: Settings },
  ];

  const tenantItems = [
    { id: 'tenant-dashboard', label: 'Mon Portail', path: '/', icon: Home },
    { id: 'tenant-docs', label: 'Mes Documents', path: '/locateur/documents', icon: FileText },
    { id: 'tenant-lease', label: 'Mes Baux', path: '/locateur/baux', icon: RefreshCw },
    { id: 'tenant-settings', label: 'Mon Profil', path: '/locateur/parametres', icon: UserCircle },
  ];

  const navItems = mode === 'admin' ? adminItems : tenantItems;

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 80 : 240 }}
      className={cn(
        "text-white flex flex-col h-screen sticky top-0 transition-all duration-300 z-50 shrink-0",
        mode === 'admin' ? "bg-brand-charcoal" : "bg-[#7C2D12]"
      )}
    >
      <div className="px-6 py-8 flex items-center justify-between">
        {!isCollapsed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <span className="text-lg font-bold tracking-tight text-white uppercase">
              Bilodeau <span className={cn(mode === 'admin' ? "text-brand-bilodeau" : "text-[#F97316]")}>Immobilier</span>
            </span>
          </motion.div>
        )}
        {isCollapsed && (
          <div className={cn(
            "w-8 h-8 rounded flex items-center justify-center font-black",
            mode === 'admin' ? "bg-brand-bilodeau text-brand-charcoal" : "bg-[#F97316] text-white"
          )}>B</div>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 hover:bg-white/10 rounded-md transition-colors ml-auto"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      <nav className="flex-grow flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center h-12 px-6 transition-all group overflow-hidden border-l-4",
              isActive 
                ? (mode === 'admin' ? "bg-white/5 border-brand-bilodeau text-white" : "bg-white/5 border-[#F97316] text-white")
                : "border-transparent text-[#A0A0A0] hover:text-white"
            )}
          >
            <item.icon className="w-[18px] h-[18px] shrink-0" />
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="ml-3 text-[14px] font-medium whitespace-nowrap"
              >
                {item.label}
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        {!isCollapsed ? (
          <div className="flex items-center group">
            <div className={cn(
              "w-10 h-10 rounded-full border flex items-center justify-center font-bold",
              mode === 'admin' 
                ? "bg-brand-bilodeau/20 border-brand-bilodeau/30 text-brand-bilodeau" 
                : "bg-orange-500/20 border-orange-500/30 text-[#F97316]"
            )}>
              {mode === 'admin' ? 'AD' : 'JP'}
            </div>
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-bold truncate">{mode === 'admin' ? 'Admin Bilodeau' : 'Jean-Philippe'}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{mode === 'admin' ? 'Super Admin' : 'Locataire'}</p>
            </div>
          </div>
        ) : (
          <div className={cn(
            "w-10 h-10 mx-auto rounded-full border flex items-center justify-center font-bold text-xs",
            mode === 'admin' 
              ? "bg-brand-bilodeau/20 border-brand-bilodeau/30 text-brand-bilodeau" 
              : "bg-orange-500/20 border-orange-500/30 text-[#F97316]"
          )}>
            {mode === 'admin' ? 'AD' : 'JP'}
          </div>
        )}
      </div>
    </motion.aside>
  );
};

export const Header: React.FC = () => {
  const { mode, setMode } = useViewMode();
  const navigate = useNavigate();

  const toggleView = () => {
    const newMode = mode === 'admin' ? 'tenant' : 'admin';
    setMode(newMode);
    navigate('/');
  };

  return (
    <header className="h-16 bg-white border-b border-[#E5E5E5] flex items-center justify-between px-8 sticky top-0 md:z-40">
      <div className="flex items-center space-x-4">
        <h1 className="text-sm font-medium text-brand-neutral">
          {mode === 'admin' ? (
            <>Bienvenue, <span className="text-brand-charcoal font-bold">Admin</span></>
          ) : (
            <>Espace <span className="text-[#F97316] font-bold">Locataire</span></>
          )}
        </h1>
        
        <button 
          onClick={toggleView}
          className={cn(
            "flex items-center space-x-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
            mode === 'admin' 
              ? "bg-brand-bilodeau/10 text-brand-bilodeau hover:bg-brand-bilodeau/20" 
              : "bg-[#7C2D12]/10 text-[#7C2D12] hover:bg-[#7C2D12]/20"
          )}
        >
          <span>{mode === 'admin' ? 'Passer en vue Locataire' : 'Retour Admin'}</span>
          <ArrowRightLeft className="w-3 h-3" />
        </button>
      </div>

      <div className="flex items-center space-x-6">
        <div className="relative">
          <button className="p-2 text-brand-neutral hover:bg-gray-100 rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className={cn(
              "absolute top-1.5 right-1.5 w-2 h-2 rounded-full border-2 border-white",
              mode === 'admin' ? "bg-brand-bilodeau" : "bg-[#F97316]"
            )}></span>
          </button>
        </div>
        <div className="h-8 w-px bg-gray-200"></div>
        <Button variant="ghost" size="sm" className="flex items-center">
          <LogOut className="w-4 h-4 mr-2" />
          Déconnexion
        </Button>
      </div>
    </header>
  );
};

