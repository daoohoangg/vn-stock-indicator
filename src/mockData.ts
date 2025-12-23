import type {
  Advice,
  IntegrationNote,
  MarketPulse,
  NewsItem,
  ScheduleSlot,
  WatchItem
} from './types'

export const marketPulse: MarketPulse = {
  vnIndex: 1244.8,
  change: 12.3,
  turnover: 24350,
  breadth: { up: 218, down: 172, flat: 37 },
  sentiment: 'Nghiêng tích cực',
  theme: 'Ngân hàng và chứng khoán dẫn dắt, midcap phòng thủ hút tiền',
  note: 'Chỉ số vượt vùng 1.230 điểm với thanh khoản cải thiện 12% so với trung bình 20 phiên.',
  intradayRange: '1.228 - 1.246'
}

export const adviceList: Advice[] = [
  {
    ticker: 'VCB',
    name: 'Vietcombank',
    sector: 'Ngân hàng',
    price: 90600,
    change: 0.8,
    action: 'Buy',
    target: '95.500 - 98.000',
    upside: 6,
    timeframe: '1-3 tháng',
    conviction: 86,
    risk: 'Thấp',
    stopLoss: '88.500',
    takeProfit: '98.000',
    thesis: 'NIM ổn định, tín dụng tăng tốc cuối quý I, chất lượng tài sản sạch.',
    catalysts: ['KQKD quý I', 'Room tín dụng mới', 'Dòng vốn ETF quay lại nhóm bank']
  },
  {
    ticker: 'FPT',
    name: 'FPT',
    sector: 'Công nghệ',
    price: 138500,
    change: 1.1,
    action: 'Buy',
    target: '150.000',
    upside: 8,
    timeframe: '1-3 tháng',
    conviction: 82,
    risk: 'Trung bình',
    stopLoss: '133.000',
    takeProfit: '150.000',
    thesis: 'Đơn hàng chuyển đổi số tại Mỹ phục hồi, backlog tăng 22% YoY.',
    catalysts: ['Ký hợp đồng lớn mới', 'Gia tăng mảng AI', 'Kết quả quý I khả quan']
  },
  {
    ticker: 'GAS',
    name: 'PV Gas',
    sector: 'Năng lượng',
    price: 94300,
    change: -0.4,
    action: 'Hold',
    target: '102.000',
    upside: 7,
    timeframe: '1-2 tuần',
    conviction: 74,
    risk: 'Trung bình',
    stopLoss: '91.000',
    takeProfit: '102.000',
    thesis: 'Giá LPG quốc tế tăng, biên gộp cải thiện; nhu cầu điện khí phục hồi.',
    catalysts: ['Tin tức giá dầu', 'Nguồn khí Lô B', 'Chốt hợp đồng dài hạn']
  },
  {
    ticker: 'HPG',
    name: 'Hòa Phát',
    sector: 'Vật liệu',
    price: 32400,
    change: 2.1,
    action: 'Buy',
    target: '35.500',
    upside: 10,
    timeframe: '1-2 tuần',
    conviction: 76,
    risk: 'Cao',
    stopLoss: '30.800',
    takeProfit: '35.500',
    thesis: 'Nhu cầu thép xây dựng hồi phục nhẹ, sản lượng HRC tăng 9% MoM.',
    catalysts: ['Giá thép Trung Quốc bật tăng', 'Đầu tư công giải ngân nhanh']
  },
  {
    ticker: 'VNM',
    name: 'Vinamilk',
    sector: 'Tiêu dùng',
    price: 69700,
    change: 0.2,
    action: 'Buy',
    target: '74.000',
    upside: 9,
    timeframe: 'Trong ngày',
    conviction: 71,
    risk: 'Thấp',
    stopLoss: '67.500',
    takeProfit: '74.000',
    thesis: 'Biên lợi nhuận duy trì cao, nhu cầu nội địa ổn định, P/E còn chiết khấu.',
    catalysts: ['Sản phẩm cao cấp mới', 'Chiến dịch marketing Tết']
  },
  {
    ticker: 'SSI',
    name: 'SSI',
    sector: 'Chứng khoán',
    price: 32800,
    change: -0.3,
    action: 'Hold',
    target: '35.000',
    upside: 7,
    timeframe: 'Trong ngày',
    conviction: 69,
    risk: 'Trung bình',
    stopLoss: '31.200',
    takeProfit: '35.000',
    thesis: 'Thanh khoản thị trường cải thiện, thị phần môi giới duy trì top đầu.',
    catalysts: ['Room margin mở rộng', 'Tâm lý nhà đầu tư cá nhân tích cực']
  }
]

