import React, { useState, useEffect } from "react";
import { Play, ChevronRight, ChevronLeft, RotateCcw } from "lucide-react";
import { Section, Card } from "./UI";
import { suggestedSongs, newReleases } from "../data/songs";
import { top100, chillPlaylist, hotAlbums } from "../data/albums";
import { chartStats, chartSongs, newChartSongs } from "../data/chart";
import { partners } from "../data/partners";
import { heroItems } from "../data/hero";
import { banners } from "../data/banner";
import { cn } from "../lib/utils";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface HeroCardProps {
  image: string;
  title: string;
  artists: string;
  onPlay: () => void;
}

const HeroCard = ({ image, title, artists, onPlay }: HeroCardProps) => (
  <div
    className="group/card relative bg-[#2f2739] rounded-lg p-4 flex items-center gap-4 cursor-pointer hover:bg-[#393243] transition-colors w-full overflow-hidden shrink-0"
    onClick={onPlay}
  >
    <div className="relative w-28 h-28 flex-shrink-0 overflow-hidden rounded-md">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
          <Play fill="white" size={20} className="ml-1" />
        </div>
      </div>
    </div>
    <div className="flex-1 overflow-hidden">
      <span className="text-[10px] font-bold text-[#b5b0bb] uppercase bg-white/10 px-2 py-0.5 rounded-full inline-block mb-2">
        CÓ THỂ BẠN THÍCH
      </span>
      <h3 className="text-base font-bold text-white mb-1 truncate">{title}</h3>
      <p className="text-sm text-[#b5b0bb] truncate">{artists}</p>
    </div>
  </div>
);

const Top100Card = ({
  image,
  title,
  artists,
}: {
  image: string;
  title: string;
  artists: string;
  key?: React.Key;
}) => (
  <div className="group cursor-pointer">
    <div className="relative aspect-square overflow-hidden rounded-lg mb-3">
      <img
        src={image}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        alt={title}
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-2 left-2 w-5 h-5 bg-black/20 rounded-full flex items-center justify-center">
        <div className="w-3 h-3 rounded-full border border-white/60 relative">
          <div className="absolute inset-0 m-auto w-1 h-1 bg-white/60 rounded-full"></div>
        </div>
      </div>
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
        <div className="w-11 h-11 rounded-full border border-white flex items-center justify-center">
          <Play fill="white" size={24} className="ml-1" />
        </div>
      </div>
    </div>
    <div>
      <h3 className="text-sm font-bold text-white mb-1 line-clamp-1 group-hover:text-zing-primary transition-colors">
        {title}
      </h3>
      <p className="text-sm text-zing-text-secondary line-clamp-2 leading-relaxed">
        {artists}
      </p>
    </div>
  </div>
);

interface MainContentProps {
  onPlaySong?: () => void;
}

