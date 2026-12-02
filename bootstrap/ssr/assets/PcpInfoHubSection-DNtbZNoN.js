import { Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import "react";
import { ArrowRight, ArrowUpRight, Calculator, FlaskConical, Microscope, Trophy } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpInfoHubSection.jsx
var EXAMS = [
	{
		id: "neet",
		category: "Medical",
		title: "NEET-UG Medical",
		subtitle: "Targeted MBBS & BDS prep with complete NCERT mastery and weekly OMR tests.",
		icon: Microscope,
		iconBg: "bg-purple-50 text-[#2e0854] border-purple-200/80",
		tagBg: "bg-purple-50 text-[#2e0854] border-purple-200/80",
		btnBg: "bg-[#2e0854] hover:bg-[#5b40cf] text-white",
		ctaLink: "/courses"
	},
	{
		id: "jee_main",
		category: "Engineering",
		title: "JEE Main (NITs)",
		subtitle: "Comprehensive prep for premier NITs with high-frequency CBT computer lab simulations.",
		icon: Calculator,
		iconBg: "bg-purple-50 text-[#5b40cf] border-purple-200/80",
		tagBg: "bg-purple-50 text-[#5b40cf] border-purple-200/80",
		btnBg: "bg-[#2e0854] hover:bg-[#5b40cf] text-white",
		ctaLink: "/courses"
	},
	{
		id: "jee_adv",
		category: "Elite IITs",
		title: "JEE Advanced",
		subtitle: "Specialized Super-50 batch mentored directly by senior IITian faculty for top 500 ranks.",
		icon: FlaskConical,
		iconBg: "bg-purple-50 text-[#5b40cf] border-purple-200/80",
		tagBg: "bg-purple-50 text-[#5b40cf] border-purple-200/80",
		btnBg: "bg-[#2e0854] hover:bg-[#5b40cf] text-white",
		ctaLink: "/courses"
	},
	{
		id: "foundation",
		category: "Foundation",
		title: "Pre-Foundation",
		subtitle: "Classes 5th to 10th foundation for IJSO, NTSE, PRMO, and early STEM competitive excellence.",
		icon: Trophy,
		iconBg: "bg-amber-50 text-amber-800 border-amber-200/80",
		tagBg: "bg-amber-50 text-amber-800 border-amber-200/80",
		btnBg: "bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold",
		ctaLink: "/courses"
	}
];
function PcpInfoHubSection() {
	return /* @__PURE__ */ jsxs("section", {
		id: "info-hub",
		className: "py-10 sm:py-12 lg:py-14 bg-gradient-to-br from-[#1f043b] via-[#2e0854] to-[#150228] text-white select-none overflow-visible relative",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute top-0 right-1/4 w-[500px] h-[300px] bg-purple-500/15 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-10 w-[400px] h-[250px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", {
				className: "max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-4 flex flex-col justify-between space-y-4",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "space-y-2.5",
								children: [/* @__PURE__ */ jsxs("h2", {
									className: "text-2xl sm:text-3xl lg:text-[32px] font-black text-white tracking-tight leading-[1.18]",
									children: [
										"Everything You Need to Know About",
										" ",
										/* @__PURE__ */ jsx("span", {
											className: "text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-400",
											children: "JEE & NEET"
										})
									]
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs sm:text-sm text-purple-100/90 font-normal leading-relaxed",
									children: "A single-glance blueprint of India’s competitive exams: total clarity, strategic preparation, and PCP’s proven selection tracks."
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "space-y-2 text-xs font-semibold text-white/90",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ jsx("div", {
											className: "w-6 h-6 rounded-md bg-white/10 text-amber-300 flex items-center justify-center shrink-0 border border-white/15",
											children: /* @__PURE__ */ jsx(Microscope, { className: "w-3.5 h-3.5" })
										}), /* @__PURE__ */ jsx("span", { children: "NEET-UG: Medical Entrance • 1,00,000+ MBBS Seats" })]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ jsx("div", {
											className: "w-6 h-6 rounded-md bg-white/10 text-amber-300 flex items-center justify-center shrink-0 border border-white/15",
											children: /* @__PURE__ */ jsx(Calculator, { className: "w-3.5 h-3.5" })
										}), /* @__PURE__ */ jsx("span", { children: "JEE Main: Engineering Entrance • Exact CBT Simulation" })]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ jsx("div", {
											className: "w-6 h-6 rounded-md bg-white/10 text-amber-300 flex items-center justify-center shrink-0 border border-white/15",
											children: /* @__PURE__ */ jsx(FlaskConical, { className: "w-3.5 h-3.5" })
										}), /* @__PURE__ */ jsx("span", { children: "JEE Advanced: Premier IITs • Super-50 Dedicated Batch" })]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ jsx("div", {
											className: "w-6 h-6 rounded-md bg-white/10 text-amber-300 flex items-center justify-center shrink-0 border border-white/15",
											children: /* @__PURE__ */ jsx(Trophy, { className: "w-3.5 h-3.5" })
										}), /* @__PURE__ */ jsx("span", { children: "Pre-Foundation: Classes 5th-10th Olympiad & Scholarships" })]
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-3.5 flex items-center justify-between gap-2 shadow-inner",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "block text-[10px] font-bold uppercase tracking-wider text-purple-200",
									children: "Need Academic Guidance?"
								}), /* @__PURE__ */ jsx("a", {
									href: "tel:+919610892222",
									className: "text-xs sm:text-sm font-black text-amber-300 hover:text-white transition-colors",
									children: "+91 96108 92222"
								})] }), /* @__PURE__ */ jsxs(Link, {
									href: "/courses",
									className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-all shadow-xs shrink-0",
									children: [/* @__PURE__ */ jsx("span", { children: "Explore Batches" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" })]
								})]
							})
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "lg:col-span-8 grid grid-cols-2 gap-2.5 sm:gap-4 items-stretch",
						children: EXAMS.map((exam) => {
							const IconComponent = exam.icon;
							return /* @__PURE__ */ jsxs("div", {
								className: "bg-white text-slate-900 rounded-xl sm:rounded-2xl p-2.5 sm:p-5 border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-0.5",
								children: [/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-center justify-between gap-1 mb-1.5 sm:mb-3",
										children: [/* @__PURE__ */ jsx("div", {
											className: `w-7 h-7 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${exam.iconBg}`,
											children: /* @__PURE__ */ jsx(IconComponent, { className: "w-3.5 h-3.5 sm:w-5 sm:h-5" })
										}), /* @__PURE__ */ jsx("span", {
											className: `text-[9px] sm:text-[11px] font-bold uppercase tracking-wider px-1.5 sm:px-2.5 py-0.5 rounded-lg border ${exam.tagBg}`,
											children: exam.category
										})]
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "text-xs sm:text-lg font-black text-slate-900 group-hover:text-[#2e0854] transition-colors leading-tight line-clamp-1",
										children: exam.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-[10px] sm:text-xs text-slate-600 font-normal leading-snug sm:leading-relaxed mt-1 sm:mt-1.5 line-clamp-2",
										children: exam.subtitle
									})
								] }), /* @__PURE__ */ jsxs("div", {
									className: "pt-2 sm:pt-3 mt-2 sm:mt-3 border-t border-slate-100 flex items-center justify-between gap-1",
									children: [/* @__PURE__ */ jsx("span", {
										className: "text-[9px] sm:text-xs font-semibold text-slate-600 truncate",
										children: "Session 2026-27"
									}), /* @__PURE__ */ jsxs(Link, {
										href: exam.ctaLink,
										className: `inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg font-bold text-[10px] sm:text-xs transition-all shadow-2xs shrink-0 ${exam.btnBg}`,
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "hidden sm:inline",
												children: "View Batches"
											}),
											/* @__PURE__ */ jsx("span", {
												className: "sm:hidden",
												children: "Batches"
											}),
											/* @__PURE__ */ jsx(ArrowRight, { className: "w-3 h-3 group-hover:translate-x-0.5 transition-transform" })
										]
									})]
								})]
							}, exam.id);
						})
					})]
				})
			})
		]
	});
}
//#endregion
export { PcpInfoHubSection as default };
