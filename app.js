/* ===================================================
   sunCoach — Main JavaScript  (app.js)
   Clean rewrite — no duplicate listeners
=================================================== */

// ===== TRANSLATIONS =====
const T = {
  en: {
    logo: '<span>Sun</span>Coach',
    nav_home: 'Home', nav_about: 'About', nav_services: 'Services',
    nav_tracker: '📋 Tracker', nav_contact: 'Contact',
    nav_coach_login: '🔐 Coach Login',
    hero_badge: '🏆 Elite Bodybuilding Coach',
    hero_title: 'Transform Your<br/>Body with <em>Purpose</em>',
    hero_sub: 'Personalized training plans, real accountability, and results that speak for themselves. Your journey starts here.',
    hero_btn1: '📋 Client Tracker', hero_btn2: 'Work With Me',
    stat1: 'Clients Trained', stat2: 'Years Experience', stat3: 'Success Rate',
    photo_placeholder: 'Coach Photo', years_coaching: 'Years Coaching',
    about_badge: 'About Me', about_title: 'Built on Discipline,<br/>Driven by Results',
    about_p1: "I'm a certified bodybuilding coach with over 8 years of hands-on experience transforming athletes of all levels — from beginners stepping into the gym for the first time, to competitive stage athletes.",
    about_p2: "My approach is simple: <strong>personalized programs, real accountability, and sustainable results.</strong> I track every client's progress daily to ensure they're on the right path to their goals.",
    feat1: 'Goal-oriented, custom training plans',
    feat2: 'Daily training & schedule monitoring',
    feat3: 'Nutrition coaching & meal structuring',
    feat4: '24/7 support & check-ins',
    svc_badge: 'What I Offer', svc_title: 'Services Built for<br/>Champions',
    svc_sub: 'Every service is tailored to where you are and where you want to go.',
    svc1_title: '1-on-1 Training',
    svc1_desc: 'Fully personalized training programs based on your body type, goals, and schedule. Every rep, every set — tracked and optimized.',
    svc2_title: 'Schedule Monitoring',
    svc2_desc: 'I track whether you trained or rested each day. Missed sessions are rescheduled to keep your momentum going strong.',
    svc3_title: 'Nutrition Planning',
    svc3_desc: 'Custom meal plans designed around your training load, preferences, and macronutrient goals for maximum results.',
    svc4_title: 'Progress Tracking',
    svc4_desc: "Weekly check-ins with measurement analysis and program adjustments to ensure you're always moving forward.",
    svc5_title: 'Competition Prep',
    svc5_desc: 'Full peak week protocols, posing coaching, and stage-ready conditioning for bodybuilding and physique competitions.',
    svc6_title: 'Online Coaching',
    svc6_desc: 'Train from anywhere with full remote support — video form checks, app-based tracking, and direct messaging anytime.',
    trk_badge: 'Daily Tracker', trk_title: 'Client Training<br/>Dashboard',
    trk_sub: 'Track whether each client trained today or is resting, with automatic reschedule for missed sessions.',
    sum_total: 'Total Clients', sum_trained: 'Trained Today ✅', sum_rest: 'Will Train Tomorrow 🔄',
    ph_name: 'Client name...', ph_program: 'Program (e.g. Push/Pull/Legs)', btn_add: '+ Add Client',
    trk_trained: '✅ Trained Today', trk_rest: '🔄 Will Train Tomorrow', trk_none: '⏳ Not Marked Yet',
    btn_trained: '✅ Trained', btn_rest: '🔄 Tomorrow',
    login_title: 'Coach Login',
    login_sub: 'Enter your credentials to manage the training schedule. Clients can view the dashboard without logging in.',
    login_user_lbl: 'Username', login_pass_lbl: 'Password',
    login_user_ph: 'coach', login_pass_ph: '••••••••',
    login_error: 'Incorrect username or password.',
    login_btn: 'Login as Coach',
    coach_bar_text: '🛡️ <strong>Coach Mode</strong> — You have full control',
    btn_logout: 'Logout',
    view_only_note: '👁️ You are viewing the schedule. Only the coach can make changes.',
    view_only_link: 'Coach login →',
    con_badge: 'Get In Touch', con_title: 'Ready to Start<br/>Your Journey?',
    con_sub: "Fill in your details below and I'll get back to you within 24 hours with a personalised plan.",
    con_phone_lbl: 'Phone / WhatsApp', con_email_lbl: 'Email',
    con_loc_lbl: 'Location', con_loc_val: 'Available Worldwide (Online)',
    trust1: '🏆 Elite Certified Coach', trust2: '🌍 Worldwide Online Coaching',
    trust3: '⚡ 24h Response Time', trust4: '💯 Personalised Programs',
    form_sec_personal: '👤 Personal Info', form_sec_stats: '📏 Body Stats', form_sec_goal: '🎯 Your Goal',
    form_sec_injury: '🩹 Injury History',
    lbl_name: 'Full Name', lbl_email: 'Email Address', lbl_goal: 'Your Goal', lbl_msg: "Anything else you'd like me to know?",
    lbl_age: 'Age', lbl_weight: 'Weight (kg)', lbl_height: 'Height (cm)',
    lbl_goal_q: 'What do you want to achieve?',
    lbl_injury_q: 'Have you had any previous injuries?',
    lbl_injury_detail: 'Please describe your injuries',
    injury_no: '✅ No injuries', injury_yes: '⚠️ Yes, I have injuries',
    ph_injury: 'e.g. left knee ligament tear (2022), lower back pain — recovered but avoid heavy squats...',
    ph_your_name: 'e.g. Ahmed Hassan', ph_your_email: 'you@email.com',
    ph_phone: '+20 100 000 0000',
    ph_age: 'e.g. 28', ph_weight: 'e.g. 80', ph_height: 'e.g. 175',
    ph_your_goal: 'e.g. Lose 10kg, Build muscle...',
    ph_your_msg: 'e.g. current fitness level, injuries, schedule availability, specific requests...',
    ph_goal_default: '— Choose your main goal —',
    goal1: '💪 Build muscle & size', goal2: '🔥 Lose weight & burn fat',
    goal3: '🏋️ Strength & powerlifting', goal4: '🥇 Competition prep',
    goal5: '❤️ General fitness & health', goal6: '🥗 Nutrition & diet only',
    goal7: '✏️ Other (describe below)', goal8: '🏥 Treatment for sports injuries',
    btn_send: '💬 Send via WhatsApp',
    form_ok: '✅ Your info card was downloaded and WhatsApp opened — attach the image and hit Send!',
    form_sent: '✅ Sent!',
    form_sec_photo: '📸 Body / InBody Photo',
    lbl_photo: 'Attach a photo (body or InBody scan)',
    lbl_photo_optional: '(optional)',
    ph_photo: 'Tap to choose a photo from your device',
    ph_photo_hint: 'Body photo or InBody scan — JPG, PNG, PDF',
    btn_remove_photo: '✕ Remove',
    photo_selected: 'Photo selected',
    form_ok_photo: '✅ WhatsApp opened — send your message, then attach the photo manually from your gallery.',
    form_ok_sub: 'If it didn\'t open, email us directly at <a href="mailto:abdo.ismail9584@gmail.com" style="color:var(--amber);">abdo.ismail9584@gmail.com</a>',
    footer: '© 2026 <span>SunCoach</span>. All rights reserved. Built with 💪 for champions.',
    sending: 'Sending...', default_program: 'Custom Program',
    locale: 'en-US', lang_btn: '🌐 العربية',
    splash_tagline: 'Elite Bodybuilding Coaching',
    splash_question: 'Welcome! Who are you?',
    splash_trainee_lbl: "I'm a Trainee", splash_trainee_sub: 'Browse programs & contact the coach',
    splash_coach_lbl: "I'm the Trainer", splash_coach_sub: 'Login to manage your watchlist',
    btn_save: '💾 Save', saved_ok: 'Saved!',
    weekly_schedule: 'Weekly Schedule',
    ph_name: 'Client name...', ph_weight_kg: 'Weight (kg)', ph_goal_short: 'Goal (e.g. Build muscle)',
    prog1: '🔄 Push-Pull Legs', prog2: '💪 Front & Back Chest',
    prog3: '🔵 Back & Shoulders', prog4: '🟠 Arms',
    prog5: '⭐ Full Body', prog6: '❤️ Fitness',
    legend_excellent: '≥ 80% — Excellent',
    legend_attention: '50–79% — Needs attention',
    legend_risk: '< 50% — At risk',
    chart_badge: 'Coach Only',
    chart_title: 'Progress Charts',
    chart_sub: 'Weekly training adherence and client progress — visible to the coach only.',
    chart_select_lbl: 'Select Client',
    chart_select_default: '— Select a client —',
    chart_tab_week: 'This Week',
    chart_tab_month: 'This Month',
    chart_tab_adherence: 'Adherence',
    chart_legend_trained: 'Trained',
    chart_legend_rest: 'Rest / Rescheduled',
    chart_days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    chart_weeks: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    chart_adherence_lbl: 'Adherence %',
    chart_no_select: 'Select a client above to view their progress chart.',
    chart_overall_title: 'All Clients — Weekly Adherence Overview',
    wt_exercise: 'Exercise', wt_sets: 'Sets', wt_reps: 'Reps', wt_notes: 'Notes',
    wt_add_row: '＋ Add Exercise', wt_save: '💾 Save Plan', wt_saved: 'Saved!',
    lbl_bmi: 'BMI', ex_count: 'ex.',
    wt_ph_exercise: 'e.g. Bench Press', wt_ph_sets: '4', wt_ph_reps: '10–12',
    wt_ph_notes: 'e.g. slow negatives, drop set...',
    // ---- keys referenced in HTML ----
    about_title: 'Built on Discipline,<br/>Driven by Results',
    btn_add: '+ Add Client',
    con_email_lbl: 'Email',
    con_loc_val: 'Available Worldwide (Online)<br/>Egypt, Giza, 6th of October — Pro Gym',
    con_title: 'Ready to Start<br/>Your Journey?',
    form_sec_goal: '🎯 Your Goal',
    form_sec_stats: '📏 Body Stats',
    goal2: '🔥 Lose weight & burn fat',
    goal4: '🥇 Competition prep',
    goal6: '🥗 Nutrition & diet only',
    goal8: '🏥 Treatment for sports injuries',
    hero_btn2: 'Work With Me',
    injury_yes: '⚠️ Yes, I have injuries',
    lbl_email: 'Email Address',
    lbl_height: 'Height (cm)',
    lbl_msg: "Anything else you'd like me to know?",
    lbl_weight: 'Weight (kg)',
    login_pass_lbl: 'Password',
    login_pass_ph: '••••••••',
    nav_about: 'About',
    nav_contact: 'Contact',
    nav_services: 'Services',
    ph_goal_short: 'Goal (e.g. Build muscle)',
    ph_height: 'e.g. 175',
    ph_weight: 'e.g. 80',
    ph_weight_kg: 'Weight (kg)',
    ph_your_email: 'you@email.com',
    prog2: '💪 Front & Back Chest',
    prog4: '🟠 Arms',
    prog6: '❤️ Fitness',
    splash_coach_sub: 'Login to manage your clients',
    splash_trainee_sub: 'Browse programs & contact the coach',
    stat2: 'Years Experience',
    stat3: 'Success Rate',
    sum_rest: 'Will Train Tomorrow 🔄',
    sum_trained: 'Trained Today ✅',
    svc_title: 'Services Built for<br/>Champions',
    trk_title: 'Client Training<br/>Dashboard',
    trust2: '🌍 Worldwide Online Coaching',
    trust4: '💯 Personalised Programs',
    wt_notes: 'Notes',
    wt_reps: 'Reps',
    wt_save: '💾 Save Plan',
    wt_sets: 'Sets',
    years_coaching: 'Years Coaching',
    btn_programs: '⚙️ Programs',
    pm_title: 'Edit Programs & Sessions',
    pm_subtitle: 'Training Systems',
    pm_hint: 'Edit program names and their daily session labels. Changes apply to all new clients.',
    pm_save: '💾 Save Changes',
    // ---- Share Schedule ----
    btn_share: '📤 Share',
    share_modal_title: 'Share Schedule',
    share_modal_sub: 'Send this training schedule to your trainee',
    share_whatsapp: '💬 Send via WhatsApp',
    share_email: '✉️ Send via Email',
    share_copy: '📋 Copy to Clipboard',
    share_copied: '✅ Copied!',
    share_phone_label: "Trainee's WhatsApp number",
    share_phone_placeholder: '+20 100 000 0000',
    share_phone_hint: 'Include country code (e.g. +20 for Egypt)',
    share_phone_placeholder: '+20 100 000 0000',
    // ---- Program Manager ----
    pm_program_name: 'Program Name',
    pm_days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    // ---- Share Modal ----
    share_subtitle: 'SunCoach · Schedule Export',
    share_phone_label2: "💬 Trainee's WhatsApp number",
    share_phone_optional: '(optional)',
    share_phone_hint2: "Include country code — leave blank to open WhatsApp's share screen",
    share_send_btn: '📤 Share & Send',
    share_dl_btn: '⬇️ Download Image',
    share_generating: '⏳ Generating…',
    share_done: '✅ Shared!',
    // ---- Workout rows ----
    wt_title_tooltip: 'Edit workout plan',
    wt_remove_tooltip: 'Remove',
  },
  ar: {
    logo: '<span>كوتش</span>شمس',
    nav_home: 'الرئيسية', nav_about: 'عني', nav_services: 'الخدمات',
    nav_tracker: '📋 المتابعة', nav_contact: 'تواصل',
    nav_coach_login: '🔐 دخول المدرب',
    hero_badge: '🏆 مدرب كمال أجسام محترف',
    hero_title: 'غيّر جسدك<br/>بهدف <em>حقيقي</em>',
    hero_sub: 'برامج تدريبية مخصصة، محاسبة حقيقية، ونتائج تتكلم عن نفسها. رحلتك تبدأ من هنا.',
    hero_btn1: '📋 متابعة العملاء', hero_btn2: 'اعمل معي',
    stat1: 'عميل مدرَّب', stat2: 'سنوات خبرة', stat3: 'نسبة النجاح',
    photo_placeholder: 'صورة المدرب', years_coaching: 'سنة تدريب',
    about_badge: 'عني', about_title: 'مبني على الانضباط،<br/>مدفوع بالنتائج',
    about_p1: 'أنا مدرب كمال أجسام معتمد بخبرة تزيد عن 8 سنوات في تحويل الرياضيين من جميع المستويات — من المبتدئين الذين يدخلون الصالة لأول مرة، إلى المتسابقين على المنصة.',
    about_p2: 'نهجي بسيط: <strong>برامج مخصصة، محاسبة حقيقية، ونتائج مستدامة.</strong> أتابع تقدم كل عميل يومياً للتأكد من سيرهم على المسار الصحيح.',
    feat1: 'خطط تدريب مخصصة وموجهة نحو الهدف',
    feat2: 'متابعة يومية للتدريب والجدول الزمني',
    feat3: 'تغذية رياضية وتنظيم الوجبات',
    feat4: 'دعم على مدار الساعة',
    svc_badge: 'ما أقدمه', svc_title: 'خدمات مصممة<br/>للأبطال',
    svc_sub: 'كل خدمة مصممة حسب مستواك الحالي وأهدافك المستقبلية.',
    svc1_title: 'تدريب فردي',
    svc1_desc: 'برامج تدريب مخصصة بالكامل بناءً على نوع جسمك وأهدافك وجدولك الزمني. كل تكرار، كل مجموعة — متابَعة ومُحسَّنة.',
    svc2_title: 'متابعة الجدول',
    svc2_desc: 'أتابع هل تدربت أم أخذت راحة كل يوم. الجلسات الفائتة تُعاد جدولتها للحفاظ على زخمك.',
    svc3_title: 'تخطيط التغذية',
    svc3_desc: 'خطط وجبات مخصصة مصممة حول عبء تدريبك وتفضيلاتك وأهدافك الغذائية.',
    svc4_title: 'متابعة التقدم',
    svc4_desc: 'متابعة أسبوعية مع تحليل القياسات وتعديلات البرنامج لضمان تقدمك المستمر.',
    svc5_title: 'التحضير للمسابقات',
    svc5_desc: 'بروتوكولات أسبوع الذروة الكاملة، تدريب على الإيماءات، والتهيؤ الكامل للمنصة.',
    svc6_title: 'تدريب أونلاين',
    svc6_desc: 'تدرب من أي مكان مع دعم كامل عن بعد — فحص الأداء بالفيديو، متابعة عبر التطبيق، ومراسلة مباشرة.',
    trk_badge: 'المتابعة اليومية', trk_title: 'لوحة متابعة<br/>العملاء',
    trk_sub: 'تابع ما إذا كان كل عميل قد تدرب اليوم أم أنه يستريح، مع إعادة جدولة تلقائية للجلسات الفائتة.',
    sum_total: 'إجمالي العملاء', sum_trained: 'تدربوا اليوم ✅', sum_rest: 'سيتدربون غداً 🔄',
    ph_name: 'اسم العميل...', ph_program: 'البرنامج (مثلاً: دفع/سحب/أرجل)', btn_add: '+ إضافة عميل',
    trk_trained: '✅ تدرّب اليوم', trk_rest: '🔄 سيتدرب غداً', trk_none: '⏳ لم يُحدَّد بعد',
    btn_trained: '✅ تدرّب', btn_rest: '🔄 غداً',
    login_title: 'تسجيل دخول المدرب',
    login_sub: 'أدخل بياناتك لإدارة جدول التدريب. يمكن للعملاء عرض اللوحة بدون تسجيل دخول.',
    login_user_lbl: 'اسم المستخدم', login_pass_lbl: 'كلمة المرور',
    login_user_ph: 'coach', login_pass_ph: '••••••••',
    login_error: 'اسم المستخدم أو كلمة المرور غير صحيحة.',
    login_btn: 'تسجيل الدخول كمدرب',
    coach_bar_text: '🛡️ <strong>وضع المدرب</strong> — لديك صلاحية التحكم الكامل',
    btn_logout: 'تسجيل الخروج',
    view_only_note: '👁️ أنت تشاهد الجدول فقط. المدرب فقط يمكنه إجراء تغييرات.',
    view_only_link: 'تسجيل دخول المدرب →',
    con_badge: 'تواصل معي', con_title: 'مستعد لبدء<br/>رحلتك؟',
    con_sub: 'أملأ بياناتك أدناه وسأرد عليك خلال 24 ساعة بخطة مخصصة لك.',
    con_phone_lbl: 'هاتف / واتساب', con_email_lbl: 'البريد الإلكتروني',
    con_loc_lbl: 'الموقع', con_loc_val: 'متاح عالمياً (أونلاين) أو مصر، الجيزة، 6 أكتوبر، الحي السادس، شارع الإسعاف — برو جيم (أوفلاين)',
    trust1: '🏆 مدرب معتمد من النخبة', trust2: '🌍 تدريب أونلاين عالمي',
    trust3: '⚡ رد خلال 24 ساعة', trust4: '💯 برامج مخصصة',
    form_sec_personal: '👤 معلومات شخصية', form_sec_stats: '📏 القياسات', form_sec_goal: '🎯 هدفك',
    form_sec_injury: '🩹 سجل الإصابات',
    lbl_name: 'الاسم الكامل', lbl_email: 'البريد الإلكتروني', lbl_goal: 'هدفك', lbl_msg: 'أي شيء آخر تريد إخباري به؟',
    lbl_age: 'العمر', lbl_weight: 'الوزن (كجم)', lbl_height: 'الطول (سم)',
    lbl_goal_q: 'ماذا تريد أن تحقق؟',
    lbl_injury_q: 'هل سبق لك أن تعرضت لإصابات؟',
    lbl_injury_detail: 'يرجى وصف إصاباتك',
    injury_no: '✅ لا توجد إصابات', injury_yes: '⚠️ نعم، لدي إصابات',
    ph_injury: 'مثلاً: تمزق في أربطة الركبة اليسرى (2022)، ألم أسفل الظهر — تعافيت لكن أتجنب القرفصاء الثقيلة...',
    ph_your_name: 'مثلاً: محمد أحمد', ph_your_email: 'email@example.com',
    ph_phone: '+20 100 000 0000',
    ph_age: 'مثلاً: 28', ph_weight: 'مثلاً: 80', ph_height: 'مثلاً: 175',
    ph_your_goal: 'مثلاً: إنقاص الوزن، بناء العضلات...',
    ph_your_msg: 'أخبرني عن مستواك الحالي وما تريد تحقيقه...',
    ph_goal_default: '— اختر هدفك الرئيسي —',
    goal1: '💪 بناء العضلات والحجم', goal2: '🔥 إنقاص الوزن وحرق الدهون',
    goal3: '🏋️ القوة ورفع الأثقال', goal4: '🥇 التحضير للمسابقات',
    goal5: '❤️ اللياقة العامة والصحة', goal6: '🥗 التغذية والنظام الغذائي فقط',
    goal7: '✏️ أخرى (اشرح أدناه)', goal8: '🏥 علاج إصابات رياضية',
    btn_send: '💬 إرسال عبر واتساب',
    form_ok: '✅ تم تنزيل بطاقة بياناتك وفُتح واتساب — أرفق الصورة واضغط إرسال!',
    form_sent: '✅ تم الإرسال!',
    form_sec_photo: '📸 صورة الجسم / InBody',
    lbl_photo: 'أرفق صورة (جسم أو مسح InBody)',
    lbl_photo_optional: '(اختياري)',
    ph_photo: 'اضغط لاختيار صورة من جهازك',
    ph_photo_hint: 'صورة الجسم أو مسح InBody — JPG، PNG، PDF',
    btn_remove_photo: '✕ حذف',
    photo_selected: 'تم اختيار الصورة',
    form_ok_photo: '✅ تم فتح واتساب — أرسل الرسالة، ثم أرفق الصورة يدوياً من معرضك.',
    form_ok_sub: 'إذا لم يفتح واتساب، اضغط هنا: <a href="https://wa.me/201100356996" target="_blank" style="color:var(--amber);">wa.me/201100356996</a>',
    footer: '© 2026 <span>آيرون كوتش</span>. جميع الحقوق محفوظة. مبني بـ 💪 للأبطال.',
    sending: 'جارٍ الإرسال...', default_program: 'برنامج مخصص',
    locale: 'ar-EG', lang_btn: '🌐 English',
    splash_tagline: 'تدريب كمال أجسام احترافي',
    splash_question: 'مرحباً! من أنت؟',
    splash_trainee_lbl: 'أنا متدرب', splash_trainee_sub: 'تصفح البرامج وتواصل مع المدرب',
    splash_coach_lbl: 'أنا المدرب', splash_coach_sub: 'تسجيل الدخول لإدارة قائمة المتابعة',
    btn_save: '💾 حفظ', saved_ok: '!تم الحفظ',
    weekly_schedule: 'الجدول الأسبوعي',
    ph_name: 'اسم العميل...', ph_weight_kg: 'الوزن (كجم)', ph_goal_short: 'الهدف (مثلاً: بناء عضلات)',
    prog1: '🔄 دفع-سحب-أرجل', prog2: '💪 صدر أمامي وخلفي',
    prog3: '🔵 ظهر وأكتاف', prog4: '🟠 ذراعين',
    prog5: '⭐ جسم كامل', prog6: '❤️ لياقة',
    legend_excellent: '80% وأكثر — ممتاز',
    legend_attention: '50–79% — يحتاج انتباهاً',
    legend_risk: 'أقل من 50% — في خطر',
    chart_badge: 'للمدرب فقط',
    chart_title: 'مخططات التقدم',
    chart_sub: 'معدل الالتزام بالتدريب الأسبوعي وتقدم العملاء — مرئي للمدرب فقط.',
    chart_select_lbl: 'اختر عميلاً',
    chart_select_default: '— اختر عميلاً —',
    chart_tab_week: 'هذا الأسبوع',
    chart_tab_month: 'هذا الشهر',
    chart_tab_adherence: 'الالتزام',
    chart_legend_trained: 'تدرّب',
    chart_legend_rest: 'راحة / أُعيد جدولته',
    chart_days: ['الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت', 'الأحد'],
    chart_weeks: ['الأسبوع 1', 'الأسبوع 2', 'الأسبوع 3', 'الأسبوع 4'],
    chart_adherence_lbl: 'نسبة الالتزام %',
    chart_no_select: 'اختر عميلاً من القائمة لعرض مخطط تقدمه.',
    chart_overall_title: 'جميع العملاء — نظرة عامة على الالتزام الأسبوعي',
    wt_exercise: 'التمرين', wt_sets: 'المجموعات', wt_reps: 'التكرارات', wt_notes: 'ملاحظات',
    wt_add_row: '＋ إضافة تمرين', wt_save: '💾 حفظ الخطة', wt_saved: 'تم الحفظ!',
    lbl_bmi: 'مؤشر كتلة الجسم', ex_count: 'تمرين',
    wt_ph_exercise: 'مثلاً: ضغط بنش', wt_ph_sets: '4', wt_ph_reps: '10–12',
    wt_ph_notes: 'مثلاً: إيقاع بطيء، دروب سيت...',
    // ---- keys referenced in HTML ----
    about_title: 'مبني على الانضباط،<br/>مدفوع بالنتائج',
    btn_add: '+ إضافة عميل',
    con_email_lbl: 'البريد الإلكتروني',
    con_loc_val: 'متاح عالمياً (أونلاين)<br/>مصر، الجيزة، 6 أكتوبر — برو جيم',
    con_title: 'مستعد لبدء<br/>رحلتك؟',
    form_sec_goal: '🎯 هدفك',
    form_sec_stats: '📏 القياسات',
    goal2: '🔥 إنقاص الوزن وحرق الدهون',
    goal4: '🥇 التحضير للمسابقات',
    goal6: '🥗 التغذية والنظام الغذائي فقط',
    goal8: '🏥 علاج إصابات رياضية',
    hero_btn2: 'اعمل معي',
    injury_yes: '⚠️ نعم، لدي إصابات',
    lbl_email: 'البريد الإلكتروني',
    lbl_height: 'الطول (سم)',
    lbl_msg: 'أي شيء آخر تريد إخباري به؟',
    lbl_weight: 'الوزن (كجم)',
    login_pass_lbl: 'كلمة المرور',
    login_pass_ph: '••••••••',
    nav_about: 'عني',
    nav_contact: 'تواصل',
    nav_services: 'الخدمات',
    ph_goal_short: 'الهدف (مثلاً: بناء العضلات)',
    ph_height: 'مثلاً: 175',
    ph_weight: 'مثلاً: 80',
    ph_weight_kg: 'الوزن (كجم)',
    ph_your_email: 'email@example.com',
    prog2: '💪 صدر أمامي وخلفي',
    prog4: '🟠 الأذرع',
    prog6: '❤️ لياقة بدنية',
    splash_coach_sub: 'تسجيل الدخول لإدارة عملائك',
    splash_trainee_sub: 'تصفح البرامج وتواصل مع المدرب',
    stat2: 'سنوات خبرة',
    stat3: 'نسبة النجاح',
    sum_rest: 'سيتدربون غداً 🔄',
    sum_trained: 'تدربوا اليوم ✅',
    svc_title: 'خدمات مصممة<br/>للأبطال',
    trk_title: 'لوحة متابعة<br/>العملاء',
    trust2: '🌍 تدريب أونلاين عالمي',
    trust4: '💯 برامج مخصصة',
    wt_notes: 'ملاحظات',
    wt_reps: 'التكرارات',
    wt_save: '💾 حفظ الخطة',
    wt_sets: 'المجموعات',
    years_coaching: 'سنة تدريب',
    btn_programs: '⚙️ البرامج',
    pm_title: 'تعديل البرامج والجلسات',
    pm_subtitle: 'أنظمة التدريب',
    pm_hint: 'عدّل أسماء البرامج وتسميات الجلسات اليومية. التغييرات تُطبَّق على جميع العملاء الجدد.',
    pm_save: '💾 حفظ التغييرات',
    // ---- Share Schedule ----
    btn_share: '📤 مشاركة',
    share_modal_title: 'مشاركة الجدول',
    share_modal_sub: 'إرسال جدول التدريب إلى المتدرب',
    share_whatsapp: '💬 إرسال عبر واتساب',
    share_email: '✉️ إرسال عبر الإيميل',
    share_copy: '📋 نسخ للحافظة',
    share_copied: '✅ تم النسخ!',
    share_phone_label: 'رقم واتساب المتدرب',
    share_phone_placeholder: '+20 100 000 0000',
    share_phone_hint: 'أدخل رقم الهاتف مع كود الدولة (مثلاً: +20 لمصر)',
    share_phone_placeholder: '+20 100 000 0000',
    // ---- Program Manager ----
    pm_program_name: 'اسم البرنامج',
    pm_days: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
    // ---- Share Modal ----
    share_subtitle: 'SunCoach · تصدير الجدول',
    share_phone_label2: '💬 رقم واتساب المتدرب',
    share_phone_optional: '(اختياري)',
    share_phone_hint2: 'أدخل كود الدولة — اتركه فارغاً لفتح شاشة مشاركة واتساب',
    share_send_btn: '📤 مشاركة وإرسال',
    share_dl_btn: '⬇️ تحميل الصورة',
    share_generating: '⏳ جارٍ الإنشاء…',
    share_done: '✅ تمت المشاركة!',
    // ---- Workout rows ----
    wt_title_tooltip: 'تعديل خطة التدريب',
    wt_remove_tooltip: 'حذف',
  }
};

