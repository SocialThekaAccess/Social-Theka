import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Footer from '../../Component/Footer/Footer';
import ScrollToTop from '../../Component/ScrollToTop';
import './BlogListing.css';
import SEOFirst90DaysImg from '../../assets/SEO Agency in Chandigarh_ First 90 Days.png';
import TopSEOAgencyImg from '../../assets/Top SEO Agency in Chandigarh.png';
import SEOHiringGuideImg from '../../assets/SEO Agency Hiring Guide in Chandigarh.png';
import LeadFunnelImg from '../../assets/Best Digital Marketing Agency in Chandigarh Build a Lead Funnel.png';
import SocialMediaAgencyIndiaImg from '../../assets/Best Social Media Agency in India A Practical Playbook for Brands That Want Real Growth.png';
import SocialMediaImg from '../../assets/Best Seo Agency in Chandigarh.png';
import DigitalMarketingCareersImg from '../../assets/Digital Marketing Careers in Chandigarh.png';
import WebDevelopmentBannerImg from '../../assets/Best Website Development Company in Chandigarh for Growth.png';
import VideoEditingImg from '../../assets/Chandigarh Video Editing Agency Banner.png';
import DigitalMarketingAgencyImg from '../../assets/Chandigarh Digital Growth Agency.png';
import BestSocialMediaServicesImg from '../../assets/Best Social Media Marketing Services in Chandigarh for Brands.png';
import BestSEOServicesImg from '../../assets/Best SEO Services in Chandigarh for Sustainable Business Growth.png';
import WhatsAppSchedulingImg from '../../assets/WhatsAppschedulingBlog.png';
import BestSEOAgencyImg from '../../assets/Best SEO Agency in Chandigarh What Google\'s 2026 AI Search Guide Means for Your Website.png';
import AIOverviewsImg from '../../assets/How the Best SEO Agency in Chandigarh Helps Your Business Stay Visible in AI Search.png';
import SocialMediaLikesImg from '../../assets/How a Social Media Marketing Agency in Chandigarh Turns Followers Into Paying Customers.png';
import DigitalMarketingCareers2026Img from '../../assets/Digital Marketing Course in Chandigarh A 2026 Learner\'s Guide to Skills, Short-Form Video and Real Projects.png';
import WebsiteNotRankingImg from '../../assets/Why Your Website Isn\'t Ranking 9 Fixes Used by the Best SEO Services in Chandigarh.png';
import DigitalMarketingSkills2027Img from '../../assets/Digital Marketing Course in Chandigarh.png';
import SEOAgencyBuyersChecklistImg from '../../assets/How to check a proposal before you hire an SEO Agency in Chandigarh.png';

