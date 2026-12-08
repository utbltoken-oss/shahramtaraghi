/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Youtube, Play, ExternalLink, HelpCircle, Film, Sparkles } from 'lucide-react';
import { Language, YoutubeItem } from '../types';

interface YoutubePlaylistsProps {
  language: Language;
  items: YoutubeItem[];
}

function getVideoId(url: string): string | null {
  const parsed = new URL(url);
  if (parsed.hostname === 'youtu.be') return parsed.pathname.slice(1);
  if (parsed.pathname === '/watch') return parsed.searchParams.get('v');
  const match = parsed.pathname.match(/^\/(?:shorts|embed)\/([\w-]{11})$/);
  return match?.[1] ?? null;
}

function getEmbedUrl(item: YoutubeItem): string {
  const parsed = new URL(item.url);
  if (parsed.pathname === '/playlist') {
    return `https://www.youtube.com/embed/videoseries?list=${parsed.searchParams.get('list')}`;
  }
  return `https://www.youtube.com/embed/${getVideoId(item.url)}`;
}

function getThumbnail(item: YoutubeItem): string {
  const videoId = item.coverVideoId ?? getVideoId(item.url);
  return videoId
    ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    : 'https://i.ytimg.com/vi/OMzcI8XFGvk/hqdefault.jpg';
}