// ===== STATE =====
let lang = 'en';
const COACH_USER = 'coach';
const COACH_PASS = 'sun2026';
let isCoach = false;
let chartInstance = null;
let overallChartInstance = null;
let activeChartTab = 'week';
let nextId = 1;

function randHistory() {
  return Array.from({ length: 28 }, () => Math.random() > 0.3);
}

// ===== TRAINING PROGRAMS =====
// Each program defines a 7-day split: index 0=Sun … 6=Sat
// Stored as `let` so the coach can rename programs and sessions at runtime
let PROGRAMS = {
  'Push-Pull Legs': {
    label: 'Push-Pull Legs',
    split: ['Push', 'Pull', 'Legs', 'Rest', 'Push', 'Pull', 'Legs']
  },
  'Front & Back Chest': {
    label: 'Front & Back Chest',
    split: ['Chest Front', 'Chest Back', 'Rest', 'Chest Front', 'Chest Back', 'Full Body', 'Rest']
  },
  'Back & Shoulders': {
    label: 'Back & Shoulders',
    split: ['Back', 'Shoulders', 'Rest', 'Back', 'Shoulders', 'Arms', 'Rest']
  },
  'Arms': {
    label: 'Arms',
    split: ['Biceps', 'Triceps', 'Forearms', 'Rest', 'Biceps', 'Triceps', 'Rest']
  },
  'Full Body': {
    label: 'Full Body',
    split: ['Full Body', 'Rest', 'Full Body', 'Rest', 'Full Body', 'Fitness', 'Rest']
  },
  'Fitness': {
    label: 'Fitness',
    split: ['Cardio', 'Strength', 'Cardio', 'Strength', 'Cardio', 'Flexibility', 'Rest']
  }
};

