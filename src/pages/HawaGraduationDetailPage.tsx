import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { playSoftClick } from '../utils/audio.ts';

interface HawaGraduationDetailPageProps {
    onOpenContactModal?: () => void;
}

interface GalleryPhoto {
    id: string;
    src: string;
    style: {
        top: string;
        left: string;
        zIndex: number;
    };
}

// 16 Foto dalam Susunan Oval Rapat & Layer Berlapis
const HAWA_PHOTOS: GalleryPhoto[] = [
    // BAGIAN ATAS
    { id: '1', src: 'public/assets/image/hawa-graduate/7.JPG', style: { top: '10%', left: '50%', zIndex: 12 } },
    { id: '2', src: 'public/assets/image/hawa-graduate/2.JPG', style: { top: '14%', left: '63%', zIndex: 10 } },
    { id: '3', src: 'public/assets/image/hawa-graduate/11.JPG', style: { top: '22%', left: '74%', zIndex: 8 } },

    // BAGIAN KANAN (SEJAJAR JUDUL - LAYER BELAKANG)
    { id: '4', src: 'public/assets/image/hawa-graduate/4.JPG', style: { top: '34%', left: '80%', zIndex: 6 } },
    { id: '5', src: 'public/assets/image/hawa-graduate/9.JPG', style: { top: '48%', left: '81%', zIndex: 7 } },

    // BAGIAN KANAN BAWAH (BERGESER KE LAYER DEPAN)
    { id: '6', src: 'public/assets/image/hawa-graduate/1.JPG', style: { top: '61%', left: '76%', zIndex: 14 } },
    { id: '7', src: 'public/assets/image/hawa-graduate/5.JPG', style: { top: '72%', left: '66%', zIndex: 18 } },

    // BAGIAN BAWAH TENGAH (PALING DEPAN)
    { id: '8', src: 'public/assets/image/hawa-graduate/12.JPG', style: { top: '78%', left: '50%', zIndex: 25 } },

    // BAGIAN KIRI BAWAH
    { id: '9', src: 'public/assets/image/hawa-graduate/3.JPG', style: { top: '72%', left: '34%', zIndex: 22 } },
    { id: '10', src: 'public/assets/image/hawa-graduate/8.JPG', style: { top: '61%', left: '24%', zIndex: 20 } },

    // BAGIAN KIRI (SEJAJAR JUDUL - LAYER DEPAN)
    { id: '11', src: 'public/assets/image/hawa-graduate/10.JPG', style: { top: '48%', left: '19%', zIndex: 16 } },
    { id: '12', src: 'public/assets/image/hawa-graduate/6.JPG', style: { top: '34%', left: '20%', zIndex: 15 } },

    // BAGIAN KIRI ATAS
    { id: '13', src: 'public/assets/image/hawa-graduate/2.JPG', style: { top: '22%', left: '26%', zIndex: 14 } },
    { id: '14', src: 'public/assets/image/hawa-graduate/4.JPG', style: { top: '14%', left: '37%', zIndex: 13 } },

    // FOTO TAMBAHAN UNTUK MEMPERAPAT LINGKARAN
    { id: '15', src: 'public/assets/image/hawa-graduate/8.JPG', style: { top: '27%', left: '68%', zIndex: 9 } },
    { id: '16', src: 'public/assets/image/hawa-graduate/1.JPG', style: { top: '27%', left: '32%', zIndex: 13 } },
];

