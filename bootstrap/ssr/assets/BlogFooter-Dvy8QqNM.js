import { a as Twitter, i as Pinterest, n as Instagram, o as Youtube, r as Linkedin, t as Facebook } from "./BrandIcons-BcIwzAGg.js";
import { usePage } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
//#region resources/js/NextComponents/BlogFooter.tsx
function BlogFooter({ global_nav: passedNav }) {
	const pathname = typeof window !== "undefined" ? window.location.pathname : "";
	const [email, setEmail] = useState("");
	const inertiaPage = usePage();
	let global_nav = passedNav || inertiaPage.props.global_nav || [];
	if (pathname?.startsWith("/blog/admin")) return null;
	const getLinkHref = (page) => {
		if (!page) return "#";
		if (page.startsWith("http://") || page.startsWith("https://")) return page;
		if (page.startsWith("/")) return page;
		const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
		if (page === "landing") return basePath + "/";
		return basePath + "/" + page;
	};
	global_nav && global_nav.length > 0 && global_nav.filter((n) => n.show_in_footer).map((n) => ({
		label: n.name,
		page: n.url
	}));
	return /* @__PURE__ */ jsxs("footer", {
		className: "relative bg-[#051124] text-slate-300 pt-10 pb-10 overflow-hidden w-full border-t border-slate-800",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#082755] via-[#f2650b] to-[#082755]" }),
			/* @__PURE__ */ jsx("div", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#f2650b]/10 blur-[100px] rounded-full pointer-events-none" }),
			/* @__PURE__ */ jsxs("div", {
				className: "w-full max-w-[1600px] mx-auto relative z-10 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-y-10 gap-x-6 lg:gap-12 mb-16",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "col-span-2 md:col-span-2 lg:col-span-2 space-y-8",
							children: [
								/* @__PURE__ */ jsxs("a", {
									href: getLinkHref("landing"),
									className: "flex items-center space-x-3 group cursor-pointer no-underline",
									children: [/* @__PURE__ */ jsx("div", {
										className: "h-12 bg-white/95 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform overflow-hidden px-2.5 py-1",
										children: /* @__PURE__ */ jsx("img", {
											loading: "lazy",
											decoding: "async",
											fetchPriority: "low",
											src: (typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "") + "/uploads/2026/07/Logo_sikareducationhub.png",
											alt: "Sikar Education Hub Logo",
											className: "h-9 w-auto object-contain"
										})
									}), /* @__PURE__ */ jsx("span", {
										className: "text-3xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300",
										children: "Sikar Education Hub"
									})]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-slate-300 text-sm leading-relaxed max-w-sm",
									children: "Your trusted educational information platform helping students, parents, and educators discover top schools, colleges, and coaching institutes in Sikar, Rajasthan."
								}),
								/* @__PURE__ */ jsx("div", {
									className: "flex flex-wrap gap-2.5 sm:gap-3",
									children: [
										{
											Icon: Facebook,
											url: "https://www.facebook.com/sikareducationhub"
										},
										{
											Icon: Twitter,
											url: "https://x.com/sikareducationhub"
										},
										{
											Icon: Instagram,
											url: "https://www.instagram.com/sikareducationhub"
										},
										{
											Icon: Youtube,
											url: "https://www.youtube.com/@sikareducationhub"
										},
										{
											Icon: Linkedin,
											url: "https://www.linkedin.com/company/sikareducationhub"
										},
										{
											Icon: Pinterest,
											url: "https://pin.it/3kdqaG0KN"
										}
									].map(({ Icon, url }, i) => /* @__PURE__ */ jsx("a", {
										href: url,
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": `Visit our ${url.split(".")[1] || "social"} page`,
										className: "w-10 h-10 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#f2650b] hover:border-[#f2650b] transition-all duration-300 shadow-sm hover:shadow-orange-500/20 hover:-translate-y-1",
										children: /* @__PURE__ */ jsx(Icon, { className: "w-4 h-4" })
									}, i))
								})
							]
						}),
						[
							{
								title: "Top Coaching Categories",
								links: [
									{
										label: "JEE Coachings",
										page: "category/jee-coachings"
									},
									{
										label: "NEET UG Preparation",
										page: "category/neet-ug"
									},
									{
										label: "Pre-Medical Test",
										page: "category/pre-medical-test-coaching"
									},
									{
										label: "Defence Coaching",
										page: "category/defence-coaching"
									}
								]
							},
							{
								title: "Schools & Colleges",
								links: [
									{
										label: "CBSE Schools",
										page: "category/cbse-schools"
									},
									{
										label: "RBSE Sikar",
										page: "category/rbse-sikar"
									},
									{
										label: "English Medium Schools",
										page: "category/english-medium-schools"
									},
									{
										label: "Colleges in Sikar",
										page: "category/colleges"
									}
								]
							},
							{
								title: "Explore",
								links: [
									{
										label: "Home",
										page: "landing"
									},
									{
										label: "Hospitals & Healthcare",
										page: "category/hospitals"
									},
									{
										label: "Education News",
										page: "category/news"
									},
									{
										label: "About Sikar Education Hub",
										page: "about"
									},
									{
										label: "Contact Us",
										page: "contact"
									}
								]
							},
							{
								title: "Legal & Policies",
								links: [
									{
										label: "Privacy Policy",
										page: "privacy"
									},
									{
										label: "Editorial Policy",
										page: "editorial-policy"
									},
									{
										label: "Fact-Checking",
										page: "fact-checking-policy"
									},
									{
										label: "Terms of Service",
										page: "terms"
									}
								]
							}
						].map((section) => {
							return /* @__PURE__ */ jsxs("div", {
								className: "col-span-1 md:col-span-1 lg:col-span-1",
								children: [/* @__PURE__ */ jsxs("h3", {
									className: "text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2",
									children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-[#f2650b] inline-block" }), section.title]
								}), /* @__PURE__ */ jsx("ul", {
									className: "space-y-4 m-0 p-0",
									style: { listStyle: "none" },
									children: section.links.map((link) => {
										return /* @__PURE__ */ jsx("li", {
											className: "m-0 p-0 flex",
											children: /* @__PURE__ */ jsxs("a", {
												href: getLinkHref(link.page),
												className: "text-sm text-slate-200 hover:text-white hover:translate-x-2 transition-all duration-300 text-left bg-transparent border-none p-0 cursor-pointer flex items-center group outline-none focus:outline-none ring-0 no-underline",
												children: [/* @__PURE__ */ jsx("span", {
													className: "opacity-0 group-hover:opacity-100 text-[#f2650b] mr-2 transition-opacity",
													children: "›"
												}), link.label]
											})
										}, link.label);
									})
								})]
							}, section.title);
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "col-span-2 md:col-span-2 lg:col-span-1",
							children: [/* @__PURE__ */ jsxs("h3", {
								className: "text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-[#f2650b] inline-block" }), "Stay Updated"]
							}), /* @__PURE__ */ jsxs("div", {
								className: "space-y-4",
								children: [/* @__PURE__ */ jsx("p", {
									className: "text-sm text-slate-300 leading-relaxed m-0",
									children: "Get the latest educational updates and coaching news delivered to your inbox."
								}), /* @__PURE__ */ jsx("form", {
									className: "relative group m-0 mt-4",
									onSubmit: async (e) => {
										e.preventDefault();
										if (!email) return;
										try {
											if ((await fetch("/api/inquiries/collect", {
												method: "POST",
												headers: { "Content-Type": "application/json" },
												body: JSON.stringify({
													email,
													source: "footer_newsletter",
													type: "newsletter"
												})
											})).ok) {
												alert("Successfully joined our newsletter!");
												setEmail("");
											}
										} catch (err) {
											console.error(err);
										}
									},
									children: /* @__PURE__ */ jsxs("div", {
										className: "flex items-center bg-slate-800/70 border border-slate-700 rounded-xl p-1.5 focus-within:border-[#f2650b] focus-within:ring-1 focus-within:ring-[#f2650b] transition-all",
										children: [/* @__PURE__ */ jsx("input", {
											type: "email",
											"aria-label": "Email address for newsletter",
											placeholder: "Enter your email",
											className: "flex-1 bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-sm text-white px-3 py-2 placeholder:text-slate-500 w-full",
											value: email,
											onChange: (e) => setEmail(e.target.value)
										}), /* @__PURE__ */ jsx("button", {
											className: "bg-gradient-to-r from-[#f2650b] to-[#ea580c] hover:from-[#ea580c] hover:to-[#c2410c] text-white px-5 py-2 rounded-lg font-bold text-sm transition-all border-none cursor-pointer shadow-md hover:shadow-orange-600/30 outline-none focus:outline-none ring-0 shrink-0",
											type: "submit",
											children: "Join"
										})]
									})
								})]
							})]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6",
					children: [/* @__PURE__ */ jsxs("p", {
						className: "text-sm text-slate-200 font-medium m-0",
						children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" Sikar Education Hub. All rights reserved."
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "flex items-center gap-6",
						children: /* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2 text-sm text-slate-100 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700",
							children: [/* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" }), "All Systems Normal"]
						})
					})]
				})]
			})
		]
	});
}
//#endregion
export { BlogFooter as t };