// All unique day-level session labels (used in the per-day dropdowns)
// Rebuilt dynamically from PROGRAMS so edits propagate everywhere
let SCHEDULE_OPTIONS = [];

function rebuildScheduleOptions() {
  const seen = new Set();
  Object.values(PROGRAMS).forEach(p => p.split.forEach(s => seen.add(s)));
  seen.add('Rest');
  SCHEDULE_OPTIONS = [...seen];
  // Also rebuild the program selector dropdown in the Add Client panel
  const sel = document.getElementById('client-program-select');
  if (sel) {
    sel.innerHTML = Object.keys(PROGRAMS).map(key =>
      `<option value="${escHtml(key)}">${escHtml(PROGRAMS[key].label)}</option>`
    ).join('');
  }
}

const DEFAULT_SCHEDULE = PROGRAMS['Push-Pull Legs'].split;

rebuildScheduleOptions(); // build initial SCHEDULE_OPTIONS from PROGRAMS

let clients = [];
let expandedClientId = null;

// ===== LANGUAGE =====
function toggleLang() {
  lang = lang === 'en' ? 'ar' : 'en';
  applyLang();
  renderTracker();
}

function applyLang() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  const langBtn = document.getElementById('lang-btn');
  const mobileLangBtn = document.getElementById('mobile-lang-btn');
  if (langBtn) langBtn.textContent = t.lang_btn;
  if (mobileLangBtn) mobileLangBtn.textContent = t.lang_btn;

  document.querySelectorAll('[data-key]').forEach(el => {
    const v = t[el.dataset.key];
    if (v === undefined) return;
    if (el.tagName === 'OPTION') {
      // Options must use textContent — strip any HTML tags from value
      el.textContent = v.replace(/<[^>]*>/g, '');
    } else if (el.tagName === 'LABEL') {
      // Preserve the required asterisk span inside labels
      const req = el.querySelector('.req');
      el.innerHTML = v + (req ? ' <span class="req">*</span>' : '');
    } else {
      el.innerHTML = v;
    }
  });
  document.querySelectorAll('[data-ph]').forEach(el => {
    const v = t[el.dataset.ph];
    if (v !== undefined) el.placeholder = v;
  });
  initDate();
}

