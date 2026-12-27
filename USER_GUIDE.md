# QQB Studio User Guide / ব্যবহার-নির্দেশিকা

Every menu in the app also has these instructions built in. Press **Guide / নির্দেশনা** at the top of any page.
অ্যাপের প্রতিটি মেনুতেও এই নির্দেশনা আছে — যেকোনো পাতার উপরে **নির্দেশনা** চাপুন।

**Contents / সূচি:** [English](#english) · [বাংলা](#বাংলা)

---

## English

### 1. Projects
1. Press **New project** and give it a name, or press **Open sample project** to practise.
2. Press **Open** on a project. All the other menus now work on that project.
3. Your work saves automatically in this browser.
4. Use the **EN / বাংলা** button at the top to change the language at any time.

### 2. Sources (bring in data)
1. **Add text:** paste a transcript, give it a title and, optionally, a folder (e.g. Interviews).
2. **Upload files:** choose one or many files: `.txt`, `.docx`, `.pdf`, images, audio (`.mp3 .wav .m4a`) or video (`.mp4 .webm`).
3. **Survey CSV:** upload a `.csv` file, then choose a role for each column:
   - **Respondent ID** names each case.
   - **Open answer** is the text to code.
   - **Attribute** is a fixed value, such as gender or department.

   Then press **Import rows as cases**.
4. Use **Folder** to group sources, and **Code** to start coding one.

### 3. Coding
1. Choose a source at the top.
2. Mark the part you want to code:
   - **Text:** select with the mouse. On a phone, long-press and drag.
   - **Image:** drag a box on the picture.
   - **Audio/Video:** play it, then press **Set start** and **Set end**.
3. In the bottom bar, choose a code, or type a new code name.
4. Press **Code**.
5. Tap a coloured part to see its codes, and press **Uncode** to remove one.
6. **Transcripts:** press **Edit text** to add one. While the media plays, press **Insert timestamp** to add `[mm:ss]`. Clicking a timestamp later jumps the player there.

Text can only be edited before it has text coding, so finish the transcript first.

### 4. Codes (codebook)
1. Create codes. Choose a **Parent** to make a sub-code.
2. Write a **Definition** for each code.
3. Press **View** to see every reference (quote) with its source.
4. Rename, recolour, move, **Merge** or **Delete** codes as your analysis develops.

### 5. Cases
1. Add attributes, e.g. Gender, Level, Department.
2. Type each case's values in the table. Spell values the same way every time.

### 6. Memos & links
1. Write memos and link them to a source or a code. They are dated automatically.
2. Add relationships between codes, e.g. *Time saving → leads to → Reduced library use*.

### 7. Queries
- **Word frequency:** shows the most used words. Add speaker labels, like "Interviewer", to the exclude list.
- **Text search:** finds a word with its context. **Code all** codes every result to a code at once, as the word, sentence or paragraph.
- **Matrix coding:** a table of codes × cases or codes × attribute values. Tap a cell to read its quotes.
- **Co-occurrence:** shows which codes appear together.
- **Coding comparison:** measures inter-coder reliability.
  1. Each coder chooses their name in **Coder** at the top before coding.
  2. Choose Coder A and Coder B to see percent agreement and Cohen's kappa for each code.
  3. As a rough guide, kappa of 0.75 or more is excellent and 0.40–0.75 is fair to good.

Every result can be downloaded as CSV.

### 8. Visualize
**Code chart**, **Hierarchy**, **Word cloud** and **Network map**. On the network map:
- Drag circles to move them.
- Tap a circle to highlight its links.
- Download the map as SVG for papers.

### 9. Reports
- **Word report (.doc):** every code with its definition, counts and quotes, plus memos. It is ready for your Findings section.
- **CSV files:** coded segments, codebook and code counts.
- **Export project (.qqb):** use it for backups or to share with a colleague. Tick **Include media files** to include audio, video and images.
- **Project settings:** rename the project and add or remove coders.

### 10. Statistics (right menu, blue)

1. **Data upload** — CSV with one row per respondent and one column per item (PE1, PE2 …). Text columns (Gender, Level) become group variables.
2. **Data screening** — check missing values, straight-lining, outliers (|z| > 3.29, Mahalanobis p < 0.001), normality (skewness ±2, kurtosis ±7, Shapiro–Wilk, Mardia) and common method bias (Harman < 50%). Exclude flagged rows with one click; restore them any time.
3. **Basic tests** — correlation, t-test/ANOVA (with Levene, post-hoc and non-parametric tests), paired tests, chi-square, regression with diagnostics, Cronbach's α, mediation (bootstrap CI) and moderation (simple slopes).
4. **EFA** — tick items, choose extraction and rotation, read KMO, Bartlett, eigenvalues, scree plot and loadings; press "Use these factors as constructs".
5. **Model builder** — constructs (reflective or formative), paths (hypotheses) and moderators. Mediation is found automatically.
6. **PLS-SEM** — Reliability & validity → Discriminant validity → Structural model → Advanced PLS (fit, full collinearity VIF, PLSpredict, IPMA, multi-group analysis, construct scores).
7. **CB-SEM / CFA (ML)** — run CFA first, then CB-SEM. Read the fit table, loadings with S.E., C.R. and P, CR/AVE/MSV, HTMT, indirect effects (bootstrap) and modification indices. Add an error covariance only within a construct and only when it makes sense.
8. **Word report** — all tables numbered for your results chapter.

### 11. Bibliometrics (right menu, purple)

1. **Data** — import Scopus CSV (all information, with references) or Web of Science plain text / tab-delimited (full record and cited references). Several files are merged and duplicates removed. Clean terms: merge synonyms, remove generic words.
2. **Overview, Top lists, Cited references, Laws** — performance analysis: growth, authors, sources, countries, h- and g-index, Lotka and Bradford.
3. **Network, Thematic map, Trends** — science mapping with automatic clusters; download SVG.
4. **To qualitative analysis** — send abstracts to Sources to screen and code them for a review.

### Tips
- Export a backup after every coding session.
- Data lives in one browser on one device. Clearing browser data deletes it unless you have a backup.
- PDF and Word import need internet the first time.

---

## বাংলা

### ১. প্রজেক্ট
1. **নতুন প্রজেক্ট** চেপে নাম দিন, অথবা অনুশীলনের জন্য **নমুনা প্রজেক্ট খুলুন** চাপুন।
2. প্রজেক্টে **খুলুন** চাপুন — উপরের সব মেনু তখন এই প্রজেক্টে কাজ করবে।
3. কাজ এই ব্রাউজারে স্বয়ংক্রিয়ভাবে সেভ হয়।
4. উপরের **EN / বাংলা** বাটনে যেকোনো সময় ভাষা বদলান।

### ২. সোর্স (ডেটা আনা)
1. **লেখা যোগ:** ট্রান্সক্রিপ্ট পেস্ট করুন, শিরোনাম দিন, চাইলে ফোল্ডার দিন (যেমন Interviews)।
2. **ফাইল আপলোড:** এক বা একাধিক ফাইল বাছুন — `.txt`, `.docx`, `.pdf`, ছবি, অডিও বা ভিডিও।
3. **সার্ভে CSV:** `.csv` ফাইল আপলোড করে প্রতিটি কলামের ভূমিকা বাছুন:
   - **উত্তরদাতার ID** দিয়ে প্রতিটি কেসের নাম হয়।
   - **খোলা উত্তর** হলো যে লেখা কোড করবেন।
   - **অ্যাট্রিবিউট** হলো স্থির মান, যেমন লিঙ্গ বা বিভাগ।

   তারপর **সারিগুলো কেস হিসেবে আনুন** চাপুন।
4. **ফোল্ডার** দিয়ে সোর্স সাজান; **কোড করুন** চাপলে কোডিং শুরু হবে।

### ৩. কোডিং
1. উপরে একটি সোর্স বাছুন।
2. যে অংশ কোড করবেন সেটা চিহ্নিত করুন:
   - **লেখা:** মাউস দিয়ে সিলেক্ট করুন। ফোনে লম্বা চাপ দিয়ে টানুন।
   - **ছবি:** ছবির ওপর টেনে বক্স আঁকুন।
   - **অডিও/ভিডিও:** চালিয়ে **শুরু ধরুন** ও **শেষ ধরুন** চাপুন।
3. নিচের বারে কোড বাছুন বা নতুন কোডের নাম লিখুন।
4. **কোড করুন** চাপুন।
5. রঙিন অংশে চাপ দিলে তার কোড দেখাবে; **আনকোড** দিয়ে সরানো যায়।
6. **ট্রান্সক্রিপ্ট:** **লেখা সম্পাদনা** চেপে যোগ করুন। মিডিয়া চলার সময় **টাইমস্ট্যাম্প বসান** চাপলে `[mm:ss]` বসবে। পরে টাইমস্ট্যাম্পে চাপলে প্লেয়ার সেখানে চলে যাবে।

লেখায় কোডিং শুরু হলে লেখা আর বদলানো যায় না, তাই আগে ট্রান্সক্রিপ্ট শেষ করুন।

### ৪. কোড (কোডবুক)
1. কোড বানান; **প্যারেন্ট** বাছলে সাব-কোড হবে।
2. প্রতিটি কোডের **সংজ্ঞা** লিখুন।
3. **দেখুন** চাপলে সোর্সসহ সব উদ্ধৃতি দেখাবে।
4. বিশ্লেষণ এগোলে নাম, রঙ, অবস্থান বদলান, **Merge** বা **মুছুন**।

### ৫. কেস
1. Gender, Level, Department ধরনের অ্যাট্রিবিউট যোগ করুন।
2. টেবিলে প্রতিটি কেসের মান লিখুন। মান সবখানে একই বানানে লিখুন।

### ৬. মেমো ও লিংক
1. মেমো লিখে কোনো সোর্স বা কোডের সাথে যুক্ত করুন; তারিখ নিজে বসে।
2. কোডের মধ্যে সম্পর্ক যোগ করুন, যেমন *Time saving → leads to → Reduced library use*।

### ৭. কোয়েরি
- **শব্দ-গণনা:** সবচেয়ে বেশি ব্যবহৃত শব্দ দেখায়। “Interviewer” ধরনের বক্তার নাম বাদ দেওয়ার ঘরে লিখুন।
- **টেক্সট সার্চ:** প্রসঙ্গসহ শব্দ খোঁজে। **সব কোড করুন** চাপলে সব ফল একসাথে একটি কোডে যায় (শব্দ, বাক্য বা অনুচ্ছেদ)।
- **ম্যাট্রিক্স কোডিং:** কোড × কেস বা কোড × অ্যাট্রিবিউট টেবিল; ঘরে চাপ দিলে উদ্ধৃতি দেখাবে।
- **কো-অকারেন্স:** কোন কোডগুলো একসাথে আসে।
- **কোডিং তুলনা (kappa):** ইন্টার-কোডার নির্ভরযোগ্যতা মাপে।
  1. প্রত্যেক কোডার কোডিংয়ের আগে উপরের **কোডার** থেকে নিজের নাম বাছবেন।
  2. কোডার A ও B বাছলে প্রতিটি কোডের মিল (%) ও Cohen's kappa দেখাবে।
  3. মোটামুটি হিসেবে kappa ০.৭৫ বা বেশি হলে চমৎকার, ০.৪০–০.৭৫ হলে মোটামুটি থেকে ভালো।

প্রতিটি ফল CSV হিসেবে নামানো যায়।

### ৮. ভিজুয়ালাইজ
**কোড চার্ট**, **হায়ারার্কি**, **ওয়ার্ড ক্লাউড** ও **নেটওয়ার্ক ম্যাপ**। নেটওয়ার্ক ম্যাপে:
- বৃত্ত টেনে সরানো যায়।
- বৃত্তে চাপ দিলে তার সংযোগ হাইলাইট হয়।
- পেপারের জন্য ম্যাপটি SVG হিসেবে নামানো যায়।

### ৯. রিপোর্ট
- **Word রিপোর্ট (.doc):** প্রতিটি কোডের সংজ্ঞা, গণনা ও উদ্ধৃতি, সাথে মেমো — ফলাফল অংশ লেখার জন্য প্রস্তুত।
- **CSV:** কোডেড অংশ, কোডবুক ও কোড গণনা।
- **প্রজেক্ট এক্সপোর্ট (.qqb):** ব্যাকআপ রাখতে বা সহকর্মীকে দিতে। অডিও, ভিডিও ও ছবিসহ দিতে **মিডিয়া ফাইলসহ** টিক দিন।
- **প্রজেক্ট সেটিং:** প্রজেক্টের নাম বদল এবং কোডার যোগ বা বাদ।

### ১০. পরিসংখ্যান (ডান মেনু, নীল)

1. **ডেটা আপলোড** — প্রতি উত্তরদাতায় একটি সারি ও প্রতি আইটেমে একটি কলামসহ CSV (PE1, PE2 …)। লেখার কলাম (Gender, Level) দলীয় ভ্যারিয়েবল হয়।
2. **ডেটা স্ক্রিনিং** — মিসিং ভ্যালু, একই উত্তর বারবার, আউটলায়ার (|z| > 3.29, Mahalanobis p < 0.001), নরমালিটি (স্কিউনেস ±২, কার্টোসিস ±৭, Shapiro–Wilk, Mardia) ও কমন মেথড বায়াস (Harman < ৫০%) যাচাই করুন। চিহ্নিত সারি এক ক্লিকে বাদ দিন; যেকোনো সময় ফিরিয়ে আনা যায়।
3. **মৌলিক পরীক্ষা** — কোরিলেশন, t-test/ANOVA (Levene, পোস্ট-হক ও নন-প্যারামেট্রিকসহ), পেয়ার্ড টেস্ট, কাই-স্কয়ার, ডায়াগনস্টিকসহ রিগ্রেশন, Cronbach α, মেডিয়েশন (বুটস্ট্র্যাপ CI) ও মডারেশন (সিম্পল স্লোপ)।
4. **EFA** — আইটেম টিক দিন, এক্সট্র্যাকশন ও রোটেশন বাছুন, KMO, Bartlett, আইগেনভ্যালু, স্ক্রি প্লট ও লোডিং দেখুন; তারপর "এই ফ্যাক্টরগুলো কনস্ট্রাক্ট হিসেবে নিন"।
5. **মডেল বিল্ডার** — কনস্ট্রাক্ট (রিফ্লেক্টিভ বা ফরমেটিভ), পাথ (হাইপোথিসিস) ও মডারেটর। মেডিয়েশন নিজে থেকেই ধরা পড়ে।
6. **PLS-SEM** — রিলায়েবিলিটি ও ভ্যালিডিটি → ডিসক্রিমিন্যান্ট ভ্যালিডিটি → স্ট্রাকচারাল মডেল → অ্যাডভান্সড PLS (ফিট, ফুল কোলিনিয়ারিটি VIF, PLSpredict, IPMA, মাল্টি-গ্রুপ, কনস্ট্রাক্ট স্কোর)।
7. **CB-SEM / CFA (ML)** — আগে CFA, তারপর CB-SEM চালান। ফিট টেবিল, S.E., C.R. ও P-সহ লোডিং, CR/AVE/MSV, HTMT, ইনডিরেক্ট ইফেক্ট (বুটস্ট্র্যাপ) ও মডিফিকেশন ইনডেক্স দেখুন। এরর কোভ্যারিয়েন্স কেবল একই কনস্ট্রাক্টের ভেতরে এবং যুক্তিসংগত হলে যোগ করুন।
8. **Word রিপোর্ট** — ফলাফল অধ্যায়ের জন্য ক্রমিক নম্বরসহ সব টেবিল।

### ১১. বিবলিওমেট্রিক্স (ডান মেনু, বেগুনি)

1. **ডেটা** — Scopus CSV (সব তথ্য, রেফারেন্সসহ) বা Web of Science plain text / tab-delimited (full record ও cited references) আনুন। একাধিক ফাইল একত্র হয়, ডুপ্লিকেট বাদ যায়। টার্ম পরিষ্কার করুন: সমার্থক শব্দ একত্র, সাধারণ শব্দ বাদ।
2. **সারসংক্ষেপ, শীর্ষ তালিকা, উদ্ধৃত রেফারেন্স, সূত্র** — পারফরম্যান্স অ্যানালাইসিস: বৃদ্ধি, লেখক, সোর্স, দেশ, h ও g-index, Lotka ও Bradford।
3. **নেটওয়ার্ক, থিমেটিক ম্যাপ, ট্রেন্ড** — স্বয়ংক্রিয় ক্লাস্টারসহ সায়েন্স ম্যাপিং; SVG নামান।
4. **কোয়ালিটেটিভে পাঠান** — রিভিউয়ের জন্য অ্যাবস্ট্রাক্ট সোর্সে পাঠিয়ে স্ক্রিন ও কোড করুন।

### পরামর্শ
- প্রতিবার কোডিং শেষে একটি ব্যাকআপ এক্সপোর্ট করুন।
- ডেটা একটি ডিভাইসের একটি ব্রাউজারে থাকে; ব্রাউজারের ডেটা মুছলে ব্যাকআপ ছাড়া তা হারিয়ে যাবে।
- PDF ও Word আনতে প্রথমবার ইন্টারনেট লাগে।
