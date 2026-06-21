# پورتفولیوی وحید درپا — راهنما

سایت ایستا (HTML/CSS/JS) با همان طراحی سیاه‌وسفید و رنگ‌گرفتنِ کارها روی هاور.
گالری‌ها از روی فایل‌های `data/*.json` ساخته می‌شوند، پس افزودن نمونه‌کار آسان است.

## ساختار پوشه‌ها

```
.
├─ index.html          صفحهٔ اصلی (بخش‌های ثابت: هیرو، ویدیو، درباره، تماس)
├─ styles.css          استایل‌ها
├─ app.js              ساختِ گالری‌ها از روی داده + تعامل‌ها
├─ data/
│  ├─ works.json       نمونه‌کارها (برندینگ/سوشال)
│  ├─ logos.json       لوگوها
│  └─ art.json         هنر دیجیتال
├─ images/
│  ├─ portrait.jpg
│  ├─ works/   logos/   art/
├─ admin/              داشبورد اختیاریِ آپلود (Decap CMS)
└─ netlify.toml
```

---

## ۱) پیش‌نمایش روی سیستم خودت (ویندوز)

چون گالری با `fetch` فایل‌های JSON را می‌خواند، نباید `index.html` را مستقیم باز کنی؛ یک سرور سادهٔ محلی لازم است. در پوشهٔ پروژه، در PowerShell:

```powershell
npx serve .
```

بعد آدرسی که می‌دهد (مثل `http://localhost:3000`) را در مرورگر باز کن.

---

## ۲) آنلاین‌کردن: GitHub + Netlify (رایگان)

۱. در [github.com](https://github.com) یک ریپازیتوری جدید بساز (مثلاً `portfolio`).
۲. کل محتوای این پوشه را داخل آن ریپو بگذار و پوش کن:

```powershell
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/USERNAME/portfolio.git
git push -u origin main
```

۳. در [netlify.com](https://app.netlify.com) با همان حساب GitHub وارد شو →
   **Add new site → Import an existing project → GitHub → انتخاب ریپو**.
   مرحلهٔ build را خالی بگذار (Publish directory = `.`) و **Deploy** بزن.
۴. چند ثانیه بعد یک لینک می‌گیری مثل `https://random-name.netlify.app` — همین را می‌توانی برای شرکت‌ها بفرستی. (در Site settings می‌توانی اسمِ زیر‌دامنه را زیباتر کنی، مثل `vahid-dorpa.netlify.app`.)

از این به بعد، هر `git push` سایت را خودکار به‌روزرسانی می‌کند.

### دامنهٔ اختصاصی (مثل vahiddorpa.com)
یک دامنه از هر فروشندهٔ معتبر بخر، بعد در Netlify: **Domain settings → Add a domain** و طبق راهنمای Netlify رکوردهای DNS را تنظیم کن. گواهی HTTPS رایگان خودکار فعال می‌شود.

---

## ۳) افزودن نمونه‌کار جدید — دو روش

### روش A: با Git (ساده و بدون تنظیمات اضافه) — پیشنهادی برای شروع
۱. تصویر کار را در پوشهٔ مربوط بگذار، مثلاً `images/works/my-new-work.jpg`.
۲. در `data/works.json` یک بلوک جدید به فهرست `items` اضافه کن:

```json
{
  "image": "images/works/my-new-work.jpg",
  "title": "نام پروژه",
  "category": "هویت بصری · برندینگ",
  "accent": "#1E8FA0",
  "size": "third"
}
```

۳. ذخیره کن و پوش کن:

```powershell
git add .
git commit -m "add new work"
git push
```

نکته‌ها:
- `accent` رنگِ غالبِ کار است که روی هاور آشکار می‌شود (کد رنگ مثل `#F2741F`).
- `size` فقط برای گالریِ نمونه‌کارها: `tall` (بلند)، `wide` (تمام‌عرض)، `third` (معمولی).
- برای لوگوها از `data/logos.json` و پوشهٔ `images/logos/`، و برای هنر دیجیتال از `data/art.json` و `images/art/` استفاده کن (ساختارشان ساده‌تر است).

### روش B: داشبورد آپلود (Decap CMS) — اختیاری، بدون کدنویسی
با این روش از طریق یک صفحهٔ وب فرم پر می‌کنی و عکس آپلود می‌کنی؛ خودش در ریپو ثبت و سایت به‌روز می‌شود.

راه‌اندازیِ یک‌بار:
۱. در `admin/config.yml` خط `repo: USERNAME/REPO` را با ریپوی خودت پر کن.
۲. احراز هویتِ GitHub را فعال کن. ساده‌ترین مسیرها:
   - مستندات رسمی Decap برای **GitHub backend**: <https://decapcms.org/docs/github-backend/>
   - یا نسخهٔ مدرن‌تر **Sveltia CMS** که اتصال به GitHub را آسان‌تر می‌کند: <https://github.com/sveltia/sveltia-cms>
۳. بعد از فعال‌سازی، به `https://YOUR-SITE/admin/` برو، با GitHub وارد شو و از بخش «نمونه‌کارها» کار جدید اضافه کن.

> اگر فعلاً نمی‌خواهی درگیر تنظیمات احراز هویت شوی، روش A کاملاً کافی است و سایت بدون آن هم کار می‌کند.

---

## ۴) فعال‌کردن فرم تماس (دریافت پیام در ایمیل)

فرم فعلاً نمونه است. برای دریافت واقعی پیام‌ها:
۱. در [formspree.io](https://formspree.io) رایگان ثبت‌نام کن و یک فرم بساز (ایمیل مقصد: `vahid.dorpa22@gmail.com`).
۲. آدرسی که می‌دهد (مثل `https://formspree.io/f/abcdwxyz`) را در `index.html`، در ویژگیِ `action` فرم، جایگزینِ `your-id-here` کن.
۳. پوش کن. تمام؛ پیام‌ها مستقیم به ایمیلت می‌آیند.

---

## نکات تصویر
- بهترین کیفیت/سرعت: عرض حدود ۱۰۰۰ تا ۱۴۰۰ پیکسل، فرمت JPG، حجم زیر ۲۰۰ کیلوبایت.
- لوگوها روی کارت سفید بهتر دیده می‌شوند (ترجیحاً پس‌زمینهٔ روشن).
- همهٔ تصویرها خودکار خاکستری می‌شوند و روی هاور رنگی؛ کاری لازم نیست.