// ===== NAVIGATION =====
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(pageId);
  if (page) page.classList.add('active');

  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const dn = document.getElementById('nav-' + pageId);
  if (dn) dn.classList.add('active');

  document.querySelectorAll('.mobile-menu a').forEach(a => a.classList.remove('active'));
  const mn = document.getElementById('mnav-' + pageId);
  if (mn) mn.classList.add('active');

  window.scrollTo(0, 0);
  if (pageId === 'tracker') {
    if (!isCoach) { showPage('home'); goToCoachLogin(); return; }
    renderTracker();
  }
}

function toggleMenu() {
  const hb = document.getElementById('hamburger');
  const mm = document.getElementById('mobile-menu');
  if (!hb || !mm) return;
  const open = mm.classList.toggle('open');
  hb.classList.toggle('open', open);
  hb.setAttribute('aria-expanded', String(open));
}

function closeMenu() {
  const hb = document.getElementById('hamburger');
  const mm = document.getElementById('mobile-menu');
  if (hb) { hb.classList.remove('open'); hb.setAttribute('aria-expanded', 'false'); }
  if (mm) mm.classList.remove('open');
}

// ===== DATE =====
function initDate() {
  const el = document.getElementById('today-date');
  if (!el) return;
  el.textContent = new Date().toLocaleDateString(
    T[lang].locale,
    { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
  );
}

// ===== COACH AUTH =====
function goToCoachLogin() {
  // Directly activate the tracker page without going through showPage (avoids isCoach guard loop)
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const trackerPage = document.getElementById('tracker');
  if (trackerPage) trackerPage.classList.add('active');
  window.scrollTo(0, 0);
  const dash = document.getElementById('dashboard-section');
  const login = document.getElementById('login-section');
  if (dash) dash.style.display = 'none';
  if (login) {
    login.style.display = 'block';
    setTimeout(() => login.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
  }
}

function updateCoachNavBtn() {
  const btn = document.getElementById('coach-login-nav-btn');
  const mBtn = document.getElementById('mobile-coach-login-btn');
  if (btn) btn.classList.toggle('hidden', isCoach);
  if (mBtn) mBtn.classList.toggle('hidden', isCoach);

  // Tracker nav — visible ONLY to authenticated coach
  const trackerNav = document.getElementById('nav-tracker');
  const mTrackerNav = document.getElementById('mnav-tracker');
  if (trackerNav) trackerNav.parentElement.style.display = isCoach ? '' : 'none';
  if (mTrackerNav) mTrackerNav.style.display = isCoach ? '' : 'none';
}

function showLogin(e) {
  if (e) e.preventDefault();
  const dash = document.getElementById('dashboard-section');
  const login = document.getElementById('login-section');
  if (dash) dash.style.display = 'none';
  if (login) login.style.display = 'block';
}

function doLogin() {
  const uEl = document.getElementById('login-user');
  const pEl = document.getElementById('login-pass');
  const errEl = document.getElementById('login-error');
  if (!uEl || !pEl || !errEl) return;

  const u = uEl.value.trim();
  const p = pEl.value;

  if (u === COACH_USER && p === COACH_PASS) {
    isCoach = true;
    errEl.style.display = 'none';
    pEl.value = '';
    const login = document.getElementById('login-section');
    const dash = document.getElementById('dashboard-section');
    if (login) login.style.display = 'none';
    if (dash) dash.style.display = 'block';
    loadClients();
    updateCoachNavBtn();
    renderTracker();
  } else {
    errEl.style.display = 'block';
    pEl.value = '';
    pEl.focus();
  }
}

function doLogout() {
  isCoach = false;
  updateCoachNavBtn();
  renderTracker();
}

// ===== SAVE / LOAD =====
const STORAGE_KEY = 'suncoach_clients_v3';

function saveClients() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ clients, nextId, programs: PROGRAMS }));
    const btn = document.getElementById('save-btn');
    if (btn) {
      btn.textContent = '✅ ' + (T[lang].saved_ok || 'Saved!');
      btn.style.background = 'var(--green)';
      setTimeout(() => {
        btn.textContent = T[lang].btn_save || '💾 Save';
        btn.style.background = '';
      }, 2000);
    }
  } catch (e) { console.error('Save failed', e); }
}

function loadClients() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.clients && Array.isArray(data.clients)) {
      clients = data.clients.map(c => ({
        ...c,
        schedule: c.schedule || [...DEFAULT_SCHEDULE],
        history: c.history || randHistory()
      }));
    }
    if (data.nextId) nextId = data.nextId;
    if (data.programs && typeof data.programs === 'object') {
      PROGRAMS = data.programs;
      rebuildScheduleOptions();
    }
  } catch (e) { console.error('Load failed', e); }
}

// ===== TRACKER =====
function getInitials(name) {
  return name.trim().split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase();
}

function getTodayScheduleLabel(c) {
  const dow = new Date().getDay(); // 0=Sun
  return c.schedule ? (c.schedule[dow] || 'Rest') : DEFAULT_SCHEDULE[dow];
}

function getScheduleEmoji(label) {
  const map = {
    'Push': '🟠', 'Pull': '🔵', 'Legs': '🟢',
    'Chest Front': '💪', 'Chest Back': '🔙',
    'Back': '🔵', 'Shoulders': '🟣',
    'Biceps': '💪', 'Triceps': '🟠', 'Forearms': '🤜', 'Arms': '🟠',
    'Full Body': '⭐', 'Cardio': '❤️', 'Strength': '🏋️',
    'Flexibility': '🧘', 'Fitness': '❤️', 'Rest': '⚪'
  };
  return (map[label] || '📋') + ' ' + label;
}

function renderTracker() {
  initDate();
  const t = T[lang];

  const coachBar = document.getElementById('coach-bar');
  const viewNote = document.getElementById('view-only-note');
  const addControls = document.getElementById('add-client-controls');
  if (coachBar) coachBar.style.display = isCoach ? 'flex' : 'none';
  if (viewNote) viewNote.style.display = isCoach ? 'none' : 'block';
  if (addControls) addControls.style.display = isCoach ? 'flex' : 'none';

  const grid = document.getElementById('clients-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  clients.forEach(c => {
    const isExpanded = expandedClientId === c.id;
    const card = document.createElement('article');
    card.className = 'client-card ' + (c.status === 'trained' ? 'trained' : c.status === 'rest' ? 'rest' : '');
    card.setAttribute('role', 'listitem');

    const statusText = c.status === 'trained' ? t.trk_trained
      : c.status === 'rest' ? t.trk_rest
        : t.trk_none;
    const sc = c.status === 'trained' ? 'trained' : 'rest';
    const disabled = isCoach ? '' : 'disabled';
    const todayLabel = getTodayScheduleLabel(c);
    const bmi = c.weight && c.height ? (c.weight / ((c.height / 100) ** 2)).toFixed(1) : '—';

    const deleteBtn = isCoach
      ? '<button class="delete-btn" onclick="deleteClient(' + c.id + ')">✕</button>'
      : '';

    // Weekly schedule row
    const scheduleRow = c.schedule.map((s, i) => {
      const opts = SCHEDULE_OPTIONS.map(o =>
        '<option value="' + o + '"' + (s === o ? ' selected' : '') + '>' + o + '</option>'
      ).join('');
      const isToday = i === new Date().getDay();
      const dayKey = 'day_' + i;
      const dayPlan = c.workoutPlans && (c.workoutPlans[dayKey] || c.workoutPlans[s]);
      const dayExercises = dayPlan ? dayPlan.filter(r => r.exercise.trim()).length : 0;
      const planBadge = dayExercises > 0
        ? '<div class="plan-badge">' + dayExercises + ' ' + (t.ex_count || 'ex.') + '</div>'
        : '';
      const planBtn = isCoach && s !== 'Rest'
        ? '<button class="plan-btn" onclick="openWorkoutModal(event,' + c.id + ',' + i + ')" title="' + (t.wt_title_tooltip || "Edit workout plan") + '"><span style="pointer-events:none">📋</span></button>'
        : '';
    return '<div class="sched-day' + (isToday ? ' sched-today' : '') + '">' +
      '<div class="sched-day-name">' + days[i] + '</div>' +
      (isCoach
        ? '<select class="sched-select" onchange="updateSchedule(' + c.id + ',' + i + ',this.value)">' + opts + '</select>'
        : '<div class="sched-label">' + getScheduleEmoji(s) + '</div>'
      ) +
      planBadge +
      planBtn +
      '</div>';
  }).join('');

  const ageUnit = lang === 'ar' ? 'سنة' : 'yrs';
  const kgUnit = 'kg';
  const cmUnit = 'cm';

  card.innerHTML =
    deleteBtn +
    '<div class="client-card-top"' + (isCoach ? ' onclick="toggleExpand(' + c.id + ')" style="cursor:pointer;"' : '') + '>' +
    '<div class="client-avatar">' + getInitials(c.name) + '</div>' +
    '<div style="flex:1;">' +
    '<div class="client-name">' + c.name + '</div>' +
    '<div class="client-program">' + c.program + '</div>' +
    '</div>' +
    '<div class="today-tag">' + getScheduleEmoji(todayLabel) + '</div>' +
    '<div class="expand-arrow">' + (isExpanded ? '▲' : '▼') + '</div>' +
    '</div>' +

    '<div class="client-status ' + sc + '">' + statusText + '</div>' +

    // Expandable details
    '<div class="client-details" style="display:' + (isExpanded ? 'block' : 'none') + ';">' +
    '<div class="detail-grid">' +
    '<div class="detail-item"><span class="detail-lbl">' + t.lbl_age + '</span><span class="detail-val">' + (c.age || '—') + ' ' + ageUnit + '</span></div>' +
    '<div class="detail-item"><span class="detail-lbl">' + t.lbl_weight + '</span><span class="detail-val">' + (c.weight || '—') + ' ' + kgUnit + '</span></div>' +
    '<div class="detail-item"><span class="detail-lbl">' + t.lbl_height + '</span><span class="detail-val">' + (c.height || '—') + ' ' + cmUnit + '</span></div>' +
    '<div class="detail-item"><span class="detail-lbl">' + (t.lbl_bmi || 'BMI') + '</span><span class="detail-val">' + bmi + '</span></div>' +
    '<div class="detail-item detail-item-wide"><span class="detail-lbl">' + t.lbl_goal + '</span><span class="detail-val">' + (c.goal || '—') + '</span></div>' +
    '<div class="detail-item detail-item-wide"><span class="detail-lbl">' + t.con_phone_lbl + '</span>' +
    (isCoach
      ? '<input type="tel" class="detail-phone-input" placeholder="+20 100 000 0000" value="' + escHtml(c.phone || '') + '" onchange="updateClientPhone(' + c.id + ', this.value)" />'
      : '<span class="detail-val">' + (c.phone || '\u2014') + '</span>'
    ) + '</div>' +
    '</div>' +
    (c.notes ? '<div class="detail-notes">📝 ' + c.notes + '</div>' : '') +
    '<div class="schedule-section">' +
    '<div class="schedule-title">' + t.weekly_schedule + '</div>' +
    '<div class="schedule-row">' + scheduleRow + '</div>' +
    '</div>' +
    '</div>' +

    (isCoach ? (
      '<div class="client-actions">' +
      '<button class="action-btn trained-btn ' + (c.status === 'trained' ? 'active' : '') + '" ' +
      'onclick="setStatus(' + c.id + ',\'trained\')">' + t.btn_trained + '</button>' +
      '<button class="action-btn rest-btn ' + (c.status === 'rest' ? 'active' : '') + '" ' +
      'onclick="setStatus(' + c.id + ',\'rest\')">' + t.btn_rest + '</button>' +
      '<button class="action-btn share-btn" onclick="openShareModal(event,' + c.id + ')">' + t.btn_share + '</button>' +
      '</div>'
    ) : '');

  grid.appendChild(card);
});