const blogPosts = [
  {
    id: 23,
    slug: 'learn-or-outsource-digital-marketing',
    title: 'What to learn and what to outsource before you join a digital marketing course in Chandigarh',
    excerpt: 'Should you take a digital marketing course in Chandigarh or hire a web team first? Compare skills, costs in time and website checks, then follow a simple 90-day plan.',
    category: 'Digital Marketing',
    readTime: '14 min read',
    date: 'December 31, 2026',
    image: DigitalMarketingCareersImg,
    tags: ['Digital Marketing Course', 'Web Development', 'Strategy']
  },
  {
    id: 22,
    slug: 'seo-agency-buyers-checklist',
    title: 'How to check a proposal before you hire an SEO Agency in Chandigarh',
    excerpt: 'Comparing quotes from an SEO Agency in Chandigarh? Use this buyer\'s checklist to test deliverables, reports, local SEO plans and contract terms before you pay anyone.',
    category: 'SEO Agency',
    readTime: '12 min read',
    date: 'December 31, 2026',
    image: SEOAgencyBuyersChecklistImg,
    tags: ['SEO Agency', 'Buyer Guide', 'Local SEO']
  },
  {
    id: 21,
    slug: 'social-media-likes-to-enquiries',
    title: 'How a Social Media Marketing Agency in Chandigarh Turns Followers Into Paying Customers',
    excerpt: 'Likes do not pay the bills. Learn how to plan posts, reels, replies and ads that bring genuine enquiries, and which numbers to check before spending more money.',
    category: 'Social Media',
    readTime: '17 min read',
    date: 'December 28, 2026',
    image: SocialMediaLikesImg,
    tags: ['Social Media Marketing', 'Lead Generation', 'Business Growth']
  },
  {
    id: 20,
    slug: 'ai-overviews-seo-guide-tricity',
    title: 'AI Overviews and Your Website, an SEO Guide for Tricity Firms',
    excerpt: 'AI answers are changing how buyers search. See what Chandigarh businesses should fix on their websites, what to measure and how to choose SEO help that fits them.',
    category: 'SEO Guide',
    readTime: '16 min read',
    date: 'December 28, 2026',
    image: AIOverviewsImg,
    tags: ['AI Search', 'SEO Strategy', 'Local Business']
  },
  {
    id: 19,
    slug: 'social-media-agency-india',
    title: 'Best Social Media Agency in India: A Practical Playbook for Brands That Want Real Growth',
    excerpt: 'Want social media that drives sales, not just likes? Discover how to pick the best social media agency in India and build a content plan that grows your brand fast.',
    category: 'Social Media',
    readTime: '14 min read',
    date: 'December 17, 2026',
    image: SocialMediaAgencyIndiaImg,
    tags: ['Social Media Agency', 'Brand Growth', 'Content Strategy']
  },
  {
    id: 18,
    slug: 'seo-agency-roi',
    title: 'SEO Agency in Chandigarh: How to Measure Real ROI From Your Search Campaigns',
    excerpt: 'Learn how to judge an SEO agency in Chandigarh by real results. Discover the metrics, reports and questions that show whether your search investment is paying off.',
    category: 'SEO Agency',
    readTime: '12 min read',
    date: 'December 17, 2026',
    image: BestSEOServicesImg,
    tags: ['SEO ROI', 'Metrics', 'Analytics']
  },
  {
    id: 17,
    slug: 'digital-marketing-skills-2027-chandigarh',
    title: 'Digital Marketing Course in Chandigarh: 10 Skills That Will Get You Hired in 2027',
    excerpt: 'Planning a Digital Marketing Course in Chandigarh? See the 2027 skills that matter: short-form video, social ads, AI tools and projects, plus how to pick an institute.',
    category: 'Digital Marketing',
    readTime: '20 min read',
    date: 'December 10, 2026',
    image: DigitalMarketingSkills2027Img,
    tags: ['Digital Marketing Course', 'Skills 2027', 'Career Guide']
  },
  {
    id: 16,
    slug: 'website-not-ranking-chandigarh',
    title: 'Why Your Website Isn\'t Ranking: 9 Fixes Used by the Best SEO Services in Chandigarh',
    excerpt: 'Website live but invisible on Google? Learn the 9 technical, content and local fixes the Best SEO Services in Chandigarh use to turn a slow site into a lead source.',
    category: 'SEO Services',
    readTime: '18 min read',
    date: 'December 10, 2026',
    image: WebsiteNotRankingImg,
    tags: ['SEO Services', 'Technical SEO', 'Website Ranking']
  },
  {
    id: 15,
    slug: 'digital-marketing-course-chandigarh-2026',
    title: 'Digital Marketing Course in Chandigarh: A 2026 Learner\'s Guide to Skills, Short-Form Video and Real Projects',
    excerpt: 'Planning a digital marketing course in Chandigarh? See what a good institute should teach, how to judge it, and why social media and video editing skills matter in 2026.',
    category: 'Digital Marketing',
    readTime: '20 min read',
    date: 'December 2, 2026',
    image: DigitalMarketingCareers2026Img,
    tags: ['Digital Marketing Course', 'Video Editing', 'Career Guide']
  },
  {
    id: 14,
    slug: 'best-seo-agency-chandigarh',
    title: 'Best SEO Agency in Chandigarh: What Google\'s 2026 AI Search Guide Means for Your Website',
    excerpt: 'Choosing the best SEO agency in Chandigarh? Learn what Google\'s 2026 AI search guidance means, which myths to ignore and how SEO and web development must work together.',
    category: 'SEO Agency',
    readTime: '18 min read',
    date: 'December 2, 2026',
    image: BestSEOAgencyImg,
    tags: ['SEO Agency', 'Google AI', 'Web Development']
  },
  {
    id: 13,
    slug: 'whatsapp-scheduled-messages-2026',
    title: 'WhatsApp Scheduled Messages Update 2026: What Chandigarh Businesses Should Know',
    excerpt: 'Learn how WhatsApp\'s scheduled messages feature 2026 can help businesses in Chandigarh improve customer communication, appointment reminders and strategic follow-ups effectively.',
    category: 'Digital Communication',
    readTime: '12 min read',
    date: 'November 26, 2026',
    image: WhatsAppSchedulingImg,
    tags: ['WhatsApp Marketing', 'Customer Communication', 'Digital Strategy']
  },
  {
    id: 12,
    slug: 'video-editing-agency-chandigarh',
    title: 'Video Editing Agency in Chandigarh for Better Brand Stories Today',
    excerpt: 'Learn how a Video Editing Agency in Chandigarh can shape clear brand stories, improve short-form content and help businesses communicate with stronger visuals clearly.',
    category: 'Video Editing',
    readTime: '18 min read',
    date: 'November 20, 2026',
    image: VideoEditingImg,
    tags: ['Video Editing', 'Brand Storytelling', 'Content Creation']
  },
  {
    id: 11,
    slug: 'best-digital-marketing-agency-chandigarh',
    title: 'Best Digital Marketing Agency in Chandigarh for Growth Brands',
    excerpt: 'See how the Best Digital Marketing Agency in Chandigarh can connect SEO, social media, content and paid campaigns to create a consistent customer journey with clear goals.',
    category: 'Digital Marketing',
    readTime: '17 min read',
    date: 'November 20, 2026',
    image: DigitalMarketingAgencyImg,
    tags: ['Digital Marketing', 'Growth Strategy', 'Integrated Marketing']
  },
  {
    id: 10,
    slug: 'best-website-development-chandigarh',
    title: 'Best Website Development Company in Chandigarh for Growth Today',
    excerpt: 'Learn what to look for in the Best Website Development Company in Chandigarh, from user experience and mobile design to speed, security and SEO-ready structure.',
    category: 'Website Development',
    readTime: '16 min read',
    date: 'November 20, 2026',
    image: WebDevelopmentBannerImg,
    tags: ['Website Development', 'Web Design', 'Business Growth']
  },
  {
    id: 9,
    slug: 'best-social-media-services-chandigarh',
    title: 'Best Social Media Marketing Services in Chandigarh for Brands',
    excerpt: 'Explore how the Best Social Media Marketing Services in Chandigarh help businesses build communities, create useful content and turn engagement into growth every day.',
    category: 'Social Media',
    readTime: '14 min read',
    date: 'November 20, 2026',
    image: BestSocialMediaServicesImg,
    tags: ['Social Media', 'Brand Building', 'Content Strategy']
  },
  {
    id: 8,
    slug: 'best-seo-services-chandigarh',
    title: 'Best SEO Services in Chandigarh for Sustainable Business Growth',
    excerpt: 'Discover how the Best SEO Services in Chandigarh improve visibility, attract relevant visitors and support long-term business growth with a practical search strategy.',
    category: 'SEO Services',
    readTime: '15 min read',
    date: 'November 20, 2026',
    image: BestSEOServicesImg,
    tags: ['SEO', 'Business Growth', 'Digital Marketing']
  },
  {
    id: 7,
    slug: 'digital-marketing-course-chandigarh',
    title: 'Digital marketing course in Chandigarh: How to Choose a Programme That Leads to a Real Career',
    excerpt: 'Thinking of a Digital marketing course in Chandigarh? Learn what to study, which skills employers want and how real agency exposure helps you. Start your career today.',
    category: 'Digital Marketing',
    readTime: '15 min read',
    date: 'October 16, 2026',
    image: DigitalMarketingCareersImg,
    tags: ['Digital Marketing', 'Career', 'Training']
  },
  {
    id: 6,
    slug: 'web-development-company-chandigarh',
    title: 'Best Web Development Company in Chandigarh: What to Look For Before You Hire',
    excerpt: 'Choosing the Best Web Development Company in Chandigarh? Learn what to check, from speed to SEO, and see how Social Theka builds websites that rank and convert. Read on.',
    category: 'Web Development',
    readTime: '14 min read',
    date: 'October 16, 2026',
    image: WebDevelopmentBannerImg,
    tags: ['Web Development', 'SEO', 'Business']
  },
  {
    id: 5,
    slug: 'lead-funnel',
    title: 'Best Digital Marketing Agency in Chandigarh: Build a Lead Funnel',
    excerpt: 'Need the best digital marketing agency in Chandigarh? See how SEO, social media, ads and follow-ups connect into one lead funnel that turns visitors into customers.',
    category: 'Lead Generation',
    readTime: '14 min read',
    date: 'October 7, 2026',
    image: LeadFunnelImg,
    tags: ['Lead Generation', 'Conversion', 'Marketing Strategy']
  },
  {
    id: 4,
    slug: 'social-media-playbook',
    title: 'Social Media Marketing Company in Chandigarh: A Content Playbook',
    excerpt: 'Looking for a social media marketing company in Chandigarh? Build a content playbook with pillars, reels, community care, paid boosts and a simple monthly calendar.',
    category: 'Social Media',
    readTime: '13 min read',
    date: 'October 7, 2026',
    image: SocialMediaImg,
    tags: ['Social Media', 'Content Strategy', 'Marketing']
  },
  {
    id: 3,
    slug: 'seo-reports',
    title: 'Top SEO Agency in Chandigarh: How to Read SEO Reports Like a Pro',
    excerpt: 'Hired a top SEO agency in Chandigarh? Learn how to read rankings, traffic, leads and conversion data in your reports so you can judge real progress with confidence.',
    category: 'SEO Reports',
    readTime: '11 min read',
    date: 'October 7, 2026',
    image: TopSEOAgencyImg,
    tags: ['SEO', 'Analytics', 'Reporting']
  },
  {
    id: 2,
    slug: 'seo-10-questions',
    title: 'Best SEO Agency in Chandigarh: 10 Questions to Ask Before Hiring',
    excerpt: 'Choosing the best SEO agency in Chandigarh? Ask these 10 questions about strategy, reporting, link building and pricing, and learn which red flags to avoid early.',
    category: 'SEO Agency',
    readTime: '10 min read',
    date: 'October 7, 2026',
    image: SEOHiringGuideImg,
    tags: ['SEO', 'Hiring Guide', 'Agency Selection']
  },
  {
    id: 1,
    slug: 'seo-first-90-days',
    title: 'SEO Agency in Chandigarh: What to Expect in Your First 90 Days',
    excerpt: 'Wondering what an SEO agency in Chandigarh actually does? See the first 90 days: audit, technical fixes, content plan, tracking setup and realistic early results.',
    category: 'SEO Strategy',
    readTime: '12 min read',
    date: 'October 7, 2026',
    image: SEOFirst90DaysImg,
    tags: ['SEO', 'Digital Marketing', 'Strategy']
  },
];

