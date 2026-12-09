/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Book, Course, ConsultationPlan, Testimonial, BlogPost, PortfolioProject, NavigationMenu, SeoMetadata } from './types';

export const navigationTranslations = {
  en: {
    home: 'Home',
    experience: 'Experience',
    academy: 'Academy',
    roadmap: 'Roadmap',
    store: 'Bookstore',
    pricing: 'Consulting Plans',
    contact: 'Contact',
    langToggle: 'فارسی',
    ctaBtn: 'Book Session',
  },
  fa: {
    home: 'خانه',
    experience: 'تجربیات',
    academy: 'آکادمی',
    roadmap: 'نقشه راه',
    store: 'کتاب‌فروشی',
    pricing: 'طرح‌های مشاوره',
    contact: 'تماس',
    langToggle: 'English',
    ctaBtn: 'رزرو جلسه مشاوره',
  }
};

export const aboutTranslations = {
  en: {
    subtitle: 'About Me',
    title: 'Speaker, Coach & Entrepreneur',
    name: 'Shahram Taraghi',
    description: 'I help founders, leaders, and teams unlock clarity, build momentum, and execute with confidence—through practical coaching, strategic frameworks, and high-impact workshops. My mission is to empower people and organizations to reach their next level.',
    badges: ['Leadership', 'Strategy', 'Workshops', 'Web3', 'Finance'],
    bookBlogBtn: 'Explore Bookstore',
    statsSessions: '1,200+ Hours Coached',
    statsSMEs: '80+ Businesses Transformed',
    statsEvents: '50+ Keynotes & Workshops'
  },
  fa: {
    subtitle: 'درباره من',
    title: 'سخنران، مربی (کوچ) و کارآفرین',
    name: 'شهرام ترقی',
    description: 'من به بنیان‌گذاران، رهبران و تیم‌ها کمک می‌کنم تا به شفافیت برسند، شتاب حرکت ایجاد کنند و با اطمینان کارها را به سرانجام برسانند. این کار را از طریق مربی‌گری کاربردی، چارچوب‌های استراتژیک و کارگاه‌های با تاثیرگذاری بالا انجام می‌دهم. ماموریت من توانمندسازی افراد و سازمان‌ها برای رسیدن به سطح بعدی موفقیت است.',
    badges: ['رهبری سازمانی', 'استراتژی کسب‌وکار', 'کارگاه‌های آموزشی', 'وب۳ (Web3)', 'مدیریت مالی'],
    bookBlogBtn: 'مشاهده کتاب‌فروشی',
    statsSessions: 'بیش از ۱,۲۰۰ ساعت مربی‌گری',
    statsSMEs: 'تحول بیش از ۸۰ کسب‌وکار',
    statsEvents: 'بیش از ۵۰ سخنرانی و کارگاه'
  }
};

export const experienceTranslations = {
  en: {
    subtitle: 'Experience & Timeline',
    title: 'Two decades of building, coaching, and speaking',
    items: [
      {
        date: '2000 – Present',
        title: 'Founder & CEO — Mehr Accounting Company',
        desc: 'Built a client-first accounting firm with modern systems and high-trust advisory.'
      },
      {
        date: '2010 – 2015',
        title: 'Business Consultant & Trainer',
        desc: 'Specialized in HR, leadership, and organizational growth for SMEs and scale-ups.'
      },
      {
        date: '2015 – 2020',
        title: 'Motivational Speaker & Coach',
        desc: 'Conducted seminars, workshops, and personal coaching sessions across EU & UK.'
      },
      {
        date: '2020 – Present',
        title: 'Founder — Shahram Taraghi Academy',
        desc: 'Building a practical Web3-based educational platform in the UK that blends coaching, community, and on-chain credentials.'
      }
    ],
    spotlightTitle: 'Strategic Pillars of My Coaching',
    spotlight1Title: 'Management That Scales',
    spotlight1Desc: 'Clear roles, weekly reviews, and one owner per decision—so teams move faster with less friction.',
    spotlight2Title: 'Hit the Target, Not Just the Task',
    spotlight2Desc: 'We define measurable outcomes first, then design the shortest and most efficient path to reach them.'
  },
  fa: {
    subtitle: 'تجربیات و جدول زمانی',
    title: 'دو دهه فعالیت در ساختن، مربی‌گری و سخنرانی',
    items: [
      {
        date: '۱۳۷۹ – اکنون',
        title: 'بنیان‌گذار و مدیرعامل — شرکت حسابداری مهر',
        desc: 'راه‌اندازی و توسعه یک شرکت حسابداری مشتری‌محور با سیستم‌های مدرن و مشاوره‌های مالی سطح بالا بر پایه اعتماد متقابل.'
      },
      {
        date: '۱۳۸۹ – ۱۳۹۴',
        title: 'مشاور کسب‌وکار و مدرس سازمانی',
        desc: 'تخصص در زمینه منابع انسانی، مدیریت رهبری و رشد سازمانی برای شرکت‌های کوچک، متوسط و رو به رشد.'
      },
      {
        date: '۱۳۹۴ – ۱۳۹۹',
        title: 'سخنران انگیزشی و مربی (کوچ) کسب‌وکار',
        desc: 'برگزاری سمینارها، کارگاه‌های تخصصی و جلسات کوچینگ فردی در سراسر اروپا و بریتانیا.'
      },
      {
        date: '۱۳۹۹ – اکنون',
        title: 'بنیان‌گذار — آکادمی شهرام ترقی (پلتفرم آموزشی بر پایه وب۳، انگلستان)',
        desc: 'طراحی و توسعه یک بستر آموزشی نوین که کوچینگ، جامعه فعال یادگیری و مدارک دیجیتال بلاکچینی را به هم پیوند می‌دهد.'
      }
    ],
    spotlightTitle: 'ستون‌های استراتژیک مربی‌گری من',
    spotlight1Title: 'مدیریت مقیاس‌پذیر',
    spotlight1Desc: 'تعریف نقش‌های شفاف، بازبینی‌های هفتگی و مسئولیت فردی برای هر تصمیم؛ تا تیم‌ها سریع‌تر و با کمترین اصطکاک حرکت کنند.',
    spotlight2Title: 'هدف‌گیری دستاورد، نه فقط انجام وظیفه',
    spotlight2Desc: 'ما ابتدا خروجی‌های قابل‌اندازه‌گیری را تعریف می‌کنیم و سپس کوتاه‌ترین و هوشمندانه‌ترین مسیر را برای رسیدن به آن‌ها طراحی می‌کنیم.'
  }
};

export const academyTranslations = {
  en: {
    subtitle: 'Shahram Taraghi Academy',
    title: 'Master Blockchain, DeFi & Web3 Online',
    description: 'Study blockchain, DeFi, trading and Web3 online — and receive official Shahram Taraghi Academy certificates.',
    offerEnds: 'Enrollment offer ends in',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    bullets: [
      'Online courses in blockchain, DeFi, trading and digital business you can join from anywhere.',
      'Official certificates from Shahram Taraghi Academy after completing eligible programs.',
      'Different learning paths for beginners, advanced traders, creators and entrepreneurs.',
      'Flexible & self-paced lessons, so you can study alongside your job or projects.',
      'Live sessions & community Q&A, updates and support for active students.'
    ],
    visitBtn: 'Visit Shahram Taraghi Academy',
    browseBtn: 'Browse Courses',
    quizTitle: 'Verify Your Web3 Knowledge',
    quizDesc: 'Take our quick Web3 quiz to unlock a 15% discount on premium Shahram Taraghi consulting and standard courses!',
    quizStart: 'Start Web3 Quiz',
    certPreviewTitle: 'Official Certificate Preview',
    certInputPlaceholder: 'Enter your full name for the certificate',
    certEarnedTitle: 'Shahram Taraghi Academy Graduate',
    certEarnedDesc: 'This certifies that the recipient has successfully demonstrated essential knowledge in Web3, Blockchain Foundations, and Digital Finance.',
    certVerifiedOnChain: 'Verified On-Chain',
    certDownload: 'Download Certificate',
    quizQuestion: 'Question',
    quizNext: 'Next Question',
    quizSubmit: 'Submit Answers',
    quizScore: 'Your Score',
    quizSuccess: 'Congratulations! You answered all questions correctly and unlocked your 15% discount code:',
    quizFail: 'You did not pass the quiz. Try again to unlock your certificate and discount!',
    quizRetry: 'Try Again'
  },
  fa: {
    subtitle: 'آکادمی شاهرام ترقی',
    title: 'آموزش تخصصی بلاکچین، دیفای و وب۳',
    description: 'بلاکچین، دیفای، معامله‌گری و وب۳ را به صورت آنلاین مطالعه کنید و مدرک رسمی آکادمی شهرام ترقی را دریافت نمایید.',
    offerEnds: 'مهلت پیشنهاد ثبت‌نام ویژه تا',
    days: 'روز',
    hours: 'ساعت',
    minutes: 'دقیقه',
    seconds: 'ثانیه',
    bullets: [
      'دوره‌های آنلاین در حوزه بلاکچین، دیفای، تریدینگ و کسب‌وکار دیجیتال با دسترسی از سراسر جهان.',
      '$$اعتای مدارک رسمی و معتبر از سوی آکادمی شهرام ترقی پس از پایان موفقیت‌آمیز دوره‌ها.',
      'مسیرهای آموزشی متنوع برای سطوح مبتدی، معامله‌گران پیشرفته، تولیدکنندگان محتوا و کارآفرینان.',
      'آموزش‌های منعطف و خودآموز (سلف‌پیس) جهت یادگیری هم‌زمان با شغل یا پروژه‌های شخصی شما.',
      'برگزاری جلسات زنده، پرسش و پاسخ گروهی، آپدیت‌های بازار و پشتیبانی فعال از دانشجویان.'
    ],
    visitBtn: 'بازدید از آکادمی شهرام ترقی',
    browseBtn: 'مشاهده دوره‌ها',
    quizTitle: 'سنجش اطلاعات وب۳ شما',
    quizDesc: 'در آزمون سریع وب۳ ما شرکت کنید تا تخفیف ۱۵ درصدی خدمات مشاوره اختصاصی شهرام ترقی و دوره‌ها را فعال کنید!',
    quizStart: 'شروع آزمون وب۳',
    certPreviewTitle: 'پیش‌نمایش مدرک رسمی آکادمی',
    certInputPlaceholder: 'نام کامل خود را برای درج در مدرک وارد کنید',
    certEarnedTitle: 'فارغ‌التحصیل آکادمی شهرام ترقی',
    certEarnedDesc: 'بدین وسیله گواهی می‌شود که دارنده این مدرک، دانش و مفاهیم پایه‌ای در زمینه وب۳، مبانی بلاکچین و سیستم‌های مالی دیجیتال را با موفقیت فرا گرفته است.',
    certVerifiedOnChain: 'تایید شده روی شبکه بلاکچین (On-Chain)',
    certDownload: 'دانلود مدرک دیجیتال',
    quizQuestion: 'سوال',
    quizNext: 'سوال بعدی',
    quizSubmit: 'ثبت پاسخ‌ها',
    quizScore: 'امتیاز شما',
    quizSuccess: 'تبریک می‌گوییم! شما به تمامی سوالات پاسخ صحیح دادید و کد تخفیف ۱۵ درصدی خود را فعال کردید:',
    quizFail: 'شما در این آزمون پذیرفته نشدید. دوباره تلاش کنید تا گواهینامه و کد تخفیف خود را دریافت کنید!',
    quizRetry: 'تلاش مجدد'
  }
};

