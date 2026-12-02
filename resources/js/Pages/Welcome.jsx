import React, { useEffect } from 'react';
import GlobalNavbar from './HomeComponents/HomeNavbar';
import BlogFooter from './HomeComponents/HomeFooter';
import HomeHeroSlider from './HomeComponents/HomeHeroSlider';
import HeroMagazine from './HomeComponents/HeroMagazine';
import TrustMarquee from './HomeComponents/TrustMarquee';
import CategorySection from './HomeComponents/CategorySection';
import InstitutesSection from './HomeComponents/InstitutesSection';
import EditorialFeed from './HomeComponents/EditorialFeed';
import BlogSection from './HomeComponents/BlogSection';
import CommunityFeedSection from './HomeComponents/CommunityFeedSection';
import StoriesSection from './HomeComponents/StoriesSection';
import FAQSection from './HomeComponents/FAQSection';
import SeoContent from './HomeComponents/SeoContent';

export default function Welcome(props) {
    const {
        morePosts = [],
        featuredPosts = [],
        recentPosts = [],
        trendingPosts = [],
        categories = [],
        publishedStories = [],
        sliders = [],
        featuredBusinesses = [],
        feedPosts = [],
        topCommunities = [],
        global_nav = [],
    } = props;

    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';

    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        try {
            return new Date(dateStr).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            });
        } catch {
            return '';
        }
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-revealed');
                    }
                });
            },
            { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
        );

        const elements = document.querySelectorAll('.reveal-scroll');
        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="relative bg-white dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 min-h-screen font-sans selection:bg-blue-600 selection:text-white overflow-x-clip">
            <div className="relative z-10 flex flex-col min-h-screen">
                <GlobalNavbar global_nav={global_nav} isStandalone={true} />

                <main className="flex-1">
                    {sliders && sliders.length > 0 && (
                        <HomeHeroSlider sliders={sliders} basePath={basePath} />
                    )}

                    <HeroMagazine
                        posts={featuredPosts.length > 0 ? featuredPosts : morePosts}
                        basePath={basePath}
                        formatDate={formatDate}
                    />

                    <TrustMarquee categories={categories} />

                    <div className="cv-auto">
                        <CategorySection categories={categories} basePath={basePath} />
                    </div>

                    <div className="cv-auto">
                        <InstitutesSection featuredBusinesses={featuredBusinesses} basePath={basePath} />
                    </div>

                    <div className="cv-auto">
                        <EditorialFeed
                            posts={recentPosts.length > 0 ? recentPosts : morePosts}
                            categories={categories}
                            trendingPosts={trendingPosts}
                            basePath={basePath}
                            formatDate={formatDate}
                        />
                    </div>

                    <div className="cv-auto">
                        <BlogSection morePosts={morePosts} basePath={basePath} formatDate={formatDate} />
                    </div>

                    <div className="cv-auto">
                        <CommunityFeedSection
                            basePath={basePath}
                            feedPosts={feedPosts}
                            topCommunities={topCommunities}
                        />
                    </div>

                    <div className="cv-auto">
                        <StoriesSection stories={publishedStories} basePath={basePath} />
                    </div>

                    <div className="cv-auto">
                        <FAQSection />
                    </div>

                    <div className="cv-auto">
                        <SeoContent basePath={basePath} />
                    </div>
                </main>

                <div className="cv-auto">
                    <BlogFooter global_nav={global_nav} />
                </div>
            </div>
        </div>
    );
}
