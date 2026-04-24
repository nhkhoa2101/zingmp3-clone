export interface Song {
  id: string;
  title: string;
  artists: string;
  thumbnail: string;
  releaseDate?: string;
  duration?: string;
}

export const suggestedSongs: Song[] = [
  {
    id: "1",
    title: "Muốn Cua Anh Làm Bồ",
    artists: "Dương Ái Vy, HTM",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/7/4/8/d/748d8c0d65fd96735b8da0be277d9d61.jpg",
  },
  {
    id: "2",
    title: "Thiệp Hồng Sai Tên (Remix)",
    artists: "Nguyễn Thành Đạt, BMT Music",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w256_r1x1_jpeg/cover/8/e/3/7/8e374e76bc01090358beed4ea7dbfbfa.jpg",
  },
  {
    id: "3",
    title: "Người Đầu Tiên",
    artists: "Juky San, buitruonglinh",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w256_r1x1_jpeg/cover/6/8/c/9/68c95397051202625f2a0d5be7b4c009.jpg",
  },
  {
    id: "4",
    title: "ANH VUI",
    artists: "Phạm Kỳ",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/c/d/5/8/cd58892783da87262b0431a7d7eb8ea2.jpg",
  },
  {
    id: "5",
    title: "Sao Trời Làm Gió",
    artists: "Nal, CT",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/9/c/f/c/9cfcfa64d888e48f44a3326af53374f1.jpg",
  },
  {
    id: "6",
    title: "Nắng Ấm Trong Tim",
    artists: "Duongg, Dadeon",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/banner/6/9/4/f/694f28898c7083f37b6c3a8add8eb9c5.jpg",
  },
  {
    id: "7",
    title: "Quyền Yếu Đuối",
    artists: "MiiNa, RIN9, DREAMeR",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/c/8/8/d/c88dd6e911a1dcce032d04ce72a45e32.jpg",
  },
  {
    id: "8",
    title: "Cry For Me (Live)",
    artists: "CR3",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/9/4/7/a/947a047bc683b105ebfad9d6518cba1e.jpg",
  },
  {
    id: "9",
    title: "Chẳng Thể Cảm Hóa",
    artists: "Lương Quý Tuấn, An Clock",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w256_r1x1_jpeg/cover/3/a/9/9/3a9931cb4c8ea3c40f7865ac96c1ef03.jpg",
  },
];

export const newReleases: Song[] = [
  {
    id: "101",
    title: "Từ Ngày Anh Đi",
    artists: "Kim Kunni",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w360_r1x1_jpeg/avatars/8/4/d/8/84d876a59ccfa38bce1680da5c78fb78.jpg",
    releaseDate: "Hôm nay",
  },
  {
    id: "102",
    title: "Có Bác Trong Tim",
    artists: "Xệ Xệ, Tùng Dương",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/3/b/b/a/3bba592cfb35c0c9f43310730c49ac1f.jpg",
    releaseDate: "Hôm nay",
  },
  {
    id: "103",
    title: "GÃ SĂN MỒI (ZEALOUS)",
    artists: "Vũ Thảo My, GELO RIVERA",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w240_r1x1_jpeg/cover/8/6/8/4/8684696927531f564f8b30c073c16237.jpg",
    releaseDate: "Hôm qua",
  },
  {
    id: "104",
    title: "Nắm Lấy Tay Tôi (Lofi Version)",
    artists: "Hoaprox, Nguyên Hà",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/0/d/a/c/0dac3645595ba629d42ca0c3127902e2.jpg",
    releaseDate: "2 ngày trước",
  },
  {
    id: "105",
    title: "Tiền Mạnh Lắm! (OST Trùm Sò)",
    artists: "Dược Sĩ Tiến, Xesi",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w256_r1x1_jpeg/cover/5/9/b/2/59b21dfd3ffeb574c3d688158c166a09.jpg",
    releaseDate: "2 ngày trước",
  },
  {
    id: "106",
    title: "Bỏ Lỡ",
    artists: "MiiNa, RIN9, DREAMeR",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w360_r1x1_jpeg/cover/6/b/8/3/6b836b8b1ed661003dcee1c178a4a0f4.jpg",
    releaseDate: "2 ngày trước",
  },
    {
    id: "107",
    title: "Ode to Love",
    artists: "NCT WISH",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/7/a/1/4/7a14a09542ce138cf0329fa3c184d605.jpg",
    releaseDate: "2 ngày trước",
  },
  {
    id: "108",
    title: "REDRED",
    artists: "CORTIS",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/8/7/3/9/87396d809565f538a26c00090ac249f5.jpg",
    releaseDate: "2 ngày trước",
  },
  {
    id: "109",
    title: "15th Season",
    artists: "Apink",
    thumbnail: "https://photo-resize-zmp3.zadn.vn/w600_r1x1_jpeg/cover/3/3/a/7/33a73156cf0ae5231ad551b1e4f78fc3.jpg",
    releaseDate: "3 ngày trước",
  },
  {
    id: "110",
    title: "Yêu Em Thì Gật Đầu",
    artists: "Ngô Mạnh Thắng",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w240_r1x1_jpeg/cover/8/f/2/9/8f29d6f5f5092c4a159916c0516e57a1.jpg",
    releaseDate: "4 ngày trước",
  },
  {
    id: "111",
    title: "Ừ Có Phải Là",
    artists: "Duongg",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w256_r1x1_jpeg/cover/a/9/c/6/a9c6585b8c926066e5e1d5d08f0b8b55.jpg",
    releaseDate: "5 ngày trước",
  },
  {
    id: "112",
    title: "Người xoa dịu",
    artists: "Ân ngờ, boum",
    thumbnail: "https://photo-resize-zmp3.zmdcdn.me/w240_r1x1_jpeg/cover/3/1/0/e/310e7bba5805f8bfc541f12feb9f43aa.jpg",
    releaseDate: "5 ngày trước",
  }
];