export default function YoutubePlaylists({ language, items }: YoutubePlaylistsProps) {
  const isRtl = language === 'fa';
  const [activePlaylistId, setActivePlaylistId] = useState(items[0]?.id ?? '');
  const activePlaylist = items.find((item) => item.id === activePlaylistId) ?? items[0];

  // Handle switching playlists and scrolling back to player smoothly
  const selectPlaylist = (playlist: YoutubeItem) => {
    setActivePlaylistId(playlist.id);
    const playerElement = document.getElementById('youtube-video-player');
    if (playerElement) {
      playerElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  if (!activePlaylist) {
    return (
      <section id="youtube-playlists" className="py-24 border-b border-[#1b233a] bg-[#080d1a] text-center">
        <p className="text-sm text-[#9fb3da]">{isRtl ? 'فعلاً ویدیویی برای نمایش ثبت نشده است.' : 'No videos have been added yet.'}</p>
      </section>
    );
  }

  return (
    <section id="youtube-playlists" className="py-24 border-b border-[#1b233a] bg-[#080d1a] relative overflow-hidden">
      {/* Visual background atmospheric elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff0000]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ff0000]/10 border border-[#ff0000]/20 text-[#ff0000] text-xs font-bold uppercase tracking-wider">
            <Youtube className="w-3.5 h-3.5" />
            <span>{isRtl ? 'آکادمی ویدیویی یوتیوب' : 'UNITBL YouTube Channels'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            {isRtl ? 'دوره‌های تصویری و پلی‌لیست‌های آموزشی' : 'Video Playlists & Free Masterclasses'}
          </h2>
          <p className="text-[#9fb3da] text-sm sm:text-base leading-relaxed">
            {isRtl
              ? 'مجموعه ویدیوها و سمینارهای آموزشی به زبان ساده با تمرکز بر توسعه مهارت‌های فردی، فروشگاهی، زنجیره تامین و رهبری سازمانی.'
              : 'Our official curated training playbooks on business metrics, supply chain strategies, high-ticket closings, and team coaching directly on YouTube.'}
          </p>
        </div>

        {/* Dynamic Interactive Viewer Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Theater Player (7 Cols) */}
          <div id="youtube-video-player" className="lg:col-span-7 space-y-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#0c1225] border border-[#222a3f] shadow-2xl shadow-[#ff0000]/5 group">
              <iframe
                title={isRtl ? activePlaylist.titleFa : activePlaylist.titleEn}
                src={getEmbedUrl(activePlaylist)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0 absolute inset-0 z-10"
              />
            </div>

            {/* Now Playing Metadata Card */}
            <div className={`p-5 rounded-2xl bg-[#11192e]/40 border border-[#222a3f]/60 backdrop-blur-sm flex justify-between items-start gap-4 ${
              isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'
            }`}>
              <div className="space-y-1.5">
                <div className={`flex items-center gap-2 text-xs text-[#ffd400] font-mono ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff0000] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff0000]"></span>
                  </span>
                  <span>{isRtl ? 'در حال پخش از یوتیوب:' : 'NOW EMBEDDED PLAYER:'}</span>
                  <span className="px-2 py-0.5 rounded bg-[#ffd400]/10 text-xs font-bold text-[#ffd400]">
                    {isRtl ? activePlaylist.videoCountFa ?? 'ویدیو' : activePlaylist.videoCount ?? 'Video'}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-white">
                  {isRtl ? activePlaylist.titleFa : activePlaylist.titleEn}
                </h3>
                <p className="text-xs sm:text-sm text-[#9fb3da]">
                  {isRtl ? activePlaylist.descriptionFa : activePlaylist.descriptionEn}
                </p>
              </div>

              <a
                href={activePlaylist.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#0b1020] border border-[#222a3f] text-[#ff0000] hover:text-white hover:bg-[#ff0000] transition-all hover:scale-105 shrink-0 shadow-sm"
                title={isRtl ? 'بازکردن مستقیم در یوتیوب' : 'Open Directly on YouTube'}
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Playlist Choice Deck (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className={`text-xs uppercase tracking-widest text-[#ffd400] font-black mb-1 ${
              isRtl ? 'text-right' : 'text-left'
            }`}>
              {isRtl ? 'انتخاب پلی‌لیست آموزشی' : 'Select Curated Playlist'}
            </h4>

            <div className="grid grid-cols-1 gap-3 max-h-[500px] overflow-y-auto pr-1.5 scrollbar-thin">
              {items.map((playlist) => {
                const isActive = playlist.id === activePlaylist.id;
                return (
                  <button
                    key={playlist.id}
                    id={`playlist-btn-${playlist.id}`}
                    onClick={() => selectPlaylist(playlist)}
                    className={`p-4 rounded-xl border text-left transition-all flex items-center gap-4 group ${
                      isActive
                        ? 'bg-[#11192e] border-[#ff0000]/60 text-white shadow-lg shadow-[#ff0000]/5'
                        : 'bg-[#11192e]/30 border-[#222a3f]/60 hover:border-[#ffd400]/30 hover:bg-[#11192e]/50 text-slate-300'
                    } ${isRtl ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}
                  >
                    {/* Thumbnail representation */}
                    <div className="relative w-20 aspect-video rounded-lg overflow-hidden bg-black shrink-0 border border-white/5">
                      <img
                        src={getThumbnail(playlist)}
                        alt={playlist.titleEn}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100 transition-all duration-300"
                      />
                      {/* Play Hover Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-4.5 h-4.5 text-[#ffd400] fill-[#ffd400]" />
                      </div>
                    </div>

                    {/* Meta and titles */}
                    <div className="space-y-1 min-w-0 flex-grow">
                      <div className={`flex items-center gap-1.5 text-[10px] font-bold text-[#ffd400] uppercase ${isRtl ? 'flex-row-reverse' : 'flex-row'}`}>
                        <span>{isRtl ? playlist.videoCountFa ?? 'ویدیو' : playlist.videoCount ?? 'Video'}</span>
                        {isActive && (
                          <span className="px-1.5 py-0.5 rounded bg-[#ff0000]/10 text-[#ff0000] text-[8px] font-black">
                            {isRtl ? 'در حال تماشا' : 'ACTIVE'}
                          </span>
                        )}
                      </div>
                      <h5 className="text-xs sm:text-sm font-extrabold truncate text-white">
                        {isRtl ? playlist.titleFa : playlist.titleEn}
                      </h5>
                      <p className="text-[11px] text-[#9fb3da]/70 truncate">
                        {isRtl ? playlist.descriptionFa : playlist.descriptionEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Global Channel CTA banner */}
        <div className={`p-6 rounded-2xl bg-[#ff0000]/5 border border-[#ff0000]/15 flex flex-col md:flex-row items-center justify-between gap-6 ${
          isRtl ? 'md:flex-row-reverse text-right' : 'md:flex-row text-left'
        }`}>
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-sm sm:text-base font-extrabold text-white flex items-center justify-center md:justify-start gap-1.5">
              <Film className="w-4 h-4 text-[#ff0000]" />
              <span>{isRtl ? 'عضویت در کانال‌های یوتیوب UniTbl' : 'Join Our Official Youtube Learning Community'}</span>
            </h4>
            <p className="text-xs text-[#9fb3da]">
              {isRtl
                ? 'با سابسکرایب کانال و فعال‌سازی زنگوله، هیچ‌کدام از سمینارهای هفتگی و تحلیل‌های تجاری شهرام ترقی را از دست ندهید.'
                : 'Subscribe to stay updated with every executive briefing, business analysis, and Web3 system upgrade.'}
            </p>
          </div>
          <a
            href="https://www.youtube.com/@UniTbl/playlists"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#ff0000] hover:bg-[#ff0000]/90 text-white font-extrabold text-xs transition-all shadow-md shadow-[#ff0000]/10 shrink-0"
          >
            <Youtube className="w-4 h-4 fill-white" />
            <span>{isRtl ? 'سابسکرایب کانال یوتیوب' : 'Subscribe to YouTube'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
