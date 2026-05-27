(function () {
  const imagePool = [
    "demo_image-16-1230x615.jpg",
    "demo_image-21-1230x615.jpg",
    "demo_image-4-1230x615.jpg",
    "post-column-01-1230x615.jpg",
    "demo_image-1-390x260.jpg",
    "demo_image-12-390x260.jpg",
    "demo_image-16-390x260.jpg",
    "demo_image-23-390x260.jpg",
    "demo_image-24-390x260.jpg",
    "post-single-04-390x260.jpg"
  ];

  const categoryCopy = {
    home: {
      kicker: "Home",
      title: "Blogar technology magazine homepage",
      text: "A curated landing experience for breaking technology stories, reviews, interviews, and editorial features."
    },
    post: {
      kicker: "Article",
      title: "Technology story with complete editorial context",
      text: "Read a polished long-form article page with related coverage, author context, and supporting stories."
    },
    category: {
      kicker: "Archive",
      title: "Topic archive with related technology coverage",
      text: "Explore a focused archive page with latest stories, editor picks, and topic-level recommendations."
    },
    author: {
      kicker: "Author",
      title: "Author profile and recent publishing activity",
      text: "Meet the writer, review their expertise, and browse a set of recently published articles."
    },
    shop: {
      kicker: "Shop",
      title: "Editorial store and product collection",
      text: "Browse a demo commerce page for digital products, merchandise, and creator resources."
    },
    contact: {
      kicker: "Contact",
      title: "Contact the Blogar editorial team",
      text: "Send pitches, sponsorship requests, partnership notes, and reader questions to the publication."
    },
    search: {
      kicker: "Search",
      title: "Search results from the technology desk",
      text: "Review matching stories, topic collections, and related posts from the local demo content."
    },
    social: {
      kicker: "Social",
      title: "Social channel preview",
      text: "Connect with the publication through curated social updates, community notes, and featured links."
    },
    generic: {
      kicker: "Page",
      title: "Generated Blogar content page",
      text: "This local page replaces the original remote demo link with related content and animation."
    }
  };

  const cardTitles = [
    "Apple expands its AI tools across the product ecosystem",
    "Inside the newest wave of foldable phone design",
    "How creators are using automation for faster publishing",
    "The best smart home upgrades for a cleaner workflow",
    "Security design lessons every product team should know",
    "A practical guide to building a modern tech newsletter"
  ];

  function getOverlay() {
    let overlay = document.querySelector(".demo-page-overlay");
    if (overlay) return overlay;

    overlay = document.createElement("div");
    overlay.className = "demo-page-overlay";
    document.body.appendChild(overlay);
    return overlay;
  }

  function cleanText(value) {
    return (value || "")
      .replace(/\s+/g, " ")
      .replace(/â€™/g, "'")
      .replace(/â€“/g, "-")
      .trim();
  }

  function classifyLink(link, text) {
    const href = (link.getAttribute("href") || "").toLowerCase();
    const combined = `${href} ${text.toLowerCase()}`;

    if (combined.includes("home-tech-blog") || text.toLowerCase() === "home") return "home";
    if (combined.includes("category") || combined.includes("archive") || combined.includes("lifestyle") || combined.includes("technology")) return "category";
    if (combined.includes("author")) return "author";
    if (combined.includes("shop") || combined.includes("cart") || combined.includes("checkout") || combined.includes("product")) return "shop";
    if (combined.includes("contact")) return "contact";
    if (combined.includes("facebook") || combined.includes("twitter") || combined.includes("linkedin") || combined.includes("instagram")) return "social";
    if (combined.includes("post") || combined.includes("review") || combined.includes("apple") || combined.includes("design")) return "post";
    return "generic";
  }

  function imageFor(seed) {
    const index = Math.abs(seed.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0)) % imagePool.length;
    return `./blogar_files/${imagePool[index]}`;
  }

  function pageTitle(type, text) {
    if (text && text.length > 3 && !["Home", "Posts", "Pages", "Shop"].includes(text)) return text;
    return categoryCopy[type].title;
  }

  function createCards(seed, type) {
    return cardTitles
      .map((title, index) => {
        const image = imageFor(`${seed}-${index}`);
        const label = type === "shop" ? "Product" : type === "category" ? "Topic" : "Story";
        return `
          <article class="demo-generated-card demo-page-fade" style="animation-delay:${index * 70}ms">
            <img src="${image}" alt="">
            <div>
              <span>${label}</span>
              <h3>${title}</h3>
              <p>Generated local content with a Blogar-style image, readable summary, and smooth entrance animation.</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function pageHeader() {
    return `
      <header class="demo-page-header">
        <button class="demo-home-btn" type="button" data-demo-home>Back to home</button>
        <div class="demo-page-brand"><span>B</span> Blogar</div>
      </header>
    `;
  }

  function featureStrip() {
    return `
      <section class="demo-feature-strip demo-page-fade delay-2">
        <div><strong>24</strong><span>Related stories</span></div>
        <div><strong>8 min</strong><span>Average read time</span></div>
        <div><strong>12k</strong><span>Readers this week</span></div>
        <div><strong>96%</strong><span>Positive engagement</span></div>
      </section>
    `;
  }

  function renderGeneric(title, copy, seed, type) {
    return `
      ${pageHeader()}
      <section class="demo-page-hero">
        <div class="demo-page-fade">
          <span class="demo-page-kicker">${copy.kicker}</span>
          <h1>${title}</h1>
          <p>${copy.text}</p>
        </div>
        <img class="demo-page-fade delay-1" src="${imageFor(seed)}" alt="">
      </section>
      <main class="demo-page-body">
        <div class="demo-card-grid demo-page-fade delay-2">${createCards(seed, type)}</div>
        ${featureStrip()}
      </main>
    `;
  }

  function renderPost(title, copy, seed) {
    return `
      ${pageHeader()}
      <section class="demo-article-hero">
        <div class="demo-page-fade">
          <span class="demo-page-kicker">${copy.kicker}</span>
          <h1>${title}</h1>
          <p>${copy.text}</p>
        </div>
        <img class="demo-page-fade delay-1" src="${imageFor(seed)}" alt="">
      </section>
      <main class="demo-page-body">
        <div class="demo-article-layout">
          <article class="demo-prose demo-page-fade delay-1">
            <p>Technology reporting works best when product details, design choices, and real user impact are connected in one clear story. This generated article page uses a long-form layout instead of the archive card layout.</p>
            <h2>What changed</h2>
            <p>The story breaks down the announcement, explains why it matters, and gives readers practical context. Related links, author information, and reading notes can be attached to this page later.</p>
            <h2>Editorial take</h2>
            <p>The strongest products are not just faster or newer. They reduce friction, make decisions easier, and fit naturally into the way people already work.</p>
          </article>
          <aside class="demo-sidebar demo-page-fade delay-2">
            <span class="demo-page-kicker">Article notes</span>
            <h3>Inside this story</h3>
            <div class="demo-topic-cloud">
              <span>AI</span><span>Review</span><span>Product</span><span>Design</span>
            </div>
          </aside>
        </div>
        <div class="demo-card-grid demo-page-fade delay-2">${createCards(seed, "post").slice(0)}</div>
      </main>
    `;
  }

  function renderCategory(title, copy, seed) {
    return `
      ${pageHeader()}
      <section class="demo-category-mast demo-page-fade">
        <span class="demo-page-kicker">${copy.kicker}</span>
        <h1>${title}</h1>
        <p>${copy.text}</p>
        <div class="demo-topic-cloud"><span>Latest</span><span>Reviews</span><span>Guides</span><span>Analysis</span></div>
      </section>
      <main class="demo-page-body">
        <div class="demo-category-layout demo-page-fade delay-1">
          <article class="demo-large-story">
            <img src="${imageFor(seed)}" alt="">
            <div>
              <span class="demo-page-kicker">Featured topic</span>
              <h2>${cardTitles[0]}</h2>
              <p>Lead archive story with a more editorial magazine-style presentation.</p>
            </div>
          </article>
          <div>${createCards(`${seed}-side`, "category")}</div>
        </div>
      </main>
    `;
  }

  function renderAuthor(title, copy, seed) {
    return `
      ${pageHeader()}
      <main class="demo-page-body" style="padding-top:48px">
        <section class="demo-author-card demo-page-fade">
          <img class="demo-author-avatar" src="${imageFor(seed)}" alt="">
          <div>
            <span class="demo-page-kicker">${copy.kicker}</span>
            <h1>${title}</h1>
            <p>${copy.text} This profile layout highlights biography, specialties, publishing volume, and recent articles.</p>
            <div class="demo-author-stats">
              <div><strong>128</strong><span>Articles</span></div>
              <div><strong>41k</strong><span>Followers</span></div>
              <div><strong>9</strong><span>Topics</span></div>
            </div>
          </div>
        </section>
        <div class="demo-card-grid demo-page-fade delay-2">${createCards(seed, "author")}</div>
      </main>
    `;
  }

  function renderShop(title, copy, seed) {
    return `
      ${pageHeader()}
      <section class="demo-page-hero">
        <div class="demo-page-fade">
          <span class="demo-page-kicker">${copy.kicker}</span>
          <h1>${title}</h1>
          <p>${copy.text}</p>
        </div>
        <img class="demo-page-fade delay-1" src="${imageFor(seed)}" alt="">
      </section>
      <main class="demo-page-body">
        <div class="demo-shop-layout demo-page-fade delay-2">
          ${[0, 1, 2, 3].map((item) => `
            <article class="demo-product-panel">
              <img src="${imageFor(`${seed}-product-${item}`)}" alt="">
              <div>
                <span>Digital product</span>
                <h3>${["Creator Toolkit", "Editorial Template", "Research Pack", "Workflow Kit"][item]}</h3>
                <p>Professional resource for technology writers and publishers.</p>
                <strong class="demo-price">$${[29, 49, 19, 39][item]}</strong>
                <button type="button">Add to cart</button>
              </div>
            </article>
          `).join("")}
        </div>
      </main>
    `;
  }

  function renderContact(title, copy, seed) {
    return `
      ${pageHeader()}
      <section class="demo-contact-hero">
        <div class="demo-page-fade">
          <span class="demo-page-kicker">${copy.kicker}</span>
          <h1>${title}</h1>
          <p>${copy.text}</p>
        </div>
        <img class="demo-page-fade delay-1" src="${imageFor(seed)}" alt="">
      </section>
      <main class="demo-page-body">
        <div class="demo-contact-grid demo-page-fade delay-2">
          <div>
            <div class="demo-contact-box"><h3>Editorial desk</h3><p>editor@blogar.local</p></div>
            <div class="demo-contact-box" style="margin-top:16px"><h3>Partnerships</h3><p>sponsor@blogar.local</p></div>
          </div>
          <form class="demo-contact-form">
            <input placeholder="Your name">
            <input placeholder="Email address">
            <textarea placeholder="Message"></textarea>
            <button type="button">Send message</button>
          </form>
        </div>
      </main>
    `;
  }

  function renderSearch(title, copy, seed) {
    return `
      ${pageHeader()}
      <section class="demo-category-mast demo-page-fade">
        <span class="demo-page-kicker">${copy.kicker}</span>
        <h1>${title}</h1>
        <p>${copy.text}</p>
      </section>
      <main class="demo-page-body">
        <div class="demo-search-list demo-page-fade delay-1">
          ${cardTitles.map((item, index) => `
            <article class="demo-result-row">
              <img src="${imageFor(`${seed}-result-${index}`)}" alt="">
              <div><span class="demo-page-kicker">Result ${index + 1}</span><h3>${item}</h3><p>Matching content from the local Blogar demo archive.</p></div>
              <strong>${index + 3} min</strong>
            </article>
          `).join("")}
        </div>
      </main>
    `;
  }

  function renderSocial(title, copy, seed) {
    return `
      ${pageHeader()}
      <section class="demo-page-hero">
        <div class="demo-page-fade">
          <span class="demo-page-kicker">${copy.kicker}</span>
          <h1>${title}</h1>
          <p>${copy.text}</p>
        </div>
        <img class="demo-page-fade delay-1" src="${imageFor(seed)}" alt="">
      </section>
      <main class="demo-page-body">
        <div class="demo-social-grid demo-page-fade delay-2">
          ${["Facebook", "Twitter", "LinkedIn", "Instagram"].map((name, index) => `
            <article class="demo-social-tile">
              <strong>${name}</strong>
              <h3>${cardTitles[index]}</h3>
              <p>Channel-specific update with a distinct social dashboard layout.</p>
            </article>
          `).join("")}
        </div>
      </main>
    `;
  }

  function openGeneratedPage(type, text, href) {
    if (type === "home") {
      closeGeneratedPage();
      return;
    }

    const copy = categoryCopy[type] || categoryCopy.generic;
    const title = pageTitle(type, text);
    const seed = `${type}-${title}-${href || ""}`;
    const overlay = getOverlay();
    const renderers = {
      post: renderPost,
      category: renderCategory,
      author: renderAuthor,
      shop: renderShop,
      contact: renderContact,
      search: renderSearch,
      social: renderSocial
    };

    overlay.dataset.pageType = type;
    overlay.innerHTML = (renderers[type] || renderGeneric)(title, copy, seed, type);

    requestAnimationFrame(() => overlay.classList.add("is-open"));
  }

  function closeGeneratedPage() {
    const overlay = document.querySelector(".demo-page-overlay");
    if (overlay) overlay.classList.remove("is-open");
  }

  document.addEventListener("click", function (event) {
    const homeButton = event.target.closest("[data-demo-home]");
    if (homeButton) {
      event.preventDefault();
      closeGeneratedPage();
      return;
    }

    const link = event.target.closest("a");
    if (link) {
      const href = link.getAttribute("href") || "";
      if (href.startsWith("javascript:") || link.classList.contains("setColor")) return;

      event.preventDefault();
      const text = cleanText(link.textContent) || cleanText(link.getAttribute("title")) || "Blogar page";
      openGeneratedPage(classifyLink(link, text), text, href);
      return;
    }

    const button = event.target.closest("button");
    if (button && !button.closest(".demo-page-overlay")) {
      event.preventDefault();
      const text = cleanText(button.textContent) || button.getAttribute("aria-label") || "Action";
      openGeneratedPage("generic", text, "");
    }
  });

  document.addEventListener("submit", function (event) {
    const form = event.target;
    const query = cleanText(new FormData(form).get("s")) || cleanText(form.querySelector("input")?.value) || "Latest technology";
    event.preventDefault();
    openGeneratedPage("search", `Search results for ${query}`, "");
  });
})();
