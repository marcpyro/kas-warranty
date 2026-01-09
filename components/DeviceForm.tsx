
import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { DeviceType, Model, Supplier, WarrantyStatus, DeviceProgress, WarrantyItem, Customer } from '../types';

interface DeviceFormProps {
  onClose: () => void;
  onSave: (item: Omit<WarrantyItem, 'id'>) => void;
  initialData?: WarrantyItem | null;
  availableModels: Model[];
  availableSuppliers: Supplier[];
  availableCustomers: Customer[];
  availableDeviceTypes: string[];
}

const DeviceForm: React.FC<DeviceFormProps> = ({ 
  onClose, 
  onSave, 
  initialData,
  availableModels, 
  availableSuppliers,
  availableCustomers,
  availableDeviceTypes
}) => {
  const getVietnamTime = () => {
    return new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date()).replace('T', ' ');
  };

  const [formData, setFormData] = useState({
    receiptTime: getVietnamTime(),
    deviceType: '',
    modelId: '',
    customerName: '',
    serialNumber: '',
    warrantyStatus: WarrantyStatus.IN_WARRANTY,
    expectedDays: 3,
    progressStatus: DeviceProgress.NEWLY_RECEIVED,
    note: ''
  });

  const [filteredModels, setFilteredModels] = useState<Model[]>([]);
  const [selectedSupplier, setSelectedSupplier] = useState<string>('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        receiptTime: initialData.receiptTime,
        deviceType: initialData.deviceType,
        modelId: initialData.modelId,
        customerName: initialData.customerName,
        serialNumber: initialData.serialNumber,
        warrantyStatus: initialData.warrantyStatus,
        expectedDays: initialData.expectedDays,
        progressStatus: initialData.progressStatus,
        note: initialData.note
      });
    }
  }, [initialData]);

  useEffect(() => {
    if (formData.deviceType) {
      const models = availableModels.filter(m => m.type === formData.deviceType);
      setFilteredModels(models);
      if (initialData && formData.deviceType !== initialData.deviceType) {
        setFormData(prev => ({ ...prev, modelId: '' }));
      }
    } else {
      setFilteredModels([]);
    }
  }, [formData.deviceType, availableModels, initialData]);

  useEffect(() => {
    if (formData.modelId) {
      const model = availableModels.find(m => m.id === formData.modelId);
      if (model) {
        const supplier = availableSuppliers.find(s => s.id === model.supplierId);
        setSelectedSupplier(supplier?.name || '');
      }
    } else {
      setSelectedSupplier('');
    }
  }, [formData.modelId, availableModels, availableSuppliers]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.deviceType || !formData.modelId || !formData.serialNumber || !formData.customerName) return;

    const model = availableModels.find(m => m.id === formData.modelId);
    const receiptDate = new Date(formData.receiptTime.replace(' ', 'T'));
    const expectedDate = new Date(receiptDate);
    expectedDate.setDate(receiptDate.getDate() + formData.expectedDays);

    onSave({
      receiptTime: formData.receiptTime,
      deviceType: formData.deviceType as DeviceType,
      modelId: formData.modelId,
      modelName: model?.name || '',
      supplierName: selectedSupplier,
      customerName: formData.customerName,
      serialNumber: formData.serialNumber,
      warrantyStatus: formData.warrantyStatus,
      expectedDays: formData.expectedDays,
      expectedDate: expectedDate.toISOString().split('T')[0],
      progressStatus: formData.progressStatus,
      note: formData.note
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-slideUp">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h3 className="text-xl font-bold text-slate-800">
              {initialData ? 'Cập nhật thông tin thiết bị' : 'Tiếp nhận thiết bị mới'}
            </h3>
            <p className="text-sm text-slate-500">
              {initialData ? `Đang chỉnh sửa bản ghi: ${initialData.id}` : 'Ghi nhận chi tiết thiết bị bảo hành chính xác.'}
            </p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X size={24} className="text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto max-h-[80vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">1. Thời gian nhận bảo hành</label>
              <input type="text" disabled value={formData.receiptTime} className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-500 cursor-not-allowed" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">2. Khách hàng <span className="text-red-500">*</span></label>
              <select 
                required
                value={formData.customerName}
                onChange={(e) => setFormData({...formData, customerName: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-colors"
              >
                <option value="">-- Chọn khách hàng --</option>
                {availableCustomers.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">3. Loại thiết bị <span className="text-red-500">*</span></label>
              <select 
                required
                value={formData.deviceType}
                onChange={(e) => setFormData({...formData, deviceType: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-colors"
              >
                <option value="">-- Chọn loại --</option>
                {availableDeviceTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">4. Model thiết bị <span className="text-red-500">*</span></label>
              <select 
                required
                disabled={!formData.deviceType}
                value={formData.modelId}
                onChange={(e) => setFormData({...formData, modelId: e.target.value})}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none disabled:bg-slate-100 disabled:text-slate-400 transition-colors"
              >
                <option value="">-- Chọn model --</option>
                {filteredModels.map(model => <option key={model.id} value={model.id}>{model.name}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">5. Nhà cung cấp</label>
              <input type="text" disabled placeholder="Tự điền..." value={selectedSupplier} className="w-full bg-slate-100 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-500" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">6. Số seri <span className="text-red-500">*</span></label>
              <input required type="text" placeholder="Nhập số seri..." value={formData.serialNumber} onChange={(e) => setFormData({...formData, serialNumber: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-colors" />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">7. Trạng thái bảo hành</label>
              <select value={formData.warrantyStatus} onChange={(e) => setFormData({...formData, warrantyStatus: e.target.value as WarrantyStatus})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-colors">
                {Object.values(WarrantyStatus).map(status => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700">8. Trạng thái thiết bị <span className="text-red-500">*</span></label>
              <select required value={formData.progressStatus} onChange={(e) => setFormData({...formData, progressStatus: e.target.value as DeviceProgress})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-colors">
                {Object.values(DeviceProgress).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700">9. Ghi chú</label>
            <textarea rows={2} placeholder="Ghi nhận tình trạng lỗi..." value={formData.note} onChange={(e) => setFormData({...formData, note: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none transition-colors" />
          </div>

          <div className="flex gap-4 pt-4">
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 py-3 rounded-xl font-bold transition-all">Hủy</button>
            <button type="submit" className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all">
              <Save size={20} /> {initialData ? 'Lưu thay đổi' : 'Lưu thông tin'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DeviceForm;