updateSummary();
renderCharts();
}

function toggleExpand(id) {
  expandedClientId = expandedClientId === id ? null : id;
  renderTracker();
}

function updateSchedule(clientId, dayIndex, value) {
  if (!isCoach) return;
  const c = clients.find(x => x.id === clientId);
  if (c) { c.schedule[dayIndex] = value; renderTracker(); }
}

function updateClientPhone(clientId, value) {
  if (!isCoach) return;
  const c = clients.find(x => x.id === clientId);
  if (c) c.phone = value.trim();
}

// ===== PROGRAM MANAGER MODAL =====
function openProgramManager() {
  if (!isCoach) return;
  renderProgramManager();
  const modal = document.getElementById('program-manager-modal');
  if (modal) { modal.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
}

function closeProgramManager(event) {
  if (event && event.target !== document.getElementById('program-manager-modal')) return;
  const modal = document.getElementById('program-manager-modal');
  if (modal) { modal.style.display = 'none'; document.body.style.overflow = ''; }
}

function renderProgramManager() {
  const t = T[lang];
  const days = t.pm_days || ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const container = document.getElementById('program-manager-list');
  if (!container) return;

  container.innerHTML = Object.keys(PROGRAMS).map(key => {
    const prog = PROGRAMS[key];
    const splitInputs = prog.split.map((s, i) =>
      '<div class="pm-day-input">' +
      '<label>' + days[i] + '</label>' +
      '<input type="text" class="pm-session-input" data-prog="' + escHtml(key) + '" data-day="' + i + '" value="' + escHtml(s) + '" />' +
      '</div>'
    ).join('');
    return '<div class="pm-program-block">' +
      '<div class="pm-program-name-row">' +
      '<label>' + (t.pm_program_name || 'Program Name') + '</label>' +
      '<input type="text" class="pm-name-input" data-prog="' + escHtml(key) + '" value="' + escHtml(prog.label) + '" />' +
      '</div>' +
      '<div class="pm-split-row">' + splitInputs + '</div>' +
      '</div>';
  }).join('');
}

function saveProgramManager() {
  const container = document.getElementById('program-manager-list');
  if (!container) return;

  // Update program labels
  container.querySelectorAll('.pm-name-input').forEach(inp => {
    const key = inp.dataset.prog;
    if (PROGRAMS[key]) PROGRAMS[key].label = inp.value.trim() || key;
  });

  // Update splits
  container.querySelectorAll('.pm-session-input').forEach(inp => {
    const key = inp.dataset.prog;
    const day = parseInt(inp.dataset.day, 10);
    if (PROGRAMS[key] && !isNaN(day)) PROGRAMS[key].split[day] = inp.value.trim() || 'Rest';
  });

  rebuildScheduleOptions();
  closeProgramManager();
  renderTracker();
}

// ===== SHARE SCHEDULE MODAL (IMAGE-BASED) =====
let shareModalClientId = null;

function openShareModal(event, clientId) {
  event.stopPropagation();
  if (!isCoach) return;
  const c = clients.find(x => x.id === clientId);
  if (!c) return;
  shareModalClientId = clientId;

  const modal = document.getElementById('share-modal');
  if (!modal) return;

  const nameEl = document.getElementById('share-modal-client-name');
  if (nameEl) nameEl.textContent = c.name;

  const phoneInput = document.getElementById('share-phone-input');
  if (phoneInput) phoneInput.value = c.phone || '';

  const shareBtn = document.getElementById('share-send-btn');
  if (shareBtn) { shareBtn.textContent = t.share_send_btn || '📤 Share & Send'; shareBtn.disabled = false; }

  renderScheduleImagePreview(clientId);

  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeShareModal(event) {
  if (event && event.target !== document.getElementById('share-modal')) return;
  const modal = document.getElementById('share-modal');
  if (modal) { modal.style.display = 'none'; document.body.style.overflow = ''; }
}

function closeShareModalDirect() {
  const modal = document.getElementById('share-modal');
  if (modal) { modal.style.display = 'none'; document.body.style.overflow = ''; }
}

function renderScheduleImagePreview(clientId) {
  const canvas = document.getElementById('share-canvas');
  if (!canvas) return;
  drawScheduleToCanvas(canvas, clientId, 1);
}

function drawScheduleToCanvas(canvas, clientId, scale) {
  const c = clients.find(x => x.id === clientId);
  if (!c) return;

  const isAr = lang === 'ar';
  const dayNames = isAr
    ? ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
    : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const S = scale;
  const W = Math.round(700 * S);
  const HEADER_H = Math.round(100 * S);
  const DAY_H = Math.round(36 * S);
  const TH_H = Math.round(30 * S);
  const ROW_H = Math.round(34 * S);
  const REST_H = Math.round(44 * S);
  const GAP = Math.round(14 * S);
  const PAD = Math.round(24 * S);
  const FOOTER_H = Math.round(48 * S);

  let totalH = HEADER_H + PAD;
  c.schedule.forEach(function (session, dayIdx) {
    const exs = getExercisesForDay(c, dayIdx, session);
    totalH += DAY_H + Math.round(6 * S);
    totalH += exs.length > 0 ? TH_H + exs.length * ROW_H + GAP : REST_H + GAP;
  });
  totalH += FOOTER_H + PAD;

  canvas.width = W;
  canvas.height = totalH;
  const ctx = canvas.getContext('2d');

  // Background
  const bgGrad = ctx.createLinearGradient(0, 0, 0, totalH);
  bgGrad.addColorStop(0, '#1A1208');
  bgGrad.addColorStop(1, '#2C1A0E');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, totalH);

  ctx.fillStyle = 'rgba(255,255,255,0.018)';
  for (let sy = 0; sy < totalH; sy += Math.round(4 * S)) {
    ctx.fillRect(0, sy, W, Math.round(2 * S));
  }

  // Header
  const hGrad = ctx.createLinearGradient(0, 0, W, HEADER_H);
  hGrad.addColorStop(0, '#C05E2A');
  hGrad.addColorStop(1, '#E8A045');
  ctx.fillStyle = hGrad;
  canvasRR(ctx, 0, 0, W, HEADER_H, 0);
  ctx.fill();

  ctx.fillStyle = '#fff';
  ctx.font = 'bold ' + Math.round(26 * S) + 'px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('\u2600 SunCoach', PAD, Math.round(38 * S));

  ctx.font = '600 ' + Math.round(16 * S) + 'px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.fillText('\uD83C\uDFCB\uFE0F ' + c.name + '  \u00B7  ' + c.program, PAD, Math.round(64 * S));

  ctx.font = Math.round(12 * S) + 'px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  const dateStr = new Date().toLocaleDateString(
    isAr ? 'ar-EG' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );
  ctx.fillText('\uD83D\uDCC5 ' + dateStr, PAD, Math.round(84 * S));

  // Day sections
  let y = HEADER_H + PAD;
  const pillW = W - PAD * 2;
  const cols = [
    PAD + Math.round(10 * S),
    Math.round(270 * S),
    Math.round(370 * S),
    Math.round(450 * S),
    Math.round(530 * S)
  ];
  const thLabels = isAr
    ? ['#', 'التمرين', 'المجموعات', 'التكرار', 'ملاحظات']
    : ['#', 'Exercise', 'Sets', 'Reps', 'Notes'];

  c.schedule.forEach(function (session, dayIdx) {
    const exs = getExercisesForDay(c, dayIdx, session);
    const isToday = dayIdx === new Date().getDay();

    ctx.fillStyle = isToday ? '#E8A045' : 'rgba(255,255,255,0.08)';
    canvasRR(ctx, PAD, y, pillW, DAY_H, Math.round(8 * S));
    ctx.fill();

    ctx.font = 'bold ' + Math.round(14 * S) + 'px "DM Sans", Arial, sans-serif';
    ctx.fillStyle = isToday ? '#1A1208' : '#E8A045';
    ctx.textAlign = 'left';
    ctx.fillText(dayNames[dayIdx] + (isToday ? '  \u2605 Today' : ''), PAD + Math.round(14 * S), y + Math.round(23 * S));

    ctx.textAlign = 'right';
    ctx.font = Math.round(13 * S) + 'px "DM Sans", Arial, sans-serif';
    ctx.fillStyle = isToday ? 'rgba(26,18,8,0.65)' : 'rgba(255,255,255,0.45)';
    ctx.fillText(session + (session === 'Rest' ? ' \u26AA' : ' \uD83D\uDCAA'), W - PAD - Math.round(12 * S), y + Math.round(23 * S));
    ctx.textAlign = 'left';

    y += DAY_H + Math.round(6 * S);

    if (exs.length > 0) {
      ctx.fillStyle = 'rgba(192,94,42,0.22)';
      canvasRR(ctx, PAD, y, pillW, TH_H, [Math.round(6 * S), Math.round(6 * S), 0, 0]);
      ctx.fill();

      ctx.font = '600 ' + Math.round(11 * S) + 'px "DM Sans", Arial, sans-serif';
      ctx.fillStyle = '#E8A045';
      thLabels.forEach(function (lbl, ci) {
        ctx.fillText(lbl, cols[ci], y + Math.round(20 * S));
      });
      y += TH_H;

      exs.forEach(function (row, ri) {
        const isLast = ri === exs.length - 1;
        ctx.fillStyle = ri % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.025)';
        canvasRR(ctx, PAD, y, pillW, ROW_H, isLast ? [0, 0, Math.round(6 * S), Math.round(6 * S)] : 0);
        ctx.fill();

        if (!isLast) {
          ctx.strokeStyle = 'rgba(255,255,255,0.06)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(PAD, y + ROW_H);
          ctx.lineTo(W - PAD, y + ROW_H);
          ctx.stroke();
        }

        ctx.font = Math.round(11 * S) + 'px "DM Sans", Arial, sans-serif';
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.fillText(String(ri + 1), cols[0], y + Math.round(22 * S));

        ctx.fillStyle = '#fff';
        ctx.font = '500 ' + Math.round(13 * S) + 'px "DM Sans", Arial, sans-serif';
        ctx.fillText(canvasClip(row.exercise, 30), cols[1], y + Math.round(22 * S));

        ctx.fillStyle = '#E8A045';
        ctx.font = Math.round(12 * S) + 'px "DM Sans", Arial, sans-serif';
        ctx.fillText(row.sets || '\u2014', cols[2], y + Math.round(22 * S));
        ctx.fillText(row.reps || '\u2014', cols[3], y + Math.round(22 * S));

        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.fillText(canvasClip(row.notes || '', 18), cols[4], y + Math.round(22 * S));

        y += ROW_H;
      });

    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      canvasRR(ctx, PAD, y, pillW, REST_H, Math.round(6 * S));
      ctx.fill();
      ctx.font = Math.round(14 * S) + 'px "DM Sans", Arial, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillText('\u26AA Rest Day', PAD + Math.round(14 * S), y + Math.round(28 * S));
      y += REST_H;
    }

    y += GAP;
  });

  // Footer
  y = totalH - FOOTER_H;
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.fillRect(0, y, W, FOOTER_H);
  ctx.font = Math.round(12 * S) + 'px "DM Sans", Arial, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.textAlign = 'center';
  ctx.fillText(
    isAr ? '\uD83D\uDCAA حظاً موفقاً \u2014 SunCoach \uD83C\uDF1F'
      : '\uD83D\uDCAA Stay consistent and crush it \u2014 SunCoach \uD83C\uDF1F',
    W / 2, y + Math.round(30 * S)
  );
  ctx.textAlign = 'left';
}

