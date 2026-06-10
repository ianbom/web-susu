import { useGSAP } from '@gsap/react';
import { Head } from '@inertiajs/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, ArrowRight, Plus, ChevronDown, Leaf, ShieldCheck, Truck, Droplet, Tag, User, Calendar, ShoppingCart } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Welcome() {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
    const container = useRef<HTMLDivElement>(null);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useGSAP(() => {
        // floating animations
        gsap.to('.floating-element', {
            y: -10,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
        });

        // product cards scroll animation
        gsap.from('.product-card', {
            scrollTrigger: {
                trigger: '.products-section',
                start: 'top 85%',
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out'
        });

        // scroll animations for other sections
        const sections = ['.about-section', '.process-section', '.subscription-section', '.reviews-section', '.delivery-section', '.cta-section'];
        sections.forEach(sec => {
            gsap.from(`${sec} .animate-up`, {
                scrollTrigger: {
                    trigger: sec,
                    start: 'top 85%',
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out'
            });
        });
    }, { scope: container });

    return (
        <div ref={container} className="min-h-screen font-sans bg-[#f9fafc] overflow-x-hidden selection:bg-[#6aa4f6] selection:text-white text-sm">
            <Head title="Nusantara Dairy Farm" />
            
            {/* Header / Navbar */}
            <header className={`fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.02)] px-6 py-3 transition-transform duration-500 ${isScrolled ? 'translate-y-0' : '-translate-y-full'}`}>
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <img src="/images/logo-new.png" alt="Nusantara Dairy Farm" className="h-10 w-auto object-contain mix-blend-multiply" />
                    </div>
                    
                    <nav className="hidden lg:flex items-center gap-8 font-medium text-gray-800 text-sm">
                        <a href="#" className="hover:text-[#6aa4f6] transition-colors font-semibold">Produk</a>
                        <a href="#" className="hover:text-[#6aa4f6] transition-colors font-semibold">Tentang Susu</a>
                        <a href="#" className="hover:text-[#6aa4f6] transition-colors font-semibold">Pengiriman</a>
                        <a href="#" className="hover:text-[#6aa4f6] transition-colors font-semibold">Kontak</a>
                    </nav>

                    <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-800">
                        <div className="flex items-center gap-1.5 cursor-pointer hover:text-[#6aa4f6] transition-colors group">
                            <MapPin className="w-4 h-4 text-gray-400 group-hover:text-[#6aa4f6]" />
                            Jakarta
                            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                        </div>
                        <div className="w-px h-5 bg-gray-200"></div>
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center">
                                <Phone className="w-3.5 h-3.5 text-[#6aa4f6]" />
                            </div>
                            +62 812-3456-7890
                        </div>
                    </div>
                </div>
            </header>

            <main>
                {/* Hero Section */}
                <section className="w-full">
                    <div className="w-full aspect-video overflow-hidden shadow-sm">
                        <video 
                            src="/videos/VideoHero.mp4" 
                            autoPlay 
                            loop 
                            muted 
                            playsInline
                            className="w-full h-full object-cover animate-up"
                        />
                    </div>
                </section>

                {/* Catalog Section */}
                <section className="catalog-section py-24 px-4 bg-[#FDF8F5] relative z-10 font-sans">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-10 gap-6">
                            <div className="max-w-2xl">
                                <div className="flex items-center gap-2 mb-3 text-[#B88C4B] font-bold text-sm">
                                    <Leaf className="w-4 h-4" />
                                    <span>Katalog Produk</span>
                                </div>
                                <h2 className="text-4xl lg:text-5xl font-extrabold text-[#4a3424] mb-4 tracking-tight leading-[1.15]">
                                    Pilih Susu Segar Favorit<br />untuk Keluarga Anda
                                </h2>
                                <p className="text-[#4a3424]/70 text-base leading-relaxed">
                                    Tersedia berbagai pilihan susu segar berkualitas tinggi, mulai dari pembelian satuan hingga paket langganan praktis untuk kebutuhan harian di rumah.
                                </p>
                            </div>
                            <button className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#4a90e2] text-[#4a90e2] font-semibold hover:bg-[#4a90e2] hover:text-white transition-colors">
                                Lihat Semua Produk
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Tabs */}
                        <div className="flex flex-wrap items-center gap-3 mb-10">
                            <button className="px-6 py-2 rounded-full bg-[#4a90e2] text-white font-semibold text-sm shadow-sm hover:bg-[#357abd] transition-colors">Semua Produk</button>
                            <button className="px-6 py-2 rounded-full bg-white text-gray-600 font-semibold text-sm shadow-sm hover:text-[#4a90e2] transition-colors border border-gray-100">Susu Murni</button>
                            <button className="px-6 py-2 rounded-full bg-white text-gray-600 font-semibold text-sm shadow-sm hover:text-[#4a90e2] transition-colors border border-gray-100">Susu Premium</button>
                            <button className="px-6 py-2 rounded-full bg-white text-gray-600 font-semibold text-sm shadow-sm hover:text-[#4a90e2] transition-colors border border-gray-100">Paket Langganan</button>
                            <button className="px-6 py-2 rounded-full bg-white text-gray-600 font-semibold text-sm shadow-sm hover:text-[#4a90e2] transition-colors border border-gray-100">Produk Favorit</button>
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                            {/* Card 1 */}
                            <div className="bg-[#fcfaf8] rounded-[1.5rem] p-6 shadow-sm border border-gray-100 flex gap-4 relative overflow-hidden group hover:shadow-md transition-shadow">
                                <div className="absolute top-4 left-4 bg-[#4a90e2] text-white text-[10px] font-bold px-3 py-1 rounded-full z-10">Best Seller</div>
                                <div className="w-2/5 relative h-40 flex items-center justify-center mt-6">
                                    <img src="/images/kefir_blueberry.png" alt="Susu Murni Original" className="h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
                                </div>
                                <div className="w-3/5 flex flex-col">
                                    <h3 className="font-extrabold text-[#4a3424] text-xl mb-2 mt-4 leading-tight">Susu Murni<br/>Original</h3>
                                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">Susu segar murni dari peternakan kami.</p>
                                    <div className="mt-auto">
                                        <div className="font-bold text-[#4a90e2] text-lg mb-3">Rp18.000</div>
                                        <button className="w-full bg-[#4a90e2] text-white text-[11px] font-bold py-2 rounded-full flex items-center justify-center gap-1.5 hover:bg-[#357abd] transition-colors">
                                            Tambah ke Keranjang
                                            <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#4a90e2]"><ShoppingCart className="w-3 h-3" /></div>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="bg-[#f0f6fc] rounded-[1.5rem] p-6 shadow-sm border border-[#4a90e2]/30 flex gap-4 relative overflow-hidden group hover:shadow-md transition-shadow">
                                <div className="absolute top-4 left-4 bg-[#4a90e2] text-white text-[10px] font-bold px-3 py-1 rounded-full z-10">Paket Favorit</div>
                                <div className="w-2/5 relative h-40 flex items-center justify-center mt-6">
                                    <img src="/images/paket_keluarga.png" alt="Paket Keluarga Favorit" className="h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
                                </div>
                                <div className="w-3/5 flex flex-col">
                                    <h3 className="font-extrabold text-[#4a3424] text-xl mb-2 mt-4 leading-tight">Paket Keluarga<br/>Favorit</h3>
                                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">Kombinasi susu segar pilihan untuk kebutuhan keluarga selama 1 minggu.</p>
                                    <div className="mt-auto">
                                        <div className="font-bold text-[#4a90e2] text-lg mb-3">Rp135.000</div>
                                        <button className="w-full bg-[#4a90e2] text-white text-[11px] font-bold py-2 rounded-full flex items-center justify-center gap-1.5 hover:bg-[#357abd] transition-colors shadow-md">
                                            Pesan Sekarang
                                            <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#4a90e2]"><ArrowRight className="w-3 h-3" /></div>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 3 */}
                            <div className="bg-[#fcfaf8] rounded-[1.5rem] p-6 shadow-sm border border-gray-100 flex gap-4 relative overflow-hidden group hover:shadow-md transition-shadow">
                                <div className="absolute top-4 left-4 bg-[#e6c280] text-[#4a3424] text-[10px] font-bold px-3 py-1 rounded-full z-10">Favorit</div>
                                <div className="w-2/5 relative h-40 flex items-center justify-center mt-6">
                                    <img src="/images/susu_pasteurisasi.png" alt="Susu Cokelat" className="h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
                                </div>
                                <div className="w-3/5 flex flex-col">
                                    <h3 className="font-extrabold text-[#4a3424] text-xl mb-2 mt-4 leading-tight">Susu Cokelat</h3>
                                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">Susu segar dengan rasa cokelat favorit keluarga.</p>
                                    <div className="mt-auto">
                                        <div className="font-bold text-[#4a90e2] text-lg mb-3">Rp20.000</div>
                                        <button className="w-full bg-[#4a90e2] text-white text-[11px] font-bold py-2 rounded-full flex items-center justify-center gap-1.5 hover:bg-[#357abd] transition-colors">
                                            Tambah ke Keranjang
                                            <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#4a90e2]"><ShoppingCart className="w-3 h-3" /></div>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 4 */}
                            <div className="bg-[#fcfaf8] rounded-[1.5rem] p-6 shadow-sm border border-gray-100 flex gap-4 relative overflow-hidden group hover:shadow-md transition-shadow">
                                <div className="absolute top-4 left-4 bg-[#8bc34a] text-white text-[10px] font-bold px-3 py-1 rounded-full z-10">Fresh</div>
                                <div className="w-2/5 relative h-40 flex items-center justify-center mt-6">
                                    <img src="/images/susu_segar.png" alt="Susu Stroberi" className="h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
                                </div>
                                <div className="w-3/5 flex flex-col">
                                    <h3 className="font-extrabold text-[#4a3424] text-xl mb-2 mt-4 leading-tight">Susu Stroberi</h3>
                                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">Perpaduan susu segar dan rasa buah yang lembut.</p>
                                    <div className="mt-auto">
                                        <div className="font-bold text-[#4a90e2] text-lg mb-3">Rp20.000</div>
                                        <button className="w-full bg-[#4a90e2] text-white text-[11px] font-bold py-2 rounded-full flex items-center justify-center gap-1.5 hover:bg-[#357abd] transition-colors">
                                            Tambah ke Keranjang
                                            <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#4a90e2]"><ShoppingCart className="w-3 h-3" /></div>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 5 */}
                            <div className="bg-[#fcfaf8] rounded-[1.5rem] p-6 shadow-sm border border-gray-100 flex gap-4 relative overflow-hidden group hover:shadow-md transition-shadow">
                                <div className="absolute top-4 left-4 bg-[#8eb7e6] text-white text-[10px] font-bold px-3 py-1 rounded-full z-10">Langganan</div>
                                <div className="w-2/5 relative h-40 flex items-center justify-center mt-6">
                                    <img src="/images/paket_mingguan.png" alt="Paket Langganan Mingguan" className="h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
                                </div>
                                <div className="w-3/5 flex flex-col">
                                    <h3 className="font-extrabold text-[#4a3424] text-xl mb-2 mt-4 leading-tight">Paket Langganan<br/>Mingguan</h3>
                                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">Hemat untuk kebutuhan susu keluarga setiap minggu.</p>
                                    <div className="mt-auto">
                                        <div className="text-[11px] text-gray-500">Mulai <span className="font-bold text-[#4a90e2] text-lg ml-0.5">Rp120.000</span></div>
                                        <button className="w-full mt-3 bg-white border border-[#4a90e2] text-[#4a90e2] text-[11px] font-bold py-2 rounded-full flex items-center justify-center gap-1.5 hover:bg-[#f0f6fc] transition-colors">
                                            Lihat Detail
                                            <ArrowRight className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 6 */}
                            <div className="bg-[#fcfaf8] rounded-[1.5rem] p-6 shadow-sm border border-gray-100 flex gap-4 relative overflow-hidden group hover:shadow-md transition-shadow">
                                <div className="absolute top-4 left-4 bg-[#8eb7e6] text-white text-[10px] font-bold px-3 py-1 rounded-full z-10">Langganan</div>
                                <div className="w-2/5 relative h-40 flex items-center justify-center mt-6">
                                    <img src="/images/paket_bulanan.png" alt="Paket Langganan Bulanan" className="h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform" />
                                </div>
                                <div className="w-3/5 flex flex-col">
                                    <h3 className="font-extrabold text-[#4a3424] text-xl mb-2 mt-4 leading-tight">Paket Langganan<br/>Bulanan</h3>
                                    <p className="text-xs text-gray-500 mb-4 leading-relaxed">Pilihan praktis untuk stok susu segar setiap hari.</p>
                                    <div className="mt-auto">
                                        <div className="text-[11px] text-gray-500">Mulai <span className="font-bold text-[#4a90e2] text-lg ml-0.5">Rp450.000</span></div>
                                        <button className="w-full mt-3 bg-white border border-[#4a90e2] text-[#4a90e2] text-[11px] font-bold py-2 rounded-full flex items-center justify-center gap-1.5 hover:bg-[#f0f6fc] transition-colors">
                                            Lihat Detail
                                            <ArrowRight className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* About Section */}
                <section className="about-section py-20 px-4 bg-white relative z-10">
                    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1 animate-up w-full">
                            <img src="/images/tentang_kami_farm.png" alt="Peternakan Lokal" className="w-full h-auto lg:h-[500px] object-cover rounded-[2.5rem] shadow-xl drop-shadow-sm" />
                        </div>
                        <div className="flex-1 animate-up w-full">
                            <div className="flex items-center gap-2 mb-3 text-[#98c983] font-bold text-sm tracking-widest uppercase">
                                <Leaf className="w-4 h-4" />
                                <span>Tentang Kami</span>
                            </div>
                            <h2 className="text-3xl lg:text-4xl font-extrabold text-[#4a3424] mb-5 tracking-tight leading-[1.1]">Peternakan Lokal dengan Standar Kualitas Tinggi</h2>
                            <p className="text-gray-500 mb-8 leading-relaxed text-base">
                                Kami menghadirkan susu segar langsung dari peternakan sendiri dengan proses yang higienis, alami, dan penuh perhatian. Setiap produk diolah untuk menjaga rasa, nutrisi, dan kesegaran terbaik bagi keluarga Anda.
                            </p>

                            <div className="flex flex-col gap-6">
                                <div className="flex gap-5">
                                    <div className="w-12 h-12 rounded-full border border-orange-100 bg-orange-50/50 flex items-center justify-center text-[#d97706] shrink-0">
                                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10v4c0 2.2 1.8 4 4 4h10c2.2 0 4-1.8 4-4v-4"/><path d="M12 21v-3"/><path d="M8 21h8"/><path d="M3 10c0-2.2 1.8-4 4-4h10c2.2 0 4 1.8 4 4"/><path d="M8 10v4"/><path d="M16 10v4"/></svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-base mb-1">Sapi sehat dan terawat</h4>
                                        <p className="text-sm text-gray-500 leading-relaxed">Kami merawat sapi dengan pakan berkualitas dan lingkungan yang bersih.</p>
                                    </div>
                                </div>
                                <div className="flex gap-5">
                                    <div className="w-12 h-12 rounded-full border border-orange-100 bg-orange-50/50 flex items-center justify-center text-[#d97706] shrink-0">
                                        <ShieldCheck className="w-6 h-6" strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-base mb-1">Proses higienis & modern</h4>
                                        <p className="text-sm text-gray-500 leading-relaxed">Proses produksi menggunakan teknologi modern dengan standar kebersihan tinggi.</p>
                                    </div>
                                </div>
                                <div className="flex gap-5">
                                    <div className="w-12 h-12 rounded-full border border-green-100 bg-green-50/50 flex items-center justify-center text-[#16a34a] shrink-0">
                                        <Leaf className="w-6 h-6" strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-base mb-1">100% segar dari peternakan</h4>
                                        <p className="text-sm text-gray-500 leading-relaxed">Langsung dari peternakan ke Anda tanpa perantara agar selalu segar dan alami.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Process Section */}
                <section className="process-section py-24 px-4 bg-[#fcfdfe] relative z-10 overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-white to-transparent -z-10"></div>
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-20 animate-up">
                            <div className="flex justify-center items-center gap-2 mb-3 text-[#6aa4f6] font-bold text-sm tracking-widest uppercase">
                                <Droplet className="w-4 h-4" />
                                <span>Proses Kami</span>
                            </div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-[#4a3424] mb-4 tracking-tight">Dari Peternakan ke Rumah Anda</h2>
                            <p className="text-gray-500 max-w-lg mx-auto font-medium text-base">
                                Setiap botol susu melewati proses yang terjaga agar tetap segar, aman, dan siap dinikmati setiap hari.
                            </p>
                        </div>

                        <div className="relative flex flex-col md:flex-row justify-between items-start gap-12 md:gap-4 animate-up">
                            <div className="hidden md:block absolute top-[25%] lg:top-[30%] left-[10%] right-[10%] h-px border-t-[3px] border-dotted border-gray-200 -z-10"></div>
                            
                            {[
                                { title: 'Pemerahan Segar', desc: 'Susu diperah setiap hari dari sapi pilihan yang sehat dan terawat.', img: 'proses_1' },
                                { title: 'Proses Higienis', desc: 'Susu disaring dan diproses dengan standar kebersihan yang ketat.', img: 'proses_2' },
                                { title: 'Pengemasan Aman', desc: 'Produk dikemas rapi untuk menjaga kualitas dan kesegarannya.', img: 'proses_3' },
                                { title: 'Pengiriman Cepat', desc: 'Susu dikirim langsung ke rumah Anda dalam kondisi terbaik.', img: 'proses_4' }
                            ].map((step, idx) => (
                                <div key={idx} className="flex-1 flex flex-col items-center text-center group">
                                    <div className="relative mb-6">
                                        <div className="w-8 h-8 rounded-full bg-[#528ee2] text-white flex items-center justify-center font-bold text-sm absolute -top-2 right-2 z-20 shadow-md">
                                            {idx + 1}
                                        </div>
                                        <div className="w-36 h-36 lg:w-44 lg:h-44 rounded-full border-8 border-white shadow-[0_15px_30px_rgba(0,0,0,0.06)] overflow-hidden group-hover:-translate-y-2 transition-transform duration-500 bg-[#f9fafc]">
                                            <img src={`/images/${step.img}.png`} alt={step.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 mix-blend-multiply" />
                                        </div>
                                    </div>
                                    <h3 className="font-bold text-[#4a3424] text-lg mb-2">{step.title}</h3>
                                    <p className="text-sm text-gray-500 max-w-[200px]">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Subscription Section */}
                <section className="subscription-section py-20 px-4 bg-[#f9fafc] relative z-10">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16 animate-up">
                            <div className="flex justify-center items-center gap-2 mb-3 text-[#528ee2] font-bold text-sm tracking-widest uppercase">
                                <Calendar className="w-4 h-4" />
                                <span>Langganan Susu</span>
                            </div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-[#4a3424] mb-4 tracking-tight">Pilih Paket Langganan yang Sesuai</h2>
                            <p className="text-gray-500 max-w-xl mx-auto font-medium text-base">
                                Nikmati susu segar setiap hari dengan paket langganan yang praktis, hemat, dan dikirim langsung dari peternakan kami.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end mb-16 max-w-5xl mx-auto">
                            {[
                                { name: 'Paket Mingguan', desc: 'Cocok untuk kebutuhan harian keluarga kecil', qty: '7 botol / minggu', price: 'Rp 165.000', img: 'paket_mingguan', popular: false },
                                { name: 'Paket Keluarga', desc: 'Pilihan favorit untuk konsumsi rutin keluarga', qty: '14 botol / minggu', price: 'Rp 315.000', img: 'paket_keluarga', popular: true },
                                { name: 'Paket Bulanan', desc: 'Lebih hemat, untuk kebutuhan rutin jangka panjang', qty: '30 botol / bulan', price: 'Rp 650.000', img: 'paket_bulanan', popular: false }
                            ].map((pkg, i) => (
                                <div key={i} className={`animate-up bg-white rounded-[2rem] p-8 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border flex flex-col text-center transition-transform hover:-translate-y-2 duration-500 relative ${pkg.popular ? 'border-[#6aa4f6] shadow-[0_20px_40px_rgba(106,164,246,0.15)] md:-translate-y-4 hover:-translate-y-6 z-10' : 'border-gray-100/80 z-0'}`}>
                                    {pkg.popular && (
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#528ee2] text-white px-5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md tracking-wider">
                                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                            PALING POPULER
                                        </div>
                                    )}
                                    <div className="mb-6 h-36 flex justify-center items-center">
                                        <img src={`/images/${pkg.img}.png`} alt={pkg.name} className="h-full object-contain mix-blend-multiply drop-shadow-sm" />
                                    </div>
                                    <h3 className="font-bold text-[#4a3424] text-xl mb-3">{pkg.name}</h3>
                                    <p className="text-sm text-gray-500 mb-6 px-2">{pkg.desc}</p>
                                    
                                    <div className="flex justify-center items-center gap-2 text-[#6aa4f6] font-bold text-sm mb-8 bg-[#f5f8fa] py-2 rounded-xl">
                                        <svg className="w-5 h-5 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                                        {pkg.qty}
                                    </div>
                                    
                                    <div className="mt-auto">
                                        <div className="text-xs text-gray-400 mb-1">Mulai dari</div>
                                        <div className="font-extrabold text-[#4a3424] text-3xl mb-6">{pkg.price}</div>
                                        <button className={`w-full py-3.5 rounded-full font-bold mb-4 transition-all duration-300 ${pkg.popular ? 'bg-[#6aa4f6] text-white hover:bg-[#528ee2] shadow-md hover:shadow-lg' : 'bg-[#e7f0f9] text-[#528ee2] hover:bg-[#d6e6f7]'}`}>
                                            Pilih Paket
                                        </button>
                                        <button className="text-xs text-gray-400 hover:text-[#6aa4f6] hover:underline font-semibold transition-colors">
                                            Hubungi Kami
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Info Bar */}
                        <div className="animate-up bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 max-w-5xl mx-auto">
                            <div className="flex items-center gap-4 flex-1">
                                <Truck className="w-7 h-7 text-[#6aa4f6] shrink-0" strokeWidth={1.5} />
                                <div>
                                    <h4 className="font-bold text-gray-800 text-sm">Pengiriman terjadwal</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">Dikirim sesuai jadwal pilihan Anda secara rutin dan tepat waktu.</p>
                                </div>
                            </div>
                            <div className="hidden md:block w-px h-10 bg-gray-100"></div>
                            <div className="flex items-center gap-4 flex-1">
                                <Droplet className="w-7 h-7 text-[#6aa4f6] shrink-0" strokeWidth={1.5} />
                                <div>
                                    <h4 className="font-bold text-gray-800 text-sm">Susu selalu segar</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">Langsung dari peternakan dengan kualitas terbaik setiap hari.</p>
                                </div>
                            </div>
                            <div className="hidden md:block w-px h-10 bg-gray-100"></div>
                            <div className="flex items-center gap-4 flex-1">
                                <Tag className="w-7 h-7 text-[#6aa4f6] shrink-0" strokeWidth={1.5} />
                                <div>
                                    <h4 className="font-bold text-gray-800 text-sm">Harga lebih hemat</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">Lebih banyak, lebih hemat dengan harga terbaik.</p>
                                </div>
                            </div>
                            <div className="hidden md:block w-px h-10 bg-gray-100"></div>
                            <div className="flex items-center gap-4 flex-1">
                                <User className="w-7 h-7 text-[#6aa4f6] shrink-0" strokeWidth={1.5} />
                                <div>
                                    <h4 className="font-bold text-gray-800 text-sm">Praktis untuk keluarga</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">Mudah dipesan, otomatis dikirim ke rumah Anda.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>


                {/* Delivery Area Section */}
                <section className="delivery-section py-24 px-4 bg-[#f9fafc] relative z-10 border-t border-gray-100">
                    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1 animate-up">
                            <div className="flex items-center gap-2 mb-3 text-[#6aa4f6] font-bold text-sm tracking-widest uppercase">
                                <MapPin className="w-4 h-4" />
                                <span>Layanan Kami</span>
                            </div>
                            <h2 className="text-3xl lg:text-4xl font-extrabold text-[#4a3424] mb-5 tracking-tight leading-[1.1]">Area Pengiriman<br />Susu Segar</h2>
                            <p className="text-gray-500 mb-8 leading-relaxed text-base">
                                Kami melayani pengiriman susu segar ke beberapa area terdekat agar produk tetap sampai dalam kondisi terbaik dan siap dinikmati.
                            </p>

                            <div className="mb-8">
                                <div className="font-bold text-gray-800 text-sm mb-3">Area Layanan Kami</div>
                                <div className="flex flex-wrap gap-2">
                                    {['Jakarta', 'Tangerang', 'Bekasi', 'Depok'].map(area => (
                                        <div key={area} className="flex items-center gap-1.5 px-4 py-1.5 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600 shadow-sm">
                                            <MapPin className="w-3.5 h-3.5 text-[#6aa4f6]" />
                                            {area}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col gap-6">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-[#6aa4f6] shrink-0">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-sm mb-1">Pengiriman terjadwal setiap hari</h4>
                                        <p className="text-xs text-gray-500">Kami mengantar sesuai jadwal agar Anda selalu mendapatkan produk segar.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-[#6aa4f6] shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v18m-9-9h18M5.636 5.636l12.728 12.728M5.636 18.364l12.728-12.728" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-sm mb-1">Menjaga kesegaran selama perjalanan</h4>
                                        <p className="text-xs text-gray-500">Produk dikirim dengan sistem pendingin agar kualitas tetap terjaga.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-[#6aa4f6] shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-sm mb-1">Praktis langsung ke rumah Anda</h4>
                                        <p className="text-xs text-gray-500">Nikmati kemudahan tanpa harus keluar rumah, lebih hemat waktu dan tenaga.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 flex items-center gap-2 text-xs text-gray-500">
                                <svg className="w-4 h-4 text-[#6aa4f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <span>Untuk area lain, silakan hubungi tim kami terlebih dahulu.</span>
                            </div>
                        </div>

                        <div className="flex-[1.2] animate-up w-full">
                            <div className="w-full h-[500px] bg-[#eaf2fc] rounded-[2.5rem] shadow-inner overflow-hidden relative border border-white">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126907.03960017122!2d106.75949752549214!3d-6.229728025215752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
                                    width="100%" 
                                    height="100%" 
                                    style={{ border: 0 }} 
                                    allowFullScreen={false} 
                                    loading="lazy" 
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="absolute inset-0"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-[#f5f8fa] pt-20 pb-8 px-4 border-t border-gray-200/60">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between gap-16 mb-16">
                    <div className="flex-[1.5]">
                        <img src="/images/logo-new.png" alt="Nusantara Dairy Farm" className="h-16 w-auto object-contain mb-6 mix-blend-multiply" />
                        <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-xs">
                            Menghadirkan susu segar berkualitas langsung dari peternakan lokal untuk keluarga Indonesia.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#e1306c] hover:bg-pink-50 transition-colors shadow-sm hover:shadow">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#25D366] hover:bg-green-50 transition-colors shadow-sm hover:shadow">
                                <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#1877f2] hover:bg-blue-50 transition-colors shadow-sm hover:shadow">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                            </a>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col sm:flex-row gap-12 lg:gap-16">
                        <div className="flex-1">
                            <h4 className="font-extrabold text-[#4a3424] text-lg mb-6">Menu</h4>
                            <ul className="flex flex-col gap-4">
                                {['Beranda', 'Produk', 'Tentang Susu', 'Pengiriman', 'Kontak'].map(item => (
                                    <li key={item}>
                                        <a href="#" className="text-gray-500 font-medium hover:text-[#6aa4f6] flex items-center justify-between group transition-colors">
                                            {item}
                                            <ChevronDown className="w-3.5 h-3.5 -rotate-90 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#6aa4f6]" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex-1">
                            <h4 className="font-extrabold text-[#4a3424] text-lg mb-6">Produk</h4>
                            <ul className="flex flex-col gap-4">
                                {['Susu Segar', 'Kefir', 'Krim', 'Keju', 'Paket Langganan'].map(item => (
                                    <li key={item}>
                                        <a href="#" className="text-gray-500 font-medium hover:text-[#6aa4f6] flex items-center justify-between group transition-colors">
                                            {item}
                                            <ChevronDown className="w-3.5 h-3.5 -rotate-90 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#6aa4f6]" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="flex-1">
                        <h4 className="font-extrabold text-[#4a3424] text-lg mb-6">Kontak</h4>
                        <div className="flex flex-col gap-5">
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                    <MapPin className="w-4 h-4 text-[#6aa4f6]" />
                                </div>
                                <span className="text-gray-500 font-medium mt-1.5">Jakarta, Indonesia</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                    <Phone className="w-4 h-4 text-[#6aa4f6]" />
                                </div>
                                <span className="text-gray-500 font-medium mt-1.5">+62 812-3456-7890</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                    <svg className="w-4 h-4 text-[#6aa4f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                <span className="text-gray-500 font-medium mt-1.5 break-all">hello@nusantaradairyfarm.id</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200/60 pt-8 flex items-center justify-center gap-2 text-sm text-gray-500 font-medium">
                    © 2026 Nusantara Dairy Farm. Semua hak dilindungi.
                    <Leaf className="w-4 h-4 text-[#98c983]" />
                </div>
            </footer>
        </div>
    );
}
