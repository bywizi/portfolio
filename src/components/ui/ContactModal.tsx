import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Phone, Send, Check, Copy, Sparkles, MessageSquare, ArrowRight, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../../data/portfolioData.ts';
import { playSoftClick, playDuoSuccess } from '../../utils/audio.ts';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (message: string) => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  const [selectedService, setSelectedService] = useState<string>('Web Development');
  const [selectedBudget, setSelectedBudget] = useState<string>('Rp 2 - 5 Juta');
  const [name, setName] = useState<string>('');
  const [contactInfo, setContactInfo] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);

  const services = [
    { id: 'Web Development', label: 'Web Development', icon: '💻', desc: 'React, Next.js, Laravel & PWA' },
    { id: 'UI/UX Design', label: 'UI/UX Design', icon: '🎨', desc: 'Figma, Prototipe & Sistem Desain' },
    { id: 'Graphic Design', label: 'Graphic Design', icon: '✒️', desc: 'Branding, Poster & Visual' },
    { id: 'Photography', label: 'Photography', icon: '📷', desc: 'Panggung, Seni & Dokumentasi' },
  ];

  const budgetRanges = [
    { label: '< Rp 2 Juta', desc: 'Starter / Landing / Foto' },
    { label: 'Rp 2 - 5 Juta', desc: 'Standar Web / UI Lengkap' },
    { label: 'Rp 5 - 10 Juta', desc: 'Full-Stack PWA / Bisnis' },
    { label: '> Rp 10 Juta', desc: 'Custom Enterprise / Kontrak' },
  ];

  const handleCopyEmail = () => {
    playSoftClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    onShowToast('Alamat email Wildan berhasil disalin ke clipboard!');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    playSoftClick();
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    onShowToast('Nomor WhatsApp Wildan berhasil disalin!');
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    playDuoSuccess();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#8E0A2B', '#B8133E', '#FF3366', '#58CC02', '#FFC800'],
    });

    const cleanPhone = PERSONAL_INFO.phone.replace(/[^0-9]/g, '');
    const waNumber = cleanPhone.startsWith('0') ? `62${cleanPhone.slice(1)}` : cleanPhone;
    
    const textMsg = encodeURIComponent(
      `Halo Wildan, saya ${name || 'Klien'} tertarik berkolaborasi untuk proyek:\n\n` +
      `📌 Layanan: ${selectedService}\n` +
      `💰 Estimasi Budget: ${selectedBudget}\n` +
      `📞 Kontak Saya: ${contactInfo || '-'}\n` +
      `📝 Detail Proyek: ${message || 'Ingin mendiskusikan rencana kerja sama.'}`
    );

    window.open(`https://wa.me/${waNumber}?text=${textMsg}`, '_blank');
    onShowToast('Mengalihkan ke obrolan WhatsApp resmi Wildan...');
    onClose();
  };

  const handleSendEmail = () => {
    playDuoSuccess();
    const subject = encodeURIComponent(`Inquiry Proyek ${selectedService} - ${name || 'Klien'}`);
    const body = encodeURIComponent(
      `Halo Wildan,\n\nNama: ${name || '-'}\nKontak: ${contactInfo || '-'}\nLayanan: ${selectedService}\nEstimasi Budget: ${selectedBudget}\n\nPesan:\n${message || 'Halo Wildan, mari diskusikan rencana proyek.'}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    onShowToast('Membuka aplikasi email Anda...');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1E1B18]/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl border-3 border-[#EAE5DE] shadow-2xl p-5 sm:p-7 z-10 space-y-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b-2 border-[#F0EBE5] pb-4">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#8E0A2B] bg-[#FFF0F3] px-3 py-1 rounded-full border border-[#8E0A2B]/20 inline-flex items-center gap-1.5 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  KONSULTASI & ESTIMASI PROYEK
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[#1E1B18] tracking-tight">
                  Mari Diskusikan Proyek Anda
                </h2>
                <p className="text-xs sm:text-sm font-bold text-[#6B6158]">
                  Pilih bidang keahlian, estimasi budget, dan hubungi Wildan langsung via WhatsApp atau Email.
                </p>
              </div>

              <button
                onClick={() => {
                  playSoftClick();
                  onClose();
                }}
                className="p-2 rounded-2xl bg-[#F5F2EC] hover:bg-[#EAE5DE] text-[#6B6158] hover:text-[#1E1B18] transition-colors cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>
            </div>

            {/* Quick Contact Pill Shortcuts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Email Box */}
              <div className="p-3.5 rounded-2xl bg-[#FFFBF7] border-2 border-[#EAE5DE] flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#FFF0F3] text-[#8E0A2B] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-black uppercase text-[#8A7E72] block">EMAIL RESMI</span>
                    <span className="text-xs font-black text-[#1E1B18] truncate block">{PERSONAL_INFO.email}</span>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl bg-white border border-[#EAE5DE] hover:border-[#8E0A2B] text-[#6B6158] hover:text-[#8E0A2B] cursor-pointer shrink-0 ml-2"
                  title="Salin Email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-[#58CC02] stroke-[3]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* WhatsApp Box */}
              <div className="p-3.5 rounded-2xl bg-[#F6FFF8] border-2 border-[#D7EFE0] flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#E8F8EC] text-[#2EA44F] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-black uppercase text-[#2EA44F] block">WHATSAPP CEPAT</span>
                    <span className="text-xs font-black text-[#1E1B18] truncate block">{PERSONAL_INFO.phone}</span>
                  </div>
                </div>
                <button
                  onClick={handleCopyPhone}
                  className="p-2 rounded-xl bg-white border border-[#D7EFE0] hover:border-[#2EA44F] text-[#6B6158] hover:text-[#2EA44F] cursor-pointer shrink-0 ml-2"
                  title="Salin Nomor WhatsApp"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-[#58CC02] stroke-[3]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* 1. Pilih Bidang Proyek */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-[#8E0A2B] block">
                1. Pilih Bidang Kebutuhan:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {services.map((srv) => {
                  const isSelected = selectedService === srv.id;
                  return (
                    <button
                      type="button"
                      key={srv.id}
                      onClick={() => {
                        playSoftClick();
                        setSelectedService(srv.id);
                      }}
                      className={`p-3 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#8E0A2B] bg-[#FFF0F3] shadow-xs'
                          : 'border-[#EAE5DE] bg-white hover:border-[#D0C7BD]'
                      }`}
                    >
                      <span className="text-xl mb-1">{srv.icon}</span>
                      <span className="text-xs font-black text-[#1E1B18] leading-tight">{srv.label}</span>
                      <span className="text-[10px] font-bold text-[#8A7E72] line-clamp-1 mt-0.5">{srv.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Pilihan Range Harga (Budget Range) */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-[#B8133E] block">
                2. Estimasi Range Budget:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {budgetRanges.map((b) => {
                  const isSelected = selectedBudget === b.label;
                  return (
                    <button
                      type="button"
                      key={b.label}
                      onClick={() => {
                        playSoftClick();
                        setSelectedBudget(b.label);
                      }}
                      className={`p-2.5 rounded-2xl text-center border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#B8133E] bg-[#FFF0F3] shadow-xs text-[#8E0A2B]'
                          : 'border-[#EAE5DE] bg-white hover:border-[#D0C7BD] text-[#4A443E]'
                      }`}
                    >
                      <span className="text-xs font-black block">{b.label}</span>
                      <span className="text-[10px] font-bold text-[#8A7E72] block">{b.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Detail Singkat */}
            <form onSubmit={handleSendWhatsApp} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-black uppercase text-[#6B6158] block mb-1">
                    Nama / Perusahaan Anda:
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Budi Santoso"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#EAE5DE] text-xs font-bold text-[#1E1B18] placeholder-[#A89F95] focus:outline-hidden focus:border-[#8E0A2B] bg-[#FAF8F5] focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-black uppercase text-[#6B6158] block mb-1">
                    Kontak Anda (WhatsApp / Email):
                  </label>
                  <input
                    type="text"
                    placeholder="0812... / email@anda.com"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#EAE5DE] text-xs font-bold text-[#1E1B18] placeholder-[#A89F95] focus:outline-hidden focus:border-[#8E0A2B] bg-[#FAF8F5] focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-black uppercase text-[#6B6158] block mb-1">
                  Catatan / Kebutuhan Proyek:
                </label>
                <textarea
                  rows={3}
                  placeholder="Ceritakan gambaran singkat kebutuhan web, desain UI/UX, atau sesi fotografi Anda..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#EAE5DE] text-xs font-bold text-[#1E1B18] placeholder-[#A89F95] focus:outline-hidden focus:border-[#8E0A2B] bg-[#FAF8F5] focus:bg-white transition-all resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-[#2EA44F] to-[#238636] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-105 active:scale-98 transition-all cursor-pointer shadow-md"
                >
                  <Phone className="w-4 h-4 stroke-[2.5]" />
                  <span>Kirim via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="w-full py-3 px-4 rounded-2xl bg-[#FFF0F3] border-2 border-[#8E0A2B]/30 text-[#8E0A2B] hover:bg-[#8E0A2B] hover:text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 active:scale-98 transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4 stroke-[2.5]" />
                  <span>Kirim via Email</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
