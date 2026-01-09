
import React, { useState } from 'react';
import { Supplier, Model, DeviceType, Customer } from '../types';
import { Building2, Package, Tag, Plus, Pencil, Trash2, X, Save, Users } from 'lucide-react';

interface MasterDataProps {
  suppliers: Supplier[];
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
  models: Model[];
  setModels: React.Dispatch<React.SetStateAction<Model[]>>;
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  deviceTypes: string[];
  setDeviceTypes: React.Dispatch<React.SetStateAction<string[]>>;
}

const MasterData: React.FC<MasterDataProps> = ({ 
  suppliers, setSuppliers, 
  models, setModels, 
  customers, setCustomers,
  deviceTypes, setDeviceTypes 
}) => {
  const [modalType, setModalType] = useState<'supplier' | 'deviceType' | 'model' | 'customer' | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Generic Save Handler
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const elements = (e.currentTarget as any).elements;
    const name = elements.name.value;

    if (modalType === 'supplier') {
      if (editingItem) setSuppliers(suppliers.map(s => s.id === editingItem.id ? { ...s, name } : s));
      else setSuppliers([...suppliers, { id: `s${Date.now()}`, name }]);
    } else if (modalType === 'customer') {
      if (editingItem) setCustomers(customers.map(c => c.id === editingItem.id ? { ...c, name } : c));
      else setCustomers([...customers, { id: `c${Date.now()}`, name }]);
    } else if (modalType === 'deviceType') {
      if (editingItem !== null) setDeviceTypes(deviceTypes.map((t, i) => i === editingItem ? name : t));
      else setDeviceTypes([...deviceTypes, name]);
    } else if (modalType === 'model') {
      const newModel: Model = {
        id: editingItem?.id || `m${Date.now()}`,
        name: elements.name.value,
        type: elements.type.value as DeviceType,
        supplierId: elements.supplierId.value
      };
      if (editingItem) setModels(models.map(m => m.id === editingItem.id ? newModel : m));
      else setModels([...models, newModel]);
    }
    closeModal();
  };

  const closeModal = () => {
    setModalType(null);
    setEditingItem(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Quản trị Dữ liệu Gốc</h2>
        <p className="text-slate-500 mt-1">Cấu hình danh mục hệ thống để đảm bảo dữ liệu đầu vào chuẩn xác.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Suppliers */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col h-[500px]">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 text-orange-600 p-2 rounded-lg">
                <Building2 size={20} />
              </div>
              <h3 className="font-bold text-slate-800">Nhà cung cấp</h3>
            </div>
            <button onClick={() => setModalType('supplier')} className="p-1.5 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg transition-colors"><Plus size={18} /></button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto pr-2 scrollbar-thin">
            {suppliers.map(s => (
              <div key={s.id} className="flex justify-between items-center p-3 rounded-xl border border-slate-50 hover:bg-slate-50 group">
                <span className="font-medium text-slate-700 text-sm truncate">{s.name}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setEditingItem(s); setModalType('supplier'); }} className="p-1 text-slate-400 hover:text-blue-600"><Pencil size={14} /></button>
                  <button onClick={() => confirm('Xóa?') && setSuppliers(suppliers.filter(i => i.id !== s.id))} className="p-1 text-slate-400 hover:text-red-600"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Device Types */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col h-[500px]">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-teal-100 text-teal-600 p-2 rounded-lg">
                <Package size={20} />
              </div>
              <h3 className="font-bold text-slate-800">Loại thiết bị</h3>
            </div>
            <button onClick={() => setModalType('deviceType')} className="p-1.5 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg transition-colors"><Plus size={18} /></button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto pr-2">
            {deviceTypes.map((type, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-xl border border-slate-50 hover:bg-slate-50 group">
                <span className="font-medium text-slate-700 text-sm">{type}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setEditingItem(i); setModalType('deviceType'); }} className="p-1 text-slate-400 hover:text-blue-600"><Pencil size={14} /></button>
                  <button onClick={() => confirm('Xóa?') && setDeviceTypes(deviceTypes.filter((_, idx) => idx !== i))} className="p-1 text-slate-400 hover:text-red-600"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Models */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col h-[500px]">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">
                <Tag size={20} />
              </div>
              <h3 className="font-bold text-slate-800">Model thiết bị</h3>
            </div>
            <button onClick={() => setModalType('model')} className="p-1.5 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg transition-colors"><Plus size={18} /></button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto pr-2">
            {models.map(m => (
              <div key={m.id} className="p-3 rounded-xl border border-slate-50 hover:bg-slate-50 group relative">
                <div className="flex justify-between items-start">
                  <div className="overflow-hidden">
                    <div className="font-medium text-slate-700 text-sm truncate">{m.name}</div>
                    <div className="text-[10px] text-slate-400 mt-1 flex flex-wrap gap-1">
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded">{m.type}</span>
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded truncate">{suppliers.find(s => s.id === m.supplierId)?.name}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                    <button onClick={() => { setEditingItem(m); setModalType('model'); }} className="p-1 text-slate-400 hover:text-blue-600"><Pencil size={14} /></button>
                    <button onClick={() => confirm('Xóa?') && setModels(models.filter(i => i.id !== m.id))} className="p-1 text-slate-400 hover:text-red-600"><Trash2 size={14} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Customers */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col h-[500px]">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 text-purple-600 p-2 rounded-lg">
                <Users size={20} />
              </div>
              <h3 className="font-bold text-slate-800">Khách hàng</h3>
            </div>
            <button onClick={() => setModalType('customer')} className="p-1.5 hover:bg-blue-50 text-slate-400 hover:text-blue-600 rounded-lg transition-colors"><Plus size={18} /></button>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto pr-2 scrollbar-thin">
            {customers.map(c => (
              <div key={c.id} className="flex justify-between items-center p-3 rounded-xl border border-slate-50 hover:bg-slate-50 group">
                <span className="font-medium text-slate-700 text-sm truncate">{c.name}</span>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setEditingItem(c); setModalType('customer'); }} className="p-1 text-slate-400 hover:text-blue-600"><Pencil size={14} /></button>
                  <button onClick={() => confirm('Xóa?') && setCustomers(customers.filter(i => i.id !== c.id))} className="p-1 text-slate-400 hover:text-red-600"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {modalType && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-slideUp">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800">
                {editingItem !== null ? 'Chỉnh sửa' : 'Thêm mới'} {modalType === 'supplier' ? 'Nhà cung cấp' : modalType === 'deviceType' ? 'Loại thiết bị' : modalType === 'customer' ? 'Khách hàng' : 'Model'}
              </h3>
              <button onClick={closeModal} className="p-1 hover:bg-slate-200 rounded-full transition-colors"><X size={20} className="text-slate-500" /></button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-slate-700">Tên gọi <span className="text-red-500">*</span></label>
                <input 
                  name="name"
                  required
                  defaultValue={modalType === 'deviceType' ? deviceTypes[editingItem] : editingItem?.name || ''}
                  placeholder="Nhập tên..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none"
                  autoFocus
                />
              </div>

              {modalType === 'model' && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Loại thiết bị <span className="text-red-500">*</span></label>
                    <select name="type" required defaultValue={editingItem?.type || ''} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none">
                      <option value="">-- Chọn loại --</option>
                      {deviceTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-slate-700">Nhà cung cấp <span className="text-red-500">*</span></label>
                    <select name="supplierId" required defaultValue={editingItem?.supplierId || ''} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none">
                      <option value="">-- Chọn nhà cung cấp --</option>
                      {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                </>
              )}

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={closeModal} className="flex-1 bg-slate-100 hover:bg-slate-200 py-2.5 rounded-xl font-bold transition-all">Hủy</button>
                <button type="submit" className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all">
                  <Save size={18} /> Lưu thay đổi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MasterData;