export const HawaGraduationDetailPage: React.FC<HawaGraduationDetailPageProps> = ({
    onOpenContactModal
}) => {
    const navigate = useNavigate();
    const [selectedImage, setSelectedImage] = useState<GalleryPhoto | null>(null);

    const handleContactClick = () => {
        playSoftClick();
        if (onOpenContactModal) {
            onOpenContactModal();
        }
    };

    return (
        <div className="min-h-screen w-full bg-[#0B0B0B] text-white px-3 sm:px-6 py-4 select-none overflow-x-hidden flex flex-col justify-between relative">

            {/* 1. TOP HEADER NAVIGATION */}
            <header className="w-full flex items-center justify-between pb-4 border-b border-white/10 z-30">
                {/* UJUNG KIRI ATAS: KEMBALI */}
                <button
                    onClick={() => {
                        playSoftClick();
                        navigate('/photography');
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-none bg-white hover:bg-[#F2994A] text-[#1E1B18] hover:text-white font-black text-xs sm:text-sm tracking-wide transition-all shadow-md group cursor-pointer"
                >
                    <ArrowLeft className="w-4 h-4 stroke-[3] group-hover:-translate-x-1 transition-transform" />
                    <span>KEMBALI</span>
                </button>

                {/* TENGAH ATAS: BRANDING */}
                <div className="text-center">
                    <span className="text-sm sm:text-base font-black tracking-tight text-white">
                        wldn<span className="text-[#B8133E]">.works</span>
                    </span>
                </div>

                {/* UJUNG KANAN ATAS: TOMBOL CONTACT */}
                <button
                    onClick={handleContactClick}
                    className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-none bg-[#8E0A2B] hover:bg-[#ED213A] text-white font-black text-xs sm:text-sm tracking-wide transition-all shadow-md flex items-center gap-1.5 cursor-pointer group/btn"
                >
                    <span>Contact</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
            </header>


            {/* 2. MAIN GALLERY SECTION (FOTO LEBIH RAPAT & JUDUL LEBIH KECIL / KE ATAS) */}
            <main className="relative w-full max-w-6xl mx-auto min-h-[560px] sm:min-h-[660px] my-auto flex items-center justify-center">

                {/* JUDUL UTAMA (LEBIH KECIL & LEBIH KE ATAS) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-[43%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-15 text-center pointer-events-none whitespace-nowrap"
                >
                    <h1 className="text-lg sm:text-2xl lg:text-3xl font-black tracking-tighter uppercase text-white leading-none">
                        HAWA ESANDA GRADUATION
                    </h1>
                </motion.div>

                {/* SUSUNAN FOTO RAPAT (TANPA ROTASI / FRAME) */}
                <div className="relative w-full h-[560px] sm:h-[650px]">
                    {HAWA_PHOTOS.map((photo, index) => (
                        <motion.div
                            key={`${photo.id}-${index}`}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.03 }}
                            onClick={() => {
                                playSoftClick();
                                setSelectedImage(photo);
                            }}
                            style={{
                                top: photo.style.top,
                                left: photo.style.left,
                                zIndex: photo.style.zIndex,
                            }}
                            className="absolute -translate-x-1/2 -translate-y-1/2 w-[85px] sm:w-[120px] aspect-4/3 cursor-pointer transition-transform duration-300 hover:z-50 hover:scale-110 shrink-0"
                        >
                            <img
                                src={photo.src}
                                alt={`Hawa Graduation ${photo.id}`}
                                loading="lazy"
                                className="w-full h-full object-cover rounded-none shadow-xl pointer-events-none"
                            />
                        </motion.div>
                    ))}
                </div>

            </main>


            {/* 3. FOOTER METADATA METRICS */}
            <footer className="w-full flex items-center justify-between text-[10.5px] sm:text-xs font-mono font-bold text-white/50 pt-4 border-t border-white/10 z-30 uppercase tracking-wide">
                <span>POLINEMA & RUMAH HAWA • OKTOBER 2026</span>
                <span>CANON EOS 600D</span>
            </footer>


            {/* 4. LIGHTBOX MODAL */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-2xl w-auto max-h-[80vh] rounded-none overflow-hidden border border-white/20 shadow-2xl"
                        >
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-3 right-3 z-10 p-2 rounded-none bg-black text-white hover:bg-[#F2994A] transition-colors cursor-pointer"
                            >
                                <X className="w-4 h-4 stroke-[2.5]" />
                            </button>

                            <img
                                src={selectedImage.src}
                                alt="Hawa Graduation Detail"
                                className="max-h-[80vh] w-auto object-contain block"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};