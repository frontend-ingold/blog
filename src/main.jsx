import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  Check,
  Clock,
  Edit3,
  Layers3,
  Mail,
  Menu,
  MessageSquare,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  X
} from "lucide-react";
import "./styles.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const fallbackPosts = [
  {
    id: 1,
    title: "Designing Editorial Products That Readers Return To",
    slug: "designing-editorial-products-readers-return-to",
    excerpt: "A practical framework for building trusted publications with sharp navigation and clear hierarchy.",
    category: "Design",
    author: "Maya Chen",
    role: "Product Editor",
    date: "May 18, 2026",
    readTime: "8 min read",
    featured: true,
    editorPick: true,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    tags: ["UX", "Editorial", "Strategy"],
    content: "Professional blogs need structure, not decoration. Readers should instantly understand the main topic, newest stories, trusted authors, and the next best article to open."
  }
];

const navItems = [
  { label: "Home", path: "/" },
  { label: "Blog", path: "/blog" },
  { label: "Categories", path: "/categories" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" }
];

function getRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  return hash || "/";
}

function App() {
  const [route, setRoute] = useState(getRoute());
  const [posts, setPosts] = useState(fallbackPosts);
  const [categories, setCategories] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscription, setSubscription] = useState({ status: "idle", message: "" });

  useEffect(() => {
    const handleRoute = () => {
      setRoute(getRoute());
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("hashchange", handleRoute);
    return () => window.removeEventListener("hashchange", handleRoute);
  }, []);

  useEffect(() => {
    async function loadContent() {
      try {
        const [postsResponse, categoriesResponse] = await Promise.all([
          fetch(`${API_URL}/posts`),
          fetch(`${API_URL}/categories`)
        ]);
        setPosts(await postsResponse.json());
        setCategories(await categoriesResponse.json());
      } catch {
        setCategories([
          { name: "Design", count: 18 },
          { name: "Growth", count: 12 },
          { name: "Publishing", count: 16 }
        ]);
      }
    }

    loadContent();
  }, []);

  async function handleSubscribe(event) {
    event.preventDefault();
    setSubscription({ status: "loading", message: "" });

    try {
      const response = await fetch(`${API_URL}/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setEmail("");
      setSubscription({ status: "success", message: data.message });
    } catch (error) {
      setSubscription({ status: "error", message: error.message || "Please enter a valid email." });
    }
  }

  const page = route.startsWith("/post/")
    ? <PostPage posts={posts} slug={route.replace("/post/", "")} />
    : {
        "/": <TemplateFrame />,
        "/custom": <HomePage posts={posts} categories={categories} />,
        "/blog": <BlogPage posts={posts} categories={categories} />,
        "/categories": <CategoriesPage posts={posts} categories={categories} />,
        "/about": <AboutPage />,
        "/contact": <ContactPage />
      }[route] || <HomePage posts={posts} categories={categories} />;

  return (
    <>
      {route !== "/" && (
        <header className="site-header">
          <a className="brand" href="#/" aria-label="EditorialPro home">
            <span className="brand-mark">E</span>
            <span>EditorialPro</span>
          </a>

          <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.path} className={route === item.path ? "active" : ""} href={`#${item.path}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <button className="icon-button menu-button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <a className="header-cta" href="#/contact">Start writing</a>
        </header>
      )}

      <main className={route === "/" ? "iframe-page" : "page-shell"} key={route}>{page}</main>

      {route !== "/" && <Newsletter email={email} setEmail={setEmail} subscription={subscription} onSubmit={handleSubscribe} />}
      {route !== "/" && <Footer />}
    </>
  );
}

function TemplateFrame() {
  return (
    <section className="template-frame-wrap">
      <iframe
        className="template-frame"
        src="/blogar.html"
        title="Blogar tech blog template preview"
      />
    </section>
  );
}

