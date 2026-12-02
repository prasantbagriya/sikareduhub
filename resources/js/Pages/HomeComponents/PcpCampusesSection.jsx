// @ts-nocheck
import React from 'react';
import { 
    MapPin, 
    Phone, 
    Compass, 
    Navigation,
    Clock, 
    ArrowUpRight,
    Check,
    Building,
    Trophy,
    GraduationCap
} from 'lucide-react';

export default function PcpCampusesSection() {
    const campuses = {
        prime: {
            id: 'prime-palwas',
            category: 'Headquarters & Central Council',
            name: 'Palwas Road Central Campus',
            shortLocation: 'Palwas Road, Sikar (Raj.)',
            description: '100+ Acre Mega Campus housing central academic council, senior IITian & Doctor faculty wings, 12-hour continuous doubt desks, and separate AC residential hostels.',
            highlights: ['100+ Acre Mega Campus', '12-Hour Continuous Doubt Desks', 'AC Residential Hostels'],
            address: 'Palwas Road, Sikar, Rajasthan - 332001',
            phone: '+91 96108 92222',
            phoneHref: 'tel:+919610892222',
            image: '/uploads/pcp_campus_building.webp',
            tourUrl: 'https://tour.princeeduhub.com/princt34/old-campus/',
            mapQuery: 'PCP+Prime+Palwas+Road+Sikar',
            badge: 'HEADQUARTERS • 100+ ACRES',
            tagBg: 'bg-purple-50 text-[#2e0854] border border-purple-200/80'
        },
        jaipur: {
            id: 'jaipur-gopalpura',
            category: 'New Flagship Jaipur Center',
            name: 'Gopalpura Jaipur Center',
            shortLocation: 'Gopalpura Bypass, Jaipur',
            description: 'Metro-connected classroom hub bringing Sikar’s proven AIR-1 classroom system directly to Jaipur’s prime education corridor.',
            highlights: ['Metro Connected', 'AIR-1 Classroom System', 'Target Dropper Batches'],
            address: 'Balaji Tower, Gopalpura Bypass, Jaipur',
            phone: '+91 96105 72222',
            phoneHref: 'tel:+919610572222',
            image: '/uploads/pcp/PCPjaipur.webp',
            tourUrl: 'https://tour.princeeduhub.com/princt34/old-campus/',
            mapQuery: 'Balaji+Tower+Gopalpura+Bypass+Jaipur',
            badge: 'FLAGSHIP JAIPUR',
            tagBg: 'bg-purple-50 text-[#2e0854] border border-purple-200/80'
        },
        sports: {
            id: 'eco-sports',
            category: 'Sports & Residential Campus',
            name: 'Prince Brainy Sports Campus',
            shortLocation: 'Prince Bypass, Sikar (Raj.)',
            description: 'Distraction-free 100+ acre green perimeter campus with Olympic standard sports grounds, cricket pitches, and Pre-Foundation wing.',
            highlights: ['Olympic Sports Grounds', '100+ Acre Green Perimeter', 'Pre-Foundation Wing', 'Hostel Mess'],
            address: 'Prince Bypass, Jaipur-Bikaner Highway, Sikar',
            phone: '+91 96106 02222',
            phoneHref: 'tel:+919610602222',
            image: '/uploads/pcp_brainy_building.webp',
            tourUrl: 'https://tour.princeeduhub.com/princt34/old-campus/',
            mapQuery: 'Prince+Eduhub+Bypass+Sikar',
            badge: 'OLYMPIC SPORTS CAMPUS',
            tagBg: 'bg-purple-50 text-[#2e0854] border border-purple-200/80'
        },
        piprali: {
            id: 'piprali-road',
            category: 'Academic Coaching Hub',
            name: 'Piprali Road Academic Wing',
            shortLocation: 'Piprali Road, Sikar (Raj.)',
            description: 'Heart of Sikar coaching landmark with dedicated day-scholar batches, senior doubt counters, and advanced NTA CBT computer testing labs.',
            highlights: ['Advanced CBT Labs', 'Day-Scholar Batches'],
            address: 'Elenza Heights, Piprali Road, Sikar',
            phone: '+91 96105 32222',
            phoneHref: 'tel:+919610532222',
            image: '/uploads/pcp/pcp_classroom_smart_board.png',
            tourUrl: 'https://tour.princeeduhub.com/princt34/old-campus/',
            mapQuery: 'Elenza+Heights+Piprali+Road+Sikar',
            badge: 'COACHING HUB SIKAR',
            tagBg: 'bg-purple-50 text-[#2e0854] border border-purple-200/80'
        }
    };

    return (
        <section 
            id="campuses" 
            className="py-10 sm:py-14 lg:py-16 bg-gradient-to-b from-[#250645] via-[#2e0854] to-[#1c0333] text-white select-none overflow-hidden relative shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
        >
            {/* Ambient Glows */}
            <div className="absolute top-0 right-1/4 w-[600px] h-[350px] bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-10 w-[500px] h-[300px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* BENTO GRID: Desktop preserved, Mobile clean without photos */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
                    
                    {/* LEFT SECTION (Col 1 to 7) */}
                    <div className="lg:col-span-7 flex flex-col justify-between gap-4 lg:gap-5">
                        
                        {/* TOP ROW: Pure Headline Text + Box 1 (Jaipur) */}
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 lg:gap-5 items-stretch flex-1">
                            
                            {/* 1. HEADLINE (Clean Typography directly on background) */}
                            <div className="sm:col-span-7 flex flex-col justify-between p-2 sm:p-3">
                                <div>
                                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-white tracking-tight leading-[1.18]">
                                        Four World-Class Campuses in{' '}
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400">
                                            Sikar &amp; Jaipur
                                        </span>
                                    </h2>

                                    <p className="text-xs sm:text-sm text-purple-100/90 font-normal leading-relaxed mt-2">
                                        Spanning <span className="font-bold text-amber-300">100+ acres</span> across Sikar and Jaipur, purpose-built with <span className="font-bold text-white">12-hour continuous faculty doubt desks</span>, smart AC classrooms, and residential hostels.
                                    </p>
                                </div>

                                {/* Highlighted Feature Badges */}
                                <div className="pt-3 mt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2 text-xs font-semibold text-purple-200">
                                        <Building className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                                        <span>100+ Acres Combined Campus Area</span>
                                    </div>
                                    <a 
                                        href="/contact" 
                                        className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-sm"
                                    >
                                        <span>Plan Visit</span>
                                        <ArrowUpRight className="w-3.5 h-3.5" />
                                    </a>
                                </div>
                            </div>

                            {/* 2. BOX 1: JAIPUR CARD (Image on sm+, hidden on mobile) */}
                            <div className="sm:col-span-5 rounded-xl bg-white text-slate-900 border border-slate-200 shadow-md hover:shadow-xl hover:border-[#5b40cf] transition-all duration-300 flex flex-col justify-between overflow-hidden group">
                                {/* Desktop/Tablet Top Image (Hidden on Mobile) */}
                                <div className="hidden sm:block relative h-32 sm:h-36 overflow-hidden bg-slate-900 shrink-0">
                                    <img 
                                        src={campuses.jaipur.image} 
                                        alt={campuses.jaipur.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                        loading="lazy"
                                        onError={(e) => { e.currentTarget.src = '/uploads/pcp_campus_building.webp'; }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                                    <span className="absolute top-2 left-2 text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-xs text-white border border-white/20 shadow-xs">
                                        {campuses.jaipur.badge}
                                    </span>
                                </div>

                                {/* Content Details */}
                                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <span className={`text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg ${campuses.jaipur.tagBg}`}>
                                                {campuses.jaipur.category}
                                            </span>
                                            {/* Mobile Badge */}
                                            <span className="sm:hidden text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-purple-900/80 text-amber-300 border border-purple-700/50 shadow-xs">
                                                {campuses.jaipur.badge}
                                            </span>
                                        </div>
                                        <h3 className="text-base font-bold text-slate-900 tracking-tight leading-snug mt-1.5 group-hover:text-[#2e0854] transition-colors">
                                            {campuses.jaipur.name}
                                        </h3>
                                        <p className="text-[11px] text-slate-600 font-normal leading-relaxed mt-1 line-clamp-2">
                                            {campuses.jaipur.description}
                                        </p>
                                    </div>

                                    {/* Action links */}
                                    <div className="pt-2.5 mt-2.5 border-t border-slate-100 flex items-center justify-between gap-1.5 text-xs">
                                        <a 
                                            href={`https://maps.google.com/?q=${encodeURIComponent(campuses.jaipur.mapQuery)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold transition-colors text-[11px]"
                                        >
                                            <Navigation className="w-3 h-3 text-[#5b40cf]" />
                                            <span>Map</span>
                                        </a>
                                        <a 
                                            href={campuses.jaipur.tourUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#2e0854] hover:bg-[#5b40cf] text-white font-bold transition-colors text-[11px] shadow-xs"
                                        >
                                            <Compass className="w-3 h-3 text-amber-300" />
                                            <span>360° Tour</span>
                                        </a>
                                        <a 
                                            href={campuses.jaipur.phoneHref}
                                            className="inline-flex items-center justify-center w-6 h-6 rounded-xl bg-purple-50 text-[#5b40cf] hover:bg-[#2e0854] hover:text-white transition-colors"
                                            title={campuses.jaipur.phone}
                                        >
                                            <Phone className="w-3 h-3" />
                                        </a>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* BOTTOM ROW: WIDE BOX 2 (Palwas Road Central Mega Campus) */}
                        <div className="rounded-xl bg-white text-slate-900 border border-slate-200 shadow-md hover:shadow-xl hover:border-[#5b40cf] transition-all duration-300 overflow-hidden flex flex-col sm:flex-row items-stretch justify-between relative group">
                            
                            {/* Left Content Area */}
                            <div className="flex-1 p-3.5 sm:p-5 flex flex-col justify-between">
                                <div>
                                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg ${campuses.prime.tagBg}`}>
                                            {campuses.prime.category}
                                        </span>
                                        <span className="text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                                            {campuses.prime.badge}
                                        </span>
                                    </div>

                                    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#2e0854] transition-colors">
                                        {campuses.prime.name}
                                    </h3>

                                    <p className="text-xs text-slate-600 font-normal leading-relaxed mt-1 line-clamp-2">
                                        {campuses.prime.description}
                                    </p>

                                    {/* Highlights chips */}
                                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                                        {campuses.prime.highlights.map((feat, fIdx) => (
                                             <span 
                                                key={fIdx}
                                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-purple-50 text-[11px] font-semibold text-purple-900 border border-purple-100"
                                            >
                                                <Check className="w-3 h-3 text-[#5b40cf]" />
                                                <span>{feat}</span>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Bottom Metadata & CTAs */}
                                <div className="pt-2.5 mt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-slate-600 text-xs">
                                        <div className="flex items-center gap-1">
                                            <MapPin className="w-3.5 h-3.5 text-[#5b40cf] shrink-0" />
                                            <span className="truncate max-w-[170px] sm:max-w-[210px]">{campuses.prime.address}</span>
                                        </div>
                                        <div className="flex items-center gap-1 font-semibold text-slate-700">
                                            <Phone className="w-3.5 h-3.5 text-[#5b40cf] shrink-0" />
                                            <a href={campuses.prime.phoneHref} className="hover:text-[#5b40cf]">
                                                {campuses.prime.phone}
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                        <a
                                            href={`https://maps.google.com/?q=${encodeURIComponent(campuses.prime.mapQuery)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                                        >
                                            <Navigation className="w-3 h-3 text-slate-600" />
                                            <span>Directions</span>
                                        </a>

                                        <a
                                            href={campuses.prime.tourUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#2e0854] hover:bg-[#5b40cf] text-white text-xs font-bold transition-colors shadow-2xs"
                                        >
                                            <Compass className="w-3 h-3 text-amber-300" />
                                            <span>360° Tour</span>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Desktop/Tablet Right Photo (Hidden on Mobile) */}
                            <div className="hidden sm:block relative shrink-0 overflow-hidden bg-slate-900 w-full sm:w-52 md:w-56 min-h-[140px] sm:min-h-[170px]">
                                <img 
                                    src={campuses.prime.image} 
                                    alt={campuses.prime.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                    loading="lazy"
                                    onError={(e) => { e.currentTarget.src = '/uploads/pcp_campus_building.webp'; }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-l from-slate-950/30 via-transparent to-transparent pointer-events-none" />
                            </div>
                        </div>

                    </div>


                    {/* RIGHT SECTION (Col 8 to 12) */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-4 lg:gap-5">
                        
                        {/* 3. TALL VERTICAL BOX 3 (Prince Brainy Sports Campus) */}
                        <div className="flex-1 rounded-xl bg-white text-slate-900 border border-slate-200 shadow-md hover:shadow-xl hover:border-[#5b40cf] transition-all duration-300 flex flex-col justify-between overflow-hidden group">
                            
                            {/* Desktop/Tablet Top Big Image (Hidden on Mobile) */}
                            <div className="hidden sm:block relative h-40 sm:h-44 lg:h-48 overflow-hidden bg-slate-900 shrink-0">
                                <img 
                                    src={campuses.sports.image} 
                                    alt={campuses.sports.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                    loading="lazy"
                                    onError={(e) => { e.currentTarget.src = '/uploads/pcp_campus_building.webp'; }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />
                                
                                <span className="absolute top-2.5 left-2.5 text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-xs text-white border border-white/20 shadow-xs">
                                    {campuses.sports.badge}
                                </span>

                                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white text-xs">
                                    <div className="flex items-center gap-1.5 font-medium text-[11px]">
                                        <Trophy className="w-3.5 h-3.5 text-amber-300" />
                                        <span>Olympic Standard Grounds</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-amber-300 bg-black/50 px-2 py-0.5 rounded-lg backdrop-blur-xs">100+ Acres</span>
                                </div>
                            </div>

                            {/* Middle Details */}
                            <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <span className={`text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg ${campuses.sports.tagBg}`}>
                                            {campuses.sports.category}
                                        </span>
                                        {/* Mobile Badge */}
                                        <span className="sm:hidden text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-purple-900/80 text-amber-300 border border-purple-700/50 shadow-xs">
                                            {campuses.sports.badge}
                                        </span>
                                    </div>
                                    
                                    <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug mt-1.5 group-hover:text-[#2e0854] transition-colors">
                                        {campuses.sports.name}
                                    </h3>

                                    <p className="text-xs text-slate-600 font-normal leading-relaxed mt-1 line-clamp-2">
                                        {campuses.sports.description}
                                    </p>

                                    {/* Feature Pills */}
                                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                                        {campuses.sports.highlights.map((feat, fIdx) => (
                                            <span 
                                                key={fIdx}
                                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-purple-50 text-[11px] font-semibold text-purple-900 border border-purple-100"
                                            >
                                                <Check className="w-3 h-3 text-[#5b40cf]" />
                                                <span>{feat}</span>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Bottom Metadata & CTAs */}
                                <div className="pt-2.5 mt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                                    <div className="flex items-center gap-2 text-slate-600 text-xs">
                                        <MapPin className="w-3.5 h-3.5 text-[#5b40cf] shrink-0" />
                                        <span className="font-medium truncate max-w-[160px]">{campuses.sports.shortLocation}</span>
                                        <span className="text-slate-300">·</span>
                                        <a href={campuses.sports.phoneHref} className="font-semibold text-slate-700 hover:text-[#5b40cf]">
                                            {campuses.sports.phone}
                                        </a>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                        <a
                                            href={`https://maps.google.com/?q=${encodeURIComponent(campuses.sports.mapQuery)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
                                        >
                                            <Navigation className="w-3 h-3 text-slate-600" />
                                            <span>Map</span>
                                        </a>

                                        <a
                                            href={campuses.sports.tourUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#2e0854] hover:bg-[#5b40cf] text-white text-xs font-bold transition-colors shadow-2xs"
                                        >
                                            <Compass className="w-3 h-3 text-amber-300" />
                                            <span>360° Tour</span>
                                        </a>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* 4. HORIZONTAL BOX 4 (Piprali Road Academic Wing) */}
                        <div className="rounded-xl bg-white text-slate-900 border border-slate-200 shadow-md hover:shadow-xl hover:border-[#5b40cf] transition-all duration-300 overflow-hidden flex flex-col sm:flex-row items-stretch justify-between p-3.5 sm:p-4 relative group">
                            
                            <div className="flex-1 flex flex-col justify-between pr-0 sm:pr-3">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg ${campuses.piprali.tagBg}`}>
                                            {campuses.piprali.category}
                                        </span>
                                        <span className="text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                                            {campuses.piprali.badge}
                                        </span>
                                    </div>

                                    <h3 className="text-base font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#2e0854] transition-colors">
                                        {campuses.piprali.name}
                                    </h3>

                                    <p className="text-[11px] text-slate-600 font-normal leading-relaxed mt-0.5 line-clamp-2">
                                        {campuses.piprali.description}
                                    </p>
                                </div>

                                <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                                    <div className="flex items-center gap-1.5 text-slate-600 text-xs">
                                        <MapPin className="w-3.5 h-3.5 text-[#5b40cf] shrink-0" />
                                        <span className="font-medium truncate max-w-[140px]">{campuses.piprali.shortLocation}</span>
                                    </div>

                                    <div className="flex items-center gap-1.5 shrink-0">
                                        <a
                                            href={`https://maps.google.com/?q=${encodeURIComponent(campuses.piprali.mapQuery)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-semibold transition-colors"
                                        >
                                            <Navigation className="w-3 h-3 text-slate-600" />
                                            <span>Map</span>
                                        </a>

                                        <a
                                            href={campuses.piprali.tourUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#2e0854] hover:bg-[#5b40cf] text-white text-[11px] font-bold transition-colors shadow-xs"
                                        >
                                            <Compass className="w-3 h-3 text-amber-300" />
                                            <span>360° Tour</span>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Desktop/Tablet Small Right Thumbnail (Hidden on Mobile) */}
                            <div className="hidden sm:block relative shrink-0 overflow-hidden bg-slate-900 w-full sm:w-28 md:w-32 rounded-xl mt-2.5 sm:mt-0 min-h-[85px] sm:min-h-[100px]">
                                <img 
                                    src={campuses.piprali.image} 
                                    alt={campuses.piprali.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                    loading="lazy"
                                    onError={(e) => { e.currentTarget.src = '/uploads/pcp_campus_building.webp'; }}
                                />
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
