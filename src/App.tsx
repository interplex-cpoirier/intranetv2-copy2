/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar, Header } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { Buildings } from './pages/Buildings';
import { Tenants } from './pages/Tenants';
import { Leasing } from './pages/Leasing';
import { Maintenance } from './pages/Maintenance';
import { Reports } from './pages/Reports';
import { Accounting } from './pages/Accounting';
import { Settings } from './pages/Settings';
import { DesignSystem } from './pages/DesignSystem';
import { TenantPortal } from './pages/TenantPortal';
import { ViewProvider, useViewMode } from './contexts/ViewContext';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-brand-offwhite">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-[1600px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

const Placeholder = ({ name }: { name: string }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-brand-neutral">
    <h2 className="text-2xl font-black text-brand-charcoal uppercase tracking-widest">{name}</h2>
    <p className="mt-2 font-medium italic">Ce module est en cours de développement pour la Phase 1.</p>
  </div>
);

const AppContent = () => {
  const { mode } = useViewMode();

  return (
    <Layout>
      <Routes>
        {mode === 'admin' ? (
          <>
            <Route path="/" element={<Dashboard />} />
            <Route path="/immeubles" element={<Buildings />} />
            <Route path="/locataires" element={<Tenants />} />
            <Route path="/location" element={<Leasing />} />
            <Route path="/maintenance" element={<Maintenance />} />
            <Route path="/parametres" element={<Settings />} />
            <Route path="/design-system" element={<DesignSystem />} />
            <Route path="/communications" element={<Placeholder name="Communications" />} />
            <Route path="/comptabilite" element={<Accounting />} />
            <Route path="/rapports" element={<Reports />} />
            <Route path="/ressources" element={<Placeholder name="Ressources" />} />
          </>
        ) : (
          <>
            <Route path="/" element={<TenantPortal />} />
            <Route path="/locateur/documents" element={<TenantPortal />} />
            <Route path="/locateur/baux" element={<TenantPortal />} />
            <Route path="/locateur/parametres" element={<TenantPortal />} />
          </>
        )}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <ViewProvider>
        <AppContent />
      </ViewProvider>
    </BrowserRouter>
  );
}


