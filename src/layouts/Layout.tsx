import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

export interface LayoutContextType {
    filterProvisoire: string;
    setFilterProvisoire: (value: string) => void;
    filterOrganisme: string;
    setFilterOrganisme: (value: string) => void;
}

export default function Layout() {  

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [filterProvisoire, setFilterProvisoire] = useState("0");

  const [filterOrganisme, setFilterOrganisme] = useState("005");


  const toggleSidebar = () => {
        setSidebarOpen(prev => !prev);
    };

  return (
    <div className="h-screen flex flex-col bg-gray-100">

      <Header
          tcaType={filterProvisoire}
          onFilterTypeChange={setFilterProvisoire}
      />

      <div className="flex flex-1 overflow-hidden">

         <Sidebar
                isOpen={sidebarOpen}
                onToggle={toggleSidebar}
            />
            
        <main className="flex-1 p-6 overflow-auto">          
          <Outlet
              context={{
                  filterProvisoire,
                  setFilterProvisoire,
                  filterOrganisme,
                  setFilterOrganisme
              } satisfies LayoutContextType}
          />
        </main>

      </div>
    </div>
  );
}