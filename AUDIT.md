# Mushafi - Quran & Recitation | مصحفي : قرآن و تسميع
## Website audit • 20 December 2026 • Phase 1

Website main 6f67556, Android release/internal-5.7.32 3baec77. Android source examined read-only. Physical Samsung SM-S928B, already installed isolated audit preview 5.7.45 (63), not the signed 1.0 (64) build. Phone checks establish visible catalog availability, not successful playback of every file or production acceptance.

### Public routes and existing content

All nine public files responded with HTTP 200 and matched the supplied ZIP and GitHub checkout after normalizing line endings. Preserve the project path, relative links and filenames exactly.

- https://simed1.github.io/mushafi/ and [index.html](https://simed1.github.io/mushafi/index.html) — English-first bilingual hero, features, reasons, screenshots, resources, download and support. Keep #download and #support. Replace the old Quran & Tafsir branding with the full names above and the real logo.
- [privacy.html](https://simed1.github.io/mushafi/privacy.html) — public privacy policy. Preserve #ar #en #about #changes #children #choices #contact #downloads #location #mic #reading #retention #security #summary.
- [delete-data.html](https://simed1.github.io/mushafi/delete-data.html) — deletion instructions, #ar and #en. Preserve mailto:sidimohamedebnou@gmail.com and ?subject=Mushafi%20data%20deletion%20request. Support uses the same address.
- [terms.html](https://simed1.github.io/mushafi/terms.html) — terms. All four main pages link to home, privacy, deletion and terms. [404.html](https://simed1.github.io/mushafi/404.html) links home and privacy.
- assets/style.css, assets/logo.png, assets/favicon.png, assets/screenshot-home.jpg. The reader JPG reference is commented out and the file is absent. HOW-TO-PUBLISH.txt documents publication and Play policy endpoints. Preserve both policy URLs even though the actual Console settings were not inspected.
- [Official Android listing](https://play.google.com/store/apps/details?id=com.sidiebnou.mushafi). Treat as pending review per owner. In Phase 2 default appIsLive to false and show «قريبًا على Google Play» / “Coming soon on Google Play” until confirmed.

### Audio catalog

Source under app/src/main/assets throughout unless noted. mushaf/app.js RECITERS, loadCatalog, reciterList, recitationChapters and openReciters, plus Android AudioStore.kt. Counted the merged preview catalog, including remote entries. Each reciter/recording entry counts once per edition. A complete entry offers all 114 surahs. A person may have several recordings.

|Riwayah|Recordings|Complete|Partial|
|---|---:|---:|---:|
|Hafs|283|214|69|
|Warsh|20|15|5|
|Qaloon|16|15|1|
|Shu'bah|4|3|1|
|Total|323|247|76|

The announcement matches this snapshot. Sources include EveryAyah (36), Quran.com/QDC (14) and MP3Quran (273). Catalogs can change. Never label 323 as unique reciters.

### Library

mushaf/app.js BASE_BOOKS, ENGLISH_EDITIONS, syncQulBooks, discoverBooks and openLibrary, with app-languages.js. The phone exposed 18 resources. The following names reflect English UI fallbacks, including titles that stay Arabic.

|Arabic|English UI|
|---:|:---|
|التفسير الميسر|Al-Muyassar Tafsir|
|المختصر في التفسير|المختصر في التفسير|
|تفسير السعدي|Al-Saadi Tafsir|
|تفسير ابن كثير|Ibn Kathir Tafsir|
|تفسير الطبري|Al-Tabari Tafsir|
|تفسير القرطبي|Al-Qurtubi Tafsir|
|تفسير البغوي|Al-Baghawi Tafsir|
|التفسير الوسيط|التفسير الوسيط|
|اليسير في التفسير|اليسير في التفسير|
|النفحات المكية|النفحات المكية|

Other Arabic resources in both interfaces include فوائد الآيات من المختصر – الطبعة السابعة, مقاصد السور من المختصر – الطبعة السابعة, مختصر الفوائد – تطبيق سورة, معاني مفردات القرآن الكريم كلمة بكلمة and السراج في بيان غريب القرآن.

English translations (all three in English) are Rowwad Translation Center, Saheeh International (Noor International Center) and Hilali & Khan. The 22 interface languages do not imply 22 translation languages. Remote discovery may add Arabic titles. tafsirs_manifest.json separately lists eight disabled QUL tafsir entries, seven overlapping the above and تفسير الجلالين, plus grammar, analysis and qiraat references. Exclude disabled resources from advertised totals.

### Reading, languages and appearance

- mushaf/app.js EDITIONS, openShamerly and SHAMERLY_PAGES. Hafs includes Madinah 1421 QCF v2, old Madinah 1405 QCF v1, colored Tajweed QCF v4 (604 pages each), Indo-Pak 15-line Nastaliq Qudratullah (610), and scanned Shamerly (521). Warsh, Qaloon and Shu'bah each have a 604-page King Fahd text layout. Eight reading options across four riwayat. Some require downloads.
- app-languages.js supplies 22 interfaces as announced. Arabic, English, French, Urdu, German, Russian, Indonesian, Spanish, Turkish, Italian, Hindi, Bengali, Polish, Dutch, Bosnian, Swedish, Japanese, Ukrainian, Vietnamese, Norwegian Bokmål, Czech and Romanian.
- app-appearance.js, app-appearance.css, home/home-sections.css and ui-typography.css. IBM Plex Sans Arabic UI with platform fallbacks, separate edition-specific Quran fonts or page images. Preserve the script through unaltered screenshots. Check font redistribution licenses before web use.

|Theme|Background|Surface|Text / secondary|Accent|Visual treatment|
|---|---|---|---|---|---|
|Forest|#0c221b|#1e4035 → #163229|#f2ecdd / #c3d2c7|#dfc180|Deep green gradient, ivory text and restrained gold|
|Parchment|#f6efdd|#eadfc4|#1e2b24 / #59655b|#1f5c47|Warm paper, #c9ba90 border, #e4d5b1 raised surface|
|Rose|#fbf4f3|#f4e5e3|#3b1f29 / #6a4652|#9e4560|Parchment layout with #dcc0c0 borders and #edd6d4 raised surface|

System follows light/dark preference and is not a fourth palette.

### Feature map

Home labels come from home/index.html. Reader actions and book panels come from mushaf/app.js. Kotlin filenames below are under app/src/main.

|In-app entry|What to demonstrate|Implementation|
|---|---|---|
|التسميع • Tasmee|Start a session, follow live highlighting, review feedback and end the session|mushaf/reader-tasmee.js|
|اختبر حفظك • Test your memorization|Choose scope, practice, review results and test history|mushaf/hifz/view.js and mushaf/hifz/quiz|
|البحث • Search|Text matching and microphone entry|mushaf/qsearch-ui.js, mushaf/qsearch-core.js, home/index.html|
|المتشابهات • Repeated phrases|Open an ayah and compare matching passages|mushaf/app.js, MutashabihatRepository.kt|
|التفسير / المكتبة • Tafsir and translations|Read a verse explanation and find books by title|mushaf/app.js, mushaf/tafsir-content.js|
|الصوتيات / التلاوات • Audio|Choose a recording, play or select surahs for download|mushaf/app.js, AudioStore.kt|
|موضوعات القرآن • Quran topics|Browse indexed subjects|mushaf/quranpedia-topics.json, mushaf/app.js|
|الختمة • Khatma|Plan a reading schedule and track daily progress|mushaf/khatma/khatma-view.js and khatma-core.js|
|مواقيت الصلاة / الأذان / القبلة • Prayer times, Adhan and Qibla|View prayer schedule, alerts and direction|home/mpt2.js, AdhanReceiver.kt, QiblaActivity.kt|
|الأذكار • Adhkar|Open a collection and follow its counter|NativeAthkarScreen.kt, AthkarCounter.kt|
|السبحة • Tasbih|Select a phrase, count and review statistics|home/sebha.js and sebha.css|
|المظهر / تخصيص الخط • Appearance and type|Choose palette and adjust text sizes|app-appearance.js, mushaf/app.js openFont|

### Copy and privacy guardrails

Place both localized disclosures next to the respective Tasmee claims.

> يتطلّب التسميع اتصالًا بالإنترنت عند التشغيل الأول لإتمام تنزيلٍ لمرة واحدة. بعد ذلك، يمكنك مراجعة حفظك دون إنترنت.

> Tasmee requires internet for a one-time download at first launch. After that, you can review your memorization offline.

Also explain periodic online model verification and access renewal as documented in privacy.html#mic. Avoid promising indefinite disconnected use. The policy distinguishes on-device Tasmee processing, service diagnostics and system voice search that can use a network. Keep location optional and link the policy. Do not extend offline claims to the whole app.

### Screenshot handoff

17 PNG and WebP pairs under assets/screenshots. All from the physical Samsung. No emulator. Cropped Android system bars, 900 px wide WebPs. Two names cover the same Forest view.

- reader-ar, editions-ar — Quran page and edition chooser.
- audio-library-ar, audio-library-en, surah-download-ar, recitations-ar — recording lists, individual downloads and idle player. English controls retain Arabic names.
- library-ar, translations-ar, tafsir-ar, similar-ar — library, Saheeh listing, commentary and repeated phrases. Translation text was not downloaded.
- tests-ar, settings-ar — memorization test chooser and font settings.
- forest-ar, parchment-ar, rose-ar — recitation browser with temporary app WebView theme attributes. English was temporary too. Arabic RTL and Forest restored.
- adhkar-ar, tasbih-ar — category list and zero counter.

Withheld Home (saved city and progress), search (past query), khatma, daily progress, prayer times and Qibla (private activity or location). No live Tasmee session, statistics, active test, standalone topics or full English walkthrough captured. Recommend a clean demo profile for missing views and a voluntary recitation for Tasmee. No install, data clearing, bulk download or build. Both demo flags verified off and original launcher restored.

### Proposed site

Open with an Arabic-first RTL hero, official names, logo and a genuine Quran page with a clear English switch. Follow with a short Tasmee walkthrough and verified statistics, then searchable audio, tafsir, translation and edition previews. Group study guides and daily worship tools below, ending with privacy, FAQ, support and a release-aware Play button. Use generous spacing, subtle frame accents and the three app palettes, respecting reduced motion and keeping Quran text inside real screenshots.

Phase 1 only. No site implementation, publication or branch change.


### Recording inventory • Samsung snapshot

|Riwayah|Reciter / edition as listed|Catalog ID|Surahs|
|---|---|---|---:|
|hafs|مشاري العفاسي|ea:Alafasy_128kbps|114|
|hafs|عبد الباسط عبد الصمد (مرتل)|ea:Abdul_Basit_Murattal_192kbps|114|
|hafs|عبد الباسط عبد الصمد (مجوّد)|ea:Abdul_Basit_Mujawwad_128kbps|114|
|hafs|محمد صديق المنشاوي (مرتل)|ea:Minshawy_Murattal_128kbps|114|
|hafs|محمد صديق المنشاوي (مجوّد)|ea:Minshawy_Mujawwad_192kbps|114|
|hafs|محمود خليل الحصري (مرتل)|ea:Husary_128kbps|114|
|hafs|محمود خليل الحصري (مجوّد)|ea:Husary_Mujawwad_128kbps|114|
|hafs|الحصري (المصحف المعلّم)|ea:Husary_Muallim_128kbps|114|
|hafs|ماهر المعيقلي|ea:MaherAlMuaiqly128kbps|114|
|hafs|عبد الرحمن السديس|ea:Abdurrahmaan_As-Sudais_192kbps|114|
|hafs|سعود الشريم|ea:Saood_ash-Shuraym_128kbps|114|
|hafs|سعد الغامدي|ea:Ghamadi_40kbps|114|
|hafs|ياسر الدوسري|ea:Yasser_Ad-Dussary_128kbps|114|
|hafs|ناصر القطامي|ea:Nasser_Alqatami_128kbps|114|
|hafs|أبو بكر الشاطري|ea:Abu_Bakr_Ash-Shaatree_128kbps|114|
|hafs|أحمد بن علي العجمي|ea:Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net|114|
|hafs|علي الحذيفي|ea:Hudhaify_128kbps|114|
|hafs|محمد أيوب|ea:Muhammad_Ayyoub_128kbps|114|
|hafs|محمد جبريل|ea:Muhammad_Jibreel_128kbps|114|
|hafs|عبد الله بصفر|ea:Abdullah_Basfar_192kbps|114|
|hafs|عبد الله الجهني|ea:Abdullaah_3awwaad_Al-Juhaynee_128kbps|114|
|hafs|صلاح البدير|ea:Salah_Al_Budair_128kbps|114|
|hafs|صلاح بو خاطر|ea:Salaah_AbdulRahman_Bukhatir_128kbps|114|
|hafs|هاني الرفاعي|ea:Hani_Rifai_192kbps|114|
|hafs|فارس عباد|ea:Fares_Abbad_64kbps|114|
|hafs|خالد القحطاني|ea:Khaalid_Abdullaah_al-Qahtaanee_192kbps|114|
|hafs|محسن القاسم|ea:Muhsin_Al_Qasim_192kbps|114|
|hafs|محمد الطبلاوي|ea:Mohammad_al_Tablaway_128kbps|114|
|hafs|مصطفى إسماعيل|ea:Mustafa_Ismail_48kbps|114|
|hafs|علي جابر|ea:Ali_Jaber_64kbps|114|
|hafs|عبد الله المطرود|ea:Abdullah_Matroud_128kbps|114|
|hafs|أكرم العلاقمي|ea:Akram_AlAlaqimy_128kbps|114|
|hafs|أيمن سويد|ea:Ayman_Sowaid_64kbps|114|
|hafs|ياسر الدوسري|qdc:97|114|
|hafs|محمود خليل الحصري|qdc:6|114|
|hafs|خليفة الطنيجي|qdc:161|114|
|hafs|عبد الباسط عبد الصمد|qdc:2|114|
|hafs|سعود الشريم|qdc:10|114|
|hafs|مشاري راشد العفاسي|qdc:7|114|
|hafs|محمد صديق المنشاوي|qdc:9|114|
|hafs|أبو بكر الشاطرى|qdc:4|114|
|hafs|عبد الباسط عبد الصمد (مجوّد)|qdc:1|114|
|hafs|هاني الرفاعي|qdc:5|114|
|hafs|عبدالرحمن السديس|qdc:3|114|
|hafs|محمود خليل الحصري (معلّم)|qdc:12|114|
|hafs|محمد صديق المنشاوي (تكرار للأطفال)|qdc:168|114|
|hafs|مشاري راشد العفاسي|qdc:173|114|
|hafs|إبراهيم الأخضر – حفص عن عاصم - مرتل|mq:1|114|
|hafs|أكرم العلاقمي – حفص عن عاصم - مرتل|mq:10|114|
|hafs|ماجد العنزي – حفص عن عاصم - مرتل|mq:100|113|
|hafs|ماهر المعيقلي – حفص عن عاصم - المصحف المجود|mq:133|114|
|hafs|ماهر المعيقلي – حفص عن عاصم - المصحف المعلم|mq:103|38|
|hafs|ماهر المعيقلي – حفص عن عاصم - مرتل|mq:102|114|
|hafs|محمد البراك – حفص عن عاصم - مرتل|mq:105|63|
|hafs|محمد الطبلاوي – حفص عن عاصم - المصحف المجود|mq:10912|114|
|hafs|محمد الطبلاوي – حفص عن عاصم - مرتل|mq:106|114|
|hafs|محمد اللحيدان – حفص عن عاصم - مرتل|mq:107|114|
|hafs|محمد المحيسني – حفص عن عاصم - مرتل|mq:108|114|
|hafs|محمد أيوب – حفص عن عاصم - تلاوة مميزة|mq:320|114|
|hafs|محمد أيوب – حفص عن عاصم - مرتل|mq:109|114|
|hafs|الحسيني العزازي – حفص عن عاصم - المصحف المعلم|mq:11|57|
|hafs|محمد صالح عالم شاه – حفص عن عاصم - مرتل|mq:110|114|
|hafs|محمد جبريل – حفص عن عاصم - مرتل|mq:111|114|
|hafs|محمد صديق المنشاوي – حفص عن عاصم - تسجيل عام 1387 هـ - 1967م|mq:10924|114|
|hafs|محمد صديق المنشاوي – حفص عن عاصم - المصحف المعلم|mq:114|114|
|hafs|محمد صديق المنشاوي – حفص عن عاصم - المصحف المجود|mq:113|114|
|hafs|محمد صديق المنشاوي – حفص عن عاصم - مرتل|mq:112|114|
|hafs|محمد عبدالكريم – حفص عن عاصم - مرتل|mq:115|114|
|hafs|محمود خليل الحصري – حفص عن عاصم - المصحف المعلم|mq:332|114|
|hafs|محمود خليل الحصري – حفص عن عاصم - المصحف المجود|mq:119|114|
|hafs|محمود خليل الحصري – حفص عن عاصم - مرتل|mq:118|114|
|hafs|إدريس أبكر – حفص عن عاصم - مرتل|mq:12|114|
|hafs|محمود علي البنا – حفص عن عاصم - المصحف المجود|mq:122|114|
|hafs|محمود علي البنا – حفص عن عاصم - مرتل|mq:121|114|
|hafs|مشاري العفاسي – حفص عن عاصم - مرتل|mq:123|114|
|hafs|مصطفى إسماعيل – حفص عن عاصم - المصحف المجود|mq:288|114|
|hafs|مصطفى إسماعيل – حفص عن عاصم - مرتل|mq:125|114|
|hafs|مصطفى اللاهوني – حفص عن عاصم - مرتل|mq:126|114|
|hafs|مصطفى رعد العزاوي – حفص عن عاصم - مرتل|mq:127|114|
|hafs|معمر الأندونيسي – حفص عن عاصم - مرتل|mq:128|8|
|hafs|مفتاح السلطني – حفص عن عاصم - مرتل|mq:182|114|
|hafs|الزين محمد أحمد – حفص عن عاصم - مرتل|mq:13|114|
|hafs|عبدالرحمن السويّد – حفص عن عاصم - مرتل|mq:135|113|
|hafs|عبدالإله بن عون – حفص عن عاصم - مرتل|mq:136|114|
|hafs|أحمد طالب بن حميد – حفص عن عاصم - مرتل|mq:137|107|
|hafs|ماجد الزامل – حفص عن عاصم - مرتل|mq:139|114|
|hafs|ماهر شخاشيرو – حفص عن عاصم - مرتل|mq:149|114|
|hafs|العشري عمران – حفص عن عاصم - مرتل|mq:15|113|
|hafs|محمد المنشد – حفص عن عاصم - مرتل|mq:150|110|
|hafs|ياسر سلامة – حفص عن عاصم - مرتل|mq:152|114|
|hafs|أخيل عبدالحي روا – حفص عن عاصم - مرتل|mq:153|4|
|hafs|أستاذ زامري – حفص عن عاصم - مرتل|mq:154|7|
|hafs|خالد المهنا – حفص عن عاصم - مرتل|mq:159|114|
|hafs|عادل الكلباني – حفص عن عاصم - مرتل|mq:160|114|
|hafs|موسى بلال – حفص عن عاصم - مرتل|mq:161|114|
|hafs|حسين آل الشيخ – حفص عن عاصم - مرتل|mq:162|109|
|hafs|حاتم فريد الواعر – حفص عن عاصم - مرتل|mq:163|114|
|hafs|إبراهيم الجرمي – حفص عن عاصم - مرتل|mq:164|114|
|hafs|محمود الرفاعي – حفص عن عاصم - مرتل|mq:165|114|
|hafs|ناصر العبيد – حفص عن عاصم - مرتل|mq:166|67|
|hafs|واصل المذن – حفص عن عاصم - مرتل|mq:167|9|
|hafs|توفيق الصايغ – حفص عن عاصم - مرتل|mq:17|114|
|hafs|إبراهيم الدوسري – حفص عن عاصم - مرتل|mq:232|114|
|hafs|جمال شاكر عبدالله – حفص عن عاصم - مرتل|mq:18|114|
|hafs|جمعان العصيمي – حفص عن عاصم - مرتل|mq:181|114|
|hafs|رقية سولونق – حفص عن عاصم - مرتل|mq:184|1|
|hafs|سيدين عبدالرحمن – حفص عن عاصم - مرتل|mq:187|4|
|hafs|عبدالغني عبدالله – حفص عن عاصم - مرتل|mq:188|13|
|hafs|عبدالله فهمي – حفص عن عاصم - مرتل|mq:189|4|
|hafs|حمد الدغريري – حفص عن عاصم - مرتل|mq:19|88|
|hafs|محمد الحافظ – حفص عن عاصم - مرتل|mq:190|3|
|hafs|محمد حفص علي – حفص عن عاصم - مرتل|mq:191|5|
|hafs|محمد خير النور – حفص عن عاصم - مرتل|mq:192|4|
|hafs|يوسف بن نوح أحمد – حفص عن عاصم - مرتل|mq:193|114|
|hafs|جمال الدين الزيلعي – حفص عن عاصم - مرتل|mq:194|8|
|hafs|معيض الحارثي – حفص عن عاصم - مرتل|mq:197|114|
|hafs|محمد رشاد الشريف – حفص عن عاصم - مرتل|mq:198|114|
|hafs|إبراهيم الجبرين – حفص عن عاصم - مرتل|mq:2|107|
|hafs|خالد الجليل – حفص عن عاصم - مرتل|mq:20|114|
|hafs|أحمد الطرابلسي – حفص عن عاصم - مرتل|mq:201|114|
|hafs|عبدالله الكندري – حفص عن عاصم - مرتل|mq:202|114|
|hafs|أحمد عامر – حفص عن عاصم - مرتل|mq:203|114|
|hafs|إبراهيم السعدان – حفص عن عاصم - مرتل|mq:204|50|
|hafs|أحمد الحذيفي – حفص عن عاصم - مرتل|mq:205|110|
|hafs|محمد عثمان خان – حفص عن عاصم - مرتل|mq:206|114|
|hafs|يوسف الدغوش – حفص عن عاصم - مرتل|mq:207|26|
|hafs|وشيار حيدر اربيلي – حفص عن عاصم - مرتل|mq:209|2|
|hafs|خالد القحطاني – حفص عن عاصم - مرتل|mq:21|114|
|hafs|عبدالله القرافي – حفص عن عاصم - مرتل|mq:10914|114|
|hafs|عبدالبديع غيلان – حفص عن عاصم - مرتل|mq:10915|114|
|hafs|محمد برهجي – حفص عن عاصم - مرتل|mq:340|114|
|hafs|يوسف العيدروس – حفص عن عاصم - تلاوة مميزة|mq:10904|114|
|hafs|حسن الدغريري – حفص عن عاصم - مرتل|mq:10905|114|
|hafs|محمد الفقيه – حفص عن عاصم - مرتل|mq:10906|114|
|hafs|جنيد آدم عبدالله – حفص عن عاصم - مرتل|mq:10908|114|
|hafs|خالد الزيادي – حفص عن عاصم - مرتل|mq:10909|114|
|hafs|الوليد الشمسان – حفص عن عاصم - مرتل|mq:10910|71|
|hafs|إبراهيم الشهري – حفص عن عاصم - مرتل|mq:10911|114|
|hafs|عبدالرحمن بن عبدالرزاق البدر – حفص عن عاصم - مرتل|mq:10913|114|
|hafs|عليجان قوري حمدان – حفص عن عاصم - مرتل|mq:10917|114|
|hafs|محمد الزبيدي – حفص عن عاصم - مرتل|mq:10918|114|
|hafs|محمد ديبيروف – حفص عن عاصم - مرتل|mq:10921|24|
|hafs|عاصم اللحیدان – حفص عن عاصم - مرتل|mq:10922|114|
|hafs|محمود حرفوش – حفص عن عاصم - مرتل|mq:10923|114|
|hafs|أيمن رشدي سويد – حفص عن عاصم - المصحف المعلم|mq:10925|114|
|hafs|أنس المالك – حفص عن عاصم - مرتل|mq:10928|111|
|hafs|عثمان الأنصاري – حفص عن عاصم - مرتل|mq:216|76|
|hafs|بندر بليله – حفص عن عاصم - مرتل|mq:217|114|
|hafs|خالد الشريمي – حفص عن عاصم - مرتل|mq:218|73|
|hafs|وديع اليمني – حفص عن عاصم - مرتل|mq:219|114|
|hafs|خالد عبدالكافي – حفص عن عاصم - مرتل|mq:22|114|
|hafs|رعد محمد الكردي – حفص عن عاصم - مرتل|mq:221|114|
|hafs|عبدالرحمن العوسي – حفص عن عاصم - مرتل|mq:225|114|
|hafs|خالد الغامدي – حفص عن عاصم - مرتل|mq:226|102|
|hafs|رمضان شكور – حفص عن عاصم - مرتل|mq:227|65|
|hafs|عبدالمجيد الأركاني – حفص عن عاصم - مرتل|mq:228|49|
|hafs|محمد خليل القارئ – حفص عن عاصم - مرتل|mq:229|114|
|hafs|خالد الوهيبي – حفص عن عاصم - مرتل|mq:23|25|
|hafs|رامي الدعيس – حفص عن عاصم - مرتل|mq:230|114|
|hafs|هزاع البلوشي – حفص عن عاصم - مرتل|mq:231|91|
|hafs|عبدالرحمن الماجد – حفص عن عاصم - مرتل|mq:236|114|
|hafs|خليفة الطنيجي – حفص عن عاصم - مرتل|mq:24|114|
|hafs|سلمان العتيبي – حفص عن عاصم - مرتل|mq:240|75|
|hafs|محمد رفعت – حفص عن عاصم - مرتل|mq:241|31|
|hafs|عبدالله الموسى – حفص عن عاصم - المصحف المعلم|mq:286|38|
|hafs|عبدالله الموسى – حفص عن عاصم - مرتل|mq:243|114|
|hafs|عبدالله الخلف – حفص عن عاصم - مرتل|mq:244|114|
|hafs|منصور السالمي – حفص عن عاصم - مرتل|mq:245|114|
|hafs|صلاح مصلي – حفص عن عاصم - مرتل|mq:246|49|
|hafs|خالد الشارخ – حفص عن عاصم - مرتل|mq:247|64|
|hafs|ناصر العصفور – حفص عن عاصم - مرتل|mq:248|114|
|hafs|داود حمزة – حفص عن عاصم - مرتل|mq:25|114|
|hafs|محمد البخيت – حفص عن عاصم - مرتل|mq:250|114|
|hafs|ناصر الماجد – حفص عن عاصم - مرتل|mq:251|114|
|hafs|أحمد السويلم – حفص عن عاصم - مرتل|mq:252|114|
|hafs|إسلام صبحي – حفص عن عاصم - مرتل|mq:253|109|
|hafs|بدر التركي – حفص عن عاصم - مرتل|mq:254|114|
|hafs|هيثم الجدعاني – حفص عن عاصم - مرتل|mq:255|101|
|hafs|أحمد خليل شاهين – حفص عن عاصم - مرتل|mq:256|114|
|hafs|سعد المقرن – حفص عن عاصم - مرتل|mq:257|114|
|hafs|أحمد النفيس – حفص عن عاصم - مرتل|mq:259|114|
|hafs|عمر الدريويز – حفص عن عاصم - مرتل|mq:260|114|
|hafs|عبدالعزيز العسيري – حفص عن عاصم - مرتل|mq:263|72|
|hafs|أحمد ديبان – حفص عن عاصم - مرتل|mq:265|114|
|hafs|عبدالله كامل – حفص عن عاصم - مرتل|mq:267|114|
|hafs|بيشه وا قادر الكردي – حفص عن عاصم - مرتل|mq:268|114|
|hafs|رشيد بلعالية – حفص عن عاصم - مرتل|mq:261|5|
|hafs|نذير المالكي – حفص عن عاصم - مرتل|mq:271|114|
|hafs|هيثم الدخين – حفص عن عاصم - تلاوة مميزة|mq:273|114|
|hafs|محمود عبدالحكم – حفص عن عاصم - مرتل|mq:277|114|
|hafs|أحمد عيسى المعصراوي – حفص عن عاصم - مرتل|mq:289|114|
|hafs|زكريا حمامة – حفص عن عاصم - مرتل|mq:28|7|
|hafs|هاشم أبو دلال – حفص عن عاصم - مرتل|mq:292|114|
|hafs|فؤاد الخامري – حفص عن عاصم - مرتل|mq:293|114|
|hafs|سيد أحمد هاشمي – حفص عن عاصم - مرتل|mq:294|114|
|hafs|خالد كريم محمدي – حفص عن عاصم - مرتل|mq:295|114|
|hafs|مال الله عبدالرحمن الجابر – حفص عن عاصم - مرتل|mq:297|114|
|hafs|سلمان الصديق – حفص عن عاصم - مرتل|mq:298|113|
|hafs|حسن صالح – حفص عن عاصم - مرتل|mq:299|114|
|hafs|عبدالرحمن الشحات – حفص عن عاصم - مرتل|mq:302|114|
|hafs|عيسى عمر سناكو – حفص عن عاصم - مرتل|mq:303|114|
|hafs|هارون بقائي – حفص عن عاصم - مرتل|mq:304|51|
|hafs|عبدالله بخاري – حفص عن عاصم - مرتل|mq:281|79|
|hafs|صالح القريشي – حفص عن عاصم - مرتل|mq:306|114|
|hafs|إبراهيم العسيري – حفص عن عاصم - مرتل|mq:3|114|
|hafs|سعد الغامدي – حفص عن عاصم - مرتل|mq:30|114|
|hafs|صالح الشمراني – حفص عن عاصم - مرتل|mq:300|113|
|hafs|فيصل الهاجري – حفص عن عاصم - مرتل|mq:307|114|
|hafs|أنس العمادي – حفص عن عاصم - مرتل|mq:314|114|
|hafs|عبدالملك العسكر – حفص عن عاصم - مرتل|mq:315|7|
|hafs|عبدالكريم الحازمي – حفص عن عاصم - مرتل|mq:316|114|
|hafs|عبدالله المشعل – حفص عن عاصم - مرتل|mq:318|11|
|hafs|سعود الشريم – حفص عن عاصم - مرتل|mq:31|114|
|hafs|سهل ياسين – حفص عن عاصم - مرتل|mq:32|114|
|hafs|زكي داغستاني – حفص عن عاصم - مرتل|mq:33|114|
|hafs|سامي الحسن – حفص عن عاصم - مرتل|mq:34|28|
|hafs|سامي الدوسري – حفص عن عاصم - مرتل|mq:35|53|
|hafs|سيد رمضان – حفص عن عاصم - مرتل|mq:36|114|
|hafs|شعبان الصياد – حفص عن عاصم - مرتل|mq:37|65|
|hafs|شيرزاد عبدالرحمن طاهر – حفص عن عاصم - مرتل|mq:38|114|
|hafs|صابر عبدالحكم – حفص عن عاصم - القصر - المصحف المعلم|mq:326|114|
|hafs|صابر عبدالحكم – حفص عن عاصم - بالتوسط - المصحف المجود|mq:325|114|
|hafs|صابر عبدالحكم – حفص عن عاصم - مرتل|mq:322|114|
|hafs|صابر عبدالحكم – حفص عن عاصم - مرتل|mq:39|114|
|hafs|شيخ أبو بكر الشاطري – حفص عن عاصم - مرتل|mq:4|114|
|hafs|صالح الصاهود – حفص عن عاصم - مرتل|mq:40|114|
|hafs|صالح آل طالب – حفص عن عاصم - مرتل|mq:41|32|
|hafs|صالح الهبدان – حفص عن عاصم - مرتل|mq:42|114|
|hafs|صلاح البدير – حفص عن عاصم - مرتل|mq:43|114|
|hafs|صلاح الهاشم – حفص عن عاصم - مرتل|mq:44|114|
|hafs|صلاح بو خاطر – حفص عن عاصم - مرتل|mq:46|114|
|hafs|مختار الحاج – حفص عن عاصم - مرتل|mq:283|114|
|hafs|عادل ريان – حفص عن عاصم - مرتل|mq:48|114|
|hafs|عبدالبارئ الثبيتي – حفص عن عاصم - مرتل|mq:49|114|
|hafs|أحمد بن علي العجمي – حفص عن عاصم - مرتل|mq:5|114|
|hafs|عبدالبارئ محمد – حفص عن عاصم - المصحف المعلم|mq:169|91|
|hafs|عبدالبارئ محمد – حفص عن عاصم - مرتل|mq:50|114|
|hafs|عبدالباسط عبدالصمد – حفص عن عاصم - مرتل|mq:53|114|
|hafs|عبدالباسط عبدالصمد – حفص عن عاصم - المصحف المجود|mq:51|114|
|hafs|عبدالرحمن السديس – حفص عن عاصم - مرتل|mq:54|114|
|hafs|عبدالعزيز الأحمد – حفص عن عاصم - مرتل|mq:55|114|
|hafs|عبدالعزيز الزهراني – حفص عن عاصم - مرتل|mq:56|114|
|hafs|عبدالله البريمي – حفص عن عاصم - مرتل|mq:57|69|
|hafs|عبدالله البعيجان – حفص عن عاصم - مرتل|mq:58|114|
|hafs|عبدالله المطرود – حفص عن عاصم - مرتل|mq:59|114|
|hafs|أحمد الحواشي – حفص عن عاصم - مرتل|mq:6|114|
|hafs|عبدالله بصفر – حفص عن عاصم - مرتل|mq:60|114|
|hafs|عبدالله خياط – حفص عن عاصم - مرتل|mq:61|114|
|hafs|عبدالله عواد الجهني – حفص عن عاصم - مرتل|mq:62|114|
|hafs|عبدالله غيلان – حفص عن عاصم - مرتل|mq:63|114|
|hafs|عبدالرشيد صوفي – حفص عن عاصم - مرتل|mq:258|114|
|hafs|عبدالمحسن الحارثي – حفص عن عاصم - مرتل|mq:66|114|
|hafs|عبدالمحسن القاسم – حفص عن عاصم - مرتل|mq:67|114|
|hafs|عبدالمحسن العسكر – حفص عن عاصم - مرتل|mq:68|4|
|hafs|عبدالمحسن العبيكان – حفص عن عاصم - مرتل|mq:69|114|
|hafs|أحمد سعود – حفص عن عاصم - مرتل|mq:7|30|
|hafs|عبدالهادي أحمد كناكري – حفص عن عاصم - مرتل|mq:70|114|
|hafs|عبدالودود حنيف – حفص عن عاصم - مرتل|mq:71|114|
|hafs|عبدالولي الأركاني – حفص عن عاصم - مرتل|mq:72|114|
|hafs|علي أبو هاشم – حفص عن عاصم - مرتل|mq:73|14|
|hafs|علي بن عبدالرحمن الحذيفي – حفص عن عاصم - مرتل|mq:74|114|
|hafs|علي جابر – حفص عن عاصم - مرتل|mq:76|114|
|hafs|علي حجاج السويسي – حفص عن عاصم - مرتل|mq:77|114|
|hafs|عماد زهير حافظ – حفص عن عاصم - مرتل|mq:78|114|
|hafs|عبدالعزيز التركي – حفص عن عاصم - مرتل|mq:282|114|
|hafs|أحمد صابر – حفص عن عاصم - مرتل|mq:8|114|
|hafs|فارس عباد – حفص عن عاصم - مرتل|mq:81|114|
|hafs|فهد العتيبي – حفص عن عاصم - مرتل|mq:82|8|
|hafs|فهد الكندري – حفص عن عاصم - مرتل|mq:83|77|
|hafs|فواز الكعبي – حفص عن عاصم - مرتل|mq:84|49|
|hafs|لافي العوني – حفص عن عاصم - مرتل|mq:85|84|
|hafs|ناصر القطامي – حفص عن عاصم - مرتل|mq:86|114|
|hafs|نبيل الرفاعي – حفص عن عاصم - مرتل|mq:87|114|
|hafs|نعمة الحسان – حفص عن عاصم - مرتل|mq:88|114|
|hafs|هاني الرفاعي – حفص عن عاصم - مرتل|mq:89|114|
|hafs|أحمد نعينع – حفص عن عاصم - مرتل|mq:9|114|
|hafs|وليد الدليمي – حفص عن عاصم - مرتل|mq:90|58|
|hafs|ياسر الدوسري – حفص عن عاصم - مرتل|mq:92|114|
|hafs|ياسر القرشي – حفص عن عاصم - مرتل|mq:93|114|
|hafs|ياسر الفيلكاوي – حفص عن عاصم - مرتل|mq:94|87|
|hafs|يحيى حوا – حفص عن عاصم - مرتل|mq:96|114|
|hafs|يوسف الشويعي – حفص عن عاصم - مرتل|mq:97|114|
|hafs|عبدالله عبدل – حفص عن عاصم - مرتل|mq:284|114|
|warsh|إبراهيم الدوسري – ورش|ea:warsh/warsh_ibrahim_aldosary_128kbps|114|
|warsh|ياسين الجزائري – ورش|ea:warsh/warsh_yassin_al_jazaery_64kbps|114|
|warsh|عبد الباسط – ورش|ea:warsh/warsh_Abdul_Basit_128kbps|114|
|warsh|محمد الأيراوي – ورش عن نافع من طريق الأزرق - مرتل|mq:104|111|
|warsh|محمد عبدالكريم – ورش عن نافع من طريق أبي بكر الأصبهاني - مرتل|mq:210|114|
|warsh|محمود خليل الحصري – ورش عن نافع - مرتل|mq:120|114|
|warsh|محمد سايد – ورش عن نافع - مرتل|mq:134|114|
|warsh|القارئ ياسين – ورش عن نافع - مرتل|mq:14|114|
|warsh|العيون الكوشي – ورش عن نافع - مرتل|mq:16|114|
|warsh|إبراهيم الدوسري – ورش عن نافع - مرتل|mq:178|114|
|warsh|عبد المجيب بنكيران – ورش عن نافع - مرتل|mq:10920|114|
|warsh|مصطفى غربي – ورش عن نافع - مرتل|mq:10926|114|
|warsh|رشيد إفراد – ورش عن نافع - مرتل|mq:26|47|
|warsh|يونس اسويلص – ورش عن نافع - مرتل|mq:264|65|
|warsh|أحمد ديبان – ورش عن نافع من طريق الأزرق - مرتل|mq:301|114|
|warsh|رشيد بلعالية – ورش عن نافع - مرتل|mq:27|114|
|warsh|هشام الهراز – ورش عن نافع - مرتل|mq:317|113|
|warsh|عبدالعزيز سحيم – ورش عن نافع - مرتل|mq:319|16|
|warsh|عبدالباسط عبدالصمد – ورش عن نافع - مرتل|mq:52|114|
|warsh|عمر القزابري – ورش عن نافع - مرتل|mq:80|114|
|qaloon|محمود خليل الحصري – قالون عن نافع - مرتل|mq:270|114|
|qaloon|أحمد الطرابلسي – قالون عن نافع - مرتل|mq:199|114|
|qaloon|الدوكالي محمد العالم – قالون عن نافع - مرتل|mq:208|114|
|qaloon|طارق عبدالغني دعوب – قالون عن نافع - مرتل|mq:212|114|
|qaloon|نور الدين المسلاتي – قالون عن نافع - مرتل|mq:10927|114|
|qaloon|مروان العكري – قالون عن نافع - مرتل|mq:287|114|
|qaloon|أحمد ديبان – قالون عن نافع - مرتل|mq:280|114|
|qaloon|محمد أبو سنينة – قالون عن نافع - مرتل|mq:274|114|
|qaloon|محمد الأمين قنيوة – قالون عن نافع - مرتل|mq:275|114|
|qaloon|إبراهيم كشيدان – قالون عن نافع - مرتل|mq:291|114|
|qaloon|صابر عبدالحكم – قالون عن نافع - بقصر المنفصل مع صلة ميم الجمع - المصحف المجود|mq:330|114|
|qaloon|صابر عبدالحكم – قالون عن نافع - بالجمع - المصحف المجود|mq:329|114|
|qaloon|صابر عبدالحكم – قالون عن نافع -بالقصر مع السكون- - مرتل|mq:323|114|
|qaloon|صلاح الهاشم – قالون عن نافع - مرتل|mq:45|7|
|qaloon|علي بن عبدالرحمن الحذيفي – قالون عن نافع - مرتل|mq:75|114|
|qaloon|وليد النائحي – قالون عن نافع من طريق أبي نشيط - مرتل|mq:91|114|
|shubah|مفتاح السلطني – شعبة  عن عاصم - مرتل|mq:195|77|
|shubah|أحمد ديبان – شعبة  عن عاصم - مرتل|mq:276|114|
|shubah|صابر عبدالحكم – شعبة عن عاصم - المصحف المجود|mq:327|114|
|shubah|علي بن عبدالرحمن الحذيفي – شعبة  عن عاصم - مرتل|mq:305|114|