export const bookstoreTranslations = {
  en: {
    subtitle: 'Amazon Bookstore',
    title: 'Curated Readings & Insights',
    description: 'Explore curated titles on leadership, decision-making, culture, and personal execution. I hand-pick practical books I use with clients—frameworks you can apply immediately. New recommendations are added each month.',
    bullets: [
      'Leadership & culture handbooks and playbooks',
      'Strategy, product, and KPI-driven operations',
      'Personal systems for focus, clarity, and momentum'
    ],
    visitBtn: 'Visit Amazon Bookstore',
    searchPlaceholder: 'Search hand-picked books...',
    personalTakeawayLabel: "Shahram's Personal Takeaway:",
    reviewerNamePlaceholder: 'Your Name',
    reviewTextPlaceholder: 'Write your thoughts/review on this book...',
    submitReviewBtn: 'Submit Review',
    reviewsHeader: 'Community Reviews',
    noReviewsYet: 'No reviews yet. Be the first to share your thoughts!',
    bookMatcherTitle: 'Find Your Next Read',
    bookMatcherDesc: 'Answer 3 quick questions about your current business challenge and get a personalized book recommendation from Shahram!',
    startMatcher: 'Start Matcher',
    matcherQuestion1: 'What is your primary focus right now?',
    matcherQuestion2: 'What is your biggest operational bottleneck?',
    matcherQuestion3: 'What style of book do you prefer?',
    matcherResultTitle: 'Recommended For You',
    matcherResultDesc: 'Based on your challenges, Shahram highly recommends this title to help you navigate your current bottlenecks.',
    restartMatcher: 'Find Another Book'
  },
  fa: {
    subtitle: 'کتاب‌فروشی آمازون',
    title: 'کتاب‌های منتخب و دیدگاه‌های کاربردی',
    description: 'کتاب‌های گلچین‌شده در زمینه‌های رهبری، تصمیم‌گیری، فرهنگ سازمانی و برنامه‌ریزی فردی را کاوش کنید. من کتاب‌های کاربردی را که خودم با مراجعینم استفاده می‌کنم، دست‌چین کرده‌ام؛ چارچوب‌هایی که می‌توانید فوراً آن‌ها را پیاده‌سازی کنید. پیشنهادهای جدید هر ماه اضافه می‌شوند.',
    bullets: [
      'دستورالعمل‌ها و راهنماهای رهبری و فرهنگ تیمی',
      'استراتژی، محصول و عملیات مبتنی بر شاخص‌های کلیدی عملکرد (KPI)',
      'سیستم‌های توسعه فردی برای تمرکز، شفافیت ذهنی و شتاب‌دهی کارها'
    ],
    visitBtn: 'مشاهده در آمازون',
    searchPlaceholder: 'جستجوی کتاب‌های برگزیده...',
    personalTakeawayLabel: 'برداشت شخصی شهرام ترقی:',
    reviewerNamePlaceholder: 'نام شما',
    reviewTextPlaceholder: 'دیدگاه یا نقد خود را درباره این کتاب بنویسید...',
    submitReviewBtn: 'ثبت دیدگاه',
    reviewsHeader: 'نظرات کاربران',
    noReviewsYet: 'هنوز نظری ثبت نشده است. اولین کسی باشید که نظر خود را به اشتراک می‌گذارد!',
    bookMatcherTitle: 'کتاب بعدی خود را پیدا کنید',
    bookMatcherDesc: 'به ۳ سوال کوتاه درباره چالش‌های فعلی کسب‌وکارتان پاسخ دهید و از شهرام پیشنهاد کتاب شخصی‌سازی‌شده دریافت کنید!',
    startMatcher: 'شروع ارزیابی کتاب',
    matcherQuestion1: 'تمرکز اصلی شما در حال حاضر روی چیست؟',
    matcherQuestion2: 'بزرگترین گلوگاه عملیاتی شما چیست؟',
    matcherQuestion3: 'چه سبک کتابی را ترجیح می‌دهید؟',
    matcherResultTitle: 'کتاب پیشنهادی برای شما',
    matcherResultDesc: 'بر اساس چالش‌هایی که مطرح کردید، شهرام این کتاب ارزشمند را برای برطرف کردن گلوگاه‌های فعلی‌تان به شدت توصیه می‌کند.',
    restartMatcher: 'پیشنهاد کتابی دیگر'
  }
};

export const roadmapTranslations = {
  en: {
    subtitle: 'Roadmap & Future plans',
    title: 'What’s coming next',
    progressLabel: 'Progress',
    statusDone: 'Completed',
    statusActive: 'In Progress',
    statusPlanned: 'Planned'
  },
  fa: {
    subtitle: 'نقشه راه و برنامه‌های آینده',
    title: 'پروژه‌های در دست اقدام',
    progressLabel: 'میزان پیشرفت',
    statusDone: 'تکمیل شده',
    statusActive: 'در حال انجام',
    statusPlanned: 'برنامه‌ریزی شده'
  }
};

export const pricingAndBookingTranslations = {
  en: {
    subtitle: 'Consulting Plans',
    title: 'Structured 1:1 Executive Coaching',
    description: 'Choose the plan that fits your goals. All sessions are live 1:1 sessions conducted directly with Shahram Taraghi. Prices in USD.',
    perSession: 'per session',
    perMonth: 'per month',
    bookBtn: 'Book Session',
    startBtn: 'Start Plan',
    upgradeBtn: 'Upgrade to Premium',
    bookingHeader: 'Schedule Your Live 1:1 Consultation',
    bookingIntro: 'Select an available date and time slot below to confirm your private video call. We will design your personalized roadmap.',
    selectPlan: 'Selected Plan',
    selectDate: '1. Select Date',
    selectTime: '2. Select Time (UTC)',
    enterDetails: '3. Enter Your Details',
    fullName: 'Full Name',
    emailAddress: 'Email Address',
    sessionNotes: 'Session Goals or Challenges (Optional)',
    submitBooking: 'Confirm & Schedule Booking',
    bookingSuccess: 'Booking Confirmed!',
    bookingSuccessDesc: 'Your session has been scheduled successfully. Check your email for the calendar invitation and private meeting link.',
    calendarEvent: 'Add to Google Calendar',
    newBooking: 'Schedule Another Session'
  },
  fa: {
    subtitle: 'طرح‌های مشاوره',
    title: 'کوچینگ مدیریت و رهبری خصوصی ۱:۱',
    description: 'طرح مناسب برای اهداف خود را انتخاب کنید. تمامی جلسات به صورت زنده و ۱:۱ مستقیماً با خود شهرام ترقی برگزار می‌شود. مبالغ بر حسب دلار آمریکا می‌باشد.',
    perSession: 'در هر جلسه',
    perMonth: 'ماهانه',
    bookBtn: 'رزرو جلسه',
    startBtn: 'شروع دوره',
    upgradeBtn: 'ارتقا به پلن ویژه',
    bookingHeader: 'زمان‌بندی جلسه مشاوره زنده ۱:۱',
    bookingIntro: 'یک تاریخ و ساعت خالی را از بخش زیر انتخاب کنید تا تماس تصویری اختصاصی شما ثبت شود. با هم نقشه راه شخصی شما را طراحی خواهیم کرد.',
    selectPlan: 'طرح انتخاب شده',
    selectDate: '۱. انتخاب تاریخ',
    selectTime: '۲. انتخاب ساعت جلسه (به وقت UTC)',
    enterDetails: '۳. اطلاعات خود را وارد کنید',
    fullName: 'نام و نام خانوادگی',
    emailAddress: 'آدرس ایمیل',
    sessionNotes: 'اهداف یا چالش‌های مورد نظر جهت مطرح شدن در جلسه (اختیاری)',
    submitBooking: 'تایید و ثبت نهایی رزرو',
    bookingSuccess: 'رزرو شما با موفقیت تایید شد!',
    bookingSuccessDesc: 'جلسه شما با موفقیت زمان‌بندی شد. لطفا ایمیل خود را برای دریافت دعوت‌نامه تقویم و لینک اختصاصی جلسه آنلاین بررسی کنید.',
    calendarEvent: 'افزودن به تقویم گوگل',
    newBooking: 'رزرو یک جلسه دیگر'
  }
};

export const chatbotTranslations = {
  en: {
    bubbleText: 'Chat with Shahram\'s AI Coach',
    welcome: 'Hello! I am Shahram Taraghi\'s AI Coaching Advisor. I can share frameworks for leadership, accounting strategies, business growth, or help you with Shahram Taraghi Academy. What is your current business bottleneck?',
    placeholder: 'Ask Shahram\'s AI Coach...',
    suggested1: 'How do I scale my management team?',
    suggested2: 'Tell me more about Shahram Taraghi Academy.',
    suggested3: 'What is the "Mehr" accounting system?',
    suggested4: 'Which pricing plan is best for me?'
  },
  fa: {
    bubbleText: 'گفتگو با کوچ هوش مصنوعی شهرام ترقی',
    welcome: 'سلام! من مشاور و دستیار هوشمند شهرام ترقی هستم. من می‌توانم چهارچوب‌های رهبری سازمانی، استراتژی‌های حسابداری، رشد کسب‌وکار یا جزئیات آکادمی شهرام ترقی را با شما به اشتراک بگذارم. چالش اصلی کسب‌وکار شما در حال حاضر چیست؟',
    placeholder: 'از کوچ هوش مصنوعی بپرسید...',
    suggested1: 'چگونه تیم مدیریتی خود را مقیاس‌پذیر کنم؟',
    suggested2: 'درباره آکادمی شهرام ترقی بیشتر بگویید.',
    suggested3: 'سیستم حسابداری "مهر" بر چه اساسی کار می‌کند؟',
    suggested4: 'کدام طرح مشاوره برای نیاز من مناسب‌تر است؟'
  }
};

// PRESET RESPONSES FOR OFFLINE / BACKUP CHATBOT
export const coachBotDatabase = {
  en: {
    leadership: "In executive leadership, I emphasize: 1) One clear owner per decision to eliminate bystander apathy. 2) Measurable weekly KPI tracking. 3) Feedback loops built on psychological safety rather than blame.",
    academy: "Shahram Taraghi Academy is our Web3 education initiative. It offers online courses in blockchain fundamentals, Decentralized Finance (DeFi), trading algorithms, and digital entrepreneurship, culminating in official certificates verified on-chain.",
    mehr: "Mehr Accounting Company, which I founded in 2000, is built on financial clarity. We help founders turn complex tax codes and cash flow statements into simple strategic dashboards, enabling confident decision-making.",
    pricing: "If you need immediate clarity on a single issue, choose the Basic Plan ($49). For structured weekly momentum and strategic roadmapping, the Standard Plan ($129) is excellent. If you are an executive or scaling business looking for high-intensity direct guidance, go for the Premium Plan ($299).",
    default: "Focus on defining your outcome first, then design the shortest path to get there. As a coach, I'd suggest booking a 1:1 session so we can dissect this bottleneck directly and build your 90-day playbook!"
  },
  fa: {
    leadership: "در مدیریت ارشد، من بر سه اصل تاکید دارم: ۱) یک مسئول مشخص برای هر تصمیم تا از بلاتکلیفی تیم جلوگیری شود. ۲) اندازه‌گیری هفتگی KPIها. ۳) سیستم‌های بازخورد مبتنی بر امنیت روانی به جای مقصر دانستن دیگران.",
    academy: "آکادمی شهرام ترقی ابتکار آموزشی ما در حوزه وب۳ است. این آکادمی دوره‌های آنلاین جامعی در زمینه مبانی بلاکچین، امور مالی غیرمتمرکز (DeFi)، تریدینگ و کارآفرینی دیجیتال ارائه می‌دهد که منتهی به دریافت مدارک تاییدشده روی شبکه (On-Chain) می‌شود.",
    mehr: "شرکت حسابداری مهر که در سال ۱۳۷۹ تاسیس کردم، بر پایه شفافیت مالی بنا شده است. ما به مالکان کسب‌وکارها کمک می‌کنیم صورت‌های مالی پیچیده را به داشبوردهای مدیریتی ساده تبدیل کنند تا بتوانند با خیال راحت تصمیم‌گیری کنند.",
    pricing: "اگر به دنبال راهکار سریع برای یک چالش خاص هستید، طرح پایه (۴۹ دلار) را انتخاب کنید. برای شتاب مداوم هفتگی، طرح استاندارد (۱۲۹ دلار) فوق‌العاده است. برای مدیران ارشد و شرکت‌های در حال توسعه که نیاز به تحلیل‌های عمیق کسب‌وکار دارند، طرح ویژه (۲۹۹ دلار) مناسب‌ترین گزینه است.",
    default: "ابتدا روی شفاف کردن دستاورد نهایی تمرکز کنید، سپس کوتاه‌ترین مسیر را برای رسیدن به آن طراحی کنید. به عنوان مربی شما پیشنهاد می‌کنم یک جلسه ۱:۱ رزرو کنید تا بتوانیم مستقیماً این چالش را کالبدشکافی کنیم و برنامه ۹۰ روزه شما را بنویسیم!"
  }
};

// STATIC DATA ARRAYS
export const testimonialList: Testimonial[] = [
  {
    id: 't1',
    name: 'Ali Rezaei',
    role: 'CEO, ParsTech',
    avatar: 'AR',
    quote: 'The leadership workshop was a turning point—KPIs improved from week one.'
  },
  {
    id: 't2',
    name: 'Sara Mohammadi',
    role: 'HR Manager, Novin Group',
    avatar: 'SM',
    quote: '1:1 coaching + hands-on exercises helped us shift from conflict to collaboration.'
  },
  {
    id: 't3',
    name: 'Mehdi Karimi',
    role: 'Startup Founder',
    avatar: 'MK',
    quote: 'Zero fluff, clear execution. We closed our seed round with a 90-day plan.'
  },
  {
    id: 't4',
    name: 'Sophia Lee',
    role: 'Entrepreneur',
    avatar: 'SL',
    quote: 'From mindset to execution, the seminar connected all the dots.'
  }
];

export const testimonialListFa: Testimonial[] = [
  {
    id: 't1',
    name: 'علی رضایی',
    role: 'مدیرعامل پارس‌تک',
    avatar: 'عر',
    quote: 'کارگاه مدیریت و رهبری نقطه عطفی در تیم ما بود؛ شاخص‌های کلیدی عملکردمان از همان هفته اول بهبود یافت.'
  },
  {
    id: 't2',
    name: 'سارا محمدی',
    role: 'مدیر منابع انسانی گروه نوین',
    avatar: 'سم',
    quote: 'کوچینگ ۱:۱ به همراه تمرین‌های عملی کمک کرد تا فضای تیم از تعارض به همدلی و کار تیمی موثر تغییر کند.'
  },
  {
    id: 't3',
    name: 'مهدی کریمی',
    role: 'بنیان‌گذار استارتاپ',
    avatar: 'مک',
    quote: 'بدون مطالب حاشیه‌ای و صرفاً مبتنی بر اجرا. ما توانستیم با برنامه ۹۰ روزه‌ای که چیدیم، راند سرمایه‌گذاری بذری خود را با موفقیت ببندیم.'
  },
  {
    id: 't4',
    name: 'سوفیا لی',
    role: 'کارآفرین',
    avatar: 'سل',
    quote: 'از تغییر ذهنیت تا اجرای دقیق؛ این سمینارها تمام حلقه‌های مفقوده موفقیت تیمی من را به هم متصل کرد.'
  }
];

