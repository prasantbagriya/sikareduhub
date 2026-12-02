import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import "react";
//#region resources/js/Pages/HomeComponents/PcpStatsBanner.jsx
function PcpStatsBanner() {
	return /* @__PURE__ */ jsxs("section", {
		id: "stats-banner",
		className: "relative z-20 py-4 sm:py-6 lg:py-7 bg-gradient-to-b from-[#250645] via-[#2e0854] to-[#1c0333] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]",
		children: [/* @__PURE__ */ jsx("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-full bg-purple-600/15 blur-2xl pointer-events-none" }), /* @__PURE__ */ jsx("div", {
			className: "max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
			children: /* @__PURE__ */ jsx("div", {
				className: "bg-white/10 backdrop-blur-md rounded-2xl sm:rounded-3xl lg:rounded-[36px] border border-white/15 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.35)] p-4 sm:p-6 lg:py-7 lg:px-5",
				children: /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-5 lg:gap-y-0 lg:divide-x lg:divide-white/15",
					children: [
						{
							value: "17+ Years",
							subtitle: "Continuous Academic Legacy",
							textColor: "text-white"
						},
						{
							value: "12-Hour Daily",
							subtitle: "Non-Stop Doubt Counters",
							textColor: "text-white"
						},
						{
							value: "10K+ NEET",
							subtitle: "Selections in NEET",
							textColor: "text-white"
						},
						{
							value: "5K+ JEE",
							subtitle: "Selections in JEE",
							textColor: "text-white"
						},
						{
							value: /* @__PURE__ */ jsxs(Fragment, { children: ["1,000+ MBBS &", /* @__PURE__ */ jsx("span", {
								className: "block",
								children: "IIT"
							})] }),
							subtitle: "Selections Every Year",
							textColor: "text-white"
						},
						{
							value: "₹108+ Crore",
							subtitle: "P-SAT Talent Scholarships",
							textColor: "text-amber-400"
						}
					].map((item, idx) => /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col items-center justify-center text-center px-2 sm:px-3 lg:px-3.5 py-1 transition-transform duration-200 hover:-translate-y-0.5",
						children: [/* @__PURE__ */ jsx("div", {
							className: `text-xl sm:text-2xl lg:text-[25px] xl:text-[27px] font-black tracking-tight leading-tight ${item.textColor}`,
							children: item.value
						}), /* @__PURE__ */ jsx("div", {
							className: "text-[11px] sm:text-xs lg:text-[13px] font-medium text-purple-200/90 mt-1 sm:mt-1.5 leading-snug",
							children: item.subtitle
						})]
					}, idx))
				})
			})
		})]
	});
}
//#endregion
export { PcpStatsBanner as default };
