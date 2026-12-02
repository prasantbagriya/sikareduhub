import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import ReactDOMServer from "react-dom/server";
import { jsx } from "react/jsx-runtime";
//#region node_modules/laravel-vite-plugin/inertia-helpers/index.js
async function resolvePageComponent(path, pages) {
	for (const p of Array.isArray(path) ? path : [path]) {
		const page = pages[p];
		if (typeof page === "undefined") continue;
		return typeof page === "function" ? page() : page;
	}
	throw new Error(`Page not found: ${path}`);
}
//#endregion
//#region resources/js/ssr.jsx
var appName = "Sikar Education Hub";
createServer((page) => createInertiaApp({
	page,
	render: ReactDOMServer.renderToString,
	title: (title) => title ? `${title} | ${appName}` : appName,
	resolve: (name) => resolvePageComponent([`./Pages/${name}.jsx`, `./Pages/${name}.tsx`], /* #__PURE__ */ Object.assign({
		"./Pages/Admin/Authors/AuthorForm.tsx": () => import("./assets/AuthorForm-sx1aiIhS.js"),
		"./Pages/Admin/Authors/Edit.jsx": () => import("./assets/Edit-BQya9aZ1.js"),
		"./Pages/Admin/Authors/Index.jsx": () => import("./assets/Index-O_p31dh5.js"),
		"./Pages/Admin/Authors/New.jsx": () => import("./assets/New-VqDUq5P6.js"),
		"./Pages/Admin/Bing/Index.jsx": () => import("./assets/Index-CYUcSGF-.js"),
		"./Pages/Admin/Businesses/Index.jsx": () => import("./assets/Index-MvZjTLJH.js"),
		"./Pages/Admin/Categories/Index.jsx": () => import("./assets/Index-gy9xRHEC.js"),
		"./Pages/Admin/Communities/Edit.jsx": () => import("./assets/Edit-CIVZZbnk.js"),
		"./Pages/Admin/Communities/Index.jsx": () => import("./assets/Index-BnmekoQm.js"),
		"./Pages/Admin/CommunityPosts/Index.jsx": () => import("./assets/Index-BDZKy_iz.js"),
		"./Pages/Admin/ContactMessages/Index.jsx": () => import("./assets/Index-D0Z49Yaf.js"),
		"./Pages/Admin/DeleteButton.jsx": () => import("./assets/DeleteButton-4pbNZztV.js"),
		"./Pages/Admin/Facebook/Index.jsx": () => import("./assets/Index-DKdVFJXW.js"),
		"./Pages/Admin/Index.jsx": () => import("./assets/Index-Ga62IjgA.js"),
		"./Pages/Admin/Inquiries/Index.jsx": () => import("./assets/Index-Cp47f5JF.js"),
		"./Pages/Admin/Instagram/Index.jsx": () => import("./assets/Index-zdHXi23-.js"),
		"./Pages/Admin/LinkedIn/Index.jsx": () => import("./assets/Index-BG6dLffq.js"),
		"./Pages/Admin/Media/Index.jsx": () => import("./assets/Index-DGH6eqcC.js"),
		"./Pages/Admin/Newsletters/Index.jsx": () => import("./assets/Index-CGQ2ezPz.js"),
		"./Pages/Admin/Pages/Index.jsx": () => import("./assets/Index-xFizSJ23.js"),
		"./Pages/Admin/Pinterest/Index.jsx": () => import("./assets/Index-ll9CwG5T.js"),
		"./Pages/Admin/PostForm.tsx": () => import("./assets/PostForm-D3tS3nOg.js"),
		"./Pages/Admin/Posts/Edit.jsx": () => import("./assets/Edit-DIDkrY1a.js"),
		"./Pages/Admin/Posts/New.jsx": () => import("./assets/New-DVfW1waS.js"),
		"./Pages/Admin/SearchConsole/Index.jsx": () => import("./assets/Index-CiB-TMzA.js"),
		"./Pages/Admin/SearchConsole/PageSpeedTab.jsx": () => import("./assets/PageSpeedTab-B0xBypMx.js"),
		"./Pages/Admin/SeoAudit/Index.jsx": () => import("./assets/Index-BYAC5lrs.js"),
		"./Pages/Admin/Settings/Navigation.jsx": () => import("./assets/Navigation-BfdL82SS.js"),
		"./Pages/Admin/Settings/Slider.jsx": () => import("./assets/Slider-bfJiIeJR.js"),
		"./Pages/Admin/Stories/Edit.jsx": () => import("./assets/Edit-Cy_9QhY1.js"),
		"./Pages/Admin/Stories/Index.jsx": () => import("./assets/Index-D2UJFfKh2.js"),
		"./Pages/Admin/Stories/New.jsx": () => import("./assets/New-BNz83GHZ.js"),
		"./Pages/Admin/Stories/StoryForm.tsx": () => import("./assets/StoryForm-B4lWVQQZ.js"),
		"./Pages/Admin/Users/Index.jsx": () => import("./assets/Index-BC-gcQ_82.js"),
		"./Pages/Admin/X/Index.jsx": () => import("./assets/Index-Y9abytWT.js"),
		"./Pages/Admin/components/MediaPicker.tsx": () => import("./assets/MediaPicker-D2BGZn8r.js").then((n) => n.n),
		"./Pages/Auth/ConfirmPassword.jsx": () => import("./assets/ConfirmPassword-WPjZp2fd.js"),
		"./Pages/Auth/ForgotPassword.jsx": () => import("./assets/ForgotPassword-BcW3F67R.js"),
		"./Pages/Auth/Login.jsx": () => import("./assets/Login-DltGxT-U.js"),
		"./Pages/Auth/Register.jsx": () => import("./assets/Register-BlW1v8WZ.js"),
		"./Pages/Auth/ResetPassword.jsx": () => import("./assets/ResetPassword-BXDGrNQq.js"),
		"./Pages/Auth/VerifyEmail.jsx": () => import("./assets/VerifyEmail-cLfR4zR5.js"),
		"./Pages/Author/Index.jsx": () => import("./assets/Index-DAjxfJHX.js"),
		"./Pages/Author/Show.jsx": () => import("./assets/Show-nacOBAzG.js"),
		"./Pages/Blog/Index.jsx": () => import("./assets/Index-BDEkCV8n2.js"),
		"./Pages/Blog/Show.jsx": () => import("./assets/Show-CgsRgcRF.js"),
		"./Pages/Business/Create.jsx": () => import("./assets/Create-UbAqWnSK.js"),
		"./Pages/Business/Edit.jsx": () => import("./assets/Edit-DgXEKd5y.js"),
		"./Pages/Category/Index.jsx": () => import("./assets/Index-CXcdz9Fg.js"),
		"./Pages/Category/Show.jsx": () => import("./assets/Show-1EYCamXb.js"),
		"./Pages/Community/Create.jsx": () => import("./assets/Create-DgcKAbAr.js"),
		"./Pages/Community/Edit.jsx": () => import("./assets/Edit-CWZuYsIl.js"),
		"./Pages/Community/Feed.jsx": () => import("./assets/Feed-Dbee9jn7.js"),
		"./Pages/Community/ModQueue.jsx": () => import("./assets/ModQueue-D2Z2vg_P.js"),
		"./Pages/Community/Show.jsx": () => import("./assets/Show-Dw3hDIEB.js"),
		"./Pages/Courses/Index.jsx": () => import("./assets/Index-BUO56GY-.js"),
		"./Pages/Courses/Show.jsx": () => import("./assets/Show-YkEz27-8.js"),
		"./Pages/Dashboard.jsx": () => import("./assets/Dashboard-Bev2GkH-.js"),
		"./Pages/HomeComponents/BlogSection.jsx": () => import("./assets/BlogSection-CFlN-lyj.js"),
		"./Pages/HomeComponents/CategorySection.jsx": () => import("./assets/CategorySection-B8PaDzPv.js"),
		"./Pages/HomeComponents/CommunityFeedSection.jsx": () => import("./assets/CommunityFeedSection-CtPs81GO.js"),
		"./Pages/HomeComponents/EditorialFeed.jsx": () => import("./assets/EditorialFeed-BLcB1iQ7.js"),
		"./Pages/HomeComponents/FAQSection.jsx": () => import("./assets/FAQSection-ChnPFbII.js"),
		"./Pages/HomeComponents/HeroMagazine.jsx": () => import("./assets/HeroMagazine-CQBbtP1F.js"),
		"./Pages/HomeComponents/HomeFooter.tsx": () => import("./assets/HomeFooter-Bit0Srpw.js"),
		"./Pages/HomeComponents/HomeHeroSlider.jsx": () => import("./assets/HomeHeroSlider-D60QViET.js"),
		"./Pages/HomeComponents/HomeNavbar.tsx": () => import("./assets/HomeNavbar-DJUVpPq4.js"),
		"./Pages/HomeComponents/InstitutesSection.jsx": () => import("./assets/InstitutesSection-BzPRYwER.js"),
		"./Pages/HomeComponents/SectionThemeDivider.jsx": () => import("./assets/SectionThemeDivider-mFBPkwsQ.js"),
		"./Pages/HomeComponents/SeoContent.jsx": () => import("./assets/SeoContent-B-FJr4ML.js"),
		"./Pages/HomeComponents/StoriesSection.jsx": () => import("./assets/StoriesSection-BgPJ2ngw.js"),
		"./Pages/HomeComponents/TrustMarquee.jsx": () => import("./assets/TrustMarquee-CfkZIMCI.js"),
		"./Pages/HomeComponents/utils.jsx": () => import("./assets/utils-g9lzFmPQ.js").then((n) => n.a),
		"./Pages/Post/Create.jsx": () => import("./assets/Create-CDsxAREH.js"),
		"./Pages/Post/Show.jsx": () => import("./assets/Show-Xx-9CmXH.js"),
		"./Pages/Profile/Edit.jsx": () => import("./assets/Edit-D8tIfzQL.js"),
		"./Pages/Profile/Partials/DeleteUserForm.jsx": () => import("./assets/DeleteUserForm-bgs-02f5.js"),
		"./Pages/Profile/Partials/UpdatePasswordForm.jsx": () => import("./assets/UpdatePasswordForm-DH1SDL15.js"),
		"./Pages/Profile/Partials/UpdateProfileInformationForm.jsx": () => import("./assets/UpdateProfileInformationForm-BPUmL4XR.js"),
		"./Pages/Reviews/Index.tsx": () => import("./assets/Index-CdgqL4R8.js"),
		"./Pages/Reviews/components/AiSearchModal.tsx": () => import("./assets/AiSearchModal-CIqeFegw.js"),
		"./Pages/Reviews/components/BusinessCard.tsx": () => import("./assets/BusinessCard-DFCFweiJ.js"),
		"./Pages/Reviews/components/BusinessProfileView.tsx": () => import("./assets/BusinessProfileView-8ZWiv5lM.js"),
		"./Pages/Reviews/components/CategoryGrid.tsx": () => import("./assets/CategoryGrid-VqSC7mEL.js"),
		"./Pages/Reviews/components/HeroSection.tsx": () => import("./assets/HeroSection-CkhBf96s.js"),
		"./Pages/Reviews/components/SubmitReviewModal.tsx": () => import("./assets/SubmitReviewModal-BbCZmBUU.js"),
		"./Pages/Search/Index.jsx": () => import("./assets/Index-CctqMAg7.js"),
		"./Pages/Static/About.jsx": () => import("./assets/About-BPP8NZWY.js"),
		"./Pages/Static/Contact.jsx": () => import("./assets/Contact-C6NhIXBw.js"),
		"./Pages/Static/CustomPage.jsx": () => import("./assets/CustomPage-Cq0fMX_d.js"),
		"./Pages/Static/EditorialPolicy.jsx": () => import("./assets/EditorialPolicy-D44UhbZ5.js"),
		"./Pages/Static/FactCheckingPolicy.jsx": () => import("./assets/FactCheckingPolicy-CFoJBqkY.js"),
		"./Pages/Static/Privacy.jsx": () => import("./assets/Privacy-Dgnp86wl.js"),
		"./Pages/Static/Terms.jsx": () => import("./assets/Terms-Belu5TfH.js"),
		"./Pages/Story/Index.jsx": () => import("./assets/Index-BaIvdsj2.js"),
		"./Pages/User/Show.jsx": () => import("./assets/Show-B5pMbWE5.js"),
		"./Pages/Welcome.jsx": () => import("./assets/Welcome-DS9BFfFL.js")
	})),
	setup({ App, props }) {
		return /* @__PURE__ */ jsx(App, { ...props });
	}
}));
//#endregion
export {};