export const coursesList: Course[] = [
  {
    id: 'c1',
    title: 'Commercial Encounters',
    description: 'Master the high-stakes psychology, negotiation dynamics, and tactical communications required for elite business relationships and partnerships.',
    category: 'Negotiation',
    duration: '10 Hours',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c1-l1', title: 'The First Impression: Psychology of Value Projection', duration: '60 mins' },
      { id: 'c1-l2', title: 'High-Stakes Multi-Party Negotiations & Position Building', duration: '90 mins' },
      { id: 'c1-l3', title: 'Closing Deals & Contract Alignment Strategies', duration: '75 mins' }
    ]
  },
  {
    id: 'c2',
    title: 'Advanced Techniques of Salesmanship',
    description: 'Transform your approach to sales. Learn scientific closing methods, handle complex buyer objections, and design high-performing sales funnels.',
    category: 'Sales',
    duration: '14 Hours',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c2-l1', title: 'The Science of Persuasion & Buyer Archetypes', duration: '80 mins' },
      { id: 'c2-l2', title: 'Handling Resistance & Advanced Objection Overturning', duration: '95 mins' },
      { id: 'c2-l3', title: 'The Psychology of High-Ticket Value Closing', duration: '110 mins' }
    ]
  },
  {
    id: 'c3',
    title: 'Management & Keeping Job',
    description: 'Learn the exact execution habits, performance metrics, and professional relationship management tactics required to protect and advance your executive career.',
    category: 'Management',
    duration: '8 Hours',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c3-l1', title: 'Establishing Bulletproof Operational Accountability', duration: '75 mins' },
      { id: 'c3-l2', title: 'Corporate Alignment: Managing Upward & Sideward', duration: '90 mins' },
      { id: 'c3-l3', title: 'Navigating Layoffs & Industry Volatility with High Value', duration: '60 mins' }
    ]
  },
  {
    id: 'c4',
    title: 'Marketing & Market Management',
    description: 'Analyze modern digital channels, map client demand patterns, and craft robust market positioning strategies to outpace competition.',
    category: 'Marketing',
    duration: '12 Hours',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c4-l1', title: 'Identifying High-Intent Customer Profiles', duration: '70 mins' },
      { id: 'c4-l2', title: 'Positioning Strategies: The Art of Brand Moats', duration: '85 mins' },
      { id: 'c4-l3', title: 'Omnichannel Campaigns & Performance Analytics', duration: '90 mins' }
    ]
  },
  {
    id: 'c5',
    title: 'Job Protections',
    description: 'Understand legal frameworks, contractual compliance, and workplace protections to shield your assets and secure professional safety.',
    category: 'Legal',
    duration: '6 Hours',
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c5-l1', title: 'Employment Contract Analysis & Hidden Risks', duration: '50 mins' },
      { id: 'c5-l2', title: 'Asset Protection and Career Indemnity Foundations', duration: '65 mins' },
      { id: 'c5-l3', title: 'Negotiating Exit Packages & Severance Rights', duration: '55 mins' }
    ]
  },
  {
    id: 'c6',
    title: 'Body Language & Personal Charisma',
    description: 'Unleash the hidden power of non-verbal signals. Command presence, project absolute confidence, and read executive cues instantly in key business rooms.',
    category: 'Communication',
    duration: '8 Hours',
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c6-l1', title: 'Micro-expressions & Emotional Blueprint Reading', duration: '60 mins' },
      { id: 'c6-l2', title: 'Power Posing & Spatial Control in Boardrooms', duration: '75 mins' },
      { id: 'c6-l3', title: 'Vocal Tone & Speech Rate Synchronization', duration: '60 mins' }
    ]
  },
  {
    id: 'c7',
    title: 'Franchise Training Course',
    description: 'Scale businesses safely using proven franchise models. Learn regulatory compliance, operational playbook design, and franchisee relationship systems.',
    category: 'Operations',
    duration: '16 Hours',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c7-l1', title: 'Evaluating Business Models for Franchisability', duration: '95 mins' },
      { id: 'c7-l2', title: 'Writing the Master Operations Playbook', duration: '110 mins' },
      { id: 'c7-l3', title: 'Franchisee Support & Quality Control Mechanisms', duration: '120 mins' }
    ]
  },
  {
    id: 'c8',
    title: 'Supply Chain Management',
    description: 'Optimize logistics, coordinate global suppliers, reduce transactional frictions, and design resilient procurement workflows for high-growth firms.',
    category: 'Operations',
    duration: '15 Hours',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c8-l1', title: 'Resilient Global Sourcing & Supplier Vetting', duration: '85 mins' },
      { id: 'c8-l2', title: 'Inventory Velocity and Just-in-Time Optimization', duration: '100 mins' },
      { id: 'c8-l3', title: 'Risk Hedging: Navigating Logistics Disruptions', duration: '90 mins' }
    ]
  },
  {
    id: 'c9',
    title: 'Coaching Course Overview',
    description: 'The definitive blueprint for executive coaching. Learn conversational diagnostics, goal-setting methodologies, and corporate transformation habits.',
    category: 'Leadership',
    duration: '10 Hours',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c3-l1', title: 'Order Book Dynamics, Market Makers & Liquidity Depth', duration: '110 mins' },
      { id: 'c3-l2', title: 'Technical Indicators & Volume-Weighted Average Price (VWAP)', duration: '120 mins' },
      { id: 'c3-l3', title: 'Trading Plan Automation & API Strategy Integration', duration: '140 mins' },
      { id: 'c3-l4', title: 'Position Sizing, Stop-Loss Optimization & Drawdown Defense', duration: '95 mins' }
    ]
  }
];

export const coursesListFa: Course[] = [
  {
    id: 'c1',
    title: 'برخوردهای تجاری',
    description: 'تسلط بر روانشناسی مذاکرات حساس، پویایی قدرت در جلسات و اصول پیشرفته مکالمات تاکتیکی جهت ایجاد شراکت‌های تجاری کلان.',
    category: 'مذاکره',
    duration: '۱۰ ساعت',
    level: 'پیشرفته',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c1-l1', title: 'تصویر ذهنی اول: روانشناسی برون‌افکنی ارزش', duration: '۶۰ دقیقه' },
      { id: 'c1-l2', title: 'مذاکرات چندجانبه حساس و تکنیک‌های ایجاد موضع برتر', duration: '۹۰ دقیقه' },
      { id: 'c1-l3', title: 'نهایی‌سازی قراردادها و بستن معاملات کلان تیمی', duration: '۷۵ دقیقه' }
    ]
  },
  {
    id: 'c2',
    title: 'تکنیک‌های پیشرفته فروشندگی',
    description: 'تغییر رادیکال رویکرد فروش. آموزش روش‌های علمی متقاعدسازی، پاسخ به اعتراضات پیچیده مشتریان و معماری قیف‌های فروش با کارایی بالا.',
    category: 'فروش',
    duration: '۱۴ ساعت',
    level: 'پیشرفته',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c2-l1', title: 'علم متقاعدسازی و الگوهای رفتاری خریداران', duration: '۸۰ دقیقه' },
      { id: 'c2-l2', title: 'مدیریت مقاومت ذهنی و رد اعتراضات پیچیده فروش', duration: '۹۵ دقیقه' },
      { id: 'c2-l3', title: 'روانشناسی نهایی‌سازی ارزش در معاملات گران‌قیمت', duration: '۱۱۰ دقیقه' }
    ]
  },
  {
    id: 'c3',
    title: 'مدیریت و حفظ شغل در سازمان‌های بزرگ',
    description: 'یادگیری عادت‌های اجرایی دقیق، شاخص‌های عملکردی و تاکتیک‌های ارتباط حرفه‌ای جهت تثبیت جایگاه و پیشرفت استراتژیک در شغل.',
    category: 'مدیریت',
    duration: '۸ ساعت',
    level: 'متوسط',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c3-l1', title: 'ایجاد سیستم مسئولیت‌پذیری عملیاتی و پاسخگویی بی‌نقص', duration: '۷۵ دقیقه' },
      { id: 'c3-l2', title: 'تنظیم تراز سازمانی: تعامل با مدیران بالادستی و همکاران', duration: '۹۰ دقیقه' },
      { id: 'c3-l3', title: 'عبور از تعدیل نیروها و بحران‌های صنعتی با ارائه ارزش بالا', duration: '۶۰ دقیقه' }
    ]
  },
  {
    id: 'c4',
    title: 'بازاریابی و مدیریت جامع بازار',
    description: 'تحلیل کانال‌های دیجیتال مدرن، نگاشت تقاضای مشتریان و طراحی استراتژی‌های هوشمندانه موقعیت‌یابی در بازار جهت پیشی گرفتن از رقبا.',
    category: 'بازاریابی',
    duration: '۱۲ ساعت',
    level: 'متوسط',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c4-l1', title: 'شناسایی و تعریف پروفایل مشتریان هدف پرپتانسیل', duration: '۷۰ دقیقه' },
      { id: 'c4-l2', title: 'استراتژی‌های موقعیت‌یابی: هنر خلق خندق‌های حفاظتی برند', duration: '۸۵ دقیقه' },
      { id: 'c4-l3', title: 'کمپین‌های همه‌جانبه (Omnichannel) و ابزارهای تحلیل عملکرد', duration: '۹۰ دقیقه' }
    ]
  },
  {
    id: 'c5',
    title: 'حفاظت‌های شغلی و قوانین کار',
    description: 'درک چارچوب‌های حقوقی، انطباق با قراردادهای استخدامی و استفاده از قوانین کار جهت ایمن‌سازی دارایی‌ها و ارتقای امنیت شغلی.',
    category: 'حقوقی',
    duration: '۶ ساعت',
    level: 'مبتدی',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c5-l1', title: 'تحلیل دقیق بندهای قراردادهای استخدامی و ریسک‌های پنهان', duration: '۵۰ دقیقه' },
      { id: 'c5-l2', title: 'مبانی ایمنی شغلی، دفاع حقوقی و محافظت از مسئولیت شخصی', duration: '۶۵ دقیقه' },
      { id: 'c5-l3', title: 'مذاکرات استراتژیک خروج از شرکت و تسویه‌حساب‌های قانونی', duration: '۵۵ دقیقه' }
    ]
  },
  {
    id: 'c6',
    title: 'زبان بدن و کاریزمای شخصی در جلسات',
    description: 'رهاسازی قدرت فوق‌العاده سیگنال‌های غیرکلامی. تسلط بر حضور قدرتمند، نشان دادن اعتماد به نفس کامل و رمزگشایی حرکات مدیران تراز اول.',
    category: 'ارتباطات',
    duration: '۸ ساعت',
    level: 'مبتدی',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c6-l1', title: 'ریزنقش‌های چهره و مهارت خواندن نقشه‌های احساسی همکاران', duration: '۶۰ دقیقه' },
      { id: 'c6-l2', title: 'ژست‌های قدرتمند و مدیریت فضای فیزیکی در اتاق‌های جلسات', duration: '۷۵ دقیقه' },
      { id: 'c6-l3', title: 'هماهنگی لحن صدا، سرعت تکلم و ریتم متقاعدسازی مخاطب', duration: '۶۰ دقیقه' }
    ]
  },
  {
    id: 'c7',
    title: 'دوره جامع آموزش فرانچایز (فرانشیز)',
    description: 'آموزش اصولی توسعه امن کسب‌وکار با مدل‌های فرانچایز. از انطباق‌های حقوقی تا مستندسازی روتین‌ها و مدیریت عالی شعب.',
    category: 'عملیات',
    duration: '۱۶ ساعت',
    level: 'پیشرفته',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c7-l1', title: 'ارزیابی مدل‌های تجاری برای بررسی پتانسیل فرانچایز شدن', duration: '۹۵ دقیقه' },
      { id: 'c7-l2', title: 'نگارش کتابچه راهنمای جامع عملیات و فرآیندهای استاندارد شعب', duration: '۱۱۰ دقیقه' },
      { id: 'c7-l3', title: 'مکانیزم‌های پشتیبانی مستمر از خریداران فرانچایز و کنترل کیفیت', duration: '۱۲۰ دقیقه' }
    ]
  },
  {
    id: 'c8',
    title: 'مدیریت زنجیره تامین (Supply Chain)',
    description: 'بهینه‌سازی عملیات تدارکات، هماهنگی با تامین‌کنندگان جهانی، کاهش اصطکاکات ارسال کالا و طراحی زنجیره‌های توزیع انعطاف‌پذیر.',
    category: 'عملیات',
    duration: '۱۵ ساعت',
    level: 'متوسط',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c8-l1', title: 'منبع‌یابی انعطاف‌پذیر جهانی و فیلترهای ارزیابی تامین‌کنندگان', duration: '۸۵ دقیقه' },
      { id: 'c8-l2', title: 'سرعت گردش موجودی انبار و بهینه‌سازی مدل‌های تامین به‌موقع (JIT)', duration: '۱۰۰ دقیقه' },
      { id: 'c8-l3', title: 'پوشش ریسک و برنامه‌ریزی شرایط بحرانی در زمان اختلالات لجستیکی', duration: '۹۰ دقیقه' }
    ]
  },
  {
    id: 'c9',
    title: 'بررسی جامع و مبانی کوچینگ اجرایی',
    description: 'دستورالعمل کامل عارضه‌یابی و مربی‌گری رهبران تیمی. یادگیری مهارت‌های کشف موانع، طراحی اهداف دقیق و پیاده‌سازی عادت‌های رشد.',
    category: 'رهبری',
    duration: '۱۰ ساعت',
    level: 'پیشرفته',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop',
    lessons: [
      { id: 'c9-l1', title: 'اصول عارضه‌یابی گفتاری: سوالات اکتشافی طلایی کوچینگ', duration: '۷۵ دقیقه' },
      { id: 'c9-l2', title: 'طراحی حلقه‌های فیدبک و تغییر الگوهای رفتاری ناکارآمد', duration: '۹۰ دقیقه' },
      { id: 'c9-l3', title: 'تدوین برنامه‌های عملیاتی و سنجش میزان پایبندی هفتگی مراجعین', duration: '۸۰ دقیقه' }
    ]
  }
];

