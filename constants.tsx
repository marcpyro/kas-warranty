
import { DeviceType, Supplier, Model, WarrantyItem, WarrantyStatus, DeviceProgress, Customer } from './types';

export const INITIAL_SUPPLIERS: Supplier[] = [
  { id: 's1', name: 'POSVN' },
  { id: 's2', name: 'Multimex' },
  { id: 's3', name: 'Riotech' },
  { id: 's4', name: 'Bigbuy' },
  { id: 's5', name: 'Minh Tân' }
].sort((a, b) => a.name.localeCompare(b.name, 'vi'));

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Thiên Lý' },
  { id: 'c2', name: 'Papaxot' },
  { id: 'c3', name: 'Dookki' },
  { id: 'c4', name: 'Spicy Box' },
  { id: 'c5', name: 'Chicken Plus' },
  { id: 'c6', name: 'Viva' },
  { id: 'c7', name: 'Hưng Phúc' },
  { id: 'c8', name: 'HTX Thắng Lợi' },
  { id: 'c9', name: 'Cảng Bến Đầm' },
  { id: 'c10', name: 'TTVH Gò Vấp' }
].sort((a, b) => a.name.localeCompare(b.name, 'vi'));

export const INITIAL_MODELS: Model[] = [
  { id: 'm1', name: 'Xprinter K300L', type: DeviceType.PRINTER, supplierId: 's3' },
  { id: 'm2', name: 'HPRT 350', type: DeviceType.PRINTER, supplierId: 's2' },
  { id: 'm3', name: 'Zywell Zy609', type: DeviceType.PRINTER, supplierId: 's1' },
  { id: 'm4', name: 'SGT-664', type: DeviceType.POS, supplierId: 's1' },
  { id: 'm5', name: 'PONTUS', type: DeviceType.POS, supplierId: 's1' },
  { id: 'm6', name: 'SunmiV2', type: DeviceType.HANDHELD_POS, supplierId: 's4' },
  { id: 'm7', name: 'iMin', type: DeviceType.HANDHELD_POS, supplierId: 's2' },
  { id: 'm8', name: 'Gigata T9', type: DeviceType.TIME_ATTENDANCE, supplierId: 's5' },
].sort((a, b) => a.name.localeCompare(b.name, 'vi'));

export const MOCK_WARRANTY_ITEMS: WarrantyItem[] = [
  {
    id: 'W001',
    receiptTime: '2025-12-22 08:30',
    deviceType: DeviceType.PRINTER,
    modelId: 'm1',
    modelName: 'Xprinter K300L',
    supplierName: 'Riotech',
    customerName: 'Thiên Lý',
    serialNumber: 'SN-XPR-001',
    warrantyStatus: WarrantyStatus.IN_WARRANTY,
    expectedDays: 3,
    expectedDate: '2025-12-25',
    progressStatus: DeviceProgress.NEWLY_RECEIVED,
    note: 'Lỗi không in được từ LAN'
  },
  {
    id: 'W004',
    receiptTime: '2025-12-23 14:20',
    deviceType: DeviceType.POS,
    modelId: 'm4',
    modelName: 'SGT-664',
    supplierName: 'POSVN',
    customerName: 'Dookki',
    serialNumber: 'SN-POS-449',
    warrantyStatus: WarrantyStatus.IN_WARRANTY,
    expectedDays: 5,
    expectedDate: '2025-12-28',
    progressStatus: DeviceProgress.NEWLY_RECEIVED,
    note: 'Không lên nguồn'
  }
];
