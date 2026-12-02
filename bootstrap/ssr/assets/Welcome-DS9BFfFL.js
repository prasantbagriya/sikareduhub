import { n as GlobalNavbar } from "./GlobalNavbar-DUc1tfNU.js";
import BlogSection from "./BlogSection-CFlN-lyj.js";
import CategorySection from "./CategorySection-B8PaDzPv.js";
import CommunityFeedSection from "./CommunityFeedSection-CtPs81GO.js";
import EditorialFeed from "./EditorialFeed-BLcB1iQ7.js";
import FAQSection from "./FAQSection-ChnPFbII.js";
import HeroMagazine from "./HeroMagazine-CQBbtP1F.js";
import BlogFooter from "./HomeFooter-Bit0Srpw.js";
import HomeHeroSlider from "./HomeHeroSlider-D60QViET.js";
import "./HomeNavbar-DJUVpPq4.js";
import InstitutesSection from "./InstitutesSection-BzPRYwER.js";
import SeoContent from "./SeoContent-B-FJr4ML.js";
import StoriesSection from "./StoriesSection-BgPJ2ngw.js";
import TrustMarquee from "./TrustMarquee-CfkZIMCI.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
//#region resources/js/Pages/Welcome.jsx
function Welcome(props) {
	const { morePosts = [], featuredPosts = [], recentPosts = [], trendingPosts = [], categories = [], publishedStories = [], sliders = [], featuredBusinesses = [], feedPosts = [], topCommunities = [], global_nav = [] } = props;
	const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
	const formatDate = (dateStr) => {
		if (!dateStr) return "";
		try {
			return new Date(dateStr).toLocaleDateString("en-IN", {
				year: "numeric",
				month: "short",
				day: "numeric"
			});
		} catch {
			return "";
		}
	};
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
		className: "relative bg-white dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 min-h-screen font-sans selection:bg-blue-600 selection:text-white overflow-x-clip",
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
						sliders && sliders.length > 0 && /* @__PURE__ */ jsx(HomeHeroSlider, {
							sliders,
							basePath
						}),
						/* @__PURE__ */ jsx(HeroMagazine, {
							posts: featuredPosts.length > 0 ? featuredPosts : morePosts,
							basePath,
							formatDate
						}),
						/* @__PURE__ */ jsx(TrustMarquee, { categories }),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(CategorySection, {
								categories,
								basePath
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(InstitutesSection, {
								featuredBusinesses,
								basePath
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(EditorialFeed, {
								posts: recentPosts.length > 0 ? recentPosts : morePosts,
								categories,
								trendingPosts,
								basePath,
								formatDate
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(BlogSection, {
								morePosts,
								basePath,
								formatDate
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(CommunityFeedSection, {
								basePath,
								feedPosts,
								topCommunities
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(StoriesSection, {
								stories: publishedStories,
								basePath
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(FAQSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(SeoContent, { basePath })
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "cv-auto",
					children: /* @__PURE__ */ jsx(BlogFooter, { global_nav })
				})
			]
		})
	});
}
//#endregion
export { Welcome as default };