// Get exercises for a specific day by index (falls back to session-name key for old data)
function getExercisesForDay(client, dayIdx, session) {
  if (!client.workoutPlans) return [];
  const dayKey = 'day_' + dayIdx;
  const plan = client.workoutPlans[dayKey] !== undefined
    ? client.workoutPlans[dayKey]
    : client.workoutPlans[session] || [];
  return plan.filter(function (r) { return r.exercise && r.exercise.trim(); });
}

// Rounded rect canvas helper
function canvasRR(ctx, x, y, w, h, r) {
  if (typeof r === 'number') r = [r, r, r, r];
  else if (r.length === 2) r = [r[0], r[0], r[1], r[1]];
  ctx.beginPath();
  ctx.moveTo(x + r[0], y);
  ctx.lineTo(x + w - r[1], y); ctx.quadraticCurveTo(x + w, y, x + w, y + r[1]);
  ctx.lineTo(x + w, y + h - r[2]); ctx.quadraticCurveTo(x + w, y + h, x + w - r[2], y + h);
  ctx.lineTo(x + r[3], y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r[3]);
  ctx.lineTo(x, y + r[0]); ctx.quadraticCurveTo(x, y, x + r[0], y);
  ctx.closePath();
}

// Truncate canvas text
function canvasClip(str, max) {
  if (!str) return '';
  return str.length > max ? str.slice(0, max - 1) + '\u2026' : str;
}

// Export 2× hi-res PNG
function getShareImageDataURL() {
  const hi = document.createElement('canvas');
  drawScheduleToCanvas(hi, shareModalClientId, 2);
  return hi.toDataURL('image/png');
}

// Share & Send button handler
async function shareAndSend() {
  if (shareModalClientId === null) return;
  const c = clients.find(x => x.id === shareModalClientId);
  if (!c) return;

  const btn = document.getElementById('share-send-btn');
  const tShare = T[lang];
  if (btn) { btn.textContent = tShare.share_generating || '⏳ Generating…'; btn.disabled = true; }

  await new Promise(r => setTimeout(r, 40));

  const dataURL = getShareImageDataURL();
  const phoneInput = document.getElementById('share-phone-input');
  const rawPhone = (phoneInput ? phoneInput.value.trim() : '').replace(/[^\d+]/g, '').replace(/^\+/, '');

  // Mobile: native share with image file
  if (typeof navigator.canShare === 'function') {
    try {
      const blob = await (await fetch(dataURL)).blob();
      const file = new File([blob], 'suncoach-schedule.png', { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'SunCoach — ' + c.name });
        if (btn) { btn.textContent = tShare.share_done || '✅ Shared!'; btn.disabled = false; }
        return;
      }
    } catch (e) { /* fall through */ }
  }

  // Desktop: download image then open WhatsApp
  const a = document.createElement('a');
  a.href = dataURL;
  a.download = 'suncoach-' + c.name.replace(/\s+/g, '-') + '.png';
  a.click();

  setTimeout(() => {
    const isAr = lang === 'ar';
    const msg = encodeURIComponent(
      isAr ? '🏋️ جدول تدريبك الأسبوعي من SunCoach — انظر الصورة المرفقة!'
        : '🏋️ Here is your weekly training schedule from SunCoach — image attached!'
    );
    const url = rawPhone ? 'https://wa.me/' + rawPhone + '?text=' + msg : 'https://wa.me/?text=' + msg;
    window.open(url, '_blank');
  }, 700);

  if (btn) { btn.textContent = tShare.share_send_btn || '📤 Share & Send'; btn.disabled = false; }
}

// Download image only
function downloadScheduleImage() {
  if (shareModalClientId === null) return;
  const c = clients.find(x => x.id === shareModalClientId);
  if (!c) return;
  const a = document.createElement('a');
  a.href = getShareImageDataURL();
  a.download = 'suncoach-' + c.name.replace(/\s+/g, '-') + '.png';
  a.click();
}

// ===== WORKOUT PLAN MODAL =====
let workoutModalClientId = null;
let workoutModalDayIndex = null;
let workoutModalKey = null;