export const newsItems: NewsItem[] = [
  {
    title: 'NHNN giữ nguyên lãi suất điều hành, tín dụng hướng tới mục tiêu 14%',
    impact: 'Hỗ trợ nhóm ngân hàng và bất động sản',
    time: '08:45',
    source: 'NHNN',
    summary:
      'Thanh khoản liên ngân hàng dư thừa, áp lực tỷ giá hạ nhiệt giúp lãi suất giữ ở mức thấp.',
    tone: 'tich-cuc'
  },
  {
    title: 'Giá dầu Brent giữ trên 81 USD/thùng',
    impact: 'Tích cực cho GAS, PVD; chú ý chi phí vận tải',
    time: '09:10',
    source: 'Bloomberg',
    summary: 'Nguồn cung OPEC+ siết chặt trong khi nhu cầu mùa đông tại châu Á tăng.',
    tone: 'trung-tinh'
  },
  {
    title: 'Dòng vốn ETF ngoại quay lại Việt Nam 35 triệu USD trong 3 phiên',
    impact: 'Hỗ trợ VN30, đặc biệt nhóm ngân hàng',
    time: '09:25',
    source: 'Fiintrade',
    summary: 'Các quỹ Fubon, VFMVN30 ghi nhận dòng vốn vào mạnh sau giai đoạn rút ròng.',
    tone: 'tich-cuc'
  },
  {
    title: 'Giải ngân đầu tư công đạt 7% kế hoạch ngay trong tháng đầu',
    impact: 'Tích cực cho nhóm vật liệu, hạ tầng',
    time: '09:40',
    source: 'Bộ Tài chính',
    summary: 'Các dự án cao tốc Bắc-Nam giai đoạn 2 đã hoàn thành 12% khối lượng.',
    tone: 'tich-cuc'
  }
]

export const watchlist: WatchItem[] = [
  { ticker: 'VCB', note: 'Theo dõi break 91k', entry: '90.6', focus: 'An toàn' },
  { ticker: 'HPG', note: 'Tận dụng nhịp chỉnh về 31', entry: '32.4', focus: 'Động lượng' },
  { ticker: 'FPT', note: 'Giữ lãi, thêm nếu vượt 140', entry: '138.5', focus: 'Tăng trưởng' }
]

export const integrationNotes: IntegrationNote[] = [
  {
    title: 'API giá & khối lượng',
    detail: 'REST/WebSocket trả OHLCV real-time + lịch sử, kèm các chỉ báo MA/RSI/MACD/BB.'
  },
  {
    title: 'API tín hiệu AI',
    detail: 'Nhận score (technical/news), direction, confidence; map vào action và conviction.'
  },
  {
    title: 'API lịch sử khuyến nghị',
    detail: 'Lưu Buy/Sell/Hold, stop-loss/take-profit, lý do, timestamp để truy vết.'
  }
]

export const dailySchedule: ScheduleSlot[] = [
  { time: '08:30', action: 'Đồng bộ giá mở cửa & cập nhật watchlist' },
  { time: '09:00', action: 'Lọc tín hiệu kỹ thuật intraday (MA, RSI, VWAP)' },
  { time: '10:30', action: 'Đọc luồng tin nhanh, điều chỉnh khuyến nghị' },
  { time: '14:45', action: 'Đánh giá đóng cửa, chỉnh stoploss/target' }
]
