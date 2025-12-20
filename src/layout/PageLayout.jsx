import React, { useState } from 'react'
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const PageLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-amber-50">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <main className="flex-1 p-6 md:ml-64">
            {children}
          </main>
      </div>
    </div>
  );
}

export default PageLayout