const BlogListing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Blog - Social Theka | Digital Marketing Insights & SEO Tips</title>
        <meta 
          name="description" 
          content="Read the latest insights on SEO, digital marketing, social media, and web development from Social Theka. Expert tips and strategies for growing your business online." 
        />
        <link rel="canonical" href="https://socialtheka.com/blog" />
      </Helmet>

      <div className="blog-listing">
        {/* Hero Section */}
        <section className="blog-listing-hero">
          <div className="blog-listing-hero__container">
            <div className="blog-listing-hero__breadcrumb">
              <Link to="/" className="blog-listing-hero__breadcrumb-link">Home</Link>
              <span className="blog-listing-hero__breadcrumb-separator">/</span>
              <span className="blog-listing-hero__breadcrumb-current">Blog</span>
            </div>
            
            <h1 className="blog-listing-hero__title">
              Insights & <span className="blog-listing-hero__title-accent">Strategies</span>
            </h1>
            
            <p className="blog-listing-hero__subtitle">
              Expert tips on SEO, digital marketing, and growing your business online
            </p>
          </div>
          <div className="blog-listing-hero__gradient"></div>
        </section>

        {/* Blog Grid */}
        <section className="blog-listing-content">
          <div className="blog-listing-content__container">
            
            {/* Featured Post - Latest Blog */}
            {blogPosts.length > 0 && (
              <div className="blog-listing-featured">
                <Link to={`/blog/${blogPosts[0].slug}`} className="blog-listing-featured__card">
                  <div className="blog-listing-featured__image">
                    <img src={blogPosts[0].image} alt={blogPosts[0].title} loading="lazy" />
                  </div>
                  <div className="blog-listing-featured__content">
                    <div className="blog-listing-featured__meta">
                      <span className="blog-listing-featured__category">{blogPosts[0].category}</span>
                      <span className="blog-listing-featured__divider">•</span>
                      <span className="blog-listing-featured__date">{blogPosts[0].date}</span>
                    </div>
                    <h2 className="blog-listing-featured__title">{blogPosts[0].title}</h2>
                    <p className="blog-listing-featured__excerpt">{blogPosts[0].excerpt}</p>
                    <div className="blog-listing-featured__footer">
                      <div className="blog-listing-featured__tags">
                        {blogPosts[0].tags.map((tag, idx) => (
                          <span key={idx} className="blog-listing-featured__tag">{tag}</span>
                        ))}
                      </div>
                      <span className="blog-listing-featured__read-time">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        {blogPosts[0].readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            )}

            {/* Regular Posts Grid - Remaining Blogs */}
            {blogPosts.length > 1 && (
              <>
                <h2 className="blog-listing-section-title">More Articles</h2>
                <div className="blog-listing-grid">
                  {blogPosts.slice(1).map((post) => (
                    <Link key={post.id} to={`/blog/${post.slug}`} className="blog-listing-card">
                      <div className="blog-listing-card__image">
                        <img src={post.image} alt={post.title} loading="lazy" />
                      </div>
                      <div className="blog-listing-card__content">
                        <div className="blog-listing-card__meta">
                          <span className="blog-listing-card__category">{post.category}</span>
                          <span className="blog-listing-card__date">{post.date}</span>
                        </div>
                        <h3 className="blog-listing-card__title">{post.title}</h3>
                        <p className="blog-listing-card__excerpt">{post.excerpt}</p>
                        <div className="blog-listing-card__footer">
                          <span className="blog-listing-card__read-more">
                            Read More
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <line x1="5" y1="12" x2="19" y2="12"></line>
                              <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                          </span>
                          <span className="blog-listing-card__read-time">{post.readTime}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}

            {/* Empty State */}
            {blogPosts.length === 0 && (
              <div className="blog-listing-empty">
                <div className="blog-listing-empty__icon">📝</div>
                <h2 className="blog-listing-empty__title">More Content Coming Soon</h2>
                <p className="blog-listing-empty__text">
                  We're working on creating valuable content for you. Check back soon!
                </p>
                <Link to="/contact" className="blog-listing-empty__button">
                  Get in Touch
                </Link>
              </div>
            )}

          </div>
        </section>

        {/* CTA Section */}
        <section className="blog-listing-cta">
          <div className="blog-listing-cta__container">
            <h2 className="blog-listing-cta__title">Ready to Grow Your Business?</h2>
            <p className="blog-listing-cta__text">
              Let's discuss how we can help you achieve your digital marketing goals
            </p>
            <Link to="/contact" className="blog-listing-cta__button">
              Start Your Journey
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
          </div>
        </section>

      </div>

      <ScrollToTop />
      <Footer />
    </>
  );
};

export default BlogListing;