export const booksList: Book[] = [
  {
    id: 'b1',
    title: 'Commercial Encounters: Tactical Negotiations & Power Dynamics',
    author: 'Shahram Taraghi',
    description: 'Learn tactical negotiation, boardroom psychology, and high-ticket closing blueprints. This book deconstructs real-world power play, positioning, and how to command authority in high-stakes commercial environments.',
    coverImage: 'https://m.media-amazon.com/images/I/613UzfMHf9L._SY466_.jpg',
    stars: 5,
    personalTakeaway: 'Negotiation is not a battle of arguments; it is a choreography of power, timing, and leverage. Never negotiate under urgency.',
    amazonLink: 'https://www.amazon.co.uk/dp/B0FZ7RP6MN',
    reviews: [
      { id: 'b1-r1', name: 'Farhad N.', text: 'Absolutely crucial read for any business executive or manager trying to command authority in high-ticket rooms.', rating: 5, date: '2026-03-12' },
      { id: 'b1-r2', name: 'Amir H.', text: 'The chapter on tactical patience and power dynamics changed my approach to sales meetings completely.', rating: 5, date: '2026-05-18' }
    ]
  },
  {
    id: 'b2',
    title: 'How a Real Business Begins: Structuring Sustainable Ventures',
    author: 'Shahram Taraghi',
    description: 'A comprehensive playbook detailing the step-by-step psychological, financial, and structural foundation of launching real-world sustainable enterprises. Learn how to design robust unit economics and resilient workflows.',
    coverImage: 'https://m.media-amazon.com/images/I/71do9rBCtiL._SY466_.jpg',
    stars: 4.9,
    personalTakeaway: 'A real business is built on strict unit economics and verified demand, not hope. Scale only after you have achieved high-velocity retention.',
    amazonLink: 'https://www.amazon.ca/dp/B0FNLX4J6J?dplnkId=a8be8801-bb66-442a-8aed-deb7ce25cc43&nodl=1',
    reviews: [
      { id: 'b2-r1', name: 'Zahra G.', text: 'Highly practical! The framework on structuring operations and avoiding structural traps works beautifully.', rating: 5, date: '2026-02-28' }
    ]
  },
  {
    id: 'b3',
    title: 'Techniques of Salesmanship: Closing Deals & Buyer Psychology',
    author: 'Shahram Taraghi',
    description: 'The definitive guide to deconstructing modern buyer behaviors, dismantling objections, and implementing advanced high-ticket closing frameworks to boost sales funnel conversion rates.',
    coverImage: 'https://m.media-amazon.com/images/I/61SsiIq2A0L._SY425_.jpg',
    stars: 4.8,
    personalTakeaway: 'Selling is an act of deep diagnostic empathy. If you understand the buyer\'s pain better than they do, closing the deal is a natural consequence.',
    amazonLink: 'https://www.amazon.co.uk/dp/B0FP1PWH96?ref=cm_sw_r_ffobk_cso_wa_mwn_dp_6SAZPS9MW93VXWF86V1P&ref_=cm_sw_r_ffobk_cso_wa_mwn_dp_6SAZPS9MW93VXWF86V1P&social_share=cm_sw_r_ffobk_cso_wa_mwn_dp_6SAZPS9MW93VXWF86V1P&bestFormat=true',
    reviews: [
      { id: 'b3-r1', name: 'Iman S.', text: 'Superb framework for sales teams. The techniques for handling objections saved us from losing major enterprise clients.', rating: 5, date: '2026-04-05' }
    ]
  }
];

export const booksListFa: Book[] = [
  {
    id: 'b1',
    title: 'برخوردهای تجاری: مذاکرات استراتژیک و پویایی قدرت',
    author: 'شهرام ترقی (Shahram Taraghi)',
    description: 'تسلط بر روانشناسی مذاکرات حساس، پویایی قدرت در جلسات و اصول پیشرفته مکالمات تاکتیکی جهت ایجاد شراکت‌های تجاری کلان و بستن قراردادهای باارزش.',
    coverImage: 'https://m.media-amazon.com/images/I/613UzfMHf9L._SY466_.jpg',
    stars: 5,
    personalTakeaway: 'مذاکره میدان اثبات حقانیت نیست، بلکه رقص پویای قدرت، زمان‌بندی و اهرم‌هاست. هیچ‌وقت تحت فشار زمانی و اضطرار وارد مذاکره نشوید.',
    amazonLink: 'https://www.amazon.co.uk/dp/B0FZ7RP6MN',
    reviews: [
      { id: 'b1-r1', name: 'فرهاد ن.', text: 'مطالعه این کتاب برای هر مدیر و تاجری که می‌خواهد کنترل کامل اتاق مذاکره را در دست بگیرد، حیاتی است.', rating: 5, date: '۱۴۰۴/۱۲/۲۲' },
      { id: 'b1-r2', name: 'امیر ح.', text: 'فصل مربوط به شیوه‌های مدیریت پویایی قدرت به طور کلی رویکرد من را نسبت به جلسات تجاری تغییر داد.', rating: 5, date: '۱۴۰۵/۰۲/۲۸' }
    ]
  },
  {
    id: 'b2',
    title: 'یک کسب‌وکار واقعی چگونه شروع می‌شود: ساختاردهی و روان‌شناسی کارآفرینی',
    author: 'شهرام ترقی (Shahram Taraghi)',
    description: 'نقشه راه ساختاریافته و گام‌به‌گام برای راه‌اندازی استارت‌آپ‌ها و شرکت‌های موفق بر پایه ریاضیات کسب‌وکار و اصول مالی دقیق، جهت دوری از شانس و پیش‌بینی‌ناپذیری.',
    coverImage: 'https://m.media-amazon.com/images/I/71do9rBCtiL._SY466_.jpg',
    stars: 4.9,
    personalTakeaway: 'یک کسب‌وکار واقعی بر پایه حساب‌وکتاب ریاضی دقیق و تقاضای اعتبارسنجی شده بنا می‌شود، نه شانس و امید. شتاب‌دهی و رشد را فقط پس از تثبیت ماندگاری مشتریان آغاز کنید.',
    amazonLink: 'https://www.amazon.ca/dp/B0FNLX4J6J?dplnkId=a8be8801-bb66-442a-8aed-deb7ce25cc43&nodl=1',
    reviews: [
      { id: 'b2-r1', name: 'زهرا گ.', text: 'بسیار کاربردی! مدل‌های عملیاتی و ساختاری ارائه شده در این کتاب فوق‌العاده عمل می‌کنند.', rating: 5, date: '۱۴۰۴/۱۱/۲۸' }
    ]
  },
  {
    id: 'b3',
    title: 'تکنیک‌های علمی فروشندگی: مهارت نهایی‌سازی معاملات و روان‌شناسی خریدار',
    author: 'شهرام ترقی (Shahram Taraghi)',
    description: 'روش‌شناسی تعامل علمی با مشتریان مدرن، درک روان‌شناسی الگوهای خرید، ابزار نهایی‌سازی ارزش و تکنیک‌های پیشرفته برای هدایت صحیح فرآیند فروش.',
    coverImage: 'https://m.media-amazon.com/images/I/61SsiIq2A0L._SY425_.jpg',
    stars: 4.8,
    personalTakeaway: 'فروشندگی یعنی همدلی عمیق و تشخیص درست گلوگاه‌های مشتری. اگر درد و چالش مشتری را حتی بهتر از خودش درک و مطرح کنید، بستن قرارداد محصول طبیعی این فرآیند خواهد بود.',
    amazonLink: 'https://www.amazon.co.uk/dp/B0FP1PWH96?ref=cm_sw_r_ffobk_cso_wa_mwn_dp_6SAZPS9MW93VXWF86V1P&ref_=cm_sw_r_ffobk_cso_wa_mwn_dp_6SAZPS9MW93VXWF86V1P&social_share=cm_sw_r_ffobk_cso_wa_mwn_dp_6SAZPS9MW93VXWF86V1P&bestFormat=true',
    reviews: [
      { id: 'b3-r1', name: 'ایمان س.', text: 'یک کتاب کاملاً بنیادی در زمینه فروش. این اثر به تیم ما کمک کرد تا نرخ تبدیل قیف فروشمان را ارتقا دهیم.', rating: 5, date: '۱۴۰۵/۰۱/۱۷' }
    ]
  }
];

export const consultationPlansList: ConsultationPlan[] = [
  {
    id: 'plan_basic',
    name: 'Basic Plan',
    tag: 'Single session for focused breakthroughs',
    price: '$49',
    period: 'session',
    lead: '60-minute private consultation to unlock clarity and next steps.',
    features: [
      'Personal growth & mindset alignment',
      'Action plan for 2–3 immediate goals',
      'Post-session action item summary'
    ],
    color: 'border-slate-700 hover:border-slate-500'
  },
  {
    id: 'plan_standard',
    name: 'Standard Plan',
    tag: 'Structured monthly coaching (3 sessions)',
    price: '$129',
    period: 'month',
    lead: 'Weekly rhythm for momentum: clarity, action, and review cycles.',
    features: [
      '3 × 60-minute private coaching sessions',
      'Personalized development roadmap & KPIs',
      'Email accountability & check-ins between sessions',
      'Access to exclusive templates'
    ],
    color: 'border-yellow-500 bg-slate-900/60 shadow-lg shadow-yellow-500/5'
  },
  {
    id: 'plan_premium',
    name: 'Premium Plan',
    tag: 'Intensive coaching (8 sessions + priority)',
    price: '$299',
    period: 'month',
    lead: 'For startup founders and team leaders who want measurable execution fast.',
    features: [
      '8 × 60-minute flexible coaching sessions',
      'Business model, HR and strategy deep-dive',
      'Personalized organizational execution playbook',
      'Priority VIP channel support (Email & WhatsApp)'
    ],
    color: 'border-slate-700 hover:border-yellow-500/50'
  }
];

export const defaultPortfolioProjects: PortfolioProject[] = [
  {
    id: 'proj_1',
    titleEn: 'Executive Coaching Program for Scale-Ups',
    titleFa: 'برنامه کوچینگ مدیران ارشد برای استارتاپ‌های در حال رشد',
    descriptionEn: 'A structured 90-day coaching engagement helping founders define measurable outcomes, build operating rhythms, and lead teams with confidence.',
    descriptionFa: 'یک همکاری کوچینگ ساختاریافته ۹۰ روزه که به بنیان‌گذاران کمک می‌کند خروجی‌های قابل اندازه‌گیری تعریف کنند، روندهای کاری منظم بسازند و با اطمینان تیم خود را رهبری کنند.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
    categoryEn: 'Leadership Coaching',
    categoryFa: 'کوهینگ رهبری',
    url: '/pricing',
    featured: true,
    createdAt: Date.now(),
  },
  {
    id: 'proj_2',
    titleEn: 'Web3 Education Platform Architecture',
    titleFa: 'معمار پلتفرم آموزشی وب۳',
    descriptionEn: 'Designed the operational and credentialing architecture for a Web3-based education platform combining coaching, community, and on-chain verification.',
    descriptionFa: 'معمار عملیاتی و ارائه مدرک برای یک پلتفرم آموزشی مبتنی بر وب۳ را طراحی کردم که کوچینگ، جامعه و تاییدسازی روی شبکه را به هم می‌پیوندد.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=800&auto=format&fit=crop',
    categoryEn: 'Platform Strategy',
    categoryFa: 'استراتژی پلتفرم',
    url: 'https://shahramtaraghi.com',
    featured: true,
    createdAt: Date.now() - 1,
  },
  {
    id: 'proj_3',
    titleEn: 'Accounting Firm Digital Transformation',
    titleFa: 'تبدیل دیجیتال شرکت حسابداری',
    descriptionEn: 'Modernized a client-first accounting firm with digital systems, cash-flow dashboards, and high-trust advisory workflows.',
    descriptionFa: 'سیستم‌های حسابداری مشتری‌محور را با داشبوردهای جریان سرمایه و فرآیندهای مشاوره‌ای با اعتماد بالا مدرن‌سازی کردم.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop',
    categoryEn: 'Digital Transformation',
    categoryFa: 'تبدیل دیجیتال',
    url: '/about',
    featured: false,
    createdAt: Date.now() - 2,
  },
];

