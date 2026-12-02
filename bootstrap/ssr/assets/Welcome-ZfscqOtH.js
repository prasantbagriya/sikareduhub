import { n as GlobalNavbar } from "./GlobalNavbar-qw3J78hM.js";
import { t as HomeFooter } from "./HomeFooter-D1PJw1_P.js";
import "./HomeNavbar-DHTI60cE.js";
import PcpAirAppSection from "./PcpAirAppSection-pSM5x4OO.js";
import PcpBlogUpdatesSection from "./PcpBlogUpdatesSection-B7fCDReP.js";
import PcpBriefSection from "./PcpBriefSection-DqQIp8ev.js";
import PcpCampusesSection from "./PcpCampusesSection-CvA7nKr1.js";
import PcpCoursesSection from "./PcpCoursesSection-CcGEfeRi.js";
import PcpFacilitiesSection from "./PcpFacilitiesSection-CwiHImoI.js";
import PcpFaqSection from "./PcpFaqSection-DbSNdUsi.js";
import PcpHeroSection from "./PcpHeroSection-Cp8tVbqe.js";
import PcpInfoHubSection from "./PcpInfoHubSection-DNtbZNoN.js";
import PcpJaipurLaunchSection from "./PcpJaipurLaunchSection-ApdqNYN3.js";
import PcpPsatTestSection from "./PcpPsatTestSection-Cc76wKWC.js";
import PcpReviewsSection from "./PcpReviewsSection-CKv3OQ6o.js";
import PcpServicesSection from "./PcpServicesSection-DqHofBw8.js";
import PcpThreeYearResultsSection from "./PcpThreeYearResultsSection-CkGDWu42.js";
import PcpVideoReviewsSection from "./PcpVideoReviewsSection-YRajBq4w.js";
import PcpWhySection from "./PcpWhySection-CQu9cxZI.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
//#region resources/js/Pages/Welcome.jsx
function Welcome(props) {
	const { reviewsData = null, global_nav = [] } = props;
	useEffect(() => {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) entry.target.classList.add("is-revealed");
			});
		}, {
			threshold: .05,
			rootMargin: "0px 0px -20px 0px"
		});
		document.querySelectorAll(".reveal-scroll").forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ jsx("div", {
		className: "relative bg-white text-slate-900 min-h-screen font-sans selection:bg-purple-800 selection:text-white overflow-x-clip",
		children: /* @__PURE__ */ jsxs("div", {
			className: "relative z-10 flex flex-col min-h-screen",
			children: [
				/* @__PURE__ */ jsx(GlobalNavbar, {
					global_nav,
					isStandalone: true
				}),
				/* @__PURE__ */ jsxs("main", {
					className: "flex-1",
					children: [
						/* @__PURE__ */ jsx(PcpHeroSection, {}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpBriefSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpThreeYearResultsSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpVideoReviewsSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpCoursesSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpWhySection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpServicesSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpFacilitiesSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpAirAppSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpCampusesSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpJaipurLaunchSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpInfoHubSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpPsatTestSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpBlogUpdatesSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpReviewsSection, { initialData: reviewsData })
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpFaqSection, {})
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "cv-auto",
					children: /* @__PURE__ */ jsx(HomeFooter, { global_nav })
				})
			]
		})
	});
}
//#endregion
export { Welcome as default };