function openWorkoutModal(event, clientId, dayIndex) {
  event.stopPropagation(); // prevent card expand/collapse
  const c = clients.find(x => x.id === clientId);
  if (!c) return;

  workoutModalClientId = clientId;
  workoutModalDayIndex = dayIndex;
  workoutModalKey = 'day_' + dayIndex;  // per-day key — keeps days independent even when they share the same session name

  const t = T[lang];
  const days = lang === 'ar'
    ? ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت']
    : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const dayEl = document.getElementById('workout-modal-day');
  const titleEl = document.getElementById('workout-modal-title');
  if (dayEl) dayEl.textContent = days[dayIndex] + ' — ' + c.name;
  if (titleEl) titleEl.textContent = getScheduleEmoji(c.schedule[dayIndex]);

  // Update modal header translation keys
  document.querySelectorAll('.workout-table thead [data-key]').forEach(el => {
    const v = t[el.dataset.key];
    if (v) el.textContent = v;
  });
  const addBtn = document.querySelector('.workout-add-row-btn');
  if (addBtn && t.wt_add_row) addBtn.textContent = t.wt_add_row;
  const saveBtn = document.querySelector('.workout-save-btn');
  if (saveBtn && t.wt_save) saveBtn.textContent = t.wt_save;

  // Load existing plan — try per-day key first, fall back to legacy session-name key
  const sessionName = c.schedule[dayIndex];
  const existing = (c.workoutPlans && (c.workoutPlans[workoutModalKey] || c.workoutPlans[sessionName])) || [];
  const rows = existing.length > 0 ? existing : Array.from({ length: 6 }, () => ({ exercise: '', sets: '', reps: '', notes: '' }));

  renderWorkoutRows(rows, t);

  const modal = document.getElementById('workout-modal');
  if (modal) { modal.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
}

function renderWorkoutRows(rows, t) {
  const tbody = document.getElementById('workout-rows');
  if (!tbody) return;
  t = t || T[lang];
  tbody.innerHTML = rows.map((r, i) =>
    '<tr>' +
    '<td class="wt-num">' + (i + 1) + '</td>' +
    '<td class="wt-exercise"><input type="text" class="wt-input wt-input-exercise" placeholder="' + (t.wt_ph_exercise || 'e.g. Bench Press') + '" value="' + escHtml(r.exercise || '') + '" /></td>' +
    '<td class="wt-sets"><input type="text" class="wt-input wt-input-small" placeholder="' + (t.wt_ph_sets || '4') + '" value="' + escHtml(r.sets || '') + '" /></td>' +
    '<td class="wt-reps"><input type="text" class="wt-input wt-input-small" placeholder="' + (t.wt_ph_reps || '10–12') + '" value="' + escHtml(r.reps || '') + '" /></td>' +
    '<td class="wt-notes"><input type="text" class="wt-input" placeholder="' + (t.wt_ph_notes || 'e.g. slow negatives') + '" value="' + escHtml(r.notes || '') + '" /></td>' +
    '<td class="wt-del"><button class="wt-del-btn" onclick="removeWorkoutRow(this)" title="' + (t.wt_remove_tooltip || "Remove") + '">✕</button></td>' +
  '</tr>'
  ).join('');
}

function escHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function addWorkoutRow() {
  const tbody = document.getElementById('workout-rows');
  if (!tbody) return;
  const t = T[lang];
  const rowCount = tbody.rows.length + 1;
  const tr = document.createElement('tr');
  tr.innerHTML =
    '<td class="wt-num">' + rowCount + '</td>' +
    '<td class="wt-exercise"><input type="text" class="wt-input wt-input-exercise" placeholder="' + (t.wt_ph_exercise || 'e.g. Bench Press') + '" /></td>' +
    '<td class="wt-sets"><input type="text" class="wt-input wt-input-small" placeholder="' + (t.wt_ph_sets || '4') + '" /></td>' +
    '<td class="wt-reps"><input type="text" class="wt-input wt-input-small" placeholder="' + (t.wt_ph_reps || '10–12') + '" /></td>' +
    '<td class="wt-notes"><input type="text" class="wt-input" placeholder="' + (t.wt_ph_notes || 'e.g. slow negatives') + '" /></td>' +
    '<td class="wt-del"><button class="wt-del-btn" onclick="removeWorkoutRow(this)" title="' + (t.wt_remove_tooltip || "Remove") + '">✕</button></td>';
  tbody.appendChild(tr);
  renumberWorkoutRows();
}

function removeWorkoutRow(btn) {
  btn.closest('tr').remove();
  renumberWorkoutRows();
}

function renumberWorkoutRows() {
  const tbody = document.getElementById('workout-rows');
  if (!tbody) return;
  Array.from(tbody.rows).forEach((tr, i) => { tr.cells[0].textContent = i + 1; });
}

function saveWorkoutPlan() {
  const tbody = document.getElementById('workout-rows');
  if (!tbody || workoutModalClientId === null) return;
  const c = clients.find(x => x.id === workoutModalClientId);
  if (!c) return;

  const rows = Array.from(tbody.rows).map(tr => ({
    exercise: tr.querySelector('.wt-input-exercise').value.trim(),
    sets: tr.cells[2].querySelector('input').value.trim(),
    reps: tr.cells[3].querySelector('input').value.trim(),
    notes: tr.cells[4].querySelector('input').value.trim()
  }));

  if (!c.workoutPlans) c.workoutPlans = {};
  c.workoutPlans[workoutModalKey] = rows;

  closeWorkoutModal();
  renderTracker();

  // Flash save confirmation
  const btn = document.querySelector('.workout-save-btn');
  if (btn) {
    const orig = btn.textContent;
    btn.textContent = '✅ ' + (T[lang].wt_saved || 'Saved!');
  }
}

function closeWorkoutModal(event) {
  if (event && event.target !== document.getElementById('workout-modal')) return;
  const modal = document.getElementById('workout-modal');
  if (modal) { modal.style.display = 'none'; document.body.style.overflow = ''; }
}

function setStatus(id, s) {
  if (!isCoach) return;
  const c = clients.find(x => x.id === id);
  if (c) { c.status = s; renderTracker(); }
}

function deleteClient(id) {
  if (!isCoach) return;
  if (expandedClientId === id) expandedClientId = null;
  clients = clients.filter(x => x.id !== id);
  renderTracker();
}

function addClient() {
  if (!isCoach) return;
  const t = T[lang];
  const ni = document.getElementById('client-name-input');
  const wi = document.getElementById('client-weight-input');
  const ai = document.getElementById('client-age-input');
  const gi = document.getElementById('client-goal-input');
  const pi = document.getElementById('client-program-select');
  if (!ni) return;
  const name = ni.value.trim();
  if (!name) { ni.focus(); ni.style.borderColor = 'var(--amber)'; return; }

  const programKey = pi ? pi.value : 'Push-Pull Legs';
  const programData = PROGRAMS[programKey] || PROGRAMS['Push-Pull Legs'];

  clients.push({
    id: nextId++,
    name: name,
    age: ai ? (parseInt(ai.value) || null) : null,
    weight: wi ? (parseFloat(wi.value) || null) : null,
    height: null,
    goal: gi ? (gi.value.trim() || '') : '',
    phone: '', notes: '',
    program: programData.label,
    status: null,
    history: randHistory(),
    schedule: [...programData.split]
  });
  [ni, wi, ai, gi].forEach(el => { if (el) el.value = ''; });
  if (pi) pi.value = 'Push-Pull Legs';
  ni.style.borderColor = '';
  renderTracker();
}

function updateSummary() {
  const tot = document.getElementById('total-count');
  const trn = document.getElementById('trained-count');
  const rst = document.getElementById('rest-count');
  if (tot) tot.textContent = clients.length;
  if (trn) trn.textContent = clients.filter(c => c.status === 'trained').length;
  if (rst) rst.textContent = clients.filter(c => c.status === 'rest').length;
}


// ===== PHOTO UPLOAD =====
let selectedPhotoFile = null;

function handlePhotoSelect(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  selectedPhotoFile = file;

  const area = document.getElementById('photo-upload-area');
  const previewWrap = document.getElementById('photo-preview-wrap');
  const previewImg = document.getElementById('photo-preview-img');
  const previewName = document.getElementById('photo-preview-name');
  const t = T[lang];

  if (area) area.style.display = 'none';
  if (previewWrap) previewWrap.style.display = 'flex';
  if (previewName) previewName.textContent = file.name;

  if (file.type.startsWith('image/') && previewImg) {
    const reader = new FileReader();
    reader.onload = e => { previewImg.src = e.target.result; previewImg.style.display = 'block'; };
    reader.readAsDataURL(file);
  } else if (previewImg) {
    // PDF — show icon instead
    previewImg.style.display = 'none';
  }
}

function removePhoto() {
  selectedPhotoFile = null;
  const input = document.getElementById('form-photo');
  if (input) input.value = '';
  const area = document.getElementById('photo-upload-area');
  const previewWrap = document.getElementById('photo-preview-wrap');
  const previewImg = document.getElementById('photo-preview-img');
  if (area) area.style.display = '';
  if (previewWrap) previewWrap.style.display = 'none';
  if (previewImg) { previewImg.src = ''; previewImg.style.display = 'none'; }
}

// ===== INJURY TOGGLE =====
let injuryStatus = 'no';

function setInjury(val) {
  injuryStatus = val;
  const noBtn = document.getElementById('injury-no');
  const yesBtn = document.getElementById('injury-yes');
  const detailGroup = document.getElementById('injury-details-group');
  if (noBtn) noBtn.classList.toggle('active', val === 'no');
  if (yesBtn) yesBtn.classList.toggle('active', val === 'yes');
  if (detailGroup) detailGroup.style.display = val === 'yes' ? 'block' : 'none';
  if (val === 'no') {
    const injuryField = document.getElementById('form-injury');
    if (injuryField) injuryField.value = '';
  }
}

// ===== CONTACT FORM =====
function handlePhotoSelect(input) {
  const file = input.files[0];
  if (!file) return;
  selectedPhotoFile = file;
  const preview = document.getElementById('photo-preview');
  const label = document.getElementById('photo-label');
  if (preview) {
    const url = URL.createObjectURL(file);
    preview.src = url;
    preview.style.display = 'block';
  }
  if (label) label.textContent = file.name;
}

function removePhoto() {
  selectedPhotoFile = null;
  const input = document.getElementById('photo-upload');
  const preview = document.getElementById('photo-preview');
  const label = document.getElementById('photo-label');
  if (input) input.value = '';
  if (preview) { preview.src = ''; preview.style.display = 'none'; }
  if (label) label.textContent = '';
}

function submitForm(btn) {
  const val = id => (document.getElementById(id) || {}).value || '';

  const name = val('form-name').trim();
  const email = val('form-email').trim();
  const phone = val('form-phone').trim();
  const age = val('form-age').trim();
  const weight = val('form-weight').trim();
  const height = val('form-height').trim();
  const goal = val('form-goal-select').trim();
  const injury = injuryStatus === 'yes' ? val('form-injury').trim() : '';
  const message = val('form-message').trim();
  const isAr = lang === 'ar';

  // Validate
  if (!name || !phone || !age || !weight || !height || !goal) {
    alert(isAr
      ? 'يرجى ملء جميع الحقول المطلوبة (الاسم، الهاتف، السن، الوزن، الطول، الهدف).'
      : 'Please fill in all required fields: name, phone, age, weight, height, and goal.');
    return;
  }
  if (injuryStatus === 'yes' && !injury) {
    alert(isAr
      ? 'يرجى وصف إصاباتك السابقة أو اختر "لا توجد إصابات".'
      : 'Please describe your injuries, or select "No injuries".');
    return;
  }

  // Disable button while working
  const origText = btn.textContent;
  btn.textContent = isAr ? '⏳ جارٍ الإنشاء…' : '⏳ Generating…';
  btn.disabled = true;

  // Generate the enquiry card, then share/download
  setTimeout(async () => {
    try {
      const dataURL = await drawEnquiryCard({ name, email, phone, age, weight, height, goal, injury, message, isAr });

      // ── MOBILE (HTTPS): use Web Share API — sends actual image file to WhatsApp
      let shared = false;
      if (window.isSecureContext && navigator.canShare) {
        try {
          const blob = await (await fetch(dataURL)).blob();
          const cardFile = new File([blob], 'suncoach-enquiry-' + name.replace(/\s+/g, '-') + '.png', { type: 'image/png' });
          const files = [cardFile];
          if (selectedPhotoFile) files.push(selectedPhotoFile);
          if (navigator.canShare({ files })) {
            await navigator.share({ files, title: 'SunCoach — ' + name });
            shared = true;
          }
        } catch (e) { /* cancelled or unsupported */ }
      }

      // ── DESKTOP / fallback: download the card + show WhatsApp button
      if (!shared) {
        // 1. Download enquiry card
        const a = document.createElement('a');
        a.href = dataURL;
        a.download = 'suncoach-enquiry-' + name.replace(/\s+/g, '-') + '.png';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);

        // 2. Download body photo if attached
        if (selectedPhotoFile) {
          setTimeout(() => {
            const photoURL = URL.createObjectURL(selectedPhotoFile);
            const b = document.createElement('a');
            b.href = photoURL; b.download = selectedPhotoFile.name;
            document.body.appendChild(b); b.click(); document.body.removeChild(b);
            setTimeout(() => URL.revokeObjectURL(photoURL), 1000);
          }, 500);
        }

        // 3. Show success area with WhatsApp open button + step-by-step instruction
        const hasPhoto = !!selectedPhotoFile;
        const waText = encodeURIComponent(
          isAr
            ? '🏋️ طلب تدريب جديد — SunCoach\n(أرفق الصورة/الصور المنزلة)'
            : '🏋️ New coaching enquiry — SunCoach\n(please attach the downloaded image' + (hasPhoto ? 's)' : ')')
        );
        const waURL = 'https://wa.me/201100356996?text=' + waText;
        const steps = isAr
          ? '✅ تم تنزيل البطاقة' + (hasPhoto ? ' والصورة' : '') + '.<br><strong>الخطوات:</strong><br>١. افتح واتساب<br>٢. أرفق الملف' + (hasPhoto ? 'ين' : '') + ' المنزل' + (hasPhoto ? 'ين' : '') + '<br>٣. أرسل'
          : '✅ ' + (hasPhoto ? 'Card + photo downloaded' : 'Card downloaded') + '.<br><strong>Next steps:</strong><br>1. Open WhatsApp<br>2. Attach the downloaded file' + (hasPhoto ? 's' : '') + '<br>3. Send';
        const s = document.getElementById('form-success');
        if (s) {
          s.innerHTML = steps + '<br><br><a href="' + waURL + '" target="_blank" style="display:inline-block;margin-top:8px;padding:10px 20px;background:#25D366;color:#fff;border-radius:8px;text-decoration:none;font-weight:700;">📲 ' + (isAr ? 'فتح واتساب' : 'Open WhatsApp') + '</a>';
          s.style.display = 'block';
        }
      } else {
        // Mobile share succeeded — just show the success div
        const s = document.getElementById('form-success');
        if (s) {
          s.textContent = isAr ? '✅ تم الإرسال!' : '✅ Sent!';
          s.style.display = 'block';
        }
      }

      btn.textContent = isAr ? '✅ تم!' : '✅ Done!';
      btn.style.background = '#4CAF7D';

    } catch (err) {
      console.error('submitForm error:', err);
      btn.textContent = origText;
      btn.disabled = false;
    }
  }, 40);
}

