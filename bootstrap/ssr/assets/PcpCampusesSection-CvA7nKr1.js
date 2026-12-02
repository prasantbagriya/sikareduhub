import { jsx, jsxs } from "react/jsx-runtime";
import "react";
import { ArrowUpRight, Building, Check, Compass, MapPin, Navigation, Phone, Trophy } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpCampusesSection.jsx
function PcpCampusesSection() {
	const campuses = {
		prime: {
			id: "prime-palwas",
			category: "Headquarters & Central Council",
			name: "Palwas Road Central Campus",
			shortLocation: "Palwas Road, Sikar (Raj.)",
			description: "100+ Acre Mega Campus housing central academic council, senior IITian & Doctor faculty wings, 12-hour continuous doubt desks, and separate AC residential hostels.",
			highlights: [
				"100+ Acre Mega Campus",
				"12-Hour Continuous Doubt Desks",
				"AC Residential Hostels"
			],
			address: "Palwas Road, Sikar, Rajasthan - 332001",
			phone: "+91 96108 92222",
			phoneHref: "tel:+919610892222",
			image: "/uploads/pcp_campus_building.webp",
			tourUrl: "https://tour.princeeduhub.com/princt34/old-campus/",
			mapQuery: "PCP+Prime+Palwas+Road+Sikar",
			badge: "HEADQUARTERS • 100+ ACRES",
			tagBg: "bg-purple-50 text-[#2e0854] border border-purple-200/80"
		},
		jaipur: {
			id: "jaipur-gopalpura",
			category: "New Flagship Jaipur Center",
			name: "Gopalpura Jaipur Center",
			shortLocation: "Gopalpura Bypass, Jaipur",
			description: "Metro-connected classroom hub bringing Sikar’s proven AIR-1 classroom system directly to Jaipur’s prime education corridor.",
			highlights: [
				"Metro Connected",
				"AIR-1 Classroom System",
				"Target Dropper Batches"
			],
			address: "Balaji Tower, Gopalpura Bypass, Jaipur",
			phone: "+91 96105 72222",
			phoneHref: "tel:+919610572222",
			image: "/uploads/pcp/PCPjaipur.webp",
			tourUrl: "https://tour.princeeduhub.com/princt34/old-campus/",
			mapQuery: "Balaji+Tower+Gopalpura+Bypass+Jaipur",
			badge: "FLAGSHIP JAIPUR",
			tagBg: "bg-purple-50 text-[#2e0854] border border-purple-200/80"
		},
		sports: {
			id: "eco-sports",
			category: "Sports & Residential Campus",
			name: "Prince Brainy Sports Campus",
			shortLocation: "Prince Bypass, Sikar (Raj.)",
			description: "Distraction-free 100+ acre green perimeter campus with Olympic standard sports grounds, cricket pitches, and Pre-Foundation wing.",
			highlights: [
				"Olympic Sports Grounds",
				"100+ Acre Green Perimeter",
				"Pre-Foundation Wing",
				"Hostel Mess"
			],
			address: "Prince Bypass, Jaipur-Bikaner Highway, Sikar",
			phone: "+91 96106 02222",
			phoneHref: "tel:+919610602222",
			image: "/uploads/pcp_brainy_building.webp",
			tourUrl: "https://tour.princeeduhub.com/princt34/old-campus/",
			mapQuery: "Prince+Eduhub+Bypass+Sikar",
			badge: "OLYMPIC SPORTS CAMPUS",
			tagBg: "bg-purple-50 text-[#2e0854] border border-purple-200/80"
		},
		piprali: {
			id: "piprali-road",
			category: "Academic Coaching Hub",
			name: "Piprali Road Academic Wing",
			shortLocation: "Piprali Road, Sikar (Raj.)",
			description: "Heart of Sikar coaching landmark with dedicated day-scholar batches, senior doubt counters, and advanced NTA CBT computer testing labs.",
			highlights: ["Advanced CBT Labs", "Day-Scholar Batches"],
			address: "Elenza Heights, Piprali Road, Sikar",
			phone: "+91 96105 32222",
			phoneHref: "tel:+919610532222",
			image: "/uploads/pcp/pcp_classroom_smart_board.png",
			tourUrl: "https://tour.princeeduhub.com/princt34/old-campus/",
			mapQuery: "Elenza+Heights+Piprali+Road+Sikar",
			badge: "COACHING HUB SIKAR",
			tagBg: "bg-purple-50 text-[#2e0854] border border-purple-200/80"
		}
	};
	return /* @__PURE__ */ jsxs("section", {
		id: "campuses",
		className: "py-10 sm:py-14 lg:py-16 bg-gradient-to-b from-[#250645] via-[#2e0854] to-[#1c0333] text-white select-none overflow-hidden relative shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute top-0 right-1/4 w-[600px] h-[350px] bg-purple-600/20 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-10 w-[500px] h-[300px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", {
				className: "max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-7 flex flex-col justify-between gap-4 lg:gap-5",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-12 gap-4 lg:gap-5 items-stretch flex-1",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "sm:col-span-7 flex flex-col justify-between p-2 sm:p-3",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h2", {
									className: "text-2xl sm:text-3xl lg:text-[34px] font-black text-white tracking-tight leading-[1.18]",
									children: [
										"Four World-Class Campuses in",
										" ",
										/* @__PURE__ */ jsx("span", {
											className: "text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400",
											children: "Sikar & Jaipur"
										})
									]
								}), /* @__PURE__ */ jsxs("p", {
									className: "text-xs sm:text-sm text-purple-100/90 font-normal leading-relaxed mt-2",
									children: [
										"Spanning ",
										/* @__PURE__ */ jsx("span", {
											className: "font-bold text-amber-300",
											children: "100+ acres"
										}),
										" across Sikar and Jaipur, purpose-built with ",
										/* @__PURE__ */ jsx("span", {
											className: "font-bold text-white",
											children: "12-hour continuous faculty doubt desks"
										}),
										", smart AC classrooms, and residential hostels."
									]
								})] }), /* @__PURE__ */ jsxs("div", {
									className: "pt-3 mt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2 text-xs font-semibold text-purple-200",
										children: [/* @__PURE__ */ jsx(Building, { className: "w-3.5 h-3.5 text-amber-300 shrink-0" }), /* @__PURE__ */ jsx("span", { children: "100+ Acres Combined Campus Area" })]
									}), /* @__PURE__ */ jsxs("a", {
										href: "/contact",
										className: "inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all shadow-sm",
										children: [/* @__PURE__ */ jsx("span", { children: "Plan Visit" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" })]
									})]
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "sm:col-span-5 rounded-xl bg-white text-slate-900 border border-slate-200 shadow-md hover:shadow-xl hover:border-[#5b40cf] transition-all duration-300 flex flex-col justify-between overflow-hidden group",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "hidden sm:block relative h-32 sm:h-36 overflow-hidden bg-slate-900 shrink-0",
									children: [
										/* @__PURE__ */ jsx("img", {
											src: campuses.jaipur.image,
											alt: campuses.jaipur.name,
											className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out",
											loading: "lazy",
											onError: (e) => {
												e.currentTarget.src = "/uploads/pcp_campus_building.webp";
											}
										}),
										/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" }),
										/* @__PURE__ */ jsx("span", {
											className: "absolute top-2 left-2 text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-xs text-white border border-white/20 shadow-xs",
											children: campuses.jaipur.badge
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "p-3.5 sm:p-4 flex-1 flex flex-col justify-between",
									children: [/* @__PURE__ */ jsxs("div", { children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ jsx("span", {
												className: `text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg ${campuses.jaipur.tagBg}`,
												children: campuses.jaipur.category
											}), /* @__PURE__ */ jsx("span", {
												className: "sm:hidden text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-purple-900/80 text-amber-300 border border-purple-700/50 shadow-xs",
												children: campuses.jaipur.badge
											})]
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "text-base font-bold text-slate-900 tracking-tight leading-snug mt-1.5 group-hover:text-[#2e0854] transition-colors",
											children: campuses.jaipur.name
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-[11px] text-slate-600 font-normal leading-relaxed mt-1 line-clamp-2",
											children: campuses.jaipur.description
										})
									] }), /* @__PURE__ */ jsxs("div", {
										className: "pt-2.5 mt-2.5 border-t border-slate-100 flex items-center justify-between gap-1.5 text-xs",
										children: [
											/* @__PURE__ */ jsxs("a", {
												href: `https://maps.google.com/?q=${encodeURIComponent(campuses.jaipur.mapQuery)}`,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold transition-colors text-[11px]",
												children: [/* @__PURE__ */ jsx(Navigation, { className: "w-3 h-3 text-[#5b40cf]" }), /* @__PURE__ */ jsx("span", { children: "Map" })]
											}),
											/* @__PURE__ */ jsxs("a", {
												href: campuses.jaipur.tourUrl,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#2e0854] hover:bg-[#5b40cf] text-white font-bold transition-colors text-[11px] shadow-xs",
												children: [/* @__PURE__ */ jsx(Compass, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ jsx("span", { children: "360° Tour" })]
											}),
											/* @__PURE__ */ jsx("a", {
												href: campuses.jaipur.phoneHref,
												className: "inline-flex items-center justify-center w-6 h-6 rounded-xl bg-purple-50 text-[#5b40cf] hover:bg-[#2e0854] hover:text-white transition-colors",
												title: campuses.jaipur.phone,
												children: /* @__PURE__ */ jsx(Phone, { className: "w-3 h-3" })
											})
										]
									})]
								})]
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "rounded-xl bg-white text-slate-900 border border-slate-200 shadow-md hover:shadow-xl hover:border-[#5b40cf] transition-all duration-300 overflow-hidden flex flex-col sm:flex-row items-stretch justify-between relative group",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex-1 p-3.5 sm:p-5 flex flex-col justify-between",
								children: [/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex flex-wrap items-center gap-2 mb-1.5",
										children: [/* @__PURE__ */ jsx("span", {
											className: `text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg ${campuses.prime.tagBg}`,
											children: campuses.prime.category
										}), /* @__PURE__ */ jsx("span", {
											className: "text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200",
											children: campuses.prime.badge
										})]
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "text-base sm:text-lg lg:text-xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#2e0854] transition-colors",
										children: campuses.prime.name
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-xs text-slate-600 font-normal leading-relaxed mt-1 line-clamp-2",
										children: campuses.prime.description
									}),
									/* @__PURE__ */ jsx("div", {
										className: "mt-2.5 flex flex-wrap gap-1.5",
										children: campuses.prime.highlights.map((feat, fIdx) => /* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-purple-50 text-[11px] font-semibold text-purple-900 border border-purple-100",
											children: [/* @__PURE__ */ jsx(Check, { className: "w-3 h-3 text-[#5b40cf]" }), /* @__PURE__ */ jsx("span", { children: feat })]
										}, fIdx))
									})
								] }), /* @__PURE__ */ jsxs("div", {
									className: "pt-2.5 mt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-slate-600 text-xs",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-1",
											children: [/* @__PURE__ */ jsx(MapPin, { className: "w-3.5 h-3.5 text-[#5b40cf] shrink-0" }), /* @__PURE__ */ jsx("span", {
												className: "truncate max-w-[170px] sm:max-w-[210px]",
												children: campuses.prime.address
											})]
										}), /* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-1 font-semibold text-slate-700",
											children: [/* @__PURE__ */ jsx(Phone, { className: "w-3.5 h-3.5 text-[#5b40cf] shrink-0" }), /* @__PURE__ */ jsx("a", {
												href: campuses.prime.phoneHref,
												className: "hover:text-[#5b40cf]",
												children: campuses.prime.phone
											})]
										})]
									}), /* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [/* @__PURE__ */ jsxs("a", {
											href: `https://maps.google.com/?q=${encodeURIComponent(campuses.prime.mapQuery)}`,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors",
											children: [/* @__PURE__ */ jsx(Navigation, { className: "w-3 h-3 text-slate-600" }), /* @__PURE__ */ jsx("span", { children: "Directions" })]
										}), /* @__PURE__ */ jsxs("a", {
											href: campuses.prime.tourUrl,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#2e0854] hover:bg-[#5b40cf] text-white text-xs font-bold transition-colors shadow-2xs",
											children: [/* @__PURE__ */ jsx(Compass, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ jsx("span", { children: "360° Tour" })]
										})]
									})]
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "hidden sm:block relative shrink-0 overflow-hidden bg-slate-900 w-full sm:w-52 md:w-56 min-h-[140px] sm:min-h-[170px]",
								children: [/* @__PURE__ */ jsx("img", {
									src: campuses.prime.image,
									alt: campuses.prime.name,
									className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out",
									loading: "lazy",
									onError: (e) => {
										e.currentTarget.src = "/uploads/pcp_campus_building.webp";
									}
								}), /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-l from-slate-950/30 via-transparent to-transparent pointer-events-none" })]
							})]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-5 flex flex-col justify-between gap-4 lg:gap-5",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex-1 rounded-xl bg-white text-slate-900 border border-slate-200 shadow-md hover:shadow-xl hover:border-[#5b40cf] transition-all duration-300 flex flex-col justify-between overflow-hidden group",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "hidden sm:block relative h-40 sm:h-44 lg:h-48 overflow-hidden bg-slate-900 shrink-0",
								children: [
									/* @__PURE__ */ jsx("img", {
										src: campuses.sports.image,
										alt: campuses.sports.name,
										className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out",
										loading: "lazy",
										onError: (e) => {
											e.currentTarget.src = "/uploads/pcp_campus_building.webp";
										}
									}),
									/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" }),
									/* @__PURE__ */ jsx("span", {
										className: "absolute top-2.5 left-2.5 text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-black/60 backdrop-blur-xs text-white border border-white/20 shadow-xs",
										children: campuses.sports.badge
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-white text-xs",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-1.5 font-medium text-[11px]",
											children: [/* @__PURE__ */ jsx(Trophy, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ jsx("span", { children: "Olympic Standard Grounds" })]
										}), /* @__PURE__ */ jsx("span", {
											className: "text-[10px] font-bold text-amber-300 bg-black/50 px-2 py-0.5 rounded-lg backdrop-blur-xs",
											children: "100+ Acres"
										})]
									})
								]
							}), /* @__PURE__ */ jsxs("div", {
								className: "p-3.5 sm:p-5 flex-1 flex flex-col justify-between",
								children: [/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ jsx("span", {
											className: `text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg ${campuses.sports.tagBg}`,
											children: campuses.sports.category
										}), /* @__PURE__ */ jsx("span", {
											className: "sm:hidden text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-purple-900/80 text-amber-300 border border-purple-700/50 shadow-xs",
											children: campuses.sports.badge
										})]
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug mt-1.5 group-hover:text-[#2e0854] transition-colors",
										children: campuses.sports.name
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-xs text-slate-600 font-normal leading-relaxed mt-1 line-clamp-2",
										children: campuses.sports.description
									}),
									/* @__PURE__ */ jsx("div", {
										className: "mt-2.5 flex flex-wrap gap-1.5",
										children: campuses.sports.highlights.map((feat, fIdx) => /* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-purple-50 text-[11px] font-semibold text-purple-900 border border-purple-100",
											children: [/* @__PURE__ */ jsx(Check, { className: "w-3 h-3 text-[#5b40cf]" }), /* @__PURE__ */ jsx("span", { children: feat })]
										}, fIdx))
									})
								] }), /* @__PURE__ */ jsxs("div", {
									className: "pt-2.5 mt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2 text-slate-600 text-xs",
										children: [
											/* @__PURE__ */ jsx(MapPin, { className: "w-3.5 h-3.5 text-[#5b40cf] shrink-0" }),
											/* @__PURE__ */ jsx("span", {
												className: "font-medium truncate max-w-[160px]",
												children: campuses.sports.shortLocation
											}),
											/* @__PURE__ */ jsx("span", {
												className: "text-slate-300",
												children: "·"
											}),
											/* @__PURE__ */ jsx("a", {
												href: campuses.sports.phoneHref,
												className: "font-semibold text-slate-700 hover:text-[#5b40cf]",
												children: campuses.sports.phone
											})
										]
									}), /* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2 shrink-0",
										children: [/* @__PURE__ */ jsxs("a", {
											href: `https://maps.google.com/?q=${encodeURIComponent(campuses.sports.mapQuery)}`,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors",
											children: [/* @__PURE__ */ jsx(Navigation, { className: "w-3 h-3 text-slate-600" }), /* @__PURE__ */ jsx("span", { children: "Map" })]
										}), /* @__PURE__ */ jsxs("a", {
											href: campuses.sports.tourUrl,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#2e0854] hover:bg-[#5b40cf] text-white text-xs font-bold transition-colors shadow-2xs",
											children: [/* @__PURE__ */ jsx(Compass, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ jsx("span", { children: "360° Tour" })]
										})]
									})]
								})]
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "rounded-xl bg-white text-slate-900 border border-slate-200 shadow-md hover:shadow-xl hover:border-[#5b40cf] transition-all duration-300 overflow-hidden flex flex-col sm:flex-row items-stretch justify-between p-3.5 sm:p-4 relative group",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex-1 flex flex-col justify-between pr-0 sm:pr-3",
								children: [/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2 mb-1",
										children: [/* @__PURE__ */ jsx("span", {
											className: `text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg ${campuses.piprali.tagBg}`,
											children: campuses.piprali.category
										}), /* @__PURE__ */ jsx("span", {
											className: "text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200",
											children: campuses.piprali.badge
										})]
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "text-base font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#2e0854] transition-colors",
										children: campuses.piprali.name
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-[11px] text-slate-600 font-normal leading-relaxed mt-0.5 line-clamp-2",
										children: campuses.piprali.description
									})
								] }), /* @__PURE__ */ jsxs("div", {
									className: "pt-2 mt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-1.5 text-slate-600 text-xs",
										children: [/* @__PURE__ */ jsx(MapPin, { className: "w-3.5 h-3.5 text-[#5b40cf] shrink-0" }), /* @__PURE__ */ jsx("span", {
											className: "font-medium truncate max-w-[140px]",
											children: campuses.piprali.shortLocation
										})]
									}), /* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: [/* @__PURE__ */ jsxs("a", {
											href: `https://maps.google.com/?q=${encodeURIComponent(campuses.piprali.mapQuery)}`,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-semibold transition-colors",
											children: [/* @__PURE__ */ jsx(Navigation, { className: "w-3 h-3 text-slate-600" }), /* @__PURE__ */ jsx("span", { children: "Map" })]
										}), /* @__PURE__ */ jsxs("a", {
											href: campuses.piprali.tourUrl,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#2e0854] hover:bg-[#5b40cf] text-white text-[11px] font-bold transition-colors shadow-xs",
											children: [/* @__PURE__ */ jsx(Compass, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ jsx("span", { children: "360° Tour" })]
										})]
									})]
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "hidden sm:block relative shrink-0 overflow-hidden bg-slate-900 w-full sm:w-28 md:w-32 rounded-xl mt-2.5 sm:mt-0 min-h-[85px] sm:min-h-[100px]",
								children: /* @__PURE__ */ jsx("img", {
									src: campuses.piprali.image,
									alt: campuses.piprali.name,
									className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out",
									loading: "lazy",
									onError: (e) => {
										e.currentTarget.src = "/uploads/pcp_campus_building.webp";
									}
								})
							})]
						})]
					})]
				})
			})
		]
	});
}
//#endregion
export { PcpCampusesSection as default };
