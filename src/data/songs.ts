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
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/4/f/9/7/4f971c26b65f3f0f7f2b6045d4f3e69a.jpg",
  },
  {
    id: "2",
    title: "Thiệp Hồng Sai Tên (Remix)",
    artists: "Nguyễn Thành Đạt, BMT Music",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/e/a/e/6/eae6fa9c8b74c0b5f134599a0f0d467e.jpg",
  },
  {
    id: "3",
    title: "Người Đầu Tiên",
    artists: "Juky San, buitruonglinh",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/1/2/3/4/123456789.jpg",
  },
  {
    id: "4",
    title: "ANH VUI",
    artists: "Phạm Kỳ",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/5/6/7/8/56781234.jpg",
  },
  {
    id: "5",
    title: "Sao Trời Làm Gió",
    artists: "Nal, CT",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/a/b/c/d/abcd123.jpg",
  },
  {
    id: "6",
    title: "Nắng Ấm Trong Tim",
    artists: "Duongg, Dadeon",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/x/y/z/w/xyzw123.jpg",
  },
  {
    id: "7",
    title: "Quyền Yếu Đuối",
    artists: "MiiNa, RIN9, DREAMeR",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/9/8/7/6/9876543.jpg",
  },
  {
    id: "8",
    title: "Cry For Me (Live)",
    artists: "CR3",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/1/1/2/2/112233.jpg",
  },
  {
    id: "9",
    title: "Chẳng Thể Cảm Hóa",
    artists: "Lương Quý Tuấn, An Clock",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/4/4/5/5/445566.jpg",
  },
];

export const newReleases: Song[] = [
  {
    id: "101",
    title: "Từ Ngày Anh Đi",
    artists: "Kim Kunni",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/8/d/2/0/8d20387b9b47e2c918a56b60e6f549c4.jpg",
    releaseDate: "Hôm nay",
  },
  {
    id: "102",
    title: "Có Bác Trong Tim",
    artists: "Xệ Xệ, Tùng Dương",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/c/e/a/b/ceab123.jpg",
    releaseDate: "Hôm nay",
  },
  {
    id: "103",
    title: "GÃ SĂN MỒI (ZEALOUS)",
    artists: "Vũ Thảo My, GELO RIVERA",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/d/f/e/a/dfea123.jpg",
    releaseDate: "Hôm qua",
  },
  {
    id: "104",
    title: "Nắm Lấy Tay Tôi (Lofi Version)",
    artists: "Hoaprox, Nguyên Hà",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/z/x/c/v/zxcv123.jpg",
    releaseDate: "2 ngày trước",
  },
  {
    id: "105",
    title: "Tiền Mạnh Lắm! (OST Trùm Sò)",
    artists: "Dược Sĩ Tiến, Xesi",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/q/w/e/r/qwer123.jpg",
    releaseDate: "2 ngày trước",
  },
  {
    id: "106",
    title: "Bỏ Lỡ",
    artists: "MiiNa, RIN9, DREAMeR",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/t/y/u/i/tyui123.jpg",
    releaseDate: "2 ngày trước",
  },
    {
    id: "107",
    title: "Ode to Love",
    artists: "NCT WISH",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/o/p/l/k/oplk123.jpg",
    releaseDate: "2 ngày trước",
  },
  {
    id: "108",
    title: "REDRED",
    artists: "CORTIS",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/r/e/d/r/redr123.jpg",
    releaseDate: "2 ngày trước",
  },
  {
    id: "109",
    title: "15th Season",
    artists: "Apink",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/a/p/i/n/apin123.jpg",
    releaseDate: "3 ngày trước",
  },
  {
    id: "110",
    title: "Yêu Em Thì Gật Đầu",
    artists: "Ngô Mạnh Thắng",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/y/e/u/e/yeue123.jpg",
    releaseDate: "4 ngày trước",
  },
  {
    id: "111",
    title: "Ừ Có Phải Là",
    artists: "Duongg",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/u/c/o/p/ucop123.jpg",
    releaseDate: "5 ngày trước",
  },
  {
    id: "112",
    title: "Người xoa dịu",
    artists: "Ân ngờ, boum",
    thumbnail: "https://photo-zmp3.zmdcdn.me/at_300/n/g/u/o/nguo123.jpg",
    releaseDate: "5 ngày trước",
  }
];
