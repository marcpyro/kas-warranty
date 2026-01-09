
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { TrendingUp, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { WarrantyItem, DeviceProgress } from '../types';

interface DashboardProps {
  items: WarrantyItem[];
}

// Bảng màu yêu cầu từ Top 1 đến Top 5
const TOP_5_COLORS = [
  '#ef4444', // Màu đỏ (Top 1)
  '#f97316', // Màu cam (Top 2)
  '#eab308', // Màu vàng (Top 3)
  '#3b82f6', // Màu xanh dương (Top 4)
  '#22c55e', // Màu xanh lá (Top 5)
];

const PIE_COLORS = ['#10b981', '#ef4444'];

const Dashboard: React.FC<DashboardProps> = ({ items }) => {
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  // Tính toán số liệu thống kê tổng quan
  const stats = useMemo(() => {
    const total = items.length;
    const processing = items.filter(i =>
      i.progressStatus === DeviceProgress.NEWLY_RECEIVED ||
      i.progressStatus === DeviceProgress.REPAIRING
    ).length;
    const completed = items.filter(i =>
      i.progressStatus === DeviceProgress.REPAIRED ||
      i.progressStatus === DeviceProgress.RETURNED
    ).length;

    // Logic trễ hạn mới: Chỉ tính 'Mới tiếp nhận' hoặc 'Đang sửa' mà ngày dự kiến < ngày hiện tại
    const late = items.filter(i =>
      (i.progressStatus === DeviceProgress.NEWLY_RECEIVED || i.progressStatus === DeviceProgress.REPAIRING) &&
      i.expectedDate < todayStr
    ).length;

    return { total, processing, completed, late };
  }, [items, todayStr]);

  // Tính toán Top 5 Models dựa trên số lần tiếp nhận
  const topModelsData = useMemo(() => {
    const counts: Record<string, number> = {};
    items.forEach(item => {
      counts[item.modelName] = (counts[item.modelName] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [items]);

  // Tính toán Top 5 Khách hàng dựa trên số lần tiếp nhận
  const topCustomersData = useMemo(() => {
    const counts: Record<string, number> = {};
    items.forEach(item => {
      counts[item.customerName] = (counts[item.customerName] || 0) + 1;
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [items]);

  // Tính toán dữ liệu cho biểu đồ tròn (Hoàn thành/Đúng hạn vs Trễ hạn)
  const completionRateData = useMemo(() => {
    const total = items.length;
    if (total === 0) return [{ name: 'N/A', value: 1 }];

    const lateCount = items.filter(i =>
      (i.progressStatus === DeviceProgress.NEWLY_RECEIVED || i.progressStatus === DeviceProgress.REPAIRING) &&
      i.expectedDate < todayStr
    ).length;
    const normalCount = total - lateCount;

    return [
      { name: 'Trong hạn', value: normalCount },
      { name: 'Trễ hạn', value: lateCount },
    ];
  }, [items, todayStr]);

  const latePercentage = useMemo(() => {
    if (items.length === 0) return 0;
    const lateCount = items.filter(i =>
      (i.progressStatus === DeviceProgress.NEWLY_RECEIVED || i.progressStatus === DeviceProgress.REPAIRING) &&
      i.expectedDate < todayStr
    ).length;
    return Math.round((lateCount / items.length) * 100);
  }, [items, todayStr]);

  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Báo cáo & Phân tích</h2>
        <p className="text-slate-500 mt-1">Dữ liệu phân tích thực tế từ danh sách tiếp nhận thiết bị.</p>
      </header>

      {/* Thẻ tóm tắt */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Tổng tiếp nhận', value: stats.total.toLocaleString(), icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-100' },
          { label: 'Đang xử lý', value: stats.processing.toLocaleString(), icon: Clock, color: 'text-orange-600', bg: 'bg-orange-100' },
          { label: 'Đã hoàn thành', value: stats.completed.toLocaleString(), icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-100' },
          { label: 'Trễ hạn', value: stats.late.toLocaleString(), icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-100' },
        ].map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className={`${card.bg} ${card.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
              <card.icon size={24} />
            </div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{card.label}</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Biểu đồ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Biểu đồ cột - Top 5 Model */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-800">Top 5 Model thường xuyên bảo hành</h3>
              <p className="text-sm text-slate-500">Xếp hạng theo số lần tiếp nhận thực tế.</p>
            </div>
          </div>
          <div className="h-[350px]">
            {topModelsData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topModelsData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 40 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    tick={{ fill: '#64748b', fontSize: 11, fontWeight: 500 }}
                    height={60}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                    tick={{ fill: '#64748b' }}
                  />
                  <Tooltip
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={45} name="Số lần tiếp nhận">
                    {topModelsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={TOP_5_COLORS[index % TOP_5_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">Không có dữ liệu tiếp nhận</div>
            )}
          </div>
        </div>

        {/* Biểu đồ tròn - Tỷ lệ trễ hạn */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-800">Tỷ lệ thiết bị đang trễ hạn</h3>
              <p className="text-sm text-slate-500">So sánh thiết bị trễ hạn với tổng lượng máy.</p>
            </div>
            <div className={`px-3 py-1 rounded-full text-lg font-bold ${latePercentage > 0 ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
              {latePercentage}%
            </div>
          </div>
          <div className="h-[300px] flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={completionRateData}
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {completionRateData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-4xl font-bold text-slate-800">{latePercentage}%</span>
              <span className="text-sm text-slate-500">Trễ hạn</span>
            </div>
          </div>
        </div>

        {/* Biểu đồ cột - Top 5 Khách hàng */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-800">Top 5 khách hàng thường xuyên có thiết bị bảo hành</h3>
              <p className="text-sm text-slate-500">Xếp hạng dựa trên tổng số lượng thiết bị tiếp nhận.</p>
            </div>
          </div>
          <div className="h-[350px]">
            {topCustomersData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topCustomersData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 40 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    interval={0}
                    tick={{ fill: '#64748b', fontSize: 11, fontWeight: 500 }}
                    height={60}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                    tick={{ fill: '#64748b' }}
                  />
                  <Tooltip
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={60} name="Số lượng thiết bị">
                    {topCustomersData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={TOP_5_COLORS[index % TOP_5_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">Không có dữ liệu khách hàng</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
