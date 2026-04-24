export interface ChartDataPoint {
  time: string;
  song1: number;
  song2: number;
  song3: number;
}

export interface ChartSong {
  id: string;
  rank: number;
  title: string;
  artists: string;
  thumbnail: string;
  percent: string;
  color: string;
}

export interface NewChartSong {
  id: string;
  rank: number;
  title: string;
  artists: string;
  thumbnail: string;
  releaseDate: string;
}

export const newChartSongs: NewChartSong[] = [
  {
    id: "nc1",
    rank: 1,
    title: "Vẫn Cô Gái Ấy",
    artists: "Trịnh Đình Quang",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/0/4/3/a/043a059fc1eaa49d5f2d7c16b239c5e4.jpg",
    releaseDate: "16.04.2026",
  },
  {
    id: "nc2",
    rank: 2,
    title: "Kẻ Lấy Đi Nỗi Buồn (The Stealer)",
    artists: "Hoàng Duyên, JSOL",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/1/7/f/a/17fade16b6093cc570f449b20e9feb0f.jpg",
    releaseDate: "15.04.2026",
  },
  {
    id: "nc3",
    rank: 3,
    title: "Sớm Như Vậy",
    artists: "buitruonglinh",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w256_r1x1_jpeg/cover/8/2/d/4/82d4facb0fc823517ac92cdfbe929dc7.jpg",
    releaseDate: "09.04.2026",
  },
];

export const chartStats: ChartDataPoint[] = [
  { time: '20:00', song1: 40, song2: 30, song3: 20 },
  { time: '22:00', song1: 45, song2: 25, song3: 22 },
  { time: '00:00', song1: 35, song2: 35, song3: 25 },
  { time: '02:00', song1: 42, song2: 32, song3: 21 },
  { time: '04:00', song1: 40, song2: 30, song3: 20 },
  { time: '06:00', song1: 55, song2: 40, song3: 35 },
  { time: '08:00', song1: 48, song2: 45, song3: 40 },
  { time: '10:00', song1: 65, song2: 50, song3: 45 },
  { time: '12:00', song1: 75, song2: 55, song3: 60 },
  { time: '14:00', song1: 70, song2: 60, song3: 65 },
  { time: '16:00', song1: 85, song2: 70, song3: 75 },
  { time: '18:00', song1: 80, song2: 75, song3: 70 },
];

export const chartSongs: ChartSong[] = [
  {
    id: "cs1",
    rank: 1,
    title: "Sớm Như Vậy",
    artists: "buitruonglinh",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w256_r1x1_jpeg/cover/8/2/d/4/82d4facb0fc823517ac92cdfbe929dc7.jpg",
    percent: "41%",
    color: "#4a90e2",
  },
  {
    id: "cs2",
    rank: 2,
    title: "Hôn Lễ Của Em",
    artists: "Trọng Nhân, Tiểu Mỹ",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/6/0/a/0/60a068713b5218b7212c9eaa0340b630.jpg",
    percent: "36%",
    color: "#27ae60",
  },
  {
    id: "cs3",
    rank: 3,
    title: "50 Năm Về Sau",
    artists: "F47, meChill, Đặng Thanh Tuyền",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/5/6/d/9/56d97d9c3c3d1d7afc328f7793c5b442.jpg",
    percent: "23%",
    color: "#e74c3c",
  },
];
