// @ts-nocheck
"use client"

import React, { useState } from "react"

import { Instagram, Twitter, Linkedin, Youtube, Facebook, Pinterest, Tumblr } from "./BrandIcons"

import { usePage } from '@inertiajs/react';

export default function BlogFooter({ global_nav: passedNav }: { global_nav?: any }) {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const [email, setEmail] = useState("");

  const inertiaPage = usePage();
  let global_nav = passedNav || inertiaPage.props.global_nav || [];

  // Don't render the public footer in the admin panel
  if (pathname?.startsWith('/blog/admin')) {
    return null;
  }

  const getLinkHref = (page) => {
    if (!page) return '#';
    if (page.startsWith('http://') || page.startsWith('https://')) return page;
    if (page.startsWith('/')) return page;
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';
    if (page === 'landing') return basePath + '/';
    return basePath + '/' + page;
  };

  const dynamicLinks = (global_nav && global_nav.length > 0)
    ? global_nav.filter(n => n.show_in_footer).map(n => ({ label: n.name, page: n.url }))
    : [
        { label: "Home", page: "landing" },
        { label: "Blog", page: "blog" },
        { label: "About Us", page: "about" },
        { label: "Contact Us", page: "contact" },
        { label: "Educational Guides", page: "blog" }
      ];

  const footerSections = [
    {
      title: "Top Coaching Categories",
      links: [
        { label: "JEE Coachings", page: "category/jee-coachings" },
        { label: "NEET UG Preparation", page: "category/neet-ug" },
        { label: "Pre-Medical Test", page: "category/pre-medical-test-coaching" },
        { label: "Defence Coaching", page: "category/defence-coaching" }
      ]
    },
    {
      title: "Schools & Colleges",
      links: [
        { label: "CBSE Schools", page: "category/cbse-schools" },
        { label: "RBSE Sikar", page: "category/rbse-sikar" },
        { label: "English Medium Schools", page: "category/english-medium-schools" },
        { label: "Colleges in Sikar", page: "category/colleges" }
      ]
    },
    {
      title: "Explore",
      links: [
        { label: "Home", page: "landing" },
        { label: "Hospitals & Healthcare", page: "category/hospitals" },
        { label: "Education News", page: "category/news" },
        { label: "About Sikar Education Hub", page: "about" },
        { label: "Contact Us", page: "contact" }
      ]
    },
    {
      title: "Legal & Policies",
      links: [
        { label: "Privacy Policy", page: "privacy" },
        { label: "Editorial Policy", page: "editorial-policy" },
        { label: "Fact-Checking", page: "fact-checking-policy" },
        { label: "Terms of Service", page: "terms" }
      ]
    }
  ];

  return (
    <footer className="relative bg-[#051124] text-slate-300 pt-10 pb-10 overflow-hidden w-full border-t border-slate-800">
      {/* Decorative gradient element */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#082755] via-[#f2650b] to-[#082755]"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#f2650b]/10 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-[1600px] mx-auto relative z-10 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-y-10 gap-x-6 lg:gap-12 mb-16">

          <div className="col-span-2 md:col-span-2 lg:col-span-2 space-y-8">
            <a href={getLinkHref('landing')} className="flex items-center space-x-3 group cursor-pointer no-underline">
              <div className="h-12 bg-white/95 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform overflow-hidden px-2.5 py-1">
                <img loading="lazy" decoding="async" fetchPriority="low" src={(typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '') + "/uploads/2026/07/Logo_sikareducationhub.png"} alt="Sikar Education Hub Logo" className="h-9 w-auto object-contain" />
              </div>
              <span className="text-3xl font-extrabold text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Sikar Education Hub</span>
            </a>

            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Your trusted educational information platform helping students, parents, and educators discover top schools, colleges, and coaching institutes in Sikar, Rajasthan.
            </p>

            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {[
                { Icon: Facebook, url: 'https://www.facebook.com/sikareducationhub' },
                { Icon: Twitter, url: 'https://x.com/sikareducationhub' },
                { Icon: Instagram, url: 'https://www.instagram.com/sikareducationhub' },
                { Icon: Youtube, url: 'https://www.youtube.com/@sikareducationhub' },
                { Icon: Linkedin, url: 'https://www.linkedin.com/company/sikareducationhub' },
                { Icon: Pinterest, url: 'https://pin.it/3kdqaG0KN' }
              ].map(({ Icon, url }, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Visit our ${url.split('.')[1] || 'social'} page`} className="w-10 h-10 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#f2650b] hover:border-[#f2650b] transition-all duration-300 shadow-sm hover:shadow-orange-500/20 hover:-translate-y-1">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => {
            return (
              <div key={section.title} className="col-span-1 md:col-span-1 lg:col-span-1">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#f2650b] inline-block"></span>
                  {section.title}
                </h3>
                <ul className="space-y-4 m-0 p-0" style={{ listStyle: 'none' }}>
                  {section.links.map((link) => {
                    return (
                      <li key={link.label} className="m-0 p-0 flex">
                        <a
                          href={getLinkHref(link.page)}
                          className="text-sm text-slate-200 hover:text-white hover:translate-x-2 transition-all duration-300 text-left bg-transparent border-none p-0 cursor-pointer flex items-center group outline-none focus:outline-none ring-0 no-underline"
                        >
                          <span className="opacity-0 group-hover:opacity-100 text-[#f2650b] mr-2 transition-opacity">›</span>
                          {link.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}

          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-[#f2650b] inline-block"></span>
               Stay Updated
            </h3>
            <div className="space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed m-0">
                Get the latest educational updates and coaching news delivered to your inbox.
              </p>
              <form
                className="relative group m-0 mt-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!email) return;
                  try {
                    const res = await fetch("/api/inquiries/collect", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        email,
                        source: "footer_newsletter",
                        type: "newsletter"
                      })
                    });
                    if (res.ok) {
                      alert("Successfully joined our newsletter!");
                      setEmail("");
                    }
                  } catch (err) {
                    console.error(err);
                  }
                }}
              >
                <div className="flex items-center bg-slate-800/70 border border-slate-700 rounded-xl p-1.5 focus-within:border-[#f2650b] focus-within:ring-1 focus-within:ring-[#f2650b] transition-all">
                  <input
                    type="email"
                    aria-label="Email address for newsletter"
                    placeholder="Enter your email"
                    className="flex-1 bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-sm text-white px-3 py-2 placeholder:text-slate-500 w-full"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button className="bg-gradient-to-r from-[#f2650b] to-[#ea580c] hover:from-[#ea580c] hover:to-[#c2410c] text-white px-5 py-2 rounded-lg font-bold text-sm transition-all border-none cursor-pointer shadow-md hover:shadow-orange-600/30 outline-none focus:outline-none ring-0 shrink-0" type="submit">
                    Join
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-slate-200 font-medium m-0">
            © {new Date().getFullYear()} Sikar Education Hub. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-slate-100 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
              All Systems Normal
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