export const MainContent = ({ onPlaySong }: MainContentProps) => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [hoveredChartSong, setHoveredChartSong] = useState<number | null>(null);

  useEffect(() => {
    const bannerInterval = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(bannerInterval);
  }, []);

  const nextHero = () => {
    // We want to show 3 cards, so max index is heroItems.length - 3
    setHeroIndex((prev) => (prev + 1 > heroItems.length - 3 ? 0 : prev + 1));
  };
  const prevHero = () => {
    setHeroIndex((prev) =>
      prev - 1 < 0 ? Math.max(0, heroItems.length - 3) : prev - 1,
    );
  };

  return (
    <main className="px-14 pb-10">
      {/* Hero Slider Section - Shows 3 cards at a time */}
      <div className="relative mb-8 mt-8 group/slider h-36">
        <div className="overflow-hidden h-full rounded-lg">
          <div
            className="flex transition-transform duration-500 h-full gap-4"
            style={{ transform: `translateX(-${heroIndex * (100 / 3)}%)` }}
          >
            {heroItems.map((item, idx) => (
              <div
                key={idx}
                className="w-[calc(100%/3-11px)] flex-shrink-0 flex"
              >
                <HeroCard {...item} onPlay={() => onPlaySong?.()} />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons for Hero */}
        <button
          onClick={prevHero}
          className="absolute left-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 bg-[#393243] hover:bg-[#4a4253] text-white rounded-full flex items-center justify-center transition-all opacity-0 group-hover/slider:opacity-100 z-10 cursor-pointer shadow-xl border border-white/5"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextHero}
          className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-10 h-10 bg-[#393243] hover:bg-[#4a4253] text-white rounded-full flex items-center justify-center transition-all opacity-0 group-hover/slider:opacity-100 z-10 cursor-pointer shadow-xl border border-white/5"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Banner Slider Section */}
      <div className="relative h-[200px] mb-10 overflow-hidden group rounded-lg shadow-xl cursor-pointer">
        <div
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${bannerIndex * 100}%)` }}
        >
          {banners.map((src, i) => (
            <img
              key={i}
              src={src}
              className="w-full h-full object-cover shrink-0"
              alt={`Banner ${i}`}
              referrerPolicy="no-referrer"
            />
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 z-10 bg-transparent">
          {banners.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                bannerIndex === i ? "w-6 bg-white" : "w-1.5 bg-white/50",
              )}
            />
          ))}
        </div>
      </div>

      {/* Gợi Ý Bài Hát */}
      <Section
        title={
          <div className="flex items-center justify-between w-full">
            <span className="text-xl font-bold">Gợi Ý Bài Hát</span>
            <button className="flex items-center gap-2 bg-[#9b4de0] px-4 py-1.5 rounded-full text-[11px] font-bold uppercase hover:opacity-90 transition-opacity cursor-pointer">
              <RotateCcw size={14} />
              LÀM MỚI
            </button>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-2 gap-x-4">
          {suggestedSongs.map((song) => (
            <div
              key={song.id}
              className="flex items-center gap-3 p-2 rounded-md hover:bg-zing-hover cursor-pointer group"
              onClick={onPlaySong}
            >
              <div className="relative w-12 h-12 overflow-hidden rounded flex-shrink-0">
                <img
                  src={song.thumbnail}
                  className="w-full h-full object-cover"
                  alt={song.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <Play fill="white" size={16} />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold truncate text-white">
                  {song.title}
                </h4>
                <p className="text-xs text-zing-text-secondary truncate">
                  {song.artists}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Top 100 */}
      <Section title="Top 100" showAll>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-7">
          {top100.map((album) => (
            <Top100Card
              key={album.id}
              image={album.thumbnail}
              title={album.title}
              artists={album.artists}
            />
          ))}
        </div>
      </Section>

      {/* Chill */}
      <Section title="Chill">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-7">
          {chillPlaylist.map((item) => (
            <Card
              key={item.id}
              image={item.thumbnail}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </Section>

      {/* Mới Phát Hành */}
      <Section title="Mới Phát Hành">
        <div className="flex gap-4 mb-4">
          <button className="px-6 py-1 rounded-full bg-zing-primary text-xs font-bold uppercase cursor-pointer">
            Tất Cả
          </button>
          <button className="px-6 py-1 rounded-full border border-zing-border text-xs font-bold uppercase hover:bg-zing-hover transition-colors cursor-pointer">
            Việt Nam
          </button>
          <button className="px-6 py-1 rounded-full border border-zing-border text-xs font-bold uppercase hover:bg-zing-hover transition-colors cursor-pointer">
            Quốc Tế
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-2 gap-x-4">
          {newReleases.map((song) => (
            <div
              key={song.id}
              className="flex items-center gap-3 p-2 rounded-md hover:bg-zing-hover cursor-pointer group/item"
              onClick={onPlaySong}
            >
              <div className="relative w-[60px] h-[60px] overflow-hidden rounded flex-shrink-0">
                <img
                  src={song.thumbnail}
                  className="w-full h-full object-cover"
                  alt={song.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/item:opacity-100 flex items-center justify-center transition-opacity">
                  <Play fill="white" size={20} />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold truncate text-white">
                  {song.title}
                </h4>
                <p className="text-xs text-zing-text-secondary truncate">
                  {song.artists}
                </p>
                <p className="text-[10px] text-zing-text-secondary mt-1">
                  {song.releaseDate || "Hôm nay"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* BXH Nhạc Mới */}
      <Section title="BXH Nhạc Mới" showAll>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          <button
            className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all z-10 cursor-pointer disabled:opacity-50"
            disabled
          >
            <ChevronLeft size={24} />
          </button>
          <button className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center transition-all z-10 cursor-pointer shadow-lg text-black hover:bg-gray-200">
            <ChevronRight size={24} />
          </button>
          {newChartSongs.map((song, idx) => (
            <div
              key={song.id}
              className="bg-[#2f2739] p-4 rounded-xl flex items-center gap-4 cursor-pointer hover:bg-[#393243] transition-colors group/item"
              onClick={onPlaySong}
            >
              <div className="relative w-[120px] h-[120px] rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={song.thumbnail}
                  className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                  alt={song.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full border border-white flex items-center justify-center">
                    <Play fill="white" size={20} className="ml-1" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-full flex-1 min-w-0 py-1">
                <div className="flex-1">
                  <h3 className="text-base font-bold text-white mb-1 truncate">
                    {song.title}
                  </h3>
                  <p className="text-sm text-zing-text-secondary truncate">
                    {song.artists}
                  </p>
                </div>
                <div className="flex items-end justify-between mt-auto">
                  <span
                    className="text-4xl font-black italic text-transparent"
                    style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.4)" }}
                  >
                    #{song.rank}
                  </span>
                  <span className="text-sm text-zing-text-secondary">
                    {song.releaseDate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* #zingchart Area */}
      <div className="mb-12 rounded-xl bg-gradient-to-br from-[#34224f] to-[#170f23] p-5">
        <div className="flex items-center gap-2 mb-6">
          <h2 className="text-3xl font-black bg-gradient-to-r from-[#4a90e2] via-[#27ae60] to-[#e74c3c] bg-clip-text text-transparent italic tracking-tighter cursor-pointer hover:opacity-90 transition-opacity">
            #zingchart
          </h2>
          <div
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform cursor-pointer"
            onClick={onPlaySong}
          >
            <Play fill="#170f23" size={16} className="ml-1" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 flex flex-col gap-3">
            {chartSongs.map((song) => (
              <div
                key={song.id}
                className={cn(
                  "p-3 rounded-xl flex items-center gap-4 transition-all group/item cursor-pointer border",
                  hoveredChartSong === song.rank ||
                    (!hoveredChartSong && song.rank === 1)
                    ? "bg-white/10 border-white/10"
                    : "bg-white/5 border-transparent hover:bg-white/10 hover:border-white/10",
                )}
                onClick={onPlaySong}
                onMouseEnter={() => setHoveredChartSong(song.rank)}
                onMouseLeave={() => setHoveredChartSong(null)}
              >
                <span
                  className={cn(
                    "text-4xl font-black italic w-10 text-center flex items-center justify-center",
                    song.rank === 1
                      ? "text-[#4a90e2]"
                      : song.rank === 2
                        ? "text-[#27ae60]"
                        : "text-[#e74c3c]",
                  )}
                  style={{
                    WebkitTextStroke: "1px rgba(255,255,255,0.4)",
                    textShadow: "0 0 2px rgba(255,255,255,0.2)",
                  }}
                >
                  {song.rank}
                </span>
                <div className="w-14 h-14 rounded-md overflow-hidden relative shadow-md flex-shrink-0">
                  <img
                    src={song.thumbnail}
                    className="w-full h-full object-cover group-hover/item:scale-110 transition-transform"
                    alt={song.title}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/item:opacity-100 flex items-center justify-center transition-opacity">
                    <Play fill="white" size={20} />
                  </div>
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-sm font-bold text-white group-hover/item:text-zing-primary transition-colors truncate">
                    {song.title}
                  </span>
                  <span className="text-[12px] text-zing-text-secondary truncate">
                    {song.artists}
                  </span>
                </div>
                <span className="text-base font-bold text-white shrink-0 mr-2">
                  {song.percent}
                </span>
              </div>
            ))}
            <div className="flex justify-center mt-2">
              <button className="border border-white/20 text-white py-2 px-8 rounded-full text-sm font-bold hover:bg-white/10 transition-all cursor-pointer">
                Xem thêm
              </button>
            </div>
          </div>

          <div className="flex-[2] h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartStats}
                margin={{ top: 20, right: 10, left: 10, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(255,255,255,0.1)"
                />
                <XAxis
                  dataKey="time"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }}
                />
                <YAxis hide domain={[0, 100]} />
                <Tooltip
                  shared={false}
                  contentStyle={{
                    backgroundColor: "transparent",
                    border: "none",
                    padding: 0,
                  }}
                  cursor={false}
                  content={(props) => {
                    if (props.active && props.payload && props.payload.length) {
                      const renderPayload = props.payload[0];
                      const songRank = parseInt(
                        (renderPayload.dataKey as string).replace("song", ""),
                      );
                      const songInfo = chartSongs[songRank - 1];

                      return (
                        <div
                          className="relative z-50 text-white p-2 rounded flex gap-3 items-center w-[230px] shadow-lg"
                          style={{
                            backgroundColor: songInfo?.color || "#27ae60",
                          }}
                        >
                          <div className="w-[42px] h-[42px] rounded overflow-hidden flex-shrink-0">
                            <img
                              src={songInfo?.thumbnail}
                              className="w-full h-full object-cover"
                              alt=""
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex flex-col flex-1 min-w-0 justify-center gap-0.5">
                            <span className="font-bold text-[13px] leading-tight truncate">
                              {songInfo?.title}
                            </span>
                            <span className="text-[11px] font-medium opacity-90 leading-tight truncate">
                              {songInfo?.artists}
                            </span>
                          </div>
                          <span className="font-bold text-lg mr-1 shrink-0">
                            {renderPayload.value}%
                          </span>

                          <div
                            className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent"
                            style={{
                              borderTopColor: songInfo?.color || "#27ae60",
                            }}
                          ></div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="song1"
                  stroke="#4a90e2"
                  strokeWidth={
                    hoveredChartSong === 1 || !hoveredChartSong ? 3 : 1
                  }
                  dot={{
                    r: 4,
                    fill: "#fff",
                    strokeWidth: 2,
                    stroke: "#4a90e2",
                  }}
                  activeDot={{
                    r: 6,
                    fill: "#fff",
                    stroke: "#4a90e2",
                    strokeWidth: 3,
                  }}
                  strokeOpacity={
                    hoveredChartSong === 1 || !hoveredChartSong ? 1 : 0.3
                  }
                />
                <Line
                  type="monotone"
                  dataKey="song2"
                  stroke="#27ae60"
                  strokeWidth={
                    hoveredChartSong === 2 || !hoveredChartSong ? 3 : 1
                  }
                  dot={{
                    r: 4,
                    fill: "#fff",
                    strokeWidth: 2,
                    stroke: "#27ae60",
                  }}
                  activeDot={{
                    r: 6,
                    fill: "#fff",
                    stroke: "#27ae60",
                    strokeWidth: 3,
                  }}
                  strokeOpacity={
                    hoveredChartSong === 2 || !hoveredChartSong ? 1 : 0.3
                  }
                />
                <Line
                  type="monotone"
                  dataKey="song3"
                  stroke="#e74c3c"
                  strokeWidth={
                    hoveredChartSong === 3 || !hoveredChartSong ? 3 : 1
                  }
                  dot={{
                    r: 4,
                    fill: "#fff",
                    strokeWidth: 2,
                    stroke: "#e74c3c",
                  }}
                  activeDot={{
                    r: 6,
                    fill: "#fff",
                    stroke: "#e74c3c",
                    strokeWidth: 3,
                  }}
                  strokeOpacity={
                    hoveredChartSong === 3 || !hoveredChartSong ? 1 : 0.3
                  }
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Zingchart Banners */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <img src="https://zmp3-static.zmdcdn.me/skins/zmp3-v5.2/images/song-vn-2x.jpg" alt="" />

          <img src="https://zmp3-static.zmdcdn.me/skins/zmp3-v5.2/images/web_song_usuk.jpg" alt="" />

          <img src="https://zmp3-static.zmdcdn.me/skins/zmp3-v5.2/images/web_song_kpop.jpg" alt="" />
        </div>
      </div>

      {/* Album Hot */}
      <Section title="Album Hot">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-7">
          {hotAlbums.map((album) => (
            <Card
              key={album.id}
              image={album.thumbnail}
              title={album.title}
              subtitle={album.subtitle}
              description={album.description}
            />
          ))}
        </div>
      </Section>

      {/* Partners / Footer */}
      <div className="mt-20 pt-10">
        <h3 className="text-center text-[12px] font-bold text-zing-text-secondary uppercase mb-8 tracking-[0.1em]">
          ĐỐI TÁC ÂM NHẠC
        </h3>
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4 mb-16">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white rounded-lg h-14 flex items-center justify-center p-3 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <img
                src={partner.logo}
                className="h-full w-full object-contain"
                alt={partner.name}
                referrerPolicy="no-referrer"
                title={partner.name}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-12 text-[13px] text-zing-text-secondary pb-24 border-t border-zing-border pt-8">
          <div className="flex-shrink-0 mr-8">
            <img
              src="https://zmp3-static.zmdcdn.me/skins/zmp3-v6.1/images/backgrounds/logo-dark.svg"
              alt="Zing MP3"
              className="h-10 cursor-pointer"
            />
          </div>

          <div className="flex-1 flex flex-col gap-6">
            <div>
              <p className="font-bold text-white mb-2">Doanh nghiệp quản lý</p>
              <p className="mb-1 leading-relaxed">
                Công ty Cổ phần Tập đoàn VNG. GCN ĐKDN: 0303490096 do sở KH & ĐT
                TP.HCM cấp ngày 9/9/2004.
              </p>
              <p>
                Địa chỉ: Z06 Đường số 13, Phường Tân Thuận, TPHCM, Việt Nam.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">
                Người chịu trách nhiệm nội dung
              </h4>
              <p>Ông Lê Hồng Minh</p>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-start">
            <h4 className="text-white font-bold mb-2">Thông tin dịch vụ</h4>
            <p className="mb-4 leading-relaxed">
              GPMXH: 157/GP-BTTTT do Bộ Thông Tin và Truyền Thông cấp ngày
              <br />
              24/4/2019.
            </p>
            <p className="mb-1">
              CSKH/Liên hệ qua Zalo:{" "}
              <span className="hover:text-zing-primary cursor-pointer transition-colors">
                0934118443
              </span>
            </p>
            <p>
              Email:{" "}
              <span className="hover:text-zing-primary cursor-pointer transition-colors">
                zingmp3@vng.com.vn
              </span>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};
