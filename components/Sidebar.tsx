import React, { useState } from 'react';
import type { Page } from '../types';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavItem: React.FC<{
  page: Page;
  label: string;
  // FIX: Changed JSX.Element to React.ReactNode to resolve namespace error.
  icon: React.ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isCollapsed: boolean;
}> = ({ page, label, icon, currentPage, setCurrentPage, isCollapsed }) => (
  <button
    onClick={() => setCurrentPage(page)}
    className={`flex items-center w-full text-left px-4 py-3 my-1 transition-colors duration-200 rounded-lg ${
      currentPage === page
        ? 'bg-primary text-white'
        : 'text-medium hover:bg-gray-200 hover:text-dark'
    }`}
  >
    {icon}
    {!isCollapsed && <span className="ml-4 font-medium">{label}</span>}
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={`bg-white text-dark flex flex-col transition-all duration-300 ease-in-out border-r border-gray-200 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className="flex items-center justify-between p-4 h-16 border-b">
         {!isCollapsed && <h1 className="text-2xl font-bold text-primary">foodnation</h1>}
        <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-1 rounded-md hover:bg-gray-200">
           {isCollapsed ? (
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-medium" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
           ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-medium" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
           )}
        </button>
      </div>
      <nav className="flex-1 p-2">
        <NavItem page="Dashboard" label="Dashboard" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>} currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
        <NavItem page="Customers" label="Customers" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
        <NavItem page="Agents" label="Agents" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2-2h8a1 1 0 001-1z" /></svg>} currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
        <NavItem page="Chat" label="Chat Bot" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>} currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
        <NavItem page="Marketing" label="Marketing" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.356a1.76 1.76 0 013.417-.592zM11 5.882V5.882a1.76 1.76 0 012.592-.592l5.583 3.35a1.76 1.76 0 010 3.128l-5.583 3.35a1.76 1.76 0 01-2.592-.592z" /></svg>} currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
      </nav>
    </div>
  );
};

export default Sidebar;