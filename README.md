# QQB Studio

**Qualitative, Quantitative and Bibliometric Research Software — free, in your browser, in English and Bangla.**
**কোয়ালিটেটিভ, কোয়ান্টিটেটিভ ও বিবলিওমেট্রিক গবেষণা সফটওয়্যার — ফ্রি, ব্রাউজারেই, বাংলা ও ইংরেজিতে।**

**Open the app / অ্যাপ খুলুন:** https://armanulhaque-ops.github.io/qqbstudio/

---

## English

QQB Studio is a free research tool that brings three kinds of analysis into one project: **qualitative** coding (interviews, focus groups, open survey answers, documents, images, audio and video), **quantitative** statistics (from data screening to structural equation modelling) and **bibliometric** mapping of a research field. It is built for students and researchers who need a simple, low-cost tool, especially in low-resource settings.

### What you can do

- **Import data:** text, Word (.docx), PDF, images, audio, video and survey spreadsheets (.csv). Each CSV row becomes a case, and its attributes are filled in automatically.
- **Code your data:**
  - Text: select a passage and code it.
  - Images: draw a box around the part you want and code it.
  - Audio and video: code a time span. Clickable timestamps in the transcript move the player to that point.
- **Build a codebook:** hierarchical codes (theme › sub-theme), definitions, merging and recolouring.
- **Classify cases:** attributes such as gender, level or department.
- **Write memos and relationships:** analytic memos, and links between codes (for example "leads to" or "contradicts").
- **Run queries:**
  - Word frequency
  - Text search with auto-coding
  - Matrix coding (codes × cases or attributes)
  - Co-occurrence
  - Inter-coder reliability (percent agreement and Cohen's kappa)
- **Visualize:** code chart, hierarchy chart, word cloud and an interactive network map. Maps can be exported as SVG.
- **Report:** a Word theme report with definitions, counts and quotes, CSV exports for Excel or SPSS, and project backup files.
- **Quantify (content analysis):** define variables with keywords, count them across documents of hundreds of pages, review every hit and untick the ones you do not need — counts, codes and reports update automatically. Export a data matrix for SPSS, Excel or R.
- **Bibliometrics:** import Scopus, Web of Science, Lens or Dimensions exports (10,000+ records run smoothly); see annual growth, top authors, sources and countries (with h- and g-index), most cited documents and references, Lotka's and Bradford's laws, keyword co-occurrence, co-authorship, country, co-citation and bibliographic-coupling networks with automatic clusters, a thematic map and trend topics — then send abstracts to qualitative coding.
- **Data screening:** missing values (mean, median or listwise), straight-lining, univariate (|z| > 3.29) and multivariate (Mahalanobis) outliers with one-click exclusion, skewness, kurtosis, Shapiro–Wilk, Mardia's test, Harman's single-factor test and the respondent profile.
- **Basic tests:** Pearson and Spearman correlation; t-test and ANOVA with Levene's test, Bonferroni post-hoc, Mann–Whitney and Kruskal–Wallis; paired t-test and Wilcoxon; chi-square; regression with VIF, Durbin–Watson and residual checks; Cronbach's α with item-total statistics; mediation (bootstrap) and moderation (simple slopes, Johnson–Neyman).
- **EFA:** KMO, Bartlett, eigenvalues, scree plot, principal axis or principal components, varimax or promax rotation, communalities and factor reliability.
- **PLS-SEM:** loadings with outer VIF, Cronbach's α, rho_A, CR, AVE, Fornell–Larcker, HTMT with bootstrap CI, cross-loadings, bootstrapped paths, mediation summary (VAF and type), moderation with simple slopes, R², f², BIC, Q²predict, SRMR, d_ULS, NFI, full collinearity VIF, PLSpredict, IPMA, multi-group analysis and construct scores for higher-order models.
- **CFA and CB-SEM (maximum likelihood):** χ², CMIN/DF, GFI, AGFI, NFI, IFI, TLI, CFI, RMSEA with 90% CI and PCLOSE, SRMR, AIC, BIC; unstandardised and standardised estimates with S.E., C.R. and P; CR, AVE, MSV, MaxR(H), HTMT; indirect effects with delta-method and bootstrap tests; modification indices.
- **Step-by-step flow guides** on the Home page for qualitative, quantitative and bibliometric work, with "why" and "what you get" for each step and buttons that open the right menu.
- **Switch language:** move between English and Bangla menus at any time. Every menu has step-by-step instructions built in.

### Privacy

All data stays in the user's own browser on their own device. Nothing is uploaded to any server, which makes the tool suitable for sensitive research data. Users should export a backup (`.qqb` file) regularly.

### How to use

1. Open the website, register, and open the app. You can also download `QQBStudio.html` and open it on your computer; no installation is needed.
2. Open the **sample project** to learn, or create a new project.
3. The left menu (green) holds qualitative analysis; the right menu holds quantitative statistics (blue) and bibliometrics (purple). Scroll down on the Home page for the step-by-step flow guides.

See [USER_GUIDE.md](USER_GUIDE.md) for a full step-by-step guide.

### Notes

- Importing PDF or Word files needs an internet connection the first time.
- Automatic transcription is not included. Type or paste transcripts, using timestamps like `[01:25]`.
- Projects are stored per browser. To move a project to another computer or to a colleague, use **Reports › Export project**, then **Projects › Import**.

---

## বাংলা

QQB Studio একটি ফ্রি গবেষণা টুল, যেখানে একই প্রজেক্টে তিন ধরনের বিশ্লেষণ করা যায়: **কোয়ালিটেটিভ** কোডিং (সাক্ষাৎকার, FGD, সার্ভের খোলা উত্তর, ডকুমেন্ট, ছবি, অডিও ও ভিডিও), **কোয়ান্টিটেটিভ** পরিসংখ্যান (ডেটা স্ক্রিনিং থেকে স্ট্রাকচারাল ইকুয়েশন মডেলিং) এবং গবেষণা ক্ষেত্রের **বিবলিওমেট্রিক** ম্যাপিং। এটি বানানো হয়েছে এমন শিক্ষার্থী ও গবেষকদের জন্য, যাঁদের সহজ ও খরচবিহীন একটি টুল দরকার।

### যা যা করা যায়

- **ডেটা আনা:** লেখা, Word, PDF, ছবি, অডিও, ভিডিও আর সার্ভে CSV। CSV-র প্রতিটি সারি একটি কেস হয়, আর অ্যাট্রিবিউট নিজে থেকেই বসে যায়।
- **কোডিং:**
  - লেখা: অংশ সিলেক্ট করে কোড দিন।
  - ছবি: যে অংশ কোড করবেন তার চারপাশে বক্স আঁকুন।
  - অডিও-ভিডিও: নির্দিষ্ট সময়-অংশ কোড করুন। ট্রান্সক্রিপ্টের টাইমস্ট্যাম্পে চাপলে প্লেয়ার সেখানে চলে যায়।
- **কোডবুক:** থিম › সাব-থিম, সংজ্ঞা, Merge আর রঙ বদল।
- **কেস ও শ্রেণিবিন্যাস:** Gender, Level, Department ধরনের অ্যাট্রিবিউট।
- **মেমো ও সম্পর্ক:** বিশ্লেষণের নোট, আর কোডের মধ্যে সম্পর্ক।
- **কোয়েরি:**
  - শব্দ-গণনা
  - টেক্সট সার্চ (সব ফল একসাথে কোড করার সুবিধাসহ)
  - ম্যাট্রিক্স কোডিং
  - কো-অকারেন্স
  - ইন্টার-কোডার নির্ভরযোগ্যতা (Cohen's kappa)
- **ভিজুয়ালাইজেশন:** কোড চার্ট, হায়ারার্কি, ওয়ার্ড ক্লাউড আর নেটওয়ার্ক ম্যাপ।
- **রিপোর্ট:** উদ্ধৃতিসহ Word থিম রিপোর্ট, CSV ফাইল আর প্রজেক্টের ব্যাকআপ।
- **পরিমাপ (কনটেন্ট অ্যানালাইসিস):** কিওয়ার্ডসহ ভেরিয়েবল দিন, শত শত পৃষ্ঠার ডকুমেন্টে গণনা করুন, প্রতিটি অংশ যাচাই করে অপ্রয়োজনীয়গুলোর টিক তুলে দিন — সংখ্যা, কোড ও রিপোর্ট নিজে থেকে হালনাগাদ হয়। SPSS/Excel/R-এর জন্য ডেটা ম্যাট্রিক্স।
- **বিবলিওমেট্রিক্স:** Scopus, Web of Science, Lens বা Dimensions-এর এক্সপোর্ট আনুন; বার্ষিক বৃদ্ধি, শীর্ষ লেখক-জার্নাল-দেশ (h-index সহ), সবচেয়ে বেশি সাইটেড ডকুমেন্ট ও রেফারেন্স, Lotka ও Bradford-এর সূত্র, ক্লাস্টারসহ কিওয়ার্ড/সহলেখক/দেশ/কো-সাইটেশন/বিবলিওগ্রাফিক কাপলিং নেটওয়ার্ক, থিম্যাটিক ম্যাপ ও ট্রেন্ড — তারপর প্রতিটি অ্যাবস্ট্রাক্ট কোয়ালিটেটিভ কোডিংয়ে পাঠান।
- **ডেটা স্ক্রিনিং:** মিসিং ভ্যালু (গড়, মিডিয়ান বা listwise), একই উত্তর বারবার, ইউনিভেরিয়েট ও মাল্টিভেরিয়েট (Mahalanobis) আউটলায়ার এক ক্লিকে বাদ, স্কিউনেস, কার্টোসিস, Shapiro–Wilk, Mardia টেস্ট, Harman টেস্ট ও উত্তরদাতার প্রোফাইল।
- **মৌলিক পরীক্ষা:** Pearson ও Spearman কোরিলেশন; Levene, Bonferroni পোস্ট-হক, Mann–Whitney ও Kruskal–Wallis সহ t-test ও ANOVA; পেয়ার্ড t-test ও Wilcoxon; কাই-স্কয়ার; VIF, Durbin–Watson ও রেসিডুয়াল যাচাইসহ রিগ্রেশন; আইটেম-টোটালসহ Cronbach α; মেডিয়েশন (বুটস্ট্র্যাপ) ও মডারেশন (সিম্পল স্লোপ, Johnson–Neyman)।
- **EFA:** KMO, Bartlett, আইগেনভ্যালু, স্ক্রি প্লট, varimax বা promax রোটেশন, কমিউনালিটি ও ফ্যাক্টরের রিলায়েবিলিটি।
- **PLS-SEM:** আউটার VIF-সহ লোডিং, α, rho_A, CR, AVE, Fornell–Larcker, HTMT, ক্রস-লোডিং, বুটস্ট্র্যাপ পাথ, মেডিয়েশন সারাংশ (VAF ও ধরন), সিম্পল স্লোপসহ মডারেশন, R², f², Q²predict, SRMR, NFI, ফুল কোলিনিয়ারিটি VIF, PLSpredict, IPMA, মাল্টি-গ্রুপ অ্যানালাইসিস।
- **CFA ও CB-SEM (ম্যাক্সিমাম লাইকলিহুড):** χ², CMIN/DF, GFI, AGFI, NFI, IFI, TLI, CFI, RMSEA (৯০% CI ও PCLOSE), SRMR; S.E., C.R. ও P-সহ এস্টিমেট; CR, AVE, MSV, HTMT; ইনডিরেক্ট ইফেক্ট (বুটস্ট্র্যাপসহ); মডিফিকেশন ইনডেক্স।
- **ধাপে ধাপে ফ্লো-গাইড:** হোম পেজে কোয়ালিটেটিভ, কোয়ান্টিটেটিভ ও বিবলিওমেট্রিক কাজের তীরচিহ্নসহ গাইড — প্রতিটি ধাপ কেন আর কী পাবেন।

### গোপনীয়তা

সব ডেটা ব্যবহারকারীর নিজের ডিভাইসের ব্রাউজারেই থাকে, কোনো সার্ভারে যায় না। তাই সংবেদনশীল গবেষণা-ডেটার জন্যও এটি নিরাপদ। নিয়মিত ব্যাকআপ (`.qqb` ফাইল) এক্সপোর্ট করে রাখুন।

### কীভাবে শুরু করবেন

1. উপরের লিংকটি Chrome, Edge বা Firefox-এ খুলুন। অথবা `index.html` ফাইল ডাউনলোড করে কম্পিউটারে খুলুন; কোনো ইনস্টল লাগে না।
2. শেখার জন্য **নমুনা প্রজেক্ট** খুলুন, অথবা নতুন প্রজেক্ট বানান।
3. বাঁ দিকের মেনু (সবুজ) কোয়ালিটেটিভ; ডান দিকে কোয়ান্টিটেটিভ (নীল) ও বিবলিওমেট্রিক (বেগুনি)। হোম পেজে নিচে ধাপে ধাপে ফ্লো-গাইড আছে।

বিস্তারিত নির্দেশনা আছে [USER_GUIDE.md](USER_GUIDE.md) ফাইলে।

---

## Developers / নির্মাতা

**Prof. Dr. Md. Armanul Haque**, Department of Information Science and Library Management, University of Rajshahi, Bangladesh

**Prof. Dr. A K M Kanak Pervez**, Department of Agronomy and Agricultural Extension, University of Rajshahi, Bangladesh

**Md Sadikur Rahman**, Undergraduate student, BSc in Mechatronics Engineering, Rajshahi University of Engineering & Technology (RUET), Bangladesh

## How to cite / সাইটেশন

Haque, M. A., Pervez, A. K. M. K., & Rahman, M. S. (2026). *QQB Studio: Qualitative, quantitative and bibliometric research software* (Version 1.0.0) [Computer software]. https://github.com/armanulhaque-ops/qqbstudio

## Development & AI assistance / নির্মাণ ও AI-র সহায়তা

QQB Studio is developed by Prof. Dr. Md. Armanul Haque, Prof. Dr. A K M Kanak Pervez and Md Sadikur Rahman. The program code was written with the assistance of an AI model (Claude, by Anthropic), under the developers' direction.

QQB Studio-এর নির্মাতা অধ্যাপক ড. মো. আরমানুল হক, অধ্যাপক ড. এ কে এম কনক পারভেজ ও মো. সাদিকুর রহমান। প্রোগ্রামের কোড তাঁদের নির্দেশনায় একটি AI মডেলের (Anthropic-এর Claude) সহায়তায় লেখা হয়েছে।

## Trademarks / ট্রেডমার্ক

QQB Studio is an independent project and is not affiliated with or endorsed by any other software maker. Product names mentioned anywhere (for example file formats such as Excel or databases such as Scopus) are trademarks of their respective owners.

QQB Studio একটি স্বাধীন প্রকল্প; অন্য কোনো সফটওয়্যার নির্মাতার সাথে এর কোনো সম্পর্ক বা অনুমোদন নেই। উল্লিখিত পণ্যের নাম (যেমন Excel বা Scopus) তাদের নিজ নিজ মালিকের ট্রেডমার্ক।

## Third-party components / তৃতীয় পক্ষের উপাদান

Statistical methods are implemented directly in the app (PLS-SEM with the path weighting scheme and bootstrapping; CFA by maximum likelihood); results should be cross-checked with established software for publication.

Loaded from public CDNs only when needed, under their own open-source licences: [pdf.js](https://github.com/mozilla/pdf.js) (Apache-2.0), [mammoth.js](https://github.com/mwilliamson/mammoth.js) (BSD-2-Clause), and the Hanken Grotesk and Hind Siliguri fonts from Google Fonts (SIL Open Font License).

## License / লাইসেন্স

MIT License — free to use, share and modify, with credit to the developers. See [LICENSE](LICENSE).

---

## Website files / ওয়েবসাইটের ফাইল

| File / ফাইল | What it is / কী |
| --- | --- |
| `index.html` | Website: features, registration, download, citation, privacy, FAQ / ওয়েবসাইট |
| `app/index.html` | The QQB Studio app, online version (asks visitors to register first) / অনলাইন অ্যাপ |
| `QQBStudio.html` | The same app as one file for offline use / অফলাইন অ্যাপ |
| `admin.html` | Developer dashboard: users, growth, countries, full list (needs the secret admin key; see DEVELOPER_GUIDE.md in the source package) / ডেভেলপার ড্যাশবোর্ড |
| `config.js` | Settings: registration URL, contact email, GitHub link, DOI, version / সেটিংস |
| `registration.gs` | Google Apps Script that saves registrations in your Google Sheet and serves them to the dashboard / রেজিস্ট্রেশন শিট ও ড্যাশবোর্ডের কোড |
| `assets/` | Screenshots / স্ক্রিনশট |
| `.nojekyll` | Tells GitHub Pages to serve every file as it is / GitHub Pages-এর জন্য |

### Publish / প্রকাশ

1. Upload all files in this folder to a GitHub repository and turn on **Settings › Pages** (branch `main`). / এই ফোল্ডারের সব ফাইল GitHub রিপোজিটরিতে আপলোড করে **Settings › Pages** চালু করুন।
2. Set up registration: follow the steps at the top of `registration.gs`, then paste the web-app URL into `REG_ENDPOINT` in `config.js`. / `registration.gs`-এর ধাপ অনুসরণ করে URL টি `config.js`-এর `REG_ENDPOINT`-এ বসান।
3. Fill in `CONTACT_EMAIL`, `GITHUB_URL` and, after the Zenodo release, `DOI` in `config.js`. / `config.js`-এ ইমেইল, GitHub লিংক ও DOI বসান।
4. Optional: add your own domain under **Settings › Pages › Custom domain**. / চাইলে নিজের ডোমেইন যুক্ত করুন।

Registration is a light sign-up for counting users, not a security lock: anyone with the offline file can still use the app. / রেজিস্ট্রেশন ব্যবহারকারী গণনার জন্য, তালা নয়: অফলাইন ফাইল দিয়ে যে কেউ অ্যাপ চালাতে পারবেন।
