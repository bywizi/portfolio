import React, { useState, useEffect } from 'react';
import { Send, Copy, Check, Clock, MapPin, Sparkles, ShieldCheck, Mail, Phone, MessageSquare, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../../data/portfolioData.ts';
import { playSoftClick, playDuoSuccess } from '../../utils/audio.ts';
import { FeedbackData } from '../ui/DuoFeedbackSheet.tsx';

interface ContactSectionProps {
  onShowFeedback: (data: FeedbackData) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onShowFeedback,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [selectedProjectType, setSelectedProjectType] = useState<string>('Pengembangan Web Full-Stack');
  const [selectedTimeline, setSelectedTimeline] = useState<string>('Segera / 1–2 Bulan');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setCurrentTime(`${timeStr} WIB`);
      } catch {
        setCurrentTime('12:00 WIB');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    playSoftClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    playSoftClick();
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const projectTypes = [
    { label: 'Pengembangan Web Full-Stack (React/Laravel)', icon: '💻' },
    { label: 'Prototipe UI/UX & Desain Grafis (Figma)', icon: '🎨' },
    { label: 'Dokumentasi Fotografi & Panggung', icon: '📷' },
    { label: 'Peluang Kerja / Magang Industri', icon: '💼' },
  ];

  const timelineOptions = [
    'Segera / 1–2 Minggu',
    '1–2 Bulan',
    'Jangka Menengah',
    'Konsultasi Terlebih Dahulu',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowFeedback({
        type: 'error',
        title: 'DATA BELUM LENGKAP!',
        message: 'Mohon isi nama, email, dan pesan Anda sebelum mengirim.',
      });
      return;
    }

    playDuoSuccess();
    confetti({
      particleCount: 110,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#800020', '#58CC02', '#FFC800', '#1CB0F6', '#FF4B4B'],
    });

    onShowFeedback({
      type: 'success',
      title: 'PESAN BERHASIL TERKIRIM!',
      message: `Terima kasih, ${formData.name}! Wildan akan membalas pesan Anda mengenai "${selectedProjectType}" ke alamat ${formData.email} dalam waktu 1x24 jam.`,
    });

    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-10">
      {/* Header */}
      <div className="card-bright-warm rounded-3xl p-6 sm:p-8 text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-white/80 border border-white text-xs font-black text-[#800020] uppercase tracking-wider shadow-2xs">
          <Mail className="w-3.5 h-3.5" />
          <span>KONTAK RESMI • MARI BERKOLABORASI</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-[#1E1B18] tracking-tight">
          Hubungi Mochamad Wildani Azizi
        </h1>
        <p className="text-sm font-bold text-[#6B5A4E]">
          Terbuka untuk diskusi proyek perangkat lunak, desain antarmuka, sesi fotografi, atau peluang kerja baru.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-4">
          {/* Email Card */}
          <div className="card-bright-peach rounded-2xl p-6 space-y-2">
            <span className="text-xs font-black font-mono-code uppercase text-[#800020] tracking-wider block">
              ALAMAT EMAIL RESMI
            </span>
            <div className="text-base font-black text-[#1E1B18] break-all">
              {PERSONAL_INFO.email}
            </div>
            <button
              onClick={handleCopyEmail}
              className="w-full py-3 px-4 rounded-2xl bg-white border border-white/90 shadow-2xs hover:border-[#8E0A2B] text-xs font-black uppercase flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-[#58CC02] stroke-[3]" /> : <Copy className="w-4 h-4 stroke-[2.5]" />}
              <span>{copiedEmail ? 'EMAIL TERSALIN!' : 'SALIN ALAMAT EMAIL'}</span>
            </button>
          </div>

          {/* Phone / WhatsApp Card */}
          <div className="card-bright-sky rounded-2xl p-6 space-y-2">
            <span className="text-xs font-black font-mono-code uppercase text-[#1CB0F6] tracking-wider block">
              NOMOR TELEPON & WHATSAPP
            </span>
            <div className="text-base font-black text-[#3C3C3C]">
              {PERSONAL_INFO.phone}
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                onClick={handleCopyPhone}
                className="py-3 px-3 rounded-2xl btn-tactile-white text-xs font-black uppercase flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-[#58CC02] stroke-[3]" /> : <Copy className="w-4 h-4 stroke-[2.5]" />}
                <span>{copiedPhone ? 'TERSALIN' : 'SALIN'}</span>
              </button>

              <a
                href={`https://wa.me/62${PERSONAL_INFO.phone.replace(/[^0-9]/g, '').slice(1)}`}
                target="_blank"
                rel="noreferrer"
                className="py-3 px-3 rounded-2xl btn-tactile-green text-xs font-black uppercase flex items-center justify-center gap-1.5 cursor-pointer text-white"
              >
                <Phone className="w-4 h-4 stroke-[2.5]" />
                <span>CHAT WA</span>
              </a>
            </div>
          </div>

          {/* Lokasi & Status Waktu */}
          <div className="card-bright-amber rounded-2xl p-6 space-y-3 text-xs font-bold text-[#554F49]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#800020]" />
                Lokasi Domisili
              </span>
              <span className="font-black text-[#1E1B18]">{PERSONAL_INFO.location}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#D97706]/15">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0284C7]" />
                Waktu Lokal Malang
              </span>
              <span className="font-black font-mono-code text-[#0284C7]">
                {currentTime || 'Loading...'}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#D97706]/15">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#58CC02]" />
                Kecepatan Respon
              </span>
              <span className="font-black text-[#2E7D32]">&lt; 24 Jam Kerja</span>
            </div>
          </div>

          {/* LinkedIn Link Card */}
          <div className="card-bright-lilac rounded-2xl p-6 flex items-center justify-between">
            <div>
              <span className="text-xs font-black font-mono-code uppercase text-[#7C3AED] block">
                JEJARING PROFESIONAL
              </span>
              <span className="font-black text-sm text-[#1E1B18]">
                linkedin.com/in/mochwildaniazizi
              </span>
            </div>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="bg-white/90 hover:bg-white text-[#7C3AED] p-3 rounded-2xl border border-white shadow-2xs transition-colors"
              title="Kunjungi Profil LinkedIn"
            >
              <ExternalLink className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 card-bright-warm rounded-3xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. Kategori Kebutuhan Proyek */}
            <div>
              <label className="text-xs font-black uppercase text-[#800020] tracking-wider block mb-2 font-mono-code">
                1. PILIH KATEGORI KEBUTUHAN / KOLABORASI
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {projectTypes.map((type) => {
                  const isSelected = selectedProjectType === type.label;
                  return (
                    <button
                      type="button"
                      key={type.label}
                      onClick={() => {
                        playSoftClick();
                        setSelectedProjectType(type.label);
                      }}
                      className={`p-3 rounded-2xl text-xs font-black text-left transition-all cursor-pointer flex items-center gap-2 ${
                        isSelected ? 'btn-tactile-maroon shadow-xs' : 'btn-tactile-white'
                      }`}
                    >
                      <span className="text-base">{type.icon}</span>
                      <span className="line-clamp-1">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Target Timeline */}
            <div>
              <label className="text-xs font-black uppercase text-[#1CB0F6] tracking-wider block mb-2 font-mono-code">
                2. ESTIMASI TARGET WAKTU (TIMELINE)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
                {timelineOptions.map((time) => {
                  const isSelected = selectedTimeline === time;
                  return (
                    <button
                      type="button"
                      key={time}
                      onClick={() => {
                        playSoftClick();
                        setSelectedTimeline(time);
                      }}
                      className={`py-2.5 px-3 rounded-2xl text-xs font-black text-center transition-all cursor-pointer ${
                        isSelected ? 'btn-tactile-blue' : 'btn-tactile-white'
                      }`}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Nama & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black uppercase text-[#777777] tracking-wider block mb-1.5 font-mono-code">
                  NAMA ANDA / PERUSAHAAN *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border-2 border-b-4 border-[#E5E5E5] text-xs font-bold text-[#3C3C3C] placeholder-[#AFAFAF] focus:outline-hidden focus:border-[#800020] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-black uppercase text-[#777777] tracking-wider block mb-1.5 font-mono-code">
                  EMAIL ANDA *
                </label>
                <input
                  type="email"
                  required
                  placeholder="budi@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border-2 border-b-4 border-[#E5E5E5] text-xs font-bold text-[#3C3C3C] placeholder-[#AFAFAF] focus:outline-hidden focus:border-[#800020] focus:bg-white transition-colors"
                />
              </div>
            </div>

            {/* 4. Isi Pesan */}
            <div>
              <label className="text-xs font-black uppercase text-[#777777] tracking-wider block mb-1.5 font-mono-code">
                DESKRIPSI KEBUTUHAN / PESAN SINGKAT *
              </label>
              <textarea
                rows={4}
                required
                placeholder="Ceritakan rencana proyek web, rancangan desain UI/UX, atau jadwal pemotretan Anda..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F5] border-2 border-b-4 border-[#E5E5E5] text-xs font-bold text-[#3C3C3C] placeholder-[#AFAFAF] focus:outline-hidden focus:border-[#800020] focus:bg-white transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl btn-tactile-maroon text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4 stroke-[2.5]" />
              <span>KIRIM PESAN LANGSUNG KE WILDAN</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