export const defaultSeoMetadata: SeoMetadata[] = [
  {
    id: 'home',
    titleEn: 'Shahram Taraghi | Executive Coach, Speaker & Entrepreneur',
    titleFa: 'شهرام ترقی | کوچینگ مدیران ارشد، سخنران و کارآفرین',
    descriptionEn: 'Official website of Shahram Taraghi — leadership coaching, executive consulting, Web3 education, and personal development. Book a private 1:1 session.',
    descriptionFa: 'وبسایت رسمی شهرام ترقی — کوچینگ رهبری، مشاوره استراتژیک، آموزش وب۳ و توسعه فردی. یک جلسه خصوصی ۱:۱ رزرو کنید.',
    ogImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    updatedAt: Date.now(),
  },
];

export const defaultNavigationMenus: NavigationMenu[] = [
  { id: 'nav_about', labelEn: 'About', labelFa: 'درباره من', path: 'about', sortOrder: 1, visible: true, createdAt: Date.now() },
  { id: 'nav_experience', labelEn: 'Experience', labelFa: 'تجربیات', path: 'experience', sortOrder: 2, visible: true, createdAt: Date.now() - 1 },
  { id: 'nav_academy', labelEn: 'Academy', labelFa: 'آکادمی', path: 'academy', sortOrder: 3, visible: true, createdAt: Date.now() - 2 },
  { id: 'nav_store', labelEn: 'Bookstore', labelFa: 'کتاب‌فروشی', path: 'store', sortOrder: 4, visible: true, createdAt: Date.now() - 3 },
  { id: 'nav_blog', labelEn: 'Blog', labelFa: 'وبلاگ', path: 'blog', sortOrder: 5, visible: true, createdAt: Date.now() - 4 },
  { id: 'nav_portfolio', labelEn: 'Portfolio', labelFa: 'پرتفوی', path: 'portfolio', sortOrder: 6, visible: true, createdAt: Date.now() - 5 },
  { id: 'nav_youtube', labelEn: 'Videos', labelFa: 'ویدیوها', path: 'youtube-playlists', sortOrder: 7, visible: true, createdAt: Date.now() - 6 },
  { id: 'nav_pricing', labelEn: 'Booking', labelFa: 'رزرو', path: 'pricing', sortOrder: 8, visible: true, createdAt: Date.now() - 7 },
  { id: 'nav_contact', labelEn: 'Contact', labelFa: 'تماس', path: 'contact', sortOrder: 9, visible: true, createdAt: Date.now() - 8 },
];

export const consultationPlansListFa: ConsultationPlan[] = [
  {
    id: 'plan_basic',
    name: 'طرح پایه',
    tag: 'یک تک‌جلسه برای حل چالش‌های فوری',
    price: '۴۹ دلار',
    period: 'جلسه',
    lead: '۶۰ دقیقه مشاوره اختصاصی فشرده برای شفاف‌سازی مسیر و اقدامات اولیه.',
    features: [
      'هم‌راستایی ذهنیت و رشد فردی توسعه‌دهنده',
      'تدوین برنامه اجرایی ملموس برای ۲ الی ۳ هدف اصلی',
      'ارائه خلاصه اقدامات لازم بلافاصله پس از جلسه'
    ],
    color: 'border-slate-700 hover:border-slate-500'
  },
  {
    id: 'plan_standard',
    name: 'طرح استاندارد',
    tag: 'کوچینگ منظم ماهانه (۳ جلسه)',
    price: '۱۲۹ دلار',
    period: 'ماه',
    lead: 'ایجاد ریتم هفتگی شتاب: چرخه شفاف‌سازی، اقدام عملی و بازخورد مستمر.',
    features: [
      '۳ جلسه کوچینگ اختصاصی ۶۰ دقیقه‌ای',
      'تدوین نقشه راه توسعه شخصی و شاخص‌های سنجش عملکرد (KPI)',
      'پشتیبانی ایمیلی و پیگیری مسئولیت‌پذیری بین جلسات',
      'دسترسی اختصاصی به تمپلیت‌های مدیریت کسب‌وکار'
    ],
    color: 'border-yellow-500 bg-slate-900/60 shadow-lg shadow-yellow-500/5'
  },
  {
    id: 'plan_premium',
    name: 'طرح ویژه (پریمیوم)',
    tag: 'کوچینگ فشرده (۸ جلسه + پشتیبانی ویژه)',
    price: '۲۹۹ دلار',
    period: 'ماه',
    lead: 'مخصوص بنیان‌گذاران استارتاپ‌ها و مدیران ارشد که به دنبال نتایج ملموس در زمان کم هستند.',
    features: [
      '۸ جلسه کوچینگ اختصاصی با زمان‌بندی منعطف',
      'تحلیل عمیق مدل کسب‌وکار، منابع انسانی و استراتژی سازمانی',
      'طراحی هندبوک اختصاصی اجرای عملیاتی برای مجموعه شما',
      'پشتیبانی فوق‌العاده با اولویت VIP (از طریق ایمیل و واتس‌اپ)'
    ],
    color: 'border-slate-700 hover:border-yellow-500/50'
  }
];

export const roadmapStepsList = [
  {
    quarter: 'Q4 2025',
    title: 'Workshop System v2',
    desc: 'Refresh slides, add real-world case studies, and release downloadable templates for rapid organizational implementation.',
    progress: 85,
    status: 'In Progress'
  },
  {
    quarter: 'Q1 2026',
    title: 'YouTube Growth Sprint',
    desc: 'Launch weekly executive shorts, practical deep-dives, live community Q&As, and a free "Momentum Mini-Course".',
    progress: 65,
    status: 'In Progress'
  },
  {
    quarter: 'Q2 2026',
    title: 'Leaders’ Cohort',
    desc: 'Launch an invite-only 8-week intensive bootcamp for managers building feedback loops and execution habits.',
    progress: 35,
    status: 'Planned'
  },
  {
    quarter: 'Q3 2026',
    title: 'Playbook & Templates',
    desc: 'Public release of the official Taraghi Playbook complete with dashboard trackers and diagnostic canvas models.',
    progress: 10,
    status: 'Planned'
  }
];

export const roadmapStepsListFa = [
  {
    quarter: 'پاییز ۱۴۰۴',
    title: 'سیستم کارگاهی نسخه ۲',
    desc: 'بازنویسی فایل‌های آموزشی، اضافه کردن نمونه‌های عینی حل چالش و انتشار قالب‌های آماده جهت پیاده‌سازی سریع در سازمان‌ها.',
    progress: 85,
    status: 'در حال انجام'
  },
  {
    quarter: 'زمستان ۱۴۰۴',
    title: 'رشد کانال یوتیوب',
    desc: 'انتشار ویدیوهای هفتگی کوتاه و کاربردی مدیریتی، بررسی عمیق مسائل روز، جلسات پرسش و پاسخ زنده و برگزاری یک مینی‌دوره رایگان.',
    progress: 65,
    status: 'در حال انجام'
  },
  {
    quarter: 'بهار ۱۴۰۵',
    title: 'دوره گروهی رهبران ارشد',
    desc: 'برگزاری بوت‌کمپ فشرده ۸ هفته‌ای غیرعمومی مخصوص مدیران جهت ایجاد سیستم‌های کارآمد فیدبک و روتین‌های اجرایی تیمی.',
    progress: 35,
    status: 'برنامه‌ریزی شده'
  },
  {
    quarter: 'تابستان ۱۴۰۵',
    title: 'کتابچه راهنما و الگوهای آماده',
    desc: 'انتشار عمومی کتابچه رسمی استراتژی‌های اجرایی شهرام ترقی به همراه داشبوردهای ردیابی شاخص‌ها و مدل‌های عارضه‌یابی کسب‌وکار.',
    progress: 10,
    status: 'برنامه‌ریزی شده'
  }
];