function HomePage({ posts, categories }) {
  const featuredPost = posts.find((post) => post.featured) || posts[0];
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-copy reveal">
          <span className="eyebrow"><Sparkles size={15} /> Professional blogging platform</span>
          <h1>Publish sharper stories with a premium editorial website.</h1>
          <p>
            A complete React and Express blog with polished pages, category archives, article cards, newsletter capture, and a newsroom-style layout.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#/blog">Read articles <ArrowRight size={17} /></a>
            <a className="secondary-button" href="#/categories">Browse topics</a>
          </div>
        </div>

        {featuredPost && (
          <a className="feature-card reveal delay-1" href={`#/post/${featuredPost.slug}`}>
            <img src={featuredPost.image} alt="" />
            <div>
              <span className="tag">{featuredPost.category}</span>
              <h2>{featuredPost.title}</h2>
              <p>{featuredPost.excerpt}</p>
              <span className="read-link">Open feature <ArrowRight size={16} /></span>
            </div>
          </a>
        )}
      </section>

      <section className="metrics reveal delay-2" aria-label="Publication metrics">
        <Metric icon={<BookOpen />} value="420+" label="Published essays" />
        <Metric icon={<Users />} value="85k" label="Monthly readers" />
        <Metric icon={<Mail />} value="32k" label="Newsletter members" />
        <Metric icon={<BarChart3 />} value="4.8x" label="Return readership" />
      </section>

      <SectionHeader eyebrow="Latest" title="Fresh stories from the editorial desk." action={{ label: "View all", href: "#/blog" }} />
      <div className="post-grid reveal">
        {latestPosts.map((post) => <PostCard key={post.id} post={post} />)}
      </div>

      <section className="split-band reveal">
        <div>
          <span className="eyebrow">Why it works</span>
          <h2>Professional sections without making the site feel crowded.</h2>
          <p>
            The experience includes homepage, blog listing, category pages, article detail, about page, contact page, newsletter, author signals, and editorial metrics.
          </p>
        </div>
        <div className="service-grid">
          <Service icon={<Layers3 />} title="Clear hierarchy" text="Hero feature, latest posts, category archives, and editorial picks are separated into readable sections." />
          <Service icon={<ShieldCheck />} title="Trust signals" text="Author roles, publish dates, reading time, and newsletter confirmation keep the brand credible." />
          <Service icon={<Edit3 />} title="Content-ready" text="The backend already exposes posts, categories, article detail, and newsletter endpoints." />
        </div>
      </section>
    </>
  );
}

function BlogPage({ posts, categories }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const term = query.trim().toLowerCase();
    return posts.filter((post) => {
      const inCategory = activeCategory === "All" || post.category === activeCategory;
      const inSearch =
        !term ||
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term) ||
        post.tags.some((tag) => tag.toLowerCase().includes(term));
      return inCategory && inSearch;
    });
  }, [activeCategory, posts, query]);

  return (
    <>
      <PageHero eyebrow="Blog" title="Articles, guides, and editorial playbooks." text="Search posts, filter by category, and open article detail pages from a dedicated blog route." />
      <div className="story-tools reveal">
        <label className="search-box">
          <Search size={17} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles" />
        </label>
        <div className="filter-row">
          {["All", ...categories.map((category) => category.name)].map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "filter active" : "filter"}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="post-grid reveal delay-1">
        {filteredPosts.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </>
  );
}

function CategoriesPage({ posts, categories }) {
  return (
    <>
      <PageHero eyebrow="Categories" title="Organized archives for every major topic." text="Each topic group shows volume, recent stories, and a direct path into the blog archive." />
      <div className="category-grid reveal">
        {categories.map((category) => {
          const related = posts.filter((post) => post.category === category.name);
          return (
            <a key={category.name} className="category-card" href="#/blog">
              <span>{category.name}</span>
              <small>{category.count} articles</small>
              <p>{related[0]?.excerpt || "Explore curated editorial coverage from this section."}</p>
            </a>
          );
        })}
      </div>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="A modern publication for serious creators and content teams." text="EditorialPro is built for essays, interviews, tutorials, case studies, sponsored stories, and newsletter-led audience growth." />
      <section className="about-grid reveal">
        <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80" alt="" />
        <div>
          <h2>Built like a real editorial brand.</h2>
          <p>
            The design uses compact typography, readable cards, animated transitions, strong imagery, and practical sections that a professional blogging business needs.
          </p>
          <div className="timeline">
            <TimelineItem icon={<CalendarDays />} title="Daily publishing" text="Support frequent article updates with categories and search." />
            <TimelineItem icon={<MessageSquare />} title="Audience feedback" text="Ready for comments, contact forms, and reader requests." />
            <TimelineItem icon={<Mail />} title="Newsletter growth" text="Capture subscribers from every major page." />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Work with the editorial team." text="Use this page for sponsorship requests, guest posts, partnerships, and reader questions." />
      <section className="contact-panel reveal">
        <div>
          <h2>Send a message</h2>
          <p>Replace this demo form with database or email integration when you are ready to deploy.</p>
          <div className="contact-detail"><Mail size={18} /> editor@editorialpro.com</div>
          <div className="contact-detail"><Clock size={18} /> Monday to Friday, 10:00 AM - 6:00 PM</div>
        </div>
        <form className="contact-form">
          <input placeholder="Your name" />
          <input placeholder="Email address" />
          <select defaultValue="">
            <option value="" disabled>Reason for contact</option>
            <option>Guest post</option>
            <option>Sponsorship</option>
            <option>General question</option>
          </select>
          <textarea placeholder="Message" rows="5" />
          <button type="button">Send message <Send size={16} /></button>
        </form>
      </section>
    </>
  );
}

