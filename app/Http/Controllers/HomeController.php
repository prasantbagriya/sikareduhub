<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post;
use App\Models\Story;
use App\Models\Community;

class HomeController extends Controller
{
    public function index()
    {
        $getHomeData = function () {
            // Eager load author and select necessary fields for magazine layout
            $allPublishedPosts = Post::where('published', true)
                ->whereNull('community_id')
                ->with(['author:id,name,username'])
                ->select(['id', 'slug', 'title', 'excerpt', 'coverImage', 'category', 'date', 'url_format', 'author_id'])
                ->orderBy('date', 'desc')
                ->take(24)
                ->get()
                ->map(function ($p) {
                    $authorName = 'Sikar Education Hub';
                    if ($p->author) {
                        $authorName = $p->author->name ?: ($p->author->username ?: 'Sikar Education Hub');
                    }
                    $rawExcerpt = strip_tags($p->excerpt ?: '');
                    $cleanExcerpt = \Illuminate\Support\Str::limit(preg_replace('/\s+/', ' ', $rawExcerpt), 140);
                    return [
                        'id' => $p->id,
                        'slug' => $p->slug,
                        'title' => $p->title,
                        'excerpt' => $cleanExcerpt,
                        'coverImage' => $p->coverImage,
                        'category' => $p->category ?: 'Education',
                        'date' => $p->date ? $p->date->toIso8601String() : now()->toIso8601String(),
                        'url_format' => $p->url_format ?: '{slug}',
                        'url_path' => $p->url_path,
                        'author_name' => $authorName,
                    ];
                })
                ->toArray();

            $featuredPosts = array_slice($allPublishedPosts, 0, 4);
            $recentPosts = array_slice($allPublishedPosts, 4, 16);
            $trendingPosts = array_slice($allPublishedPosts, 0, 5);

            $publishedStories = Story::where('published', true)
                ->select(['id', 'slug', 'title', 'posterImage'])
                ->take(4)
                ->get()
                ->toArray();
            $sliders = \App\Models\Slider::where('active', true)
                ->where(function($q) {
                    $q->where('locations', 'like', '%"home"%')
                      ->orWhere('locations', 'like', '%home%')
                      ->orWhereNull('locations'); // Backward compatibility for sliders before this feature
                })
                ->select(['id', 'image_url', 'title', 'subtitle', 'link', 'order'])
                ->orderBy('order', 'asc')
                ->get()
                ->map(function ($slider) {
                    $slider->image_url = $this->responsiveImageUrl($slider->image_url, 672);

                    return $slider;
                })
                ->toArray();

            $categories = \App\Models\Category::select(['id', 'name', 'slug', 'description'])
                ->get()
                ->map(function ($cat) {
                    $count = Post::where('published', true)
                        ->where(function($q) use ($cat) {
                            $q->where('category', $cat->name)
                              ->orWhere('category_id', $cat->id)
                              ->orWhere('category', $cat->slug);
                        })->count();
                    $cat->posts_count = $count;
                    return $cat;
                })
                ->sortByDesc('posts_count')
                ->values()
                ->toArray();
            $featuredBusinesses = [];
            try {
                $featuredBusinesses = \App\Models\Business::select(['id', 'name', 'slug', 'logo', 'category', 'category_name', 'rating', 'review_count', 'trust_score', 'is_verified', 'city'])
                    ->orderByDesc('is_verified')
                    ->orderByDesc('trust_score')
                    ->orderByDesc('rating')
                    ->take(4)
                    ->get()
                    ->toArray();
            } catch (\Throwable $e) {}

            $heroImage = !empty($featuredPosts[0]['coverImage']) ? $featuredPosts[0]['coverImage'] : $this->responsiveImageUrl('/uploads/background.webp', 672);

            $feedPosts = [];
            try {
                $feedPosts = Post::with(['author:id,username,flair', 'community:id,name,display_name,icon_image'])
                    ->withCount('comments')
                    ->whereNotNull('community_id')
                    ->published()
                    ->orderByDesc('score')
                    ->orderByDesc('created_at')
                    ->take(5)
                    ->get()
                    ->map(function ($p) {
                        $authorRel = $p->getRelation('author');
                        $communityRel = $p->getRelation('community');
                        return [
                            'id' => $p->id,
                            'title' => $p->title,
                            'slug' => \Illuminate\Support\Str::slug($p->title),
                            'content' => \Illuminate\Support\Str::limit(strip_tags($p->content ?: ''), 160),
                            'community' => $communityRel ? $communityRel->name : 'sikar',
                            'community_display_name' => $communityRel ? ($communityRel->display_name ?: $communityRel->name) : 'Sikar',
                            'author' => [
                                'username' => $authorRel ? $authorRel->username : 'student',
                                'flair' => $authorRel ? $authorRel->flair : null,
                            ],
                            'score' => $p->score ?? 0,
                            'comments_count' => $p->comments_count ?? 0,
                            'created_at' => $p->created_at ? $p->created_at->diffForHumans() : '',
                        ];
                    })
                    ->toArray();
            } catch (\Throwable $e) {}

            $topCommunities = [];
            try {
                $topCommunities = Community::withCount('members')
                    ->orderByDesc('members_count')
                    ->take(5)
                    ->get(['id', 'name', 'display_name', 'icon_image'])
                    ->toArray();
            } catch (\Throwable $e) {}

            return [
                'morePosts' => $allPublishedPosts,
                'featuredPosts' => $featuredPosts,
                'recentPosts' => $recentPosts,
                'trendingPosts' => $trendingPosts,
                'categories' => $categories,
                'publishedStories' => $publishedStories,
                'sliders' => $sliders,
                'featuredBusinesses' => $featuredBusinesses,
                'feedPosts' => $feedPosts,
                'topCommunities' => $topCommunities,
                'meta' => [
                    'title' => 'Sikar Education Hub: Schools, Colleges, Admissions & Coaching Guide',
                    'description' => 'Explore top schools, colleges, coaching institutes, and admissions in Sikar with Sikar Education Hub. Comprehensive guides on NEET, JEE, CBSE, RBSE, and higher education.',
                    'keywords' => 'Sikar Education Hub, schools in sikar, neet coaching sikar, jee coaching sikar, rbse school sikar, cbse school sikar, colleges in sikar, sikareducationhub, sikar education blog',
                    'og_title' => 'Sikar Education Hub - Guide to Schools, Colleges & Coaching in Sikar',
                    'og_description' => 'Your trusted companion for navigating the educational landscape of Sikar. Explore top schools, colleges, and coaching institutes with verified guides.',
                    'twitter_title' => 'Sikar Education Hub - Schools, Colleges, Coaching & Admissions',
                    'twitter_description' => 'Your trusted companion for navigating the educational landscape of Sikar. Explore top schools, colleges, and coaching institutes with verified guides.',
                    'url' => url('/'),
                    'type' => 'website',
                    'og_image' => url('/uploads/social-cover.webp'),
                    'twitter_card' => 'summary_large_image',
                    // Blade emits this before the JavaScript application starts, allowing
                    // the browser to request the LCP image immediately.
                    'preload_image' => $heroImage,
                    'schemas' => [
                        [
                            "@context" => "https://schema.org",
                            "@graph" => [
                                [
                                    "@type" => "WebSite",
                                    "@id" => url('/') . "/#website",
                                    "url" => url('/'),
                                    "name" => "Sikar Education Hub",
                                    "potentialAction" => [
                                        "@type" => "SearchAction",
                                        "target" => url('/search?q={search_term_string}'),
                                        "query-input" => "required name=search_term_string"
                                    ]
                                ],
                                [
                                    "@type" => "Organization",
                                    "@id" => url('/') . "/#organization",
                                    "name" => "Sikar Education Hub",
                                    "url" => url('/'),
                                    "logo" => [
                                        "@type" => "ImageObject",
                                        "url" => url('/uploads/2026/07/Logo_sikareducationhub.png')
                                    ],
                                    "sameAs" => [
                                        "https://sikareducationhub.com"
                                    ]
                                ],
                                [
                                    "@type" => "LocalBusiness",
                                    "@id" => url('/') . "/#localbusiness",
                                    "name" => "Sikar Education Hub",
                                    "url" => url('/'),
                                    "image" => url('/uploads/2026/07/Logo_sikareducationhub.png'),
                                    "address" => [
                                        "@type" => "PostalAddress",
                                        "addressLocality" => "Sikar",
                                        "addressRegion" => "Rajasthan",
                                        "addressCountry" => "IN"
                                    ],
                                    "sameAs" => [
                                        "https://sikareducationhub.com"
                                    ]
                                ]
                            ]
                        ]
                    ]
                ]
            ];
        };

        try {
            $homeData = \Illuminate\Support\Facades\Cache::remember('homepage_data_v7', 3600, $getHomeData);
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::warning('Homepage cache error: ' . $e->getMessage());
            $homeData = $getHomeData();
        }

        // Dynamically replace .png/.jpg to .webp for any images from /uploads/ in the homepage data
        // array_walk_recursive($homeData, function(&$item) {
        //     if (is_string($item) && str_contains($item, 'uploads/')) {
        //         $item = preg_replace('/(uploads\/[^"\'\s>]+)\.(png|jpg|jpeg|bmp)/i', '$1.webp', $item);
        //     }
        // });

        $global_nav = [];
        try {
            $global_nav = \Illuminate\Support\Facades\Cache::remember('global_nav_active', 86400, function () {
                if (\Illuminate\Support\Facades\Schema::hasTable('navigations')) {
                    return \App\Models\Navigation::where('is_active', true)
                        ->orWhere('show_in_footer', true)
                        ->orderBy('order', 'asc')
                        ->get()
                        ->toArray();
                }
                return [];
            });
        } catch (\Exception $e) {}

        $viewData = [
            'morePosts' => $homeData['morePosts'] ?? [],
            'featuredPosts' => $homeData['featuredPosts'] ?? [],
            'recentPosts' => $homeData['recentPosts'] ?? [],
            'trendingPosts' => $homeData['trendingPosts'] ?? [],
            'publishedStories' => $homeData['publishedStories'] ?? [],
            'sliders' => $homeData['sliders'] ?? [],
            'categories' => $homeData['categories'] ?? [],
            'meta' => $homeData['meta'] ?? [],
            'featuredBusinesses' => $homeData['featuredBusinesses'] ?? [],
            'feedPosts' => $homeData['feedPosts'] ?? [],
            'topCommunities' => $homeData['topCommunities'] ?? [],
            'global_nav' => $global_nav,
        ];

        return view('home', $viewData);
    }

