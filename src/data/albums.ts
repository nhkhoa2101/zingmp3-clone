export interface Album {
  id: string;
  title: string;
  thumbnail: string;
  artists?: string;
  description?: string;
  subtitle?: string;
}

export const top100: Album[] = [
  {
    id: "t1",
    title: "Top 100 Bài Hát Nhạc Trẻ...",
    artists: "Quang Hùng MasterD, Tăng Duy Tân, Tùng Dương...",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/9/5/d/2/95d2e4a687bd9f1c12d6c5fbc7f239a2.jpg",
  },
  {
    id: "t2",
    title: "Top 100 Pop Âu Mỹ Hay Nhất",
    artists: "Taylor Swift, Sabrina Carpenter, Lady Gaga...",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/6/d/6/8/6d688dbf07053314febf3c1efacc1653.jpg",
  },
  {
    id: "t3",
    title: "Top 100 Nhạc...",
    artists: "Alan Walker, Martin Garrix, Avicii...",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/4/a/1/6/4a167556eddb73b296d9151a9e3c2b9a.jpg",
  },
  {
    id: "t4",
    title: "Top 100 Nhạc Trữ Tình Hay...",
    artists: "Dương Hồng Loan, Mạnh Quỳnh, Lưu Ánh Loan...",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/0/d/3/7/0d3757e78db6a3c3f50c82762afb778e.jpg",
  },
  {
    id: "t5",
    title: "Top 100 Nhạc Hàn Quốc Hay...",
    artists: "BABYMONSTER, aespa, BLACKPINK...",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/d/e/2/d/de2d51da4652a435a184e99495cd7ca2.jpg",
  },
];

export const chillPlaylist: Album[] = [
  {
    id: "c1",
    title: "Giai Điệu Chữa Lành",
    description: "Khi bạn cần giai điệu để xoa dịu những tổn thương đã qua",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/3/0/7/b/307bb7a5b93ff2d338ee3ca0517f0a77.jpg",
  },
  {
    id: "c2",
    title: "Jazz Không Lời Nhẹ Nhàng Thư Giãn",
    description: "Nhạc Jazz nhẹ nhàng cho mọi khoảnh khắc trong ngày",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/7/1/a/6/71a67524144b61cc520ffb32b7941a16.jpg",
  },
  {
    id: "c3",
    title: "Nhạc Chill Ngày Nay",
    description: "Thả mình vào dòng chảy của những giai điệu cực chill",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/e/c/d/3/ecd39af746feecc0c6ebc1b1b3b143b9.jpg",
  },
  {
    id: "c4",
    title: "Nhạc Indie Ballad Nghe Thật Chill",
    description: "Lắng nghe những khúc ballad cực chill đang dành được...",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/d/a/2/b/da2b9024aeb847e766d8f7280b6018a7.jpg",
  },
  {
    id: "c5",
    title: "Nhạc Trẻ Ballad Chill",
    description: "Đang buồn nhưng vẫn muốn chill một chút",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/b/e/9/5/be957167370452d32a30fe432eac6ce1.jpg",
  },
];

export const hotAlbums: Album[] = [
  {
    id: "h1",
    title: "OVEREXPOSED (Single)",
    subtitle: "CLOSE YOUR EYES",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/8/9/a/d/89ad5ef697da6d18cde5c7072a9bf7f9.jpg",
  },
  {
    id: "h2",
    title: "Anh Chưa Từng Hạnh Phúc...",
    subtitle: "Nguyễn Mạnh, ATP Music",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/9/5/1/7/9517196043bf6ff314b5bfd737a03cca.jpg",
  },
  {
    id: "h3",
    title: "Tình Là (Single)",
    subtitle: "Dab, Helinn",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/4/4/f/1/44f1424e1bd3217e4a103c8a6ad7ea46.jpg",
  },
  {
    id: "h4",
    title: "Ừ Có Phải Là (Single)",
    subtitle: "Duongg",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/a/9/c/6/a9c6585b8c926066e5e1d5d08f0b8b55.jpg",
  },
  {
    id: "h5",
    title: "Rock Solid (feat. Anderson .Paak)",
    subtitle: "TAEYONG, Anderson .Paak",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/8/5/2/5/852503ab8a5df76710383034fcd594a1.jpg",
  },
];
