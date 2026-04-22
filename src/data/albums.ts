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
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/c/5/f/1/c5f13ad2796136ad485157302f39242d.jpg",
  },
  {
    id: "t2",
    title: "Top 100 Pop Âu Mỹ Hay Nhất",
    artists: "Taylor Swift, Sabrina Carpenter, Lady Gaga...",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/7/1/4/9/714909ea9b3d0c2794eb384666f7f259.jpg",
  },
  {
    id: "t3",
    title: "Top 100 Nhạc...",
    artists: "Alan Walker, Martin Garrix, Avicii...",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/a/d/4/8/ad48dfa6e760927fd0705a691230e588.jpg",
  },
  {
    id: "t4",
    title: "Top 100 Nhạc Trữ Tình Hay...",
    artists: "Dương Hồng Loan, Mạnh Quỳnh, Lưu Ánh Loan...",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/3/1/a/b/31ab0d5d1991823bb0e090a905a92a7e.jpg",
  },
  {
    id: "t5",
    title: "Top 100 Nhạc Hàn Quốc Hay...",
    artists: "BABYMONSTER, aespa, BLACKPINK...",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w320_r1x1_jpeg/cover/c/b/a/0/cba08f804576307379796071869e5d4d.jpg",
  },
];

export const chillPlaylist: Album[] = [
  {
    id: "c1",
    title: "Giai Điệu Chữa Lành",
    description: "Khi bạn cần giai điệu để xoa dịu những tổn thương đã qua",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/c/h/i/l/chill1.jpg",
  },
  {
    id: "c2",
    title: "Jazz Không Lời Nhẹ Nhàng Thư Giãn",
    description: "Nhạc Jazz nhẹ nhàng cho mọi khoảnh khắc trong ngày",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/c/h/i/l/chill2.jpg",
  },
  {
    id: "c3",
    title: "Nhạc Chill Ngày Nay",
    description: "Thả mình vào dòng chảy của những giai điệu cực chill",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/c/h/i/l/chill3.jpg",
  },
  {
    id: "c4",
    title: "Nhạc Indie Ballad Nghe Thật Chill",
    description: "Lắng nghe những khúc ballad cực chill đang dành được...",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/c/h/i/l/chill4.jpg",
  },
  {
    id: "c5",
    title: "Nhạc Trẻ Ballad Chill",
    description: "Đang buồn nhưng vẫn muốn chill một chút",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/c/h/i/l/chill5.jpg",
  },
];

export const hotAlbums: Album[] = [
  {
    id: "h1",
    title: "OVEREXPOSED (Single)",
    subtitle: "CLOSE YOUR EYES",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/a/l/b/u/album1.jpg",
  },
  {
    id: "h2",
    title: "Anh Chưa Từng Hạnh Phúc...",
    subtitle: "Nguyễn Mạnh, ATP Music",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/a/l/b/u/album2.jpg",
  },
  {
    id: "h3",
    title: "Tình Là (Single)",
    subtitle: "Dab, Helinn",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/a/l/b/u/album3.jpg",
  },
  {
    id: "h4",
    title: "Ừ Có Phải Là (Single)",
    subtitle: "Duongg",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/a/l/b/u/album4.jpg",
  },
  {
    id: "h5",
    title: "Rock Solid (feat. Anderson .Paak)",
    subtitle: "TAEYONG, Anderson .Paak",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/a/l/b/u/album5.jpg",
  },
];
