
export enum DeviceType {
  PRINTER = 'Máy in',
  POS = 'Máy POS',
  HANDHELD_POS = 'Máy POS cầm tay',
  SCANNER = 'Máy quét',
  CASH_DRAWER = 'Két tiền',
  TIME_ATTENDANCE = 'Máy chấm công'
}

export enum WarrantyStatus {
  IN_WARRANTY = 'Còn bảo hành',
  OUT_OF_WARRANTY = 'Hết bảo hành'
}

export enum DeviceProgress {
  NEWLY_RECEIVED = 'Mới tiếp nhận',
  REPAIRING = 'Đang sửa',
  REPAIRED = 'Đã sửa',
  RETURNED = 'Đã gửi trả khách'
}

export interface Supplier {
  id: string;
  name: string;
}

export interface Customer {
  id: string;
  name: string;
}

export interface Model {
  id: string;
  name: string;
  type: DeviceType;
  supplierId: string;
}

export interface WarrantyItem {
  id: string;
  receiptTime: string;
  deviceType: DeviceType;
  modelId: string;
  modelName: string;
  supplierName: string;
  customerName: string;
  serialNumber: string;
  warrantyStatus: WarrantyStatus;
  expectedDays: number;
  expectedDate: string;
  progressStatus: DeviceProgress;
  note: string;
}

export type ViewType = 'dashboard' | 'list' | 'masterData';