function PostPage({ posts, slug }) {
  const post = posts.find((item) => item.slug === slug) || posts[0];

  if (!post) return <PageHero eyebrow="Missing" title="Article not found." text="The requested story is not available." />;

  return (
    <article className="article-page reveal">
      <span className="tag">{post.category}</span>
      <h1>{post.title}</h1>
      <p className="article-excerpt">{post.excerpt}</p>
      <div className="article-meta">
        <span>{post.author}</span>
        <span>{post.date}</span>
        <span>{post.readTime}</span>
      </div>
      <img src={post.image} alt="" />
      <div className="article-content">
        <p>{post.content}</p>
        <p>
          A strong blog article page should give readers context, confidence, and direction. Use clear headings, generous line spacing, related stories, author information, and a newsletter prompt near the end.
        </p>
        <p>
          This route is ready to connect to richer backend content later, including markdown, comments, likes, bookmarks, and authenticated author dashboards.
        </p>
      </div>
    </article>
  );
}

function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="section-heading reveal">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {action && <a className="text-link" href={action.href}>{action.label} <ArrowRight size={16} /></a>}
    </div>
  );
}

function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}

function Metric({ icon, value, label }) {
  return (
    <div className="metric">
      {React.cloneElement(icon, { size: 20 })}
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function Service({ icon, title, text }) {
  return (
    <article className="service-card">
      {React.cloneElement(icon, { size: 22 })}
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function TimelineItem({ icon, title, text }) {
  return (
    <div className="timeline-item">
      {React.cloneElement(icon, { size: 18 })}
      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>
    </div>
  );
}

function PostCard({ post }) {
  return (
    <a className="post-card" href={`#/post/${post.slug}`}>
      <img src={post.image} alt="" />
      <div className="post-body">
        <div className="post-topline">
          <span className="tag">{post.category}</span>
          <span>{post.readTime}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <div className="post-footer">
          <span>{post.author}</span>
          <span>{post.date}</span>
        </div>
      </div>
    </a>
  );
}

function Newsletter({ email, setEmail, subscription, onSubmit }) {
  return (
    <section className="newsletter">
      <div>
        <span className="eyebrow">Weekly briefing</span>
        <h2>Get practical publishing ideas every Friday.</h2>
        <p>Short notes on content strategy, design systems, audience growth, and editorial operations.</p>
      </div>
      <form onSubmit={onSubmit} className="newsletter-form">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          aria-label="Email address"
        />
        <button type="submit" disabled={subscription.status === "loading"}>
          {subscription.status === "loading" ? "Joining..." : "Join free"}
        </button>
        {subscription.message && (
          <p className={subscription.status === "error" ? "form-message error" : "form-message"}>
            {subscription.status === "success" && <Check size={15} />} {subscription.message}
          </p>
        )}
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <a className="brand" href="#/">
          <span className="brand-mark">E</span>
          <span>EditorialPro</span>
        </a>
        <p>React frontend and Express backend for a professional blogging website.</p>
      </div>
      <div className="footer-links">
        {navItems.map((item) => <a key={item.path} href={`#${item.path}`}>{item.label}</a>)}
      </div>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(<App />);
