
import React, { useState, useMemo, useRef } from 'react';
import { Search, Plus, Filter, Calendar, X, Users } from 'lucide-react';
import { WarrantyItem, DeviceProgress, DeviceType } from '../types';

interface DeviceListProps {
  items: WarrantyItem[];
  onAddNew: () => void;
  onUpdate: (id: string) => void;
}

const DeviceList: React.FC<DeviceListProps> = ({ items, onAddNew, onUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [showFilters, setShowFilters] = useState(false);

  const startDateRef = useRef<HTMLInputElement>(null);
  const endDateRef = useRef<HTMLInputElement>(null);

  const getStatusStyle = (status: DeviceProgress) => {
    switch (status) {
      case DeviceProgress.NEWLY_RECEIVED: return 'bg-slate-100 text-slate-700 border border-slate-200';
      case DeviceProgress.REPAIRING: return 'bg-blue-100 text-blue-700 border border-blue-200';
      case DeviceProgress.REPAIRED: return 'bg-emerald-100 text-emerald-700 border border-emerald-200';
      case DeviceProgress.RETURNED: return 'bg-purple-100 text-purple-700 border border-purple-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const openDatePicker = (ref: React.RefObject<HTMLInputElement | null>) => {
    if (ref.current) {
      if ('showPicker' in ref.current) {
        try { (ref.current as any).showPicker(); } catch (e) { ref.current.click(); }
      } else { ref.current.click(); }
    }
  };

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = 
        item.modelName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || item.progressStatus === statusFilter;
      const matchesType = typeFilter === 'all' || item.deviceType === typeFilter;
      const itemDate = item.receiptTime.split(' ')[0];
      const matchesStartDate = !startDate || itemDate >= startDate;
      const matchesEndDate = !endDate || itemDate <= endDate;

      return matchesSearch && matchesStatus && matchesType && matchesStartDate && matchesEndDate;
    });
  }, [items, searchTerm, statusFilter, typeFilter, startDate, endDate]);

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setTypeFilter('all');
    setStartDate('');
    setEndDate('');
  };

  const hasActiveFilters = searchTerm !== '' || statusFilter !== 'all' || typeFilter !== 'all' || startDate !== '' || endDate !== '';

  return (
    <div className="space-y-6 animate-fadeIn">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Quản lý Tiếp nhận</h2>
          <p className="text-slate-500 mt-1">Theo dõi và cập nhật vòng đời thiết bị bảo hành.</p>
        </div>
        <button onClick={onAddNew} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all active:scale-95 whitespace-nowrap">
          <Plus size={20} /> Thêm Mới
        </button>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Tìm model, seri, khách hàng..." className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 outline-none bg-white transition-all shadow-sm" />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              {hasActiveFilters && <button onClick={resetFilters} className="text-xs font-bold text-red-500 hover:text-red-600 px-2 py-1 flex items-center gap-1 transition-colors"><X size={14} /> Xóa lọc</button>}
              <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-medium transition-all ${showFilters || hasActiveFilters ? 'bg-blue-50 border-blue-200 text-blue-600 shadow-sm' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'}`}>
                <Filter size={18} /> <span>Bộ lọc {hasActiveFilters ? '(Đang bật)' : ''}</span>
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-200 animate-fadeIn">
              <div className="md:col-span-2 grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Ngày nhận (Từ)</label>
                  <div className="relative flex items-center">
                    <button type="button" onClick={() => openDatePicker(startDateRef)} className="absolute left-2.5 z-10 p-1 text-slate-400 hover:text-blue-600 transition-colors"><Calendar size={14} /></button>
                    <input ref={startDateRef} type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full pl-10 pr-8 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" />
                    {startDate && <button onClick={() => setStartDate('')} className="absolute right-2 text-slate-300 hover:text-slate-600 p-1"><X size={14} /></button>}
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase">Ngày nhận (Đến)</label>
                  <div className="relative flex items-center">
                    <button type="button" onClick={() => openDatePicker(endDateRef)} className="absolute left-2.5 z-10 p-1 text-slate-400 hover:text-blue-600 transition-colors"><Calendar size={14} /></button>
                    <input ref={endDateRef} type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full pl-10 pr-8 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" />
                    {endDate && <button onClick={() => setEndDate('')} className="absolute right-2 text-slate-300 hover:text-slate-600 p-1"><X size={14} /></button>}
                  </div>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Loại thiết bị</label>
                <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none">
                  <option value="all">Tất cả loại</option>
                  {Object.values(DeviceType).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Trạng thái</label>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none">
                  <option value="all">Tất cả trạng thái</option>
                  {Object.values(DeviceProgress).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-[11px] uppercase tracking-wider font-semibold">
              <tr>
                <th className="px-6 py-4">Mã & Model</th>
                <th className="px-6 py-4">Khách hàng</th>
                <th className="px-6 py-4">Ngày nhận</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4">Hoàn thành dự kiến</th>
                <th className="px-6 py-4 text-center">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded w-fit mb-1">{item.id}</span>
                      <div className="font-bold text-slate-800">{item.modelName}</div>
                      <div className="text-slate-500 font-mono text-[11px] mt-0.5">{item.serialNumber}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-700 font-medium">
                      <Users size={14} className="text-slate-400" />
                      {item.customerName}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-slate-400" />
                      {item.receiptTime.split(' ')[0]}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${getStatusStyle(item.progressStatus)}`}>
                      {item.progressStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-slate-700 font-medium">{item.expectedDate}</span>
                      <span className="text-[10px] text-slate-400">({item.expectedDays} ngày)</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button onClick={() => onUpdate(item.id)} className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm active:scale-95">Cập nhật</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredItems.length === 0 && (
          <div className="py-24 text-center">
            <h3 className="text-lg font-bold text-slate-800">Không tìm thấy kết quả</h3>
            <button onClick={resetFilters} className="mt-4 text-blue-600 font-bold hover:underline">Xem tất cả</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeviceList;
