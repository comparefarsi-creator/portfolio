// ---- وحید درپا · پورتفولیو ----
// گالری‌ها از روی فایل‌های data/*.json ساخته می‌شوند.
// برای افزودن کار جدید: یا از داشبورد /admin استفاده کن، یا فایل JSON مربوطه را ویرایش کن.

const $ = (s, el = document) => el.querySelector(s);

async function getJSON(path) {
  const res = await fetch(path, { cache: "no-store" });
  if (!res.ok) throw new Error(path + " : " + res.status);
  return res.json();
}

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function renderWorks(items) {
  const grid = $("#work-grid");
  grid.innerHTML = "";
  items.forEach((w) => {
    const size = ["tall", "wide", "third"].includes(w.size) ? w.size : "third";
    grid.appendChild(
      el(`<article class="work ${size} reveal" tabindex="0" data-colorable style="--accent:${w.accent || "#A9883F"}">
            <img src="${w.image}" alt="${w.title || ""}" loading="lazy">
            <span class="dot"></span>
            <div class="meta"><span class="t">${w.title || ""}</span><span class="c">${w.category || ""}</span></div>
          </article>`)
    );
  });
}

function renderLogos(items) {
  const grid = $("#logo-grid");
  grid.innerHTML = "";
  items.forEach((l) => {
    grid.appendChild(
      el(`<article class="logo reveal" tabindex="0" data-colorable style="--accent:${l.accent || "#A9883F"}">
            <div class="logo-frame"><img src="${l.image}" alt="${l.title || ""}" loading="lazy"></div>
            <span class="dot"></span>
            <div class="logo-cap"><span class="lt">${l.title || ""}</span><span class="lc">${l.category || ""}</span></div>
          </article>`)
    );
  });
}

function renderArt(items) {
  const grid = $("#art-grid");
  grid.innerHTML = "";
  items.forEach((a) => {
    grid.appendChild(
      el(`<figure class="art reveal" data-colorable style="--accent:${a.accent || "#A9883F"}">
            <img src="${a.image}" alt="${a.title || "آرت‌ورک"}" loading="lazy">
          </figure>`)
    );
  });
}

function initInteractions() {
  // nav background
  const header = $("#header");
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 40);
  addEventListener("scroll", onScroll);
  onScroll();

  // reveal on scroll
  const io = new IntersectionObserver(
    (e) => e.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }),
    { threshold: 0.16 }
  );
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

  // touch / no-hover: colorize as items enter viewport
  if (matchMedia("(hover:none)").matches) {
    const c = new IntersectionObserver(
      (e) => e.forEach((x) => x.target.classList.toggle("colorize", x.isIntersecting)),
      { threshold: 0.5 }
    );
    document.querySelectorAll(".work,.logo,.art").forEach((n) => c.observe(n));
  }

  // custom color-dropper cursor (fine pointer only)
  const cur = $("#cursor");
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    addEventListener("mousemove", (e) => { cur.style.left = e.clientX + "px"; cur.style.top = e.clientY + "px"; });
    document.querySelectorAll("[data-colorable]").forEach((n) => {
      const c = getComputedStyle(n).getPropertyValue("--accent").trim();
      n.addEventListener("mouseenter", () => { cur.classList.add("big"); cur.style.setProperty("--c", c); });
      n.addEventListener("mouseleave", () => cur.classList.remove("big"));
    });
  } else {
    cur.style.display = "none";
  }

  // reel click → open motion portfolio
  const reel = $(".reel");
  if (reel && reel.dataset.href) reel.addEventListener("click", () => window.open(reel.dataset.href, "_blank"));

  // contact form (uses Formspree if action is set; otherwise shows demo confirmation)
  const form = $("#contact-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      const msg = $("#fmsg");
      const notConfigured = form.getAttribute("action").includes("your-id-here");
      if (notConfigured) {
        e.preventDefault();
        msg.textContent = "فرم هنوز به سرویس ایمیل وصل نشده (راهنما در README).";
        msg.classList.add("show");
        setTimeout(() => msg.classList.remove("show"), 4000);
        return;
      }
      e.preventDefault();
      try {
        const r = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        msg.textContent = r.ok ? "پیامت ثبت شد — ممنون!" : "خطا در ارسال؛ دوباره تلاش کن.";
        if (r.ok) form.reset();
      } catch {
        msg.textContent = "خطا در ارسال؛ دوباره تلاش کن.";
      }
      msg.classList.add("show");
      setTimeout(() => msg.classList.remove("show"), 4000);
    });
  }
}

(async function () {
  try {
    const [works, logos, art] = await Promise.all([
      getJSON("data/works.json"),
      getJSON("data/logos.json"),
      getJSON("data/art.json"),
    ]);
    renderWorks(works.items || []);
    renderLogos(logos.items || []);
    renderArt(art.items || []);
  } catch (err) {
    console.error("خطا در بارگذاری داده‌ها:", err);
    const w = $("#work-grid");
    if (w) w.innerHTML = '<p style="color:var(--muted)">برای دیدن گالری، سایت را از طریق یک سرور اجرا کن (مثلاً <code>npx serve</code>) یا آنلاینش کن.</p>';
  } finally {
    initInteractions();
  }
})();
