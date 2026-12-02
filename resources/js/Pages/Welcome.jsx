import React, { useEffect } from 'react';
import GlobalNavbar from './HomeComponents/HomeNavbar';
import BlogFooter from './HomeComponents/HomeFooter';
import PcpHeroSection from './HomeComponents/PcpHeroSection';
import PcpBriefSection from './HomeComponents/PcpBriefSection';
import PcpThreeYearResultsSection from './HomeComponents/PcpThreeYearResultsSection';
import PcpVideoReviewsSection from './HomeComponents/PcpVideoReviewsSection';
import PcpCoursesSection from './HomeComponents/PcpCoursesSection';
import PcpWhySection from './HomeComponents/PcpWhySection';
import PcpServicesSection from './HomeComponents/PcpServicesSection';
import PcpFacilitiesSection from './HomeComponents/PcpFacilitiesSection';
import PcpAirAppSection from './HomeComponents/PcpAirAppSection';
import PcpCampusesSection from './HomeComponents/PcpCampusesSection';
import PcpJaipurLaunchSection from './HomeComponents/PcpJaipurLaunchSection';
import PcpInfoHubSection from './HomeComponents/PcpInfoHubSection';
import PcpPsatTestSection from './HomeComponents/PcpPsatTestSection';
import PcpBlogUpdatesSection from './HomeComponents/PcpBlogUpdatesSection';
import PcpReviewsSection from './HomeComponents/PcpReviewsSection';
import PcpFaqSection from './HomeComponents/PcpFaqSection';

export default function Welcome(props) {
    const { 
        reviewsData = null,
        global_nav = []
    } = props;

    // Smooth Scroll Reveal System across entire page
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                }
            });
        }, { 
            threshold: 0.05, 
            rootMargin: '0px 0px -20px 0px' 
        });

        const elements = document.querySelectorAll('.reveal-scroll');
        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="relative bg-white text-slate-900 min-h-screen font-sans selection:bg-purple-800 selection:text-white overflow-x-clip">
            
            <div className="relative z-10 flex flex-col min-h-screen">
                
                {/* 1. Global Brand Header / Navbar */}
                <GlobalNavbar global_nav={global_nav} isStandalone={true} />
                
                <main className="flex-1">
                    {/* 2. Hero Section with Rankers Built With Vision & Glass Stats Capsule */}
                    <PcpHeroSection />

                    {/* 3. The Best JEE & NEET Coaching in Sikar (PCP Brief Showcase) */}
                    <div className="cv-auto">
                        <PcpBriefSection />
                    </div>

                    {/* 4. Historic 3-Year Results & Topper Spotlight */}
                    <div className="cv-auto">
                        <PcpThreeYearResultsSection />
                    </div>

                    {/* 5. Video Reviews & Student Testimonials */}
                    <div className="cv-auto">
                        <PcpVideoReviewsSection />
                    </div>

                    {/* 6. Flagship Academic Programs & Courses (NEET-UG, IIT-JEE, Pre-Foundation) */}
                    <div className="cv-auto">
                        <PcpCoursesSection />
                    </div>

                    {/* 7. Why PCP Sikar - The Unmatched Advantages */}
                    <div className="cv-auto">
                        <PcpWhySection />
                    </div>

                    {/* 8. Comprehensive Academic Services & Features */}
                    <div className="cv-auto">
                        <PcpServicesSection />
                    </div>

                    {/* 9. Facilities in PCP Sikar (Smart Classrooms, 12-Hr Doubts, AC Hostels, CBT Labs) */}
                    <div className="cv-auto">
                        <PcpFacilitiesSection />
                    </div>

                    {/* 10. PCP on Air: Smart Learning & Test Prep Mobile App */}
                    <div className="cv-auto">
                        <PcpAirAppSection />
                    </div>

                    {/* 11. Four World-Class Campuses in Sikar & Jaipur */}
                    <div className="cv-auto">
                        <PcpCampusesSection />
                    </div>

                    {/* 12. PCP Jaipur Grand Launch (Gopalpura Center Showcase) */}
                    <div className="cv-auto">
                        <PcpJaipurLaunchSection />
                    </div>

                    {/* 13. Everything You Need to Know About JEE & NEET (Info Hub) */}
                    <div className="cv-auto">
                        <PcpInfoHubSection />
                    </div>

                    {/* 14. P-SAT 2026-27 All India Test Series & Scholarship */}
                    <div className="cv-auto">
                        <PcpPsatTestSection />
                    </div>

                    {/* 15. News, Admissions & Updates */}
                    <div className="cv-auto">
                        <PcpBlogUpdatesSection />
                    </div>

                    {/* 16. Verified Google Student & Parent Reviews */}
                    <div className="cv-auto">
                        <PcpReviewsSection initialData={reviewsData} />
                    </div>

                    {/* 17. Frequently Asked Questions */}
                    <div className="cv-auto">
                        <PcpFaqSection />
                    </div>
                </main>

                {/* 18. Comprehensive PCP Sikar Footer */}
                <div className="cv-auto">
                    <BlogFooter global_nav={global_nav} />
                </div>
            </div>
        </div>
    );
}