export const blogPostsList: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Psychology of Executive Negotiations',
    excerpt: 'How to build position power, read hidden interests, and align incentives in high-stakes commercial deals.',
    content: 'Negotiation is not a battle of wills; it is a collaborative puzzle. To succeed in executive negotiations, you must focus on three core layers:\n\n1. **Aspiration vs. Reservation:** Clearly define your optimal outcome and the absolute baseline below which you will walk away.\n2. **Interest Mapping:** Look beyond what the other party states they want. Find the underlying business drivers (e.g., risk reduction, market speed, internal political pressure).\n3. **Value Creation:** Package variables. If price is fixed, negotiate terms, delivery speed, or performance guarantees.\n\n*Shahram\'s Takeaway:* Never negotiate under pressure. Create a solid position by having alternative options (BATNA) ready.',
    category: 'Negotiation',
    author: 'Shahram Taraghi',
    date: 'June 15, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b2',
    title: 'Designing Resilient Supply Chains for Modern Logistics',
    excerpt: 'Practical strategies to mitigate global disruptions, optimize inventory velocity, and vet suppliers.',
    content: 'Recent years have proven that lean supply chains are brittle. Resiliency is now the ultimate metric of success in logistics. Here is how leading companies are redesigning their networks:\n\n- **Dual-Sourcing Parity:** Never rely on a single geographical source or supplier. Maintain a 70/30 split between primary and secondary partners.\n- **Nearshoring Critical Components:** Bring manufacturing closer to key consumer hubs to cut lead times from weeks to days.\n- **Dynamic Buffer Stocks:** Use data-driven safety stock levels based on lead-time volatility, not just demand expectations.\n\nBuilding a robust supply chain requires transparent relationships and real-time data visibility across all fulfillment nodes.',
    category: 'Supply Chain',
    author: 'Shahram Taraghi',
    date: 'June 10, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b3',
    title: 'The Art of Non-Verbal Selling',
    excerpt: 'How micro-expressions and body postures can double your conversion rates in face-to-face commercial meetings.',
    content: 'More than 60% of all human communication is non-verbal. In high-value sales, what you don\'t say is often more important than the verbal pitch itself.\n\n1. **Posture Matching (Mirroring):** Subtly matching your client\'s body language builds subconscious rapport and comfort.\n2. **Open Palm Gestures:** Speaking with open palms signals transparency, honesty, and cooperative intent.\n3. **Eye Gaze Calibration:** Maintain eye contact to show confidence, but break it occasionally to avoid appearing confrontational.\n\nBy mastering body language, you can detect hesitation before the prospect verbalizes an objection, allowing you to address it preemptively.',
    category: 'Body Language',
    author: 'Shahram Taraghi',
    date: 'June 05, 2026',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b4',
    title: 'Structuring Franchise Models for Rapid Expansion',
    excerpt: 'The critical legal compliance, playbook standards, and quality controls needed to scale a business.',
    content: 'Franchising is the fastest way to scale a proven business concept, but it is also the easiest way to dilute a premium brand if executed poorly.\n\n- **The Golden Playbook:** Every operational action, from product assembly to customer service scripts, must be documented with absolute clarity.\n- **Brand Consistency Audits:** Implement regular mystery shopping and operational audits to enforce brand standards across all franchise locations.\n- **Win-Win Royalties:** Structure royalty models that align the franchisor\'s success directly with the franchisee\'s local profitability.\n\nTrue scale is built on operational replication, comprehensive training, and mutual trust.',
    category: 'Franchise',
    author: 'Shahram Taraghi',
    date: 'May 28, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b5',
    title: 'The Core Pillars of Modern Team Leadership',
    excerpt: 'Shifting from command-and-control to high-trust execution loops that empower your team.',
    content: 'Modern leadership has moved away from authority towards alignment. The best executive leaders serve as architects of execution:\n\n1. **Radical Clarity:** Ensure every team member knows exactly what success looks like for their role.\n2. **Psychological Safety:** Build an environment where mistakes are treated as data points for learning rather than personal failures.\n3. **Feedback Cadences:** Establish quick weekly touchpoints to unblock roadblocks and keep milestones on track.\n\nEmpower your team by giving them ownership of outcomes, not just instructions for tasks.',
    category: 'Leadership',
    author: 'Shahram Taraghi',
    date: 'May 20, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b6',
    title: 'Protecting Your Career: Employment Law Essentials',
    excerpt: 'Understanding contract structures, intellectual property, and separation terms to secure professional safety.',
    content: 'As an executive, your career capital is your most valuable asset. Safeguarding it requires solid knowledge of employment law and contracts.\n\n- **Non-Compete Boundaries:** Understand the geographical and temporal scope of non-competes. Excessively broad terms are often legally unenforceable.\n- **Intellectual Property Rights:** Clearly define what IP you bring into the organization versus what you develop during your employment.\n- **Severance Frameworks:** Always negotiate clear exit and severance terms upfront to avoid messy separations in volatile times.\n\nProfessional security is built on contractual clarity and preventative legal due diligence.',
    category: 'Legal',
    author: 'Shahram Taraghi',
    date: 'May 12, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b7',
    title: 'Unlocking Synergy in Multi-Channel Marketing',
    excerpt: 'How to harmonize brand messaging across social media, email, and live events to build a dominant brand moat.',
    content: 'In modern marketing, a customer needs multiple touchpoints before making a high-intent purchase decision. Multi-channel marketing harmonizes these interactions:\n\n- **Narrative Alignment:** Ensure the core value proposition remains identical whether read on a LinkedIn post or heard in a live webinar.\n- **Behavioral Retargeting:** Guide leads from passive awareness (social channels) to active interest (email newsletters) to commitment (consulting calls).\n- **Data Centralization:** Collect cross-platform marketing metrics in a single dashboard to optimize your acquisition budget.\n\nStop running isolated campaigns; start building integrated marketing ecosystems that capture compound attention.',
    category: 'Marketing',
    author: 'Shahram Taraghi',
    date: 'May 04, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b8',
    title: 'The Role of Emotional Intelligence in Executive Coaching',
    excerpt: 'Why self-awareness and active empathy are the true drivers of sustainable corporate performance.',
    content: 'IQ gets you hired; EQ gets you promoted. Executive coaching revolves around building self-awareness and self-regulation in high-pressure leaders:\n\n1. **Self-Awareness:** Identifying your emotional triggers prevents reactive, short-tempered decision-making.\n2. **Active Empathy:** Understanding the pressures faced by your direct reports increases trust and retention rates.\n3. **Vibe Transmission:** A calm, collected leader transmits confidence and focus to the entire organization.\n\nAs a coach, my goal is to guide executives to recognize behavioral blind spots and re-pattern them for long-term growth.',
    category: 'Leadership',
    author: 'Shahram Taraghi',
    date: 'April 27, 2026',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b9',
    title: 'Handling Tough Buyer Objections with Scientific Salesmanship',
    excerpt: 'A three-step framework to transition sales resistance into co-created high-ticket business agreements.',
    content: 'When a prospect objects to price, timing, or scope, they are rarely rejecting you. They are expressing a lack of certainty or hidden fears.\n\n- **Acknowledge and Validate:** Do not argue. Agree with their concern to lower defensive barriers (e.g., "It is absolutely true that this is a significant investment").\n- **Isolate the True Barrier:** Confirm if the objection is the only block (e.g., "If budget were not an issue, is this the exact solution you want?").\n- **Reframe as Value ROI:** Connect the cost directly to the cost of inaction or the potential revenue gain.\n\nObjections are requests for more information packaged in skepticism. Treat them as opportunities to align.',
    category: 'Sales',
    author: 'Shahram Taraghi',
    date: 'April 19, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b10',
    title: 'Avoiding Costly Pitfalls in Franchise Sourcing',
    excerpt: 'Common structural mistakes made during supplier vetting and how to resolve them before launching branches.',
    content: 'Franchising relies on replication. If your sourcing chains fail to deliver consistent goods to local branches, the entire franchise model falls apart.\n\n- **Vetting Financial Health:** Always review the financial stability of your key product suppliers. A supplier bankruptcy can freeze your entire franchise network.\n- **Pre-Negotiated Supply Agreements:** Secure long-term pricing guarantees to shield individual franchisees from sudden inflation.\n- **Decentralized Hubs:** Set up regional fulfillment centers to prevent single-point-of-failure delays in shipping.\n\nProtect your brand reputation by establishing robust logistical frameworks for your franchise network.',
    category: 'Franchise',
    author: 'Shahram Taraghi',
    date: 'April 11, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b11',
    title: 'The Art of Masterful Workplace Communication',
    excerpt: 'Strategies for managing up, managing down, and keeping your professional alignment during rapid corporate shifts.',
    content: 'Workplace misalignment is almost always caused by assumptions. Communication must be structured, explicit, and proactive:\n\n- **Managing Upwards:** Keep your manager informed. Send brief weekly bulleted updates highlighting progress, roadblocks, and next actions.\n- **Managing Downwards:** Provide clear expectations. Always follow up instructions with written summaries to prevent misunderstandings.\n- **Active Feedback Loops:** Do not wait for annual reviews. Ask for feedback regularly to course-correct in real-time.\n\nSolid communication is the foundation of high professional value and career longevity.',
    category: 'Management',
    author: 'Shahram Taraghi',
    date: 'April 03, 2026',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b12',
    title: 'Procurement Strategy: Global Sourcing in Volatile Markets',
    excerpt: 'Balancing cost efficiency with logistical safety under unpredictable international trade regulations.',
    content: 'In global markets, procurement is no longer just about finding the cheapest source. It is about balancing safety, compliance, and cost:\n\n- **Geopolitical Risk Modeling:** Assess supplier locations against historical and current geopolitical risk patterns.\n- **Flexible Tariffs & Contracts:** Include legal clauses that allow for contract renegotiation if tariff regulations change significantly.\n- **Eco-Friendly Audits:** Align with sustainable suppliers to protect your brand from ESG regulatory actions.\n\nSmart procurement is a competitive advantage that directly protects your bottom-line profitability.',
    category: 'Supply Chain',
    author: 'Shahram Taraghi',
    date: 'March 26, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b13',
    title: 'The Power of Active Listening in Corporate Coaching',
    excerpt: 'How listening beyond words can unlock senior leaders blocks and drive massive team momentum.',
    content: 'Most leaders do not listen to understand; they listen to reply. Corporate coaching reverses this paradigm to uncover deep operational truths:\n\n- **Listen to Content:** Understand the explicit facts being stated.\n- **Listen to Emotion:** Detect the hesitation, stress, or excitement behind the words.\n- **Listen to Intent:** Understand the underlying motivations driving the executive.\n\nBy creating a mirror for executives through reflective listening, you allow them to clear mental clutter and unlock high-level solutions.',
    category: 'Leadership',
    author: 'Shahram Taraghi',
    date: 'March 18, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b14',
    title: 'Job Protections: Redundancy Rights and Career Security',
    excerpt: 'A blueprint on handling organizational restructures, securing severance, and preparing career pivots.',
    content: 'Organizational restructures can happen to anyone. Navigating them requires cold-headed logic, professional composure, and strict legal awareness:\n\n- **Know Your Local Rights:** Research statutory notice periods and minimum severance guidelines for your jurisdiction.\n- **Negotiate Mutually Beneficial Exits:** Present a transition package to your employer to secure outstanding bonuses and favorable references.\n- **Keep an Active Professional Network:** Never start networking only after you lose a job. Build relationships consistently.\n\nYour career is a business; manage it with the same discipline and strategic foresight as any enterprise.',
    category: 'Legal',
    author: 'Shahram Taraghi',
    date: 'March 10, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b15',
    title: 'Decoding micro-expressions in Executive Boardrooms',
    excerpt: 'How to read transient facial signals of doubt, disagreement, or agreement to adjust your pitch mid-presentation.',
    content: 'Micro-expressions are fleeting facial signals that last less than half a second. Spotting them in boardrooms gives you an unparalleled strategic edge:\n\n- **The Lip Corner Tighten:** Signals skepticism or unspoken disagreement. Stop and ask for feedback immediately.\n- **The Brief Eyebrow Raise:** Indicates surprise or sudden high interest. Highlight the point you just made.\n- **Micro-Nods:** Signals alignment. Proceed confidently toward the close.\n\nReading these micro-cues allows you to tailor your message dynamically, ensuring higher alignment and conversion.',
    category: 'Body Language',
    author: 'Shahram Taraghi',
    date: 'March 02, 2026',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b16',
    title: 'Franchise Territory Selection and Mapping Strategies',
    excerpt: 'Scientific demographic analysis and spatial mapping needed to choose high-yielding franchise zones.',
    content: 'Opening a franchise branch in the wrong territory is a recipe for operational failure. Territory selection must be backed by quantitative data:\n\n- **Demographic Clustering:** Map local household incomes, average spending behaviors, and lifestyle preferences.\n- **Foot Traffic Density Analysys:** Use mobile location data to verify actual customer density around proposed sites.\n- **Cannibalization Prevention:** Establish clear geographical boundaries to protect sister franchise units from competing for the same customers.\n\nUse empirical spatial science, not gut feeling, to secure highly profitable franchise locations.',
    category: 'Franchise',
    author: 'Shahram Taraghi',
    date: 'February 22, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b17',
    title: 'Unlocking Organic Growth with High-Intent Content Marketing',
    excerpt: 'Why SEO-optimized, highly educative content outperforms raw advertising and builds long-term authority.',
    content: 'Raw advertising has diminishing returns. Educational content builds compounding compounding equity for your brand over months and years:\n\n- **Solve, Don\'t Just Sell:** Provide genuine answers to the exact search queries your prospects are entering on Google.\n- **Deep Topical Authority:** Write comprehensive articles that cover all facets of a niche rather than thin promotional pieces.\n- **High-Converting CTAs:** Guide reader curiosity naturally into downloadable resources or consulting booking pages.\n\nAuthority marketing is about showing your expertise, not just shouting your name.',
    category: 'Marketing',
    author: 'Shahram Taraghi',
    date: 'February 14, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b18',
    title: 'The Art of Masterful Business Pitching',
    excerpt: 'How to structure your commercial pitch decks to hook interest, demonstrate value, and trigger fast approvals.',
    content: 'Most business pitches fail because they focus on features rather than outcomes. To drive high-ticket deals, structure your narrative logically:\n\n- **The Core Problem Statement:** Clearly state the cost of the client\'s current operational bottleneck.\n- **The Future State Model:** Paint a vivid, quantified picture of life after implementing your solution.\n- **Direct ROI Proof:** Show immediate case studies and verifiable data points proving your methodology works.\n\nKeep your pitches concise, centered on value, and anchored in client outcomes.',
    category: 'Negotiation',
    author: 'Shahram Taraghi',
    date: 'February 05, 2026',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b19',
    title: 'Managing Stress and Burnout in Executive Leadership',
    excerpt: 'Practical psychological guardrails to protect your mental health while managing multi-million budgets.',
    content: 'High-pressure executive roles are psychological marathons. Sustaining high performance over decades requires intentional emotional boundaries:\n\n- **Establish Transition Routines:** Design a clear daily ritual to separate your intense professional day from your personal life.\n- **Empower and Delegate:** Stop trying to control every micro-action. Build capable teams and trust their execution loops.\n- **Prioritize Strategic Isolation:** Block out unscheduled time on your calendar weekly purely for high-level reflection and strategic thought.\n\nRemember, your mental clarity is your firm\'s ultimate leverage. Protect it fiercely.',
    category: 'Leadership',
    author: 'Shahram Taraghi',
    date: 'January 28, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b20',
    title: 'Designing High-End Value Ladders for Consulting Services',
    excerpt: 'How to guide clients smoothly from introductory free tools to premium multi-month advisory contracts.',
    content: 'If your only offer is a high-priced retainer, your customer acquisition cost will remain prohibitively high. You need a structured value ladder:\n\n- **The Entry Tier:** Offer immediate, accessible value through free templates, diagnostic checklists, or diagnostic audits.\n- **The Workshop Tier:** Provide short, intensive group masterclasses or strategy sessions to establish credibility.\n- **The Partnership Tier:** Deploy high-touch, customized advisory models that drive lasting organizational change.\n\nGuide client trust step-by-step by matching the scope of your pricing directly with the verified depth of your relationship.',
    category: 'Leadership',
    author: 'Shahram Taraghi',
    date: 'January 15, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=600&auto=format&fit=crop'
  }
];