// ── Draw branded enquiry card on canvas, return PNG dataURL ──
async function drawEnquiryCard({ name, email, phone, age, weight, height, goal, injury, message, isAr }) {
  const W = 700, SCALE = 2;
  const canvas = document.createElement('canvas');

  // Layout constants
  const PAD = 40, ROW_H = 38, SEC_GAP = 18, LABEL_W = 160;
  const sections = [
    {
      title: isAr ? 'المعلومات الشخصية' : 'Personal Info', rows: [
        [isAr ? 'الاسم' : 'Name', name],
        [isAr ? 'الهاتف' : 'Phone', phone],
        ...(email ? [[isAr ? 'الإيميل' : 'Email', email]] : [])
      ]
    },
    {
      title: isAr ? 'القياسات' : 'Body Stats', rows: [
        [isAr ? 'العمر' : 'Age', age + (isAr ? ' سنة' : ' yrs')],
        [isAr ? 'الوزن' : 'Weight', weight + ' kg'],
        [isAr ? 'الطول' : 'Height', height + ' cm'],
        ['BMI', weight && height ? (weight / ((height / 100) ** 2)).toFixed(1) : '—']
      ]
    },
    {
      title: isAr ? 'الهدف والصحة' : 'Goal & Health', rows: [
        [isAr ? 'الهدف' : 'Goal', goal],
        [isAr ? 'الإصابات' : 'Injuries', injury || (isAr ? 'لا توجد' : 'None')],
        ...(message ? [[isAr ? 'ملاحظات' : 'Notes', message]] : [])
      ]
    }
  ];

  // Measure needed height
  const HEADER_H = 110;
  let contentH = PAD;
  sections.forEach(sec => {
    contentH += 32 + SEC_GAP; // section title
    sec.rows.forEach(r => {
      // Wrap long values
      contentH += ROW_H * Math.ceil(r[1].length / 42 || 1);
    });
    contentH += SEC_GAP;
  });
  contentH += PAD;

  const H = HEADER_H + contentH;
  canvas.width = W * SCALE;
  canvas.height = H * SCALE;
  const ctx = canvas.getContext('2d');
  ctx.scale(SCALE, SCALE);

  // Helpers
  const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath(); };

  // Background
  ctx.fillStyle = '#1A1A2E';
  ctx.fillRect(0, 0, W, H);

  // Header gradient
  const grad = ctx.createLinearGradient(0, 0, W, HEADER_H);
  grad.addColorStop(0, '#2C1A0E');
  grad.addColorStop(1, '#1A1A2E');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, HEADER_H);

  // Amber accent line
  ctx.fillStyle = '#E8A045';
  ctx.fillRect(0, HEADER_H - 3, W, 3);

  // Logo text
  ctx.font = 'bold 28px sans-serif';
  ctx.fillStyle = '#E8A045';
  ctx.textAlign = isAr ? 'right' : 'left';
  ctx.fillText('☀ SunCoach', isAr ? W - PAD : PAD, 44);

  // Trainee name
  ctx.font = 'bold 20px sans-serif';
  ctx.fillStyle = '#fff';
  ctx.fillText(name, isAr ? W - PAD : PAD, 76);

  // Date
  const dateStr = new Date().toLocaleDateString(isAr ? 'ar-EG' : 'en-GB');
  ctx.font = '13px sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.textAlign = isAr ? 'left' : 'right';
  ctx.fillText(dateStr, isAr ? PAD : W - PAD, 76);
  ctx.textAlign = 'left';

  // Content
  let y = HEADER_H + PAD;
  const fontFamily = isAr ? 'Cairo, sans-serif' : 'DM Sans, sans-serif';

  sections.forEach(sec => {
    // Section pill
    rr(PAD, y, W - PAD * 2, 26, 6);
    ctx.fillStyle = 'rgba(232,160,69,0.15)';
    ctx.fill();
    ctx.font = 'bold 13px sans-serif';
    ctx.fillStyle = '#E8A045';
    ctx.textAlign = isAr ? 'right' : 'left';
    ctx.fillText(sec.title.toUpperCase(), isAr ? W - PAD - 10 : PAD + 10, y + 17);
    y += 26 + SEC_GAP;

    sec.rows.forEach(([label, value]) => {
      // Label
      ctx.font = '13px sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.textAlign = isAr ? 'right' : 'left';
      ctx.fillText(label, isAr ? W - PAD : PAD, y + 14);

      // Value (wrap if too long)
      ctx.font = '14px sans-serif';
      ctx.fillStyle = '#fff';
      const maxW = W - PAD * 2 - LABEL_W - 16;
      const words = String(value).split(' ');
      let line = '', lineY = y + 14;
      words.forEach(word => {
        const test = line ? line + ' ' + word : word;
        if (ctx.measureText(test).width > maxW && line) {
          ctx.textAlign = isAr ? 'left' : 'right';
          ctx.fillText(line, isAr ? PAD + maxW : W - PAD, lineY);
          line = word; lineY += 18;
        } else { line = test; }
      });
      ctx.textAlign = isAr ? 'left' : 'right';
      ctx.fillText(line, isAr ? PAD + maxW : W - PAD, lineY);
      const lineCount = Math.ceil(String(value).length / 42) || 1;
      y += ROW_H * lineCount;
    });
    y += SEC_GAP;
  });

  // Footer
  ctx.font = '11px sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.textAlign = 'center';
  ctx.fillText('SunCoach — Sent via website', W / 2, H - 16);

  return canvas.toDataURL('image/png');
}

// ===== PROGRESS CHARTS (Coach Only) =====
function renderCharts() {
  const section = document.getElementById('progress-charts-section');
  if (!section) return;
  section.style.display = isCoach ? 'block' : 'none';
  if (!isCoach) return;

  const t = T[lang];
  const sel = document.getElementById('chart-client-select');
  if (!sel) return;

  const prev = sel.value;
  sel.innerHTML = '<option value="">' + t.chart_select_default + '</option>';
  clients.forEach(function (c) {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.name + ' \u2014 ' + c.program;
    sel.appendChild(opt);
  });
  if (prev) sel.value = prev;

  const tabWeek = document.getElementById('tab-week');
  const tabMonth = document.getElementById('tab-month');
  const tabAdh = document.getElementById('tab-adherence');
  if (tabWeek) tabWeek.textContent = t.chart_tab_week;
  if (tabMonth) tabMonth.textContent = t.chart_tab_month;
  if (tabAdh) tabAdh.textContent = t.chart_tab_adherence;

  drawOverallChart();

  if (sel.value) {
    drawClientChart(parseInt(sel.value, 10));
  } else {
    showNoSelect();
  }
}

function showNoSelect() {
  const ph = document.getElementById('chart-placeholder');
  const wrap = document.getElementById('chart-canvas-wrap');
  if (ph) ph.style.display = 'flex';
  if (wrap) wrap.style.display = 'none';
  if (chartInstance) { chartInstance.destroy(); chartInstance = null; }
}

function onChartClientChange() {
  const sel = document.getElementById('chart-client-select');
  if (!sel || !sel.value) { showNoSelect(); return; }
  drawClientChart(parseInt(sel.value, 10));
}

function setChartTab(tab) {
  activeChartTab = tab;
  document.querySelectorAll('.chart-tab').forEach(function (b) { b.classList.remove('active'); });
  const activeTab = document.getElementById('tab-' + tab);
  if (activeTab) activeTab.classList.add('active');
  const sel = document.getElementById('chart-client-select');
  if (sel && sel.value) drawClientChart(parseInt(sel.value, 10));
}

function drawClientChart(clientId) {
  const client = clients.find(function (c) { return c.id === clientId; });
  if (!client) return;
  const t = T[lang];

  const ph = document.getElementById('chart-placeholder');
  const wrap = document.getElementById('chart-canvas-wrap');
  if (ph) ph.style.display = 'none';
  if (wrap) wrap.style.display = 'block';

  const canvas = document.getElementById('client-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (chartInstance) { chartInstance.destroy(); chartInstance = null; }

  var labels, trainedData, restData, chartType;
  var fontFamily = lang === 'ar' ? 'Cairo' : 'DM Sans';

  if (activeChartTab === 'week') {
    labels = t.chart_days;
    var week = client.history.slice(-7);
    trainedData = week.map(function (v) { return v ? 1 : 0; });
    restData = week.map(function (v) { return v ? 0 : 1; });
    chartType = 'bar';
  } else if (activeChartTab === 'month') {
    labels = t.chart_weeks;
    trainedData = [0, 1, 2, 3].map(function (w) {
      return client.history.slice(w * 7, (w + 1) * 7).filter(Boolean).length;
    });
    restData = trainedData.map(function (v) { return 7 - v; });
    chartType = 'bar';
  } else {
    labels = t.chart_weeks;
    trainedData = [0, 1, 2, 3].map(function (w) {
      var wk = client.history.slice(w * 7, (w + 1) * 7);
      return Math.round(wk.filter(Boolean).length / 7 * 100);
    });
    restData = null;
    chartType = 'line';
  }

  var datasets = restData ? [
    { label: t.chart_legend_trained, data: trainedData, backgroundColor: 'rgba(76,175,125,0.8)', borderColor: '#4CAF7D', borderRadius: 6, borderWidth: 0 },
    { label: t.chart_legend_rest, data: restData, backgroundColor: 'rgba(122,96,80,0.25)', borderColor: 'rgba(122,96,80,0.5)', borderRadius: 6, borderWidth: 0 }
  ] : [
    { label: t.chart_adherence_lbl, data: trainedData, borderColor: '#E8A045', backgroundColor: 'rgba(232,160,69,0.12)', pointBackgroundColor: '#E8A045', pointRadius: 6, tension: 0.4, fill: true, borderWidth: 2 }
  ];

  var isStacked = chartType === 'bar' && restData !== null;

  chartInstance = new Chart(ctx, {
    type: chartType,
    data: { labels: labels, datasets: datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#3D2B1A', font: { family: fontFamily, size: 12 } } },
        title: { display: true, text: client.name + ' \u2014 ' + client.program, color: '#2C1A0E', font: { size: 14, weight: '700', family: fontFamily } }
      },
      scales: {
        x: { stacked: isStacked, ticks: { color: '#7A6050', font: { family: fontFamily } }, grid: { color: 'rgba(0,0,0,0.05)' } },
        y: { stacked: isStacked, beginAtZero: true, max: activeChartTab === 'adherence' ? 100 : undefined, ticks: { color: '#7A6050', font: { family: fontFamily } }, grid: { color: 'rgba(0,0,0,0.05)' } }
      }
    }
  });
}

function drawOverallChart() {
  const canvas2 = document.getElementById('overall-chart');
  if (!canvas2) return;
  const ctx2 = canvas2.getContext('2d');
  if (overallChartInstance) { overallChartInstance.destroy(); overallChartInstance = null; }

  const t = T[lang];
  var fontFamily = lang === 'ar' ? 'Cairo' : 'DM Sans';

  var labels = clients.map(function (c) { return c.name; });
  var adherenceData = clients.map(function (c) {
    return Math.round(c.history.filter(Boolean).length / c.history.length * 100);
  });
  var colors = adherenceData.map(function (v) {
    return v >= 80 ? 'rgba(76,175,125,0.85)' : v >= 50 ? 'rgba(232,160,69,0.85)' : 'rgba(224,82,82,0.75)';
  });

  overallChartInstance = new Chart(ctx2, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{ label: t.chart_adherence_lbl, data: adherenceData, backgroundColor: colors, borderRadius: 8, borderWidth: 0 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        legend: { display: false },
        title: { display: true, text: t.chart_overall_title, color: '#2C1A0E', font: { size: 13, weight: '700', family: fontFamily } }
      },
      scales: {
        x: { beginAtZero: true, max: 100, ticks: { color: '#7A6050', callback: function (v) { return v + '%'; }, font: { family: fontFamily } }, grid: { color: 'rgba(0,0,0,0.05)' } },
        y: { ticks: { color: '#3D2B1A', font: { family: fontFamily, weight: '600' } }, grid: { display: false } }
      }
    }
  });
}

// ===== KEYBOARD SHORTCUTS (registered once only) =====
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    var id = document.activeElement ? document.activeElement.id : '';
    if (id === 'client-name-input') addClient();
    if (id === 'login-user' || id === 'login-pass') doLogin();
  }
  if (e.key === 'Escape') {
    closeMenu();
    closeShareModalDirect();
  }
});

// ===== WELCOME SPLASH =====
function splashChoose(role) {
  const splash = document.getElementById('welcome-splash');
  if (!splash) return;
  splash.classList.add('splash-fade-out');

  if (role === 'trainee') {
    setTimeout(() => {
      splash.style.display = 'none';
      ['coach-login-nav-btn', 'mobile-coach-login-btn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
      const tNav = document.getElementById('nav-tracker');
      if (tNav) tNav.parentElement.style.display = 'none';
      const mNav = document.getElementById('mnav-tracker');
      if (mNav) mNav.style.display = 'none';
      const heroTrackerBtn = document.querySelector('.hero-cta .btn-primary');
      if (heroTrackerBtn && heroTrackerBtn.getAttribute('onclick')?.includes('tracker')) {
        heroTrackerBtn.style.display = 'none';
      }
    }, 500);

  } else {
    setTimeout(() => {
      splash.style.display = 'none';
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      const trackerPage = document.getElementById('tracker');
      if (trackerPage) trackerPage.classList.add('active');
      const dash = document.getElementById('dashboard-section');
      const login = document.getElementById('login-section');
      if (dash) dash.style.display = 'none';
      if (login) {
        login.style.display = 'block';
        setTimeout(() => login.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150);
      }
      window.scrollTo(0, 0);
    }, 500);
  }
}

// ===== INIT =====
initDate();
renderTracker();