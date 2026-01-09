
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DeviceList from './components/DeviceList';
import DeviceForm from './components/DeviceForm';
import MasterData from './components/MasterData';
import { ViewType, WarrantyItem, Supplier, Model, DeviceType, Customer } from './types';
import { MOCK_WARRANTY_ITEMS, INITIAL_SUPPLIERS, INITIAL_MODELS, INITIAL_CUSTOMERS } from './constants';
import { Bell, Search, User } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('list');
  const [warrantyItems, setWarrantyItems] = useState<WarrantyItem[]>(MOCK_WARRANTY_ITEMS);
  const [showForm, setShowForm] = useState(false);
  const [editingWarrantyItem, setEditingWarrantyItem] = useState<WarrantyItem | null>(null);
  
  // Master Data States
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [models, setModels] = useState<Model[]>(INITIAL_MODELS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [deviceTypes, setDeviceTypes] = useState<string[]>(
    Object.values(DeviceType).sort((a, b) => a.localeCompare(b, 'vi'))
  );

  // Sorting logic helper
  const sortByName = (list: any[]) => [...list].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  const sortByString = (list: string[]) => [...list].sort((a, b) => a.localeCompare(b, 'vi'));

  const handleOpenAddForm = () => {
    setEditingWarrantyItem(null);
    setShowForm(true);
  };

  const handleOpenEditForm = (id: string) => {
    const item = warrantyItems.find(i => i.id === id);
    if (item) {
      setEditingWarrantyItem(item);
      setShowForm(true);
    }
  };

  const handleSaveItem = (data: Omit<WarrantyItem, 'id'>) => {
    if (editingWarrantyItem) {
      setWarrantyItems(warrantyItems.map(item => 
        item.id === editingWarrantyItem.id ? { ...data, id: item.id } : item
      ));
    } else {
      const newItem: WarrantyItem = {
        ...data,
        id: `W-${Math.random().toString(36).substr(2, 5).toUpperCase()}`
      };
      setWarrantyItems([newItem, ...warrantyItems]);
    }
    setShowForm(false);
    setEditingWarrantyItem(null);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard items={warrantyItems} />;
      case 'list':
        return (
          <DeviceList 
            items={warrantyItems} 
            onAddNew={handleOpenAddForm} 
            onUpdate={handleOpenEditForm}
          />
        );
      case 'masterData':
        return (
          <MasterData 
            suppliers={sortByName(suppliers)} 
            setSuppliers={(val: any) => setSuppliers(typeof val === 'function' ? (prev) => sortByName(val(prev)) : sortByName(val))}
            models={sortByName(models)}
            setModels={(val: any) => setModels(typeof val === 'function' ? (prev) => sortByName(val(prev)) : sortByName(val))}
            customers={sortByName(customers)}
            setCustomers={(val: any) => setCustomers(typeof val === 'function' ? (prev) => sortByName(val(prev)) : sortByName(val))}
            deviceTypes={sortByString(deviceTypes)}
            setDeviceTypes={(val: any) => setDeviceTypes(typeof val === 'function' ? (prev) => sortByString(val(prev)) : sortByString(val))}
          />
        );
      default:
        return <DeviceList items={warrantyItems} onAddNew={handleOpenAddForm} onUpdate={handleOpenEditForm} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-1 ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Tìm kiếm nhanh hệ thống..." 
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 bg-white transition-all shadow-sm"
            />
          </div>
          
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800 leading-none">Admin User</p>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-wider font-bold">Kỹ thuật viên</p>
              </div>
              <div className="w-10 h-10 bg-slate-200 rounded-xl flex items-center justify-center text-slate-600">
                <User size={20} />
              </div>
            </div>
          </div>
        </div>

        {renderContent()}
      </main>

      {showForm && (
        <DeviceForm 
          onClose={() => {
            setShowForm(false);
            setEditingWarrantyItem(null);
          }} 
          onSave={handleSaveItem}
          initialData={editingWarrantyItem}
          availableModels={models}
          availableSuppliers={suppliers}
          availableCustomers={customers}
          availableDeviceTypes={deviceTypes}
        />
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        .animate-slideUp {
          animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