export const blogPostsListFa: BlogPost[] = [
  {
    id: 'b1',
    title: 'روانشناسی مذاکرات در سطح مدیران ارشد',
    excerpt: 'چگونه در معاهدات تجاری کلان، موضع قدرت بسازید، منافع پنهان را رمزگشایی کنید و انگیزه‌های دوطرفه ایجاد کنید.',
    content: 'مذاکره جنگ اراده‌ها نیست، بلکه یک پازل مشارکتی است. برای موفقیت در مذاکرات حساس سازمانی باید روی سه لایه اصلی متمرکز شوید:\n\n۱. **تعریف مرزها (تارگت و حد خروج):** قبل از شروع، نقطه مطلوب بهینه و کمترین میزان پذیرش که در صورت عدم تامین جلسه را ترک می‌کنید را مشخص کنید.\n۲. **نقشه‌برداری از منافع پنهان:** فراتر از خواسته‌های کلامی طرف مقابل نگاه کنید. محرک‌های اصلی تجاری آنها (مانند کاهش ریسک، سرعت ورود به بازار یا فشارهای سیاسی درون‌سازمانی) را بیابید.\n۳. **خلق پکیج‌های ارزشی:** متغیرها را بسته‌بندی کنید. اگر روی قیمت انعطافی وجود ندارد، روی شرایط پرداخت، سرعت تحویل یا تضمین‌های عملکردی مذاکره کنید.\n\n*پیشنهاد شهرام ترقی:* هرگز تحت فشار تصمیم نگیرید. همیشه با داشتن گزینه‌های جایگزین قوی (BATNA)، موضع امن و راحتی برای خود ایجاد کنید.',
    category: 'مذاکره',
    author: 'شهرام ترقی',
    date: '۲۵ خرداد ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b2',
    title: 'طراحی زنجیره تامین تاب‌آور برای لجستیک مدرن',
    excerpt: 'راهکارهای کاربردی جهت مهار بحران‌های لجستیکی جهانی، بهینه‌سازی سرعت گردش کالا و اعتبارسنجی تامین‌کنندگان.',
    content: 'سال‌های اخیر ثابت کرده‌اند که زنجیره‌های تامین صرفاً ارزان‌قیمت بسیار شکننده هستند. امروزه، میزان انعطاف‌پذیری و تاب‌آوری، معیار اصلی موفقیت در سیستم‌های لجستیکی است. در اینجا سه گام طلایی برای اصلاح ساختار زنجیره توزیع را بررسی می‌کنیم:\n\n- **استفاده از تامین چندگانه (Dual-Sourcing):** هرگز به یک جغرافیای خاص یا یک تامین‌کننده وابسته نباشید. توزیع حجم خرید خود را بر پایه ۷۰٪ تامین‌کننده اصلی و ۳۰٪ تامین‌کننده ثانویه تنظیم کنید.\n- **نزدیک‌سازی زنجیره تولید (Nearshoring):** مراکز تولیدی یا انبارش را به قطب‌های اصلی مصرف نزدیک‌تر کنید تا زمان ارسال از چندین هفته به چند روز کاهش یابد.\n- **ذخیره ضربه‌گیر پویا (Dynamic Buffer Stock):** سطح انباشت کالای ایمن را بر اساس نوسانات واقعی زمان تحویل محاسبه کنید، نه صرفاً حدس و گمان تقاضا.\n\nیک زنجیره تامین قدرتمند نیازمند شفافیت اطلاعاتی کامل و پیگیری لحظه‌ای عملکرد تمام حلقه‌های تامین کالا است.',
    category: 'زنجیره تامین',
    author: 'شهرام ترقی',
    date: '۲۰ خرداد ۱۴۰۵',
    readTime: '۵ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b3',
    title: 'هنر فروش از طریق پیام‌های غیرکلامی',
    excerpt: 'تکنیک‌های زبان بدن و ریزنقش‌های چهره که فروش در جلسات حضوری شما را دوبرابر می‌کنند.',
    content: 'بیش از ۶۰٪ ارتباطات میان‌فردی انسان‌ها غیرکلامی است. در فرآیند فروش خدمات و محصولات گران‌قیمت، آنچه که نمی‌گویید اغلب بسیار تاثیرگذارتر از کل ارائه کلامی شماست:\n\n۱. **همگام‌سازی حرکتی (Mirroring):** شبیه‌سازی ظریف و محترمانه زبان بدن مشتری، احساس راحتی و همبستگی عمیقی در ناخودآگاه او ایجاد می‌کند.\n۲. **دست‌های گشوده (Open Palms):** صحبت کردن به گونه‌ای که کف دست‌های شما نمایان باشد، سیگنالی از صداقت، شفافیت و روحیه همکاری به مخاطب ارسال می‌کند.\n۳. **تنظیم تماس چشمی:** برای نمایش اعتماد به نفس تماس چشمی برقرار کنید، اما گاهی به آرامی آن را قطع کنید تا از ایجاد حس تقابل تهاجمی جلوگیری شود.\n\nبا تسلط بر زبان بدن، می‌توانید تردیدها را در چهره مشتری قبل از اینکه کلامی بیان کند شناسایی کرده و پیشدستانه به آنها پاسخ دهید.',
    category: 'ارتباطات',
    author: 'شهرام ترقی',
    date: '۱۵ خرداد ۱۴۰۵',
    readTime: '۳ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b4',
    title: 'فرمول ساختاردهی مدل‌های فرانچایز موفق',
    excerpt: 'چگونه سیستم‌های عملیاتی، فرآیندهای استاندارد و چک‌لیست‌های کیفی را برای رشد شعب کسب‌وکار خود آماده کنیم.',
    content: 'فرانچایز کردن سریع‌ترین راه برای مقیاس‌پذیری یک ایده تجاری تست‌شده است، اما اگر با بی‌دقتی انجام شود، می‌تواند فوراً اصالت و ارزش برند ممتاز شما را نابود کند:\n\n- **دفترچه راهنمای طلایی عملیات:** تمام عملکردهای اجرایی روزانه، از روتین‌های تهیه محصول تا سناریوهای گفتاری کارکنان باید با جزئیات کامل مکتوب و مصور شوند.\n- **ممیزی‌های مستمر و ناگهانی:** ممیزی‌های دوره‌ای کیفی توسط خریداران ناشناس را پیاده‌سازی کنید تا کیفیت در تمام شعب یکسان باقی بماند.\n- **مدل حق امتیاز برد-برد:** ساختار پورسانت‌های دریافتی را به گونه‌ای تنظیم کنید که سودآوری شما مستقیماً به حاشیه سود واقعی خریدار شعبه گره بخورد.\n\nپیشرفت واقعی در زنجیره فرانچایز بر تکرارپذیری سیستماتیک، آموزش مداوم و اعتماد دوجانبه استوار است.',
    category: 'عملیات',
    author: 'شهرام ترقی',
    date: '۸ خرداد ۱۴۰۵',
    readTime: '۵ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b5',
    title: 'ستون‌های اصلی رهبری تیم‌های نوین',
    excerpt: 'گذار از مدیریت دستوری به حلقه‌های اجرای باکیفیت بر پایه اعتماد و شفافیت عملکردی.',
    content: 'رهبری تیمی مدرن از کنترل مستقیم فیزیکی به سمت تراز فکری سوق یافته است. بهترین رهبران، معماران توانمندسازی هستند:\n\n۱. **شفافیت رادیکال:** اطمینان حاصل کنید که تک‌تک اعضای تیم می‌دانند دقیقا چه خروجی و شاخصی به معنای موفقیت کار آنهاست.\n۲. **امنیت روانی:** فضایی بسازید که اشتباهات به جای آنکه جرمی برای مجازات باشند، به عنوان دیتاهای ارزشمندی برای بهبود فرآیند تلقی شوند.\n۳. **روتین‌های فیدبک منظم:** جلسات هماهنگی هفتگی کوتاه ترتیب دهید تا موانع کار سریعاً برطرف و تمرکز تیمی حفظ شود.\n\nبه جای دیکته کردن تک‌تک وظایف، مالکیت و مسئولیت خروجی نهایی را به اعضای تیم خود واگذار کنید.',
    category: 'رهبری',
    author: 'شهرام ترقی',
    date: '۳۰ اردیبهشت ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b6',
    title: 'حفاظت از سرمایه حرفه‌ای: قوانین قرارداد کار',
    excerpt: 'مرور نکات کلیدی مفاد محرمانگی، بند عدم رقابت و شرایط تسویه‌حساب برای مدیران ارشد.',
    content: 'به عنوان یک مدیر تراز اول، تخصص و سابقه شما گران‌بهاترین دارایی شماست. حفاظت از این دارایی مستلزم آگاهی کامل از بندهای قانونی قراردادهای استخدامی است:\n\n- **مرزهای عدم رقابت (Non-Compete):** محدوده جغرافیایی و زمانی عدم رقابت را با دقت بررسی کنید. بندهای بسیار وسیع در بسیاری از دادگاه‌ها فاقد وجاهت قانونی معتبر هستند.\n- **حق مالکیت معنوی (IP):** شفاف کنید دارایی‌های ذهنی که قبل از ورود به شرکت داشته‌اید متعلق به خودتان باقی می‌ماند و صرفاً خروجی‌های زمان کار به شرکت واگذار می‌شود.\n- **حق تسویه و پاداش خروج:** توافقات شفاف برای پاداش‌های سالانه و سنوات در صورت تعدیل یا خروج داوطلبانه را از ابتدا به صورت رسمی مکتوب کنید.\n\nامنیت شغلی واقعی با شفافیت کامل قراردادی و بررسی پیشگیرانه حقوقی به دست می‌آید.',
    category: 'حقوقی',
    author: 'شهرام ترقی',
    date: '۲۲ اردیبهشت ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b7',
    title: 'فعال‌سازی هم‌افزایی در بازاریابی چندکاناله',
    excerpt: 'چگونه پیام برند خود را در شبکه‌های اجتماعی، ایمیل‌ها و کارگاه‌ها همسو کنیم تا مشتری وفادار بسازیم.',
    content: 'در بازاریابی مدرن، مخاطب نیاز به دیدن پیام شما در چندین کانال مختلف دارد تا به آمادگی لازم برای خریدهای کلان برسد. بازاریابی چندکاناله این تجارب را یکپارچه می‌کند:\n\n- **همسویی روایت برند:** ارزش پیشنهادی اصلی شما باید در پست لینکدین، خبرنامه ایمیلی و کارگاه آموزشی دقیقاً یکسان و یک‌صدا باشد.\n- **هدایت رفتاری مخاطب:** مراجعین را از مرحله تماشاگر غیرفعال به آرامی به سمت مشترکین خبرنامه و سپس رزرو جلسات مشاوره راهنمایی کنید.\n- **داشبورد متمرکز داده‌ها:** معیارهای ورودی تمام پلتفرم‌ها را در یک جا جمع‌آوری کنید تا بودجه تبلیغاتی بهینه‌تری تخصیص دهید.\n\nاجرای کمپین‌های پراکنده را متوقف کنید؛ سیستمی بسازید که توجهات پراکنده را به تعهدات واقعی تبدیل کند.',
    category: 'بازاریابی',
    author: 'شهرام ترقی',
    date: '۱۴ اردیبهشت ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b8',
    title: 'تاثیر هوش هیجانی در مربی‌گری مدیران ارشد',
    excerpt: 'چرا خودآگاهی و همدلی فعال، محرک‌های اصلی افزایش بازدهی و ماندگاری نیروهای بااستعداد هستند.',
    content: 'ضریب هوشی (IQ) شما را استخدام می‌کند، اما هوش هیجانی (EQ) است که شما را به صندلی مدیریت ارشد می‌رساند. کوچینگ اجرایی بر پایه خودآگاهی و خودکنترلی بنا شده است:\n\n۱. **خودآگاهی عملی:** شناخت دقیق محرک‌های عصبی شما، مانع از تصمیم‌گیری‌های شتابزده و هیجانی در بحران‌ها می‌شود.\n۲. **همدلی فعال تیمی:** درک فشارهای روانی که بر دوش نیروهای زیرمجموعه شماست، وفاداری تیمی و کارایی آنها را به شدت افزایش می‌دهد.\n۳. **سرایت آرامش:** یک رهبر آرام و متمرکز، حس ثبات و تمرکز را به کل بدنه سازمان تزریق می‌کند.\n\nبه عنوان یک کوچ، هدف من هدایت مدیران ارشد به سمت شناخت نقاط کور رفتاری‌شان و بازسازی روتین‌ها برای پیشرفت پایدار است.',
    category: 'رهبری',
    author: 'شهرام ترقی',
    date: '۷ اردیبهشت ۱۴۰۵',
    readTime: '۳ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b9',
    title: 'فرمول پاسخ به اعتراضات سخت مشتریان در فروش کالا',
    excerpt: 'روشی سه مرحله‌ای برای تبدیل مقاومت اولیه مشتری به تعاملات بلندمدت و خریدهای گران‌قیمت.',
    content: 'هنگامی که یک مشتری به قیمت، زمان یا دامنه خدمات اعتراض می‌کند، معمولا شخص شما را رد نمی‌کند؛ بلکه در حال ابراز عدم قطعیت یا ترس‌های پنهان خود است:\n\n- **تایید و همدلی بدون تسلیم:** با اعتراض آنها نجنگید. ابتدا دغدغه‌شان را معتبر بدانید (مثال: "کاملاً درست است که این خدمات یک سرمایه‌گذاری قابل توجه است").\n- **جداسازی مانع اصلی:** مطمئن شوید بودجه تنها مانع است (مثال: "اگر بحث هزینه مطرح نبود، آیا این دقیقاً همان راهکاری است که می‌خواستید؟").\n- **بازتعریف به عنوان نرخ بازگشت سرمایه (ROI):** هزینه خدمات را مستقیماً به هزینه‌های عدم اقدام یا سودهای کلان احتمالی حاصل از آن پیوند دهید.\n\nاعتراضات فرصتی برای ارائه ارزش بیشتر با ادبیاتی منطقی و دور از تعصب هستند.',
    category: 'فروش',
    author: 'شهرام ترقی',
    date: '۲۹ فروردین ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b10',
    title: 'پیشگیری از خطاهای مرگبار در منبع‌یابی فرانچایز',
    excerpt: 'چگونه قبل از راه‌اندازی شعب، زنجیره تامین کالا را تضمین کنیم تا کیفیت برند حفظ شود.',
    content: 'اساس فرانچایز بر تکثیر بی‌نقص فرآیندهاست. اگر سیستم تامین نتواند مواد اولیه یکسانی به شعب برساند، کل مدل به سرعت نابود خواهد شد:\n\n- **بررسی سلامت مالی تامین‌کننده:** همواره پایداری مالی شرکای زنجیره تامین را ممیزی کنید. ورشکستگی ناگهانی یک تامین‌کننده می‌تواند کل کسب‌وکار را فلج کند.\n- **سرعت گردش موجودی انبار و بهینه‌سازی مدل‌های تامین به‌موقع (JIT):** به حداقل رساندن هزینه‌های انبارداری بدون متوقف کردن خط توزیع.\n- **پوشش ریسک و برنامه‌ریزی شرایط بحرانی در زمان اختلالات لجستیکی:** چگونگی تامین منابع جایگزین در کمترین زمان ممکن.',
    category: 'عملیات',
    author: 'شهرام ترقی',
    date: '۲۲ فروردین ۱۴۰۵',
    readTime: '۵ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b11',
    title: 'تکنیک‌های تعامل حرفه‌ای با مدیریت بالا‌دستی',
    excerpt: 'چگونه در دوره‌های نوسان سازمانی، همسویی و ارزش شغلی بالایی از خود نشان دهیم.',
    content: 'ناهماهنگی‌های شغلی معمولاً به خاطر فرضیات ناگفته ایجاد می‌شوند. ارتباطات شما در محیط کار باید ساختاریافته، واضح و فعال باشد:\n\n- **گزارش‌دهی هوشمند روبه‌بالا:** مدیر خود را همیشه مطلع نگه دارید. هفتگی گزارش‌های گلوله‌ای کوتاه حاوی دستاوردها، چالش‌ها و اقدامات بعدی ارسال کنید.\n- **هدایت شفاف روبه‌پایین:** خواسته‌های خود را مبهم بیان نکنید. همیشه سناریوهای مکتوب ارسال کنید تا جای هیچ سوءبرداشتی باقی نماند.\n- **درخواست دوره‌ای بازخورد:** منتظر ممیزی‌های سالانه عملکرد نمانید. مداوم نظر مدیران را جویا شوید تا فرآیندهای کاری خود را در لحظه اصلاح کنید.\n\nروابط سازمان‌یافته، پایه اصلی افزایش ارزش تخصصی شما در هر شرکتی است.',
    category: 'مدیریت',
    author: 'شهرام ترقی',
    date: '۱۳ فروردین ۱۴۰۵',
    readTime: '۳ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b12',
    title: 'خرید استراتژیک کالا در بازارهای بی‌ثبات جهانی',
    excerpt: 'برقراری تعادل میان هزینه‌های خرید و امنیت لجستیکی در شرایط تغییرات سریع قوانین گمرکی.',
    content: 'در بازارهای مواج امروزی، خرید کالا فقط یافتن ارزان‌ترین گزینه نیست؛ بلکه مدیریت هوشمندانه تعادل بین امنیت، انطباق با قوانین و هزینه‌هاست:\n\n- **مدل‌سازی ریسک‌های ژئوپلیتیک:** محل استقرار تامین‌کنندگان را در برابر ریسک‌های سیاسی و جغرافیایی منطقه بسنجید.\n- **قراردادهای منعطف گمرکی:** بندهایی در قرارداد بگنجانید که در صورت تغییر ناگهانی تعرفه‌های وارداتی، امکان بازنگری قیمت‌ها مهیا باشد.\n- **ممیزی پایداری تامین‌کنندگان:** با شرکایی همکاری کنید که پایداری عملیاتی بالایی دارند تا از توقف‌های زنجیره کالا در امان باشید.\n\nمنبع‌یابی هوشمند، یک مزیت رقابتی بی‌نظیر است که مستقیماً سود ناخالص شرکت شما را ارتقا می‌دهد.',
    category: 'زنجیره تامین',
    author: 'شهرام ترقی',
    date: '۵ فروردین ۱۴۰۵',
    readTime: '۵ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b13',
    title: 'قدرت گوش دادن بازتابی در کوچینگ سازمانی',
    excerpt: 'چگونه شنیدن ناگفته‌ها می‌تواند گره‌های کور عملکردی مدیران ارشد را باز کند.',
    content: 'اکثر مدیران گوش نمی‌دهند تا درک کنند؛ آنها گوش می‌دهند تا پاسخ دهند. کوچینگ معکوس این الگوی فرسوده را تغییر می‌دهد تا حقایق عملیاتی پنهان آشکار شوند:\n\n- **شنیدن محتوا:** درک کامل حقایق بیان‌شده کلامی.\n- **شنیدن احساس:** ردیابی اضطراب، مکث یا اشتیاق پشت لغات.\n- **شنیدن نیت:** درک نیازهای اصلی و انگیزه‌های واقعی مدیر.\n\nبا بازتاب دادن صحبت‌های مدیران، ذهن آنها را شفاف می‌کنید تا خودشان به بهترین تصمیمات استراتژیک دست یابند.',
    category: 'رهبری',
    author: 'شهرام ترقی',
    date: '۲۵ اسفند ۱۴۰۴',
    readTime: '۴ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b14',
    title: 'حقوق تعدیل نیرو و امنیت مالی در بازار کار امروزی',
    excerpt: 'دستورالعمل تعامل حرفه‌ای در زمان بازسازی ساختار شرکت‌ها و کسب پکیج‌های تسویه بهینه.',
    content: 'تغییر ساختار در شرکت‌های بزرگ امری طبیعی است. عبور موفق از آن نیازمند تصمیم‌گیری‌های عقلانی، متانت رفتاری و اشراف کامل حقوقی است:\n\n- **قوانین حمایتی را بشناسید:** حتماً درباره طول مدت قانونی دوره اخطار کار و حداقل سنوات مجاز منطقه خود اطلاعات کسب کنید.\n- **مذاکره برای پکیج خروج:** طرح پیشنهادی برای دوره انتقال ارائه دهید تا از پرداخت کامل مزایا و رضایت‌نامه‌های کاری اطمینان یابید.\n- **ارتباطات حرفه‌ای مستمر:** روابط خود را با همکاران حوزه کاری حفظ کنید و شبکه‌سازی را همیشگی بدانید.\n\nسابقه شغلی شما مثل یک کسب‌وکار شخصی است؛ آن را با همان دیسیپلین و دوراندیشی استراتژیک مدیریت کنید.',
    category: 'حقوقی',
    author: 'شهرام ترقی',
    date: '۱۷ اسفند ۱۴۰۴',
    readTime: '۴ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b15',
    title: 'رمزگشایی از نشانه‌های چهره در اتاق‌های مدیریت',
    excerpt: 'چگونه نشانه‌های گذرا مانند تردید یا تایید را در حین پرزنت خود شناسایی کرده و صحبت خود را هماهنگ کنیم.',
    content: 'ریزنقش‌های چهره، نشانه‌هایی چند صدم‌ثانیه‌ای و ناخودآگاه هستند. ردیابی این پیام‌ها در جلسات به شما برتری باورنکردنی می‌دهد:\n\n- **انقباض گوشه لب‌ها:** نشانه تردید یا مخالفت پنهان است. پرزنت را متوقف کرده و مستقیماً نظر حضار را بپرسید.\n- **بالا رفتن سریع ابروها:** نشانه غافلگیری یا اشتیاق بالاست. روی نکته‌ای که گفتید تمرکز بیشتری بگذارید.\n- **تاییدهای ریز سر:** نشانه همسویی کامل است. می‌توانید به آرامی به سمت نهایی کردن معامله گام بردارید.\n\nمهارت خواندن این علائم، به شما امکان می‌دهد سناریوی گفتاری خود را به صورت زنده هماهنگ کنید.',
    category: 'ارتباطات',
    author: 'شهرام ترقی',
    date: '۹ اسفند ۱۴۰۴',
    readTime: '۳ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b16',
    title: 'انتخاب قلمروهای تجاری بر اساس داده‌ها در فرانچایز',
    excerpt: 'تحلیل داده‌های آماری، موقعیت مکانی و جمعیت‌شناختی جهت راه‌اندازی شعب پربازده.',
    content: 'راه‌اندازی شعبه جدید در منطقه نامناسب، عامل اصلی شکست در مدل‌های فرانچایز است. تعیین مکان شعب باید علمی و محاسباتی باشد:\n\n- **خوشه‌بندی ویژگی‌های جمعیتی:** متوسط درآمد خانوارها، قدرت خرید و ترجیحات سبک زندگی محلی را مکتوب کنید.\n- **تحلیل تراکم ترافیک پیاده‌رو:** از ابزارها و نقشه‌های حرارتی برای تایید تردد واقعی مخاطبان هدف در اطراف ملک استفاده کنید.\n- **مرزبندی‌های انحصاری شعب:** قلمروهای مشخصی برای شعب قائل شوید تا مانع از رقابت ناسالم شعب همکار با یکدیگر شوید.\n\nبه جای تکیه بر حدس‌های شهودی، بر مبنای تحلیل‌های مکانی و اقتصادی اقدام به راه‌اندازی شعب نمایید.',
    category: 'عملیات',
    author: 'شهرام ترقی',
    date: '۱ اسفند ۱۴۰۴',
    readTime: '۴ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b17',
    title: 'رشد ارگانیک برند با تولید محتوای ارزشمند آموزشی',
    excerpt: 'چرا تولید مقالات غنی و پاسخگو به سوالات مراجعین، بسیار باثبات‌تر از تبلیغات پرخرج عمل می‌کند.',
    content: 'تبلیغات پرهزینه معمولاً بازدهی کاهشی دارند، اما محتوای آموزشی مثل یک دارایی بلندمدت، اعتبار تجمعی بالایی برای برند شما ایجاد می‌کند:\n\n- **حل مسئله به جای شعار فروش:** به سوالات واقعی که مراجعین شما در گوگل سرچ می‌کنند، با ارائه راه‌حل‌های علمی پاسخ دهید.\n- **مرجعیت تخصصی عمیق:** مقالات غنی و همه‌جانبه بنویسید تا جایگاه علمی شما در آن صنف تثبیت شود.\n- **دعوت به اقدام‌های ملایم:** مخاطب را به رزرو جلسات ارزیابی رایگان یا دانلود فایل‌های اکسل آماده دعوت کنید.\n\nدر بازاریابی اصیل، تخصص خود را به صورت عملی اثبات می‌کنید، نه اینکه نام خود را فریاد بزنید.',
    category: 'بازاریابی',
    author: 'شهرام ترقی',
    date: '۲۲ بهمن ۱۴۰۴',
    readTime: '۴ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b18',
    title: 'اصول ارائه طرح‌های تجاری (Pitching) تاثیرگذار',
    excerpt: 'چگونه پروپوزال‌های خود را ساختاردهی کنیم تا توجه سرمایه‌گذاران جلب شده و تصمیم‌گیری سریع انجام شود.',
    content: 'بسیاری از ارائه‌های تجاری شکست می‌خورند چون بیش از حد بر ویژگی‌ها متمرکزند تا نتایج واقعی. برای جذب قراردادهای تجاری کلان، سناریو ارائه را این‌گونه بچینید:\n\n- **بیان صریح چالش:** هزینه ضررهای جاری یا گلوگاه‌های سیستم مشتری را شفاف نشان دهید.\n- **ترسیم مدل آینده:** تصویری دقیق از بهبود راندمان بعد از اجرای خدمات خود ارائه دهید.\n- **ارائه شواهد اثبات شده:** مثال‌های عینی و عددی از پروژه‌های قبلی بیاورید تا ریسک تصمیم‌گیری کاهش یابد.\n\nارائه‌های خود را متمرکز بر خروجی نهایی، به دور از حاشیه و ملموس طراحی کنید.',
    category: 'مذاکره',
    author: 'شهرام ترقی',
    date: '۱۴ بهمن ۱۴۰۴',
    readTime: '۳ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b19',
    title: 'کنترل اضطراب و پیشگیری از فرسودگی در مدیران ارشد',
    excerpt: 'تکنیک‌های روانشناختی مدیریت هیجانات در حین اداره بودجه‌های چند ده میلیاردی تیمی.',
    content: 'نقش‌های مدیریتی پرمسئولیت، یک دو ماراتن فرساینده هستند. برای حفظ کیفیت عملکرد در دهه‌های پیاپی کاری، به مرزبندی‌های عاطفی هوشمندی نیاز دارید:\n\n- **روتین‌های تفکیک روزانه:** چند دقیقه‌ای را برای قطع کامل افکار کاری بعد از خروج از شرکت اختصاص دهید.\n- **تفویض و توانمندسازی نیروها:** سعی نکنید همه‌چیز را شخصاً مدیریت کنید. تیمی قوی بسازید و به آنها اعتماد کنید.\n- **زمان تفکر استراتژیک خالی:** ساعات مشخصی از هفته را در تقویم خود به تفکر استراتژیک بلندمدت بدون تماس و پیام اختصاص دهید.\n\nبه یاد داشته باشید که آرامش و وضوح ذهنی شما بزرگ‌ترین دارایی سازمان شماست.',
    category: 'رهبری',
    author: 'شهرام ترقی',
    date: '۶ بهمن ۱۴۰۴',
    readTime: '۴ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'b20',
    title: 'معماری زنجیره خدمات مشاوره و کوچینگ',
    excerpt: 'چگونه خدمات خود را از ارزیابی‌های اولیه تا قراردادهای سالانه مربی‌گری طراحی کنیم.',
    content: 'اگر تنها گزینه خرید شما یک قرارداد مشاوره بسیار گران‌قیمت باشد، هزینه‌های جذب مراجعین شما بالا خواهد بود. شما به یک هرم خدمات نیاز دارید:\n\n- **پایه هرم (ورود رایگان یا ارزان):** ارائه قالب‌های اکسل کاربردی یا چک‌لیست‌های ارزیابی رایگان برای نمایش کیفیت اولیه کارتان.\n- **بدنه هرم (کارگاه‌های کوتاه):** وبینارها یا جلسات هم‌اندیشی کوتاه گروهی جهت اعتمادسازی عمیق‌تر.\n- **نوک هرم (مشاوره عمیق اختصاصی):** قراردادهای مشارکت و همراهی اختصاصی که تحول اساسی در سازمان مخاطب ایجاد می‌کنند.\n\nاعتماد مخاطبان را پله‌پله و همسو با ارزش عینی ارائه‌شده ارتقا دهید.',
    category: 'رهبری',
    author: 'شهرام ترقی',
    date: '۲۵ دی ۱۴۰۴',
    readTime: '۵ دقیقه مطالعه',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop'
  }
];
