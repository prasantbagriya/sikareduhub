import { jsx, jsxs } from "react/jsx-runtime";
import "react";
import { BarChart3, Target, Trophy, Zap } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpBriefSection.jsx
function PcpBriefSection() {
	return /* @__PURE__ */ jsxs("section", {
		id: "pcp-brief-section",
		className: "relative py-10 sm:py-12 lg:py-14 bg-gradient-to-b from-[#250645] via-[#2e0854] to-[#1c0333] text-white overflow-hidden font-sans select-none shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute top-0 right-1/4 w-[600px] h-[350px] bg-purple-600/20 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-10 w-[500px] h-[300px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", {
				className: "max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-7 space-y-6",
						children: [
							/* @__PURE__ */ jsxs("h2", {
								className: "text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-black text-white tracking-tight leading-[1.18]",
								children: [
									"PCP Sikar:",
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400",
										children: "The Best JEE & NEET Coaching"
									}),
									" ",
									"in Sikar"
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "relative pl-4 sm:pl-5 border-l-3 border-amber-400 space-y-4 text-white text-sm sm:text-[15.5px] leading-relaxed",
								children: [
									/* @__PURE__ */ jsxs("p", { children: [
										"Founded under the visionary leadership of Prince Eduhub, ",
										/* @__PURE__ */ jsx("strong", {
											className: "text-white font-extrabold",
											children: "PCP Sikar (Prince Career Pioneer)"
										}),
										" stands as Rajasthan’s undisputed leader in IIT-JEE and NEET-UG coaching. Over an illustrious ",
										/* @__PURE__ */ jsx("strong", {
											className: "text-amber-300 font-extrabold",
											children: "17+ year journey"
										}),
										", PCP has played a foundational role in elevating Sikar into India’s most trusted education hub. Combining a 100+ acre academic campus, disciplined residential hostels, and an inspiring academic culture, PCP empowers students from across the country to transform their career ambitions into reality."
									] }),
									/* @__PURE__ */ jsxs("p", { children: [
										"What makes PCP Sikar the premier coaching choice is its scientifically structured pedagogy, mentored by a permanent faculty panel of ",
										/* @__PURE__ */ jsx("strong", {
											className: "text-white font-extrabold",
											children: "senior IITians, NITians, and top medical doctors"
										}),
										". The curriculum combines line-by-line NCERT mastery with daily practice sheets (DPP) and CBT mock simulations. Setting a national benchmark, PCP runs ",
										/* @__PURE__ */ jsx("strong", {
											className: "text-amber-300 font-extrabold",
											children: "North India’s only 12-Hour Non-Stop Faculty Doubt Counters (8:00 AM to 8:00 PM)"
										}),
										", ensuring that every student resolves conceptual bottlenecks on the very same day."
									] }),
									/* @__PURE__ */ jsxs("p", { children: [
										"PCP’s disciplined training model consistently yields historic national records. PCP created history by delivering ",
										/* @__PURE__ */ jsx("strong", {
											className: "text-amber-300 font-extrabold",
											children: "NEET All India Rank 1 (AIR-1, 720/720 Perfect Score)"
										}),
										" and ",
										/* @__PURE__ */ jsx("strong", {
											className: "text-white font-extrabold",
											children: "JEE Advanced AIR-225 (Sikar coaching topper)"
										}),
										". Having successfully guided over ",
										/* @__PURE__ */ jsx("strong", {
											className: "text-white font-extrabold",
											children: "10,000+ selections in NEET"
										}),
										" and ",
										/* @__PURE__ */ jsx("strong", {
											className: "text-white font-extrabold",
											children: "5,000+ selections in JEE"
										}),
										", PCP commands the highest selection ratio in India—",
										/* @__PURE__ */ jsx("strong", {
											className: "text-amber-300 font-extrabold",
											children: "1 in every 4 students in JEE Advanced"
										}),
										" and ",
										/* @__PURE__ */ jsx("strong", {
											className: "text-amber-300 font-extrabold",
											children: "1 in every 5 in NEET-UG"
										}),
										"."
									] })
								]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "flex flex-wrap items-center gap-2 pt-1",
								children: [
									{
										icon: Trophy,
										color: "text-amber-400",
										text: "AIR-1 NEET (720/720)"
									},
									{
										icon: Zap,
										color: "text-amber-400",
										text: "12-Hr Doubt Counters"
									},
									{
										icon: Target,
										color: "text-purple-300",
										text: "10K+ NEET & 5K+ JEE"
									},
									{
										icon: BarChart3,
										color: "text-amber-300",
										text: "1:4 JEE & 1:5 NEET Ratio"
									}
								].map((badge, idx) => {
									const IconComponent = badge.icon;
									return /* @__PURE__ */ jsxs("span", {
										className: "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-white text-xs font-bold shadow-xs",
										children: [/* @__PURE__ */ jsx(IconComponent, { className: `w-3.5 h-3.5 ${badge.color} shrink-0` }), /* @__PURE__ */ jsx("span", { children: badge.text })]
									}, idx);
								})
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-5 relative z-20 flex justify-center items-center select-none pt-4 lg:pt-0",
						children: [/* @__PURE__ */ jsx("div", { className: "absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-purple-600/25 blur-3xl pointer-events-none -translate-x-2 -translate-y-2" }), /* @__PURE__ */ jsx("div", {
							className: "relative z-10 w-full max-w-[420px] sm:max-w-[440px] transform -rotate-2 hover:rotate-0 hover:scale-[1.02] transition-all duration-500 ease-out group",
							children: /* @__PURE__ */ jsx("div", {
								className: "w-full aspect-[4/3] sm:aspect-[1.12/1] rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-[0_22px_45px_-12px_rgba(0,0,0,0.6)] bg-slate-900",
								children: /* @__PURE__ */ jsx("img", {
									src: "/uploads/pcp_brainy_building.png",
									alt: "PCP Sikar Academic & Coaching Campus",
									loading: "lazy",
									decoding: "async",
									className: "w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
								})
							})
						})]
					})]
				})
			})
		]
	});
}
//#endregion
export { PcpBriefSection as default };