    public function getFeedData()
    {
        try {
            $homeData = \Illuminate\Support\Facades\Cache::get('homepage_data_v7');
        } catch (\Throwable $e) {
            $homeData = null;
        }

        if (!$homeData) {
            $this->index();
            try {
                $homeData = \Illuminate\Support\Facades\Cache::get('homepage_data_v7');
            } catch (\Throwable $e) {
                $homeData = null;
            }
        }

        if (!isset($homeData['topCommunities'])) {
            $homeData['topCommunities'] = [];
        }
        if (!isset($homeData['feedPosts'])) {
            $homeData['feedPosts'] = [];
        }

        // Map joined status for communities outside the cache
        if (auth()->check()) {
            $joinedIds = auth()->user()->communities()->pluck('communities.id')->toArray();
            foreach ($homeData['topCommunities'] as &$community) {
                $community['is_joined'] = in_array($community['id'], $joinedIds);
            }
            
            $votedPostIds = \Illuminate\Support\Facades\DB::table('votes')
                ->where('user_id', auth()->id())
                ->where('votable_type', \App\Models\Post::class)
                ->where('value', 1)
                ->pluck('votable_id')->toArray();
            foreach ($homeData['feedPosts'] as &$post) {
                $post['has_voted'] = in_array($post['id'], $votedPostIds);
            }
        } else {
            foreach ($homeData['topCommunities'] as &$community) {
                $community['is_joined'] = false;
            }
            foreach ($homeData['feedPosts'] as &$post) {
                $post['has_voted'] = false;
            }
        }

        return response()->json([
            'featuredBusinesses' => $homeData['featuredBusinesses'] ?? [],
            'feedPosts' => $homeData['feedPosts'],
            'topCommunities' => $homeData['topCommunities'],
        ]);
    }

    private function responsiveImageUrl(?string $imageUrl, int $width): ?string
    {
        if (! $imageUrl || ! str_starts_with($imageUrl, '/uploads/')) {
            return $imageUrl;
        }

        return '/images/' . $width . '/' . ltrim(substr($imageUrl, strlen('/uploads/')), '/');
    }
}
