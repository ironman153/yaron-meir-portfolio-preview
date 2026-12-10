const ASSET = "assets/";

const toolIcons = {
  Ps: { src: `${ASSET}icons/footer-photoshop.png`, name: "Adobe Photoshop" },
  Ai: { src: `${ASSET}icons/footer-illustrator.png`, name: "Adobe Illustrator" },
  Ae: { src: `${ASSET}icons/footer-after-effects.png`, name: "Adobe After Effects" },
  Pr: { src: `${ASSET}icons/footer-premiere-pro.png`, name: "Adobe Premiere Pro" },
  Camtasia: { src: `${ASSET}icons/footer-camtasia.png`, name: "Camtasia" },
  ElevenLabs: { src: `${ASSET}icons/footer-elevenlabs.png`, name: "ElevenLabs" },
  Revoicer: { src: `${ASSET}icons/footer-revoicer.png`, name: "Revoicer" },
  Midjourney: { src: `${ASSET}icons/footer-midjourney.png`, name: "Midjourney" },
  Fi: { src: `${ASSET}icons/footer-firefly.png`, name: "Adobe Firefly" },
  HeyGen: { src: `${ASSET}icons/footer-heygen.png`, name: "HeyGen" },
  Wi: { src: `${ASSET}icons/footer-wix.png`, name: "Wix" },
  WordPress: { src: `${ASSET}icons/footer-wordpress.png`, name: "WordPress" },
};

const videos = [
  {
    id: "lse",
    title: "iFOREX — Extended Company Profile",
    titleHe: "iFOREX — פרופיל חברה מורחב",
    description: "An extended profile film introducing iFOREX and the milestones that shaped the company. I worked with the scriptwriter to build the story, then carried it from concept through visual direction, graphics, editing and motion to final delivery.",
    descriptionHe: "סרט תדמית מורחב המציג את iFOREX באמצעות שפה חזותית, גרפיקה, עריכה ומושן. בעבודה עם התסריטאית בניתי את הסיפור סביב אבני הדרך המרכזיות של החברה, מהקונספט ועד למסירה הסופית.",
    poster: `${ASSET}frames/LSE-main.jpg`,
    video: `${ASSET}videos/LSE-IPO_Video.mp4`,
    tools: ["Ps", "Ai", "Ae", "Pr", "ElevenLabs"],
  },
  {
    id: "30years",
    title: "30 Years of iFOREX",
    titleHe: "30 שנה ל־iFOREX",
    description: "Created to celebrate 30 years of iFOREX, this brand film follows the company’s evolution over time. I shaped the visual direction, then used editing and motion to connect the story into a concise celebration of the brand.",
    descriptionHe: "עיצבתי את השפה החזותית, ערכתי והוספתי מושן לסרט מותג קצר לציון 30 שנה ל־iFOREX.",
    poster: `${ASSET}frames/30yearsShort_br1_eng.jpg`,
    video: `${ASSET}videos/30yearsShort_br1_eng.mp4`,
    tools: ["Ps", "Ae", "ElevenLabs", "Fi"],
  },
  {
    id: "samurai",
    title: "7 Samurai",
    titleHe: "7 Samurai",
    description: "Part of a broader campaign inspired by Japanese order and precision, the film tells a story about bringing discipline to the way we work to achieve strong results. I developed the visual direction and edited the piece to carry that idea through the campaign.",
    descriptionHe: "פיתחתי את הכיוון החזותי וערכתי סרט קידום לפרויקט 7 Samurai.",
    poster: `${ASSET}frames/7Samurai_TLJ_br1_eng.jpg`,
    video: `${ASSET}videos/7Samurai_TLJ_br1_eng.mp4`,
    tools: ["Ae", "Pr", "Revoicer"],
  },
  {
    id: "iforex-app",
    title: "iFOREX App",
    titleHe: "אפליקציית iFOREX",
    description: "This App Store video makes the iFOREX app feel simple to use, moving quickly through its main features while keeping the walkthrough detailed. I designed the visual approach, edited the sequence and added motion to keep each transition clear.",
    descriptionHe: "עיצבתי, ערכתי והוספתי מושן לסרטון App Store המציג את אפליקציית iFOREX.",
    poster: `${ASSET}frames/AppStoreVideo2025_br1_eng.jpg`,
    video: `${ASSET}videos/AppStoreVideo2025_br1_eng.mp4`,
    tools: ["Ps", "Ai", "Ae", "Camtasia"],
  },
  {
    id: "ferencvaros",
    title: "Ferencváros",
    titleHe: "Ferencváros",
    description: "This promotional film presents Ferencváros through a focused visual story. I edited the footage and created the supporting graphics and motion design, bringing the different elements together in a consistent sequence.",
    descriptionHe: "ערכתי סרטון קידום ל־Ferencváros ויצרתי עבורו גרפיקה ומושן.",
    poster: `${ASSET}frames/Ferencvaroc_Site_NoDisc.jpg`,
    video: `${ASSET}videos/Ferencvaroc_Site_NoDisc.mp4`,
    tools: ["Ps", "Ai", "Ae", "Pr"],
  },
  {
    id: "chartiq",
    title: "ChartIQ",
    titleHe: "ChartIQ",
    description: "This product video introduces the ChartIQ interface through a guided screen walkthrough. I shaped the edit around the interface demonstrations so viewers can follow the product experience clearly.",
    descriptionHe: "ערכתי סרטון מוצר שמציג לצופים את הממשק של ChartIQ באופן ברור ומדורג.",
    poster: `${ASSET}frames/ChartIQ_br1_eng.jpg`,
    video: `${ASSET}videos/ChartIQ_br1_eng.mp4`,
    tools: ["Ae", "Camtasia", "ElevenLabs"],
  },
  {
    id: "japanese-production",
    title: "Japanese Production",
    titleHe: "Japanese Production",
    description: "This behind-the-scenes film offers a look into a Japanese production and the work taking place around it. I edited the footage to bring the production moments together into a clear, continuous view of the process.",
    descriptionHe: "ערכתי סרט מאחורי הקלעים שמעניק הצצה להפקה יפנית.",
    poster: `${ASSET}frames/JapaneseProduction_br1_eng.jpg`,
    video: `${ASSET}videos/JapaneseProduction_br1_eng.mp4`,
    tools: ["Ps", "Ae", "Pr", "Revoicer"],
  },
];

const creatives = [
  {
    id: "challenge",
    title: "Challenge Yourself",
    titleHe: "Challenge Yourself",
    description: "A campaign promoting a free trader kit. I shaped the visual direction and banner layout, building a clear message hierarchy around the offer in close collaboration with the copywriter.",
    descriptionHe: "קמפיין לקידום ערכת מסחר ללא עלות. גיבשתי את הכיוון החזותי ואת פריסת הבאנרים, ובניתי היררכיית מסרים ברורה סביב ההצעה בשיתוף פעולה עם הקופירייטרית.",
    image: `${ASSET}projects/ChallengeYourself_br1_300x250_mas.jpg`,
    galleryImage: `${ASSET}projects/gallery-challenge.png`,
    tools: ["Ps", "Ai", "Midjourney"],
  },
  {
    id: "nextgold",
    title: "Next Gold",
    titleHe: "Next Gold",
    description: "The Next Gold campaign invites traders to open a gold account, pairing gold imagery and platform screens with a clear offer. I set the visual direction and designed the desktop and mobile banners, adapting the layout while keeping the campaign consistent across both formats.",
    descriptionHe: "קבעתי את הכיוון החזותי ועיצבתי את באנרי הקמפיין של Next Gold לדסקטופ ולמובייל, תוך שמירה על שפה אחידה בשני הפורמטים.",
    desktopPreview: `${ASSET}projects/NextGold_br1_desktop_mas.jpg`,
    mobilePreview: `${ASSET}projects/NextGold_br1_mobile_mas.jpg`,
    tools: ["Ps", "Ai", "Midjourney", "Fi"],
  },
  {
    id: "teach-you",
    title: "Teach You",
    titleHe: "Teach You",
    description: "The Teach You banner promotes a 12-video course that lets viewers learn trading at their own pace. I shaped the visual direction and designed the layout around the course benefit, the learning scene and the call to action.",
    descriptionHe: "פיתחתי את הכיוון החזותי ועיצבתי את באנר הקמפיין של Teach You, תוך בניית הפריסה סביב המסר המרכזי.",
    image: `${ASSET}projects/TeachYou_br1_300x250_mas.jpg`,
    galleryImage: `${ASSET}projects/gallery-teach-you.png`,
    tools: ["Ps", "Fi"],
  },
  {
    id: "aim-profits",
    title: "Aim for Profits",
    titleHe: "Aim for Profits",
    description: "The Aim for Profits banner promotes a free guide to smart trading tactics. I developed the visual direction and built the layout around the guide, using market imagery to support the message and make the offer easy to spot.",
    descriptionHe: "פיתחתי את הכיוון החזותי ועיצבתי את באנר Aim for Profits, תוך שימוש בדימויי שוק לתמיכה במסר הקמפיין.",
    image: `${ASSET}projects/AimForProfits_br1_300x250_mas.jpg`,
    galleryImage: `${ASSET}projects/gallery-aim-profits.png`,
    tools: ["Ps", "Fi"],
  },
  {
    id: "save-invest",
    title: "Save & Invest",
    titleHe: "Save & Invest",
    description: "The Save & Invest creative contrasts two approaches to the same money: saving and investing. I developed the visual direction and designed the banner around that comparison, leading from the headline to the free-learning call to action.",
    descriptionHe: "פיתחתי את הכיוון החזותי ועיצבתי את באנר Save & Invest, בשילוב מסר הקמפיין עם דימויים פיננסיים.",
    image: `${ASSET}projects/PDF-SaveInvest_300x250_mas.jpg`,
    tools: ["Ps", "Fi"],
  },
  {
    id: "silverrush",
    title: "Silver Rush",
    titleHe: "Silver Rush",
    description: "The Silver Rush campaign promotes silver trading through a dedicated platform and a clear account offer. I set the visual direction and designed the desktop and mobile banners, balancing silver imagery, platform screens and campaign messaging across both formats.",
    descriptionHe: "קבעתי את הכיוון החזותי ועיצבתי את באנרי הקמפיין של Silver Rush לדסקטופ ולמובייל, תוך שמירה על שפה אחידה בשני הפורמטים.",
    desktopPreview: `${ASSET}projects/SilverRush_br1_desktop_mas.jpg`,
    mobilePreview: `${ASSET}projects/SilverRush_br1_mobile_mas.jpg`,
    tools: ["Ps", "Ai", "Midjourney"],
  },
];

const websites = [
  {
    id: "skylabs",
    title: "SkyLabs",
    titleHe: "SkyLabs",
    description: "I designed and built the responsive SkyLabs website in Wix for an iFOREX group company. My work covered UX/UI, the jobs system and CV file management, followed by quality checks across desktop and mobile.",
    descriptionHe: "אתר רספונסיבי לחברה בקבוצת iFOREX, שתוכנן ונבנה מאפס ב־Wix. העבודה כללה UX/UI, מערכת משרות, ניהול קובצי קורות חיים ובדיקות בדסקטופ ובמובייל.",
    tools: ["Ps", "Ai", "Pr", "Fi", "Wi"],
    desktopPreview: `${ASSET}websites/skylabs-desktop.jpg`,
    mobilePreview: `${ASSET}websites/skylabs-mobile.jpg`,
    url: "https://skylabs.co.il",
    domain: "skylabs.co.il",
  },
  {
    id: "iforfintech",
    title: "iForFintech",
    titleHe: "iForFintech",
    description: "As part of the design team, I built and continuously maintained the iForFintech website in Wix. I created focused site experiences for recruiters and applicants, with dedicated areas for each audience.",
    descriptionHe: "כחלק מצוות העיצוב, בניתי ותפעלתי באופן שוטף את אתר iForFintech ב־Wix, ויצרתי בו חוויות ממוקדות למגייסים ולנרשמים.",
    tools: ["Ps", "Ai", "Pr", "Fi", "Wi"],
    desktopPreview: `${ASSET}websites/iforfintech-desktop.jpg`,
    mobilePreview: `${ASSET}websites/iforfintech-mobile.jpg`,
    url: "https://www.iforfintech.com/",
    domain: "iForFintech",
  },
];

const tutorials = [
  {
    id: "trade-signals",
    title: "What Are Trade Signals?",
    titleHe: "מהם Trade Signals?",
    description: "An explainer introducing trade signals, the timeframes they cover and where to find them on the platform.",
    descriptionHe: "סרטון הסבר על Trade Signals, טווחי הזמן שלהם ואיפה למצוא אותם בפלטפורמה.",
    poster: `${ASSET}tutorials/trade-signals.jpg`,
    video: `${ASSET}videos/TradingSignals_eng_new.mp4`,
    tools: ["Ai", "Ae", "ElevenLabs", "Revoicer", "Midjourney"],
  },
  {
    id: "setup-account",
    title: "Set Up an Account",
    titleHe: "פתיחת חשבון",
    description: "A short walkthrough of setting up an account and getting started on the platform.",
    descriptionHe: "הדרכה קצרה לפתיחת חשבון ולהתחלת העבודה בפלטפורמה.",
    poster: `${ASSET}tutorials/setup-account.jpg`,
    video: `${ASSET}videos/SetupAccount_eng.mp4`,
    tools: ["Ps", "Ai", "Ae", "Revoicer"],
  },
  {
    id: "powerful-tools",
    title: "Access Powerful Tools",
    titleHe: "גישה לכלי מסחר",
    description: "A short explainer about Market Buzz and Pulse.",
    descriptionHe: "סרטון הסבר קצר על Market Buzz ו־Pulse.",
    poster: `${ASSET}tutorials/powerful-tools.jpg`,
    video: `${ASSET}videos/AccessPower_br3_eng.mp4`,
    tools: ["Ai", "Ae", "Pr"],
  },
  {
    id: "use-funds",
    title: "Use These Funds",
    titleHe: "שימוש בכספים",
    description: "An educational video from the iFOREX library.",
    descriptionHe: "סרטון הדרכה מתוך ספריית iFOREX.",
    poster: `${ASSET}tutorials/use-these-funds.jpg`,
    video: `${ASSET}videos/UseTheseFunds_br1_eng.mp4`,
    tools: ["Ps", "Ai", "Ae", "Pr"],
  },
  {
    id: "get-notified",
    title: "Get Notified",
    titleHe: "קבלת התראות",
    description: "A short educational video about notifications.",
    descriptionHe: "סרטון הדרכה קצר על התראות.",
    poster: `${ASSET}tutorials/get-notified.jpg`,
    video: `${ASSET}videos/GetNotified_br1_eng.mp4`,
    tools: ["Ps", "Ai", "Ae"],
  },
];

const categories = {
  videos: { items: videos, selected: "lse", layout: "video", galleryLayout: "wide" },
  creatives: { items: creatives, selected: "challenge", layout: "creative", galleryLayout: "square" },
  websites: { items: websites, selected: "skylabs", layout: "website", galleryLayout: "website" },
  tutorials: { items: tutorials, selected: "trade-signals", layout: "video", galleryLayout: "wide" },
};

const copy = {
  en: {
    role: "Senior Marketing Designer", specialty: "Video & Motion",
    bio: "I turn marketing briefs into campaigns, brand films and digital experiences. With 15+ years in fintech, technology and media, I shape ideas from concept through design and motion.",
    cv: "CV", email: "Email", contactMe: "Contact me", videos: "Videos", creatives: "Marketing Creatives", websites: "Websites", tutorials: "Tutorials & Education",
    moreVideos: "More videos", moreCreatives: "More creatives", moreWebsites: "More websites", moreTutorials: "More tutorials",
    previousProjects: "Previous projects", nextProjects: "Next projects", galleryNavigation: "Gallery navigation", projectGallery: "Project gallery",
    toolsUsed: "Tools used", visitSite: "Visit website", openProject: "Open project", websiteProject: "Website project",
    websitePreview: "Desktop and mobile website previews. Hover, focus or tap to preview scrolling.",
    footerTitle: "Let’s make<br />something move.", play: "Play", featured: "Selected work",
  },
  he: {
    role: "מעצב שיווק בכיר", specialty: "וידאו ומושן",
    bio: "אני הופך בריפים שיווקיים לקמפיינים, סרטי מותג וחוויות דיגיטליות. עם יותר מ־15 שנות ניסיון בפינטק, טכנולוגיה ומדיה, אני מפתח רעיונות מהקונספט ועד לעיצוב ולמושן.",
    cv: "קורות חיים", email: "דוא״ל", contactMe: "דברו איתי", videos: "וידאו", creatives: "קריאייטיב שיווקי", websites: "אתרים", tutorials: "הדרכות ולמידה",
    moreVideos: "עוד סרטונים", moreCreatives: "עוד קריאייטיבים", moreWebsites: "עוד אתרים", moreTutorials: "עוד הדרכות",
    previousProjects: "פרויקטים קודמים", nextProjects: "פרויקטים הבאים", galleryNavigation: "דפדוף בגלריה", projectGallery: "גלריית פרויקטים",
    toolsUsed: "כלים בשימוש", visitSite: "מעבר לאתר", openProject: "פתיחת הפרויקט", websiteProject: "פרויקט אתר",
    websitePreview: "תצוגת אתר למחשב ולמובייל. מעבר, מיקוד או נגיעה להצגת גלילה.",
    footerTitle: "בואו ניצור<br />משהו שזז.", play: "הפעלת הסרטון", featured: "עבודות נבחרות",
  },
};

const categoryLabels = {
  videos: { en: "Videos", he: "וידאו" },
  creatives: { en: "Marketing Creatives", he: "קריאייטיב שיווקי" },
  websites: { en: "Websites", he: "אתרים" },
  tutorials: { en: "Tutorials & Education", he: "הדרכות ולמידה" },
};

const state = { language: "en", category: "videos", selectedId: "lse" };
const titleHooks = {
  lse: { en: "Extended", he: "מורחב" },
  "30years": { en: "30 Years", he: "30 שנה" },
  samurai: { en: "Samurai", he: "Samurai" },
  "iforex-app": { en: "App", he: "אפליקציית" },
  ferencvaros: { en: "Ferencváros", he: "Ferencváros" },
  chartiq: { en: "ChartIQ", he: "ChartIQ" },
  "japanese-production": { en: "Production", he: "הפקה" },
  challenge: { en: "Challenge Yourself", he: "Challenge Yourself" },
  nextgold: { en: "Next Gold", he: "Next Gold" },
  silverrush: { en: "Silver Rush", he: "Silver Rush" },
  "teach-you": { en: "Teach You", he: "Teach You" },
  "aim-profits": { en: "Profits", he: "Profits" },
  "save-invest": { en: "Invest", he: "Invest" },
  skylabs: { en: "SkyLabs", he: "SkyLabs" },
  iforfintech: { en: "iForFintech", he: "iForFintech" },
  "trade-signals": { en: "Trade Signals", he: "Trade Signals" },
  "setup-account": { en: "Account", he: "חשבון" },
  "powerful-tools": { en: "Tools", he: "כלי מסחר" },
  "use-funds": { en: "Funds", he: "כספים" },
  "get-notified": { en: "Notified", he: "התראות" },
};
const elements = {
  card: document.querySelector("#featured-card"),
  cardFrame: document.querySelector("#featured-card-frame"),
  stage: document.querySelector("#featured-stage"),
  mediaFrame: document.querySelector("#media-frame"),
  poster: document.querySelector("#project-poster"),
  video: document.querySelector("#project-video"),
  play: document.querySelector("#play-button"),
  siteOpen: document.querySelector("#site-open"),
  creativeFrame: document.querySelector("#creative-frame"),
  creativeImage: document.querySelector("#creative-image"),
  websitePreview: document.querySelector("#website-preview"),
  websiteDomain: document.querySelector("#website-domain"),
  websiteBrand: document.querySelector("#website-brand"),
  websiteMobileBrand: document.querySelector("#website-mobile-brand"),
  websiteDesktopImage: document.querySelector("#website-desktop-image"),
  websiteMobileImage: document.querySelector("#website-mobile-image"),
  websiteDesktopScreen: document.querySelector(".website-screen"),
  websiteMobileScreen: document.querySelector(".website-phone-screen"),
  websiteDesktopMock: document.querySelector("#website-desktop-mock"),
  websiteMobileMock: document.querySelector("#website-mobile-mock"),
  websiteAction: document.querySelector("#website-action"),
  featuredCopy: document.querySelector("#featured-copy"),
  title: document.querySelector("#project-title"),
  description: document.querySelector("#project-description"),
  tools: document.querySelector("#project-tools"),
  toolsBlock: document.querySelector("#tools-block"),
  panel: document.querySelector("#work-panel"),
  galleryTitle: document.querySelector("#gallery-title"),
  gallery: document.querySelector("#gallery-grid"),
  galleryPrevious: document.querySelector("#gallery-previous"),
  galleryNext: document.querySelector("#gallery-next"),
  galleryPager: document.querySelector("#gallery-pager"),
  tabs: document.querySelector(".category-tabs"),
};

const indicatorSlideTimers = new WeakMap();
const tabTextMeasureContext = document.createElement("canvas").getContext("2d");
function measureTabText(tab) {
  const text = tab.textContent.trim().replace(/\s+/g, " ");
  const style = getComputedStyle(tab);
  if (!tabTextMeasureContext) return tab.offsetWidth;
  tabTextMeasureContext.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const letterSpacing = Number.parseFloat(style.letterSpacing) || 0;
  return tabTextMeasureContext.measureText(text).width + Math.max(0, [...text].length - 1) * letterSpacing;
}
function updateTabIndicator(animate = false, tabs = elements.tabs) {
  const selected = tabs.querySelector('[role="tab"][aria-selected="true"]');
  if (!selected) return;
  if (animate && window.matchMedia("(max-width: 960px)").matches && tabs.scrollWidth > tabs.clientWidth) {
    const nextScrollLeft = selected.offsetLeft - (tabs.clientWidth - selected.offsetWidth) / 2;
    tabs.scrollTo({
      left: Math.max(0, nextScrollLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }
  window.clearTimeout(indicatorSlideTimers.get(tabs));
  tabs.classList.toggle("is-indicator-sliding", animate);
  const indicatorLeft = Number.parseFloat(getComputedStyle(tabs).getPropertyValue("--indicator-left")) || 0;
  const desktopTabs = window.matchMedia("(min-width: 961px)").matches;
  const firstMobileTab = window.matchMedia("(max-width: 960px)").matches
    && selected === tabs.querySelector('[role="tab"]');
  const lastMobileTab = window.matchMedia("(max-width: 960px)").matches
    && selected === tabs.querySelector('[role="tab"]:last-of-type');
  if (desktopTabs) {
    tabs.querySelectorAll('[role="tab"]').forEach((tab) => {
      tab.style.setProperty("--hover-pill-width", `${Math.ceil(measureTabText(tab) + 70)}px`);
    });
  }
  const measuredWidth = desktopTabs ? Math.ceil(measureTabText(selected) + 70) : selected.offsetWidth - 3;
  const x = desktopTabs
    ? selected.offsetLeft - tabs.scrollLeft + (selected.offsetWidth - measuredWidth) / 2 - indicatorLeft
    : selected.offsetLeft - tabs.scrollLeft - indicatorLeft + (firstMobileTab ? -1 : lastMobileTab ? 3 : 1);
  tabs.style.setProperty("--indicator-x", `${x}px`);
  tabs.style.setProperty("--indicator-width", `${Math.max(0, measuredWidth)}px`);
  tabs.classList.add("is-ready");
  if (animate) indicatorSlideTimers.set(tabs, window.setTimeout(() => tabs.classList.remove("is-indicator-sliding"), 280));
}

function labelFor(item, property) {
  if (state.language === "he" && item[`${property}He`]) return item[`${property}He`];
  return item[property] || "";
}

function applyLanguage() {
  const languageCopy = copy[state.language];
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === "he" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (languageCopy[key] !== undefined) node.innerHTML = languageCopy[key];
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === state.language));
  });
  document.querySelector(".contact-icons").setAttribute("aria-label", state.language === "he" ? "דרכי קשר" : "Contact links");
  renderContent();
}

function currentCategory() { return categories[state.category]; }
function currentItem() { return currentCategory().items.find((item) => item.id === state.selectedId) || currentCategory().items[0]; }

function renderProjectTitle(item) {
  const title = labelFor(item, "title");
  const hook = titleHooks[item.id]?.[state.language] || title;
  const start = title.toLocaleLowerCase().indexOf(hook.toLocaleLowerCase());
  elements.title.replaceChildren();
  if (start < 0) {
    elements.title.textContent = title;
    return;
  }
  elements.title.append(document.createTextNode(title.slice(0, start)));
  const emphasized = document.createElement("span");
  emphasized.className = "title-hook";
  emphasized.textContent = title.slice(start, start + hook.length);
  elements.title.append(emphasized, document.createTextNode(title.slice(start + hook.length)));
}

function clearVideo() {
  elements.video.pause();
  elements.video.removeAttribute("src");
  elements.video.load();
  elements.video.hidden = true;
  elements.poster.hidden = false;
  elements.play.hidden = false;
  elements.mediaFrame.classList.remove("is-playing");
}

function renderTools(item) {
  elements.tools.replaceChildren();
  const tools = item.tools || [];
  elements.toolsBlock.hidden = tools.length === 0;
  tools.forEach((key) => {
    const icon = toolIcons[key];
    if (!icon) return;
    const wrapper = document.createElement("span");
    wrapper.className = "project-tool";
    const image = document.createElement("img");
    image.src = icon.src;
    image.alt = icon.name;
    wrapper.append(image);
    elements.tools.append(wrapper);
  });
}

function renderVideoStage(item) {
  elements.mediaFrame.hidden = false;
  elements.creativeFrame.hidden = true;
  elements.websitePreview.hidden = true;
  elements.websiteAction.hidden = true;
  elements.poster.src = item.poster;
  elements.poster.alt = `${labelFor(item, "title")} video still`;
  elements.poster.hidden = false;
  elements.video.hidden = true;
  elements.play.hidden = false;
  elements.play.setAttribute("aria-label", state.language === "he" ? `הפעלת ${labelFor(item, "title")}` : `Play ${labelFor(item, "title")}`);
  elements.mediaFrame.classList.remove("is-playing");
  elements.siteOpen.hidden = true;
}

function renderCreativeStage(item) {
  if (item.desktopPreview && item.mobilePreview) {
    elements.card.dataset.layout = "website";
    renderWebsiteStage(item);
    elements.websitePreview.classList.add("is-static-preview");
    elements.websiteAction.hidden = true;
    return;
  }
  elements.card.dataset.layout = "creative";
  elements.mediaFrame.hidden = true;
  elements.creativeFrame.hidden = false;
  elements.websitePreview.hidden = true;
  elements.websiteAction.hidden = true;
  elements.creativeFrame.dataset.format = /300x250/i.test(item.image) ? "banner-300x250" : "standard";
  elements.creativeImage.src = item.image;
  elements.creativeImage.alt = labelFor(item, "title");
  elements.siteOpen.hidden = true;
}

function renderWebsiteStage(item) {
  elements.mediaFrame.hidden = true;
  elements.creativeFrame.hidden = true;
  elements.websitePreview.hidden = false;
  elements.websitePreview.classList.remove("is-static-preview");
  document.querySelector(".website-desktop").classList.remove("is-scroll-playing");
  document.querySelector(".website-phone").classList.remove("is-scroll-playing");
  elements.websiteBrand.textContent = labelFor(item, "title");
  elements.websiteMobileBrand.textContent = labelFor(item, "title");
  elements.websiteDomain.textContent = item.domain || labelFor(item, "title");
  elements.websitePreview.setAttribute("aria-label", copy[state.language].websitePreview);
  const desktopPreview = item.desktopPreview || "";
  const mobilePreview = item.mobilePreview || "";
  elements.websiteDesktopImage.hidden = !desktopPreview;
  elements.websiteMobileImage.hidden = !mobilePreview;
  elements.websiteDesktopMock.hidden = Boolean(desktopPreview);
  elements.websiteMobileMock.hidden = Boolean(mobilePreview);
  if (desktopPreview) elements.websiteDesktopImage.src = desktopPreview;
  if (mobilePreview) elements.websiteMobileImage.src = mobilePreview;
  requestAnimationFrame(updateWebsiteCaptureScroll);
  if (item.url) {
    elements.websiteAction.hidden = false;
    elements.websiteAction.href = item.url;
    elements.websiteAction.setAttribute("aria-label", state.language === "he" ? `פתיחת אתר ${labelFor(item, "title")} בחלון חדש` : `Open ${labelFor(item, "title")} website in a new tab`);
  } else {
    elements.websiteAction.hidden = true;
  }
  elements.siteOpen.hidden = true;
}

function updateWebsiteCaptureScroll() {
  const measure = (image, screen, topInset = 0) => {
    if (image.hidden || !image.naturalWidth || !screen.clientWidth) return;
    const renderedHeight = screen.clientWidth * image.naturalHeight / image.naturalWidth;
    const scrollDistance = Math.max(0, renderedHeight - screen.clientHeight + topInset);
    image.style.setProperty("--scroll-distance", `${scrollDistance}px`);
  };
  measure(elements.websiteDesktopImage, elements.websiteDesktopScreen);
  measure(elements.websiteMobileImage, elements.websiteMobileScreen, 12);
}

let websitePhoneFitFrame = 0;
function fitMobileWebsitePhone() {
  const phone = elements.websitePreview.querySelector(".website-phone");
  if (!phone) return;

  if (window.matchMedia("(min-width: 961px)").matches || elements.card.dataset.layout !== "website" || elements.websitePreview.hidden) {
    phone.style.removeProperty("top");
    phone.style.removeProperty("transform");
    phone.style.removeProperty("transform-origin");
    return;
  }

  phone.style.removeProperty("top");
  phone.style.removeProperty("transform");
  phone.style.removeProperty("transform-origin");

  const previewRect = elements.websitePreview.getBoundingClientRect();
  const phoneRect = phone.getBoundingClientRect();
  const titleHook = elements.title.querySelector(".title-hook");
  if (!previewRect.height || !phoneRect.height || !titleHook) return;

  const hookRect = titleHook.getBoundingClientRect();
  const underline = getComputedStyle(titleHook, "::after");
  const underlineHeight = Number.parseFloat(underline.height) || 5;
  const underlineBottom = hookRect.bottom - (Number.parseFloat(underline.bottom) || 0);
  const underlineCenter = underlineBottom - underlineHeight / 2;
  const scale = Math.max(.7, Math.min(1, (underlineCenter - phoneRect.top) / phoneRect.height));

  phone.style.top = `${phoneRect.top - previewRect.top}px`;
  phone.style.transformOrigin = state.language === "he" ? "top left" : "top right";
  phone.style.transform = `scale(${scale})`;
}

function scheduleMobileWebsitePhoneFit() {
  cancelAnimationFrame(websitePhoneFitFrame);
  websitePhoneFitFrame = requestAnimationFrame(fitMobileWebsitePhone);
}

function renderGallery() {
  const category = currentCategory();
  const previousScrollLeft = elements.gallery.scrollLeft;
  const keepPosition = elements.gallery.dataset.category === state.category;
  const items = category.items;
  elements.gallery.dataset.layout = category.galleryLayout;
  elements.gallery.dataset.category = state.category;
  elements.gallery.setAttribute("aria-label", copy[state.language].projectGallery);
  elements.galleryPrevious.setAttribute("aria-label", copy[state.language].previousProjects);
  elements.galleryNext.setAttribute("aria-label", copy[state.language].nextProjects);
  elements.galleryPager.setAttribute("aria-label", copy[state.language].galleryNavigation);
  elements.galleryPager.dataset.layout = category.galleryLayout;
  elements.gallery.replaceChildren();
  items.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-card";
    button.dataset.item = item.id;
    button.setAttribute("aria-current", String(item.id === state.selectedId));
    button.setAttribute("aria-label", state.language === "he" ? `בחירת ${labelFor(item, "title")}` : `Select ${labelFor(item, "title")}`);

    const thumb = document.createElement("span");
    thumb.className = "gallery-thumb";
    const thumbSource = item.galleryImage || item.desktopPreview || item.poster || item.image;
    if (thumbSource) {
      const image = document.createElement("img");
      image.src = thumbSource;
      image.alt = "";
      image.loading = "lazy";
      thumb.append(image);
    } else {
      thumb.classList.add("website-thumb");
      const monogram = document.createElement("span");
      monogram.className = "website-monogram";
      monogram.textContent = labelFor(item, "title");
      thumb.append(monogram);
    }
    if (item.video) {
      const playMark = document.createElement("span");
      playMark.className = "gallery-play";
      playMark.setAttribute("aria-hidden", "true");
      playMark.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
      thumb.append(playMark);
    }
    const label = document.createElement("span");
    label.className = "gallery-label";
    label.textContent = labelFor(item, "title");
    label.dir = state.language === "he" ? "rtl" : "ltr";
    button.append(thumb, label);
    button.addEventListener("click", () => selectItem(item.id, { focusTitle: true }));
    elements.gallery.append(button);
  });
  const restoredScrollLeft = keepPosition ? previousScrollLeft : 0;
  elements.gallery.scrollLeft = restoredScrollLeft;
  updateGalleryPager();
  requestAnimationFrame(() => {
    elements.gallery.scrollLeft = restoredScrollLeft;
    updateGalleryPager();
  });
}

function updateGalleryPager() {
  const firstThumbnail = elements.gallery.querySelector(".gallery-thumb");
  if (firstThumbnail) {
    const carouselRect = elements.galleryPager.getBoundingClientRect();
    const thumbnailRect = firstThumbnail.getBoundingClientRect();
    const thumbnailTop = thumbnailRect.top - carouselRect.top;
    const centerY = thumbnailTop + thumbnailRect.height / 2;
    elements.galleryPager.style.setProperty("--gallery-thumb-top", `${thumbnailTop}px`);
    elements.galleryPager.style.setProperty("--gallery-thumb-height", `${thumbnailRect.height}px`);
    elements.galleryPager.style.setProperty("--gallery-nav-center", `${centerY}px`);
  }
  const overflowing = elements.gallery.scrollWidth - elements.gallery.clientWidth > 1;
  const maxScroll = Math.max(0, elements.gallery.scrollWidth - elements.gallery.clientWidth);
  const clipsLeft = overflowing && elements.gallery.scrollLeft > 1;
  const clipsRight = overflowing && elements.gallery.scrollLeft < maxScroll - 1;
  const galleryRect = elements.gallery.getBoundingClientRect();
  const carouselRect = elements.galleryPager.getBoundingClientRect();
  elements.galleryPager.style.setProperty("--gallery-grid-edge-left", `${galleryRect.left - carouselRect.left - 2}px`);
  elements.galleryPager.style.setProperty("--gallery-grid-edge-right", `${carouselRect.right - galleryRect.right - 2}px`);
  const thumbnails = [...elements.gallery.querySelectorAll(".gallery-thumb")];
  const clipsImageLeft = thumbnails.some((thumbnail) => {
    const rect = thumbnail.getBoundingClientRect();
    return rect.left < galleryRect.left - 1 && rect.right > galleryRect.left + 1;
  });
  const clipsImageRight = thumbnails.some((thumbnail) => {
    const rect = thumbnail.getBoundingClientRect();
    return rect.right > galleryRect.right + 1 && rect.left < galleryRect.right - 1;
  });
  elements.galleryPager.classList.toggle("has-overflow", overflowing);
  elements.galleryPager.classList.toggle("has-left-overflow", clipsLeft);
  elements.galleryPager.classList.toggle("has-right-overflow", clipsRight);
  elements.galleryPager.classList.toggle("has-left-image-clip", clipsImageLeft);
  elements.galleryPager.classList.toggle("has-right-image-clip", clipsImageRight);
  elements.gallery.classList.toggle("is-overflowing", overflowing);
  elements.gallery.classList.toggle("is-centered", !overflowing);
  elements.galleryPrevious.disabled = !overflowing || elements.gallery.scrollLeft <= 1;
  elements.galleryNext.disabled = !overflowing || elements.gallery.scrollLeft >= maxScroll - 1;
}

function pageGallery(direction) {
  const distance = Math.max(160, Math.round(elements.gallery.clientWidth * 0.82));
  elements.gallery.scrollBy({ left: direction * distance, behavior: "smooth" });
}

function renderContent() {
  const item = currentItem();
  const category = currentCategory();
  clearVideo();
  elements.card.dataset.layout = category.layout;
  elements.card.setAttribute("aria-busy", "false");
  elements.panel.setAttribute("aria-labelledby", `tab-${state.category}`);
  renderProjectTitle(item);
  elements.description.textContent = state.language === "he" && item.descriptionHe ? item.descriptionHe : item.description;
  elements.title.dir = state.language === "he" ? "rtl" : "ltr";
  elements.description.dir = state.language === "he" ? "rtl" : "ltr";
  renderTools(item);
  if (category.layout === "creative") renderCreativeStage(item);
  else if (category.layout === "website") renderWebsiteStage(item);
  else renderVideoStage(item);

  const languageCopy = copy[state.language];
  const moreKey = { videos: "moreVideos", creatives: "moreCreatives", websites: "moreWebsites", tutorials: "moreTutorials" }[state.category];
  elements.galleryTitle.textContent = languageCopy[moreKey];
  elements.galleryTitle.id = "gallery-title";
  elements.galleryTitle.dir = state.language === "he" ? "rtl" : "ltr";
  renderGallery();
  document.querySelectorAll(".category-tabs [role=tab]").forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.category === state.category));
  });
  updateTabIndicator(true);
  scheduleMobileWebsitePhoneFit();
}

let activeFrameOnlyTransition = null;

function animateUpdate(update, { resizeCard = false } = {}) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (activeFrameOnlyTransition) {
    activeFrameOnlyTransition.layoutAnimation?.cancel();
    activeFrameOnlyTransition.fadeAnimations?.forEach((animation) => animation.cancel());
    activeFrameOnlyTransition.snapshot.remove();
    activeFrameOnlyTransition = null;
    elements.stage.style.visibility = "";
    elements.stage.style.opacity = "";
    elements.featuredCopy.style.opacity = "";
    elements.card.style.width = "";
    elements.card.style.height = "";
  }
  if (resizeCard && !reduceMotion) {
    const beforeCard = elements.card.getBoundingClientRect();
    const snapshot = elements.card.cloneNode(true);
    snapshot.classList.add("transition-snapshot");
    snapshot.setAttribute("aria-hidden", "true");
    snapshot.inert = true;
    snapshot.querySelector(".featured-card-frame")?.remove();
    snapshot.removeAttribute("id");
    snapshot.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    Object.assign(snapshot.style, {
      position: "fixed",
      zIndex: "40",
      top: `${beforeCard.top}px`,
      left: `${beforeCard.left}px`,
      width: `${beforeCard.width}px`,
      height: `${beforeCard.height}px`,
      margin: "0",
      borderColor: "transparent",
      background: "transparent",
      overflow: "visible",
      pointerEvents: "none",
      viewTransitionName: "none",
    });
    document.body.append(snapshot);

    update();
    const afterCard = elements.card.getBoundingClientRect();
    const easing = getComputedStyle(document.documentElement).getPropertyValue("--ease-in-out").trim();
    // Keep page flow continuous while the frame changes size. The content itself
    // remains at its final dimensions; only the card's reserved width and height move.
    elements.card.style.width = `${beforeCard.width}px`;
    elements.card.style.height = `${beforeCard.height}px`;
    elements.stage.style.opacity = "0";
    elements.featuredCopy.style.opacity = "0";
    if (afterCard.width && afterCard.height) {
      const layoutAnimation = elements.card.animate([
        { width: `${beforeCard.width}px`, height: `${beforeCard.height}px` },
        { width: `${afterCard.width}px`, height: `${afterCard.height}px` },
      ], { duration: 280, easing, fill: "both" });
      const transition = { layoutAnimation, snapshot, fadeAnimations: [] };
      activeFrameOnlyTransition = transition;
      const finish = () => {
        if (activeFrameOnlyTransition !== transition) return;
        transition.snapshot.remove();
        // Remove the finished WAAPI fill effect so the next project can measure its natural height.
        transition.layoutAnimation.cancel();
        elements.stage.style.opacity = "";
        elements.featuredCopy.style.opacity = "";
        elements.card.style.width = "";
        elements.card.style.height = "";
        activeFrameOnlyTransition = null;
      };
      const dissolve = () => {
        if (activeFrameOnlyTransition !== transition) return;
        transition.fadeAnimations = [
          elements.stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing }),
          elements.featuredCopy.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, easing }),
          transition.snapshot.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing }),
        ];
        const completion = [layoutAnimation.finished, ...transition.fadeAnimations.map((animation) => animation.finished)];
        Promise.allSettled(completion).then(finish);
      };
      // Crossfade the old and new content at the same time as the frame changes size.
      dissolve();
    } else {
      snapshot.remove();
      elements.stage.style.opacity = "";
      elements.featuredCopy.style.opacity = "";
      elements.card.style.width = "";
      elements.card.style.height = "";
    }
    return;
  }
  if (document.startViewTransition && !reduceMotion) {
    document.startViewTransition(update);
    return;
  }
  update();
}

function selectItem(id, { focusTitle = false } = {}) {
  if (state.selectedId === id) return;
  state.selectedId = id;
  animateUpdate(renderContent, { resizeCard: true });
  if (focusTitle) {
    window.setTimeout(() => {
      elements.title.tabIndex = -1;
      elements.title.focus({ preventScroll: true });
    }, 40);
  }
}

function selectCategory(category) {
  if (!categories[category] || category === state.category) return;
  state.category = category;
  state.selectedId = currentCategory().selected;
  animateUpdate(renderContent, { resizeCard: true });
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    state.language = button.dataset.language;
    applyLanguage();
  });
});

document.querySelectorAll(".category-tabs").forEach((tablist) => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectCategory(tab.dataset.category));
    tab.addEventListener("keydown", (event) => {
      let next = null;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        tabs[next].focus();
        tabs[next].click();
      }
    });
  });
});

elements.galleryPrevious.addEventListener("click", () => pageGallery(-1));
elements.galleryNext.addEventListener("click", () => pageGallery(1));
elements.gallery.addEventListener("scroll", () => requestAnimationFrame(updateGalleryPager), { passive: true });
window.addEventListener("resize", updateGalleryPager, { passive: true });
elements.websiteDesktopImage.addEventListener("load", updateWebsiteCaptureScroll);
elements.websiteMobileImage.addEventListener("load", updateWebsiteCaptureScroll);
window.addEventListener("resize", updateWebsiteCaptureScroll, { passive: true });
window.addEventListener("resize", scheduleMobileWebsitePhoneFit, { passive: true });
if ("ResizeObserver" in window) {
  const websitePhoneFitObserver = new ResizeObserver(scheduleMobileWebsitePhoneFit);
  websitePhoneFitObserver.observe(elements.websitePreview);
  websitePhoneFitObserver.observe(elements.title);
}
elements.websitePreview.addEventListener("click", (event) => {
  if (elements.websitePreview.classList.contains("is-static-preview") || !window.matchMedia("(hover: none)").matches) return;
  const device = event.target.closest(".website-desktop, .website-phone");
  if (device) device.classList.toggle("is-scroll-playing");
});

const navShell = document.querySelector(".category-nav-shell");
const categoryNav = document.querySelector(".category-nav");
let scrollTicking = false;
function syncCompactNavigation() {
  const smallViewport = window.matchMedia("(max-width: 960px)").matches;
  const shouldCompact = !smallViewport && navShell.getBoundingClientRect().top <= -30;
  categoryNav.classList.toggle("is-compact", shouldCompact);
  scrollTicking = false;
}
function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(syncCompactNavigation);
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", syncCompactNavigation, { passive: true });
window.addEventListener("resize", () => {
  updateTabIndicator();
}, { passive: true });
if ("ResizeObserver" in window) {
  const tabResizeObserver = new ResizeObserver(() => {
    updateTabIndicator();
  });
  tabResizeObserver.observe(elements.tabs);
  elements.tabs.querySelectorAll('[role="tab"]').forEach((tab) => tabResizeObserver.observe(tab));
}

const softwareRail = document.querySelector(".software-rail");
if (softwareRail) {
  const softwareMeasureCanvas = document.createElement("canvas");
  const softwareMeasureContext = softwareMeasureCanvas.getContext("2d");
  softwareRail.querySelectorAll(".software-label").forEach((label) => {
    const name = label.textContent.trim();
    if (!name.startsWith("Adobe ")) return;
    const secondLine = name.slice("Adobe ".length);
    label.dataset.secondLine = secondLine;
    label.replaceChildren(document.createTextNode("Adobe"), document.createElement("br"), document.createTextNode(secondLine));
  });
  const measureSoftwareLabel = (label) => {
    const forcedAdobeLine = label.dataset.secondLine;
    const words = label.textContent.trim().split(/\s+/).filter(Boolean);
    if (!softwareMeasureContext || !words.length) return Math.ceil(label.scrollWidth);
    const labelStyle = getComputedStyle(label);
    softwareMeasureContext.font = `${labelStyle.fontStyle} ${labelStyle.fontWeight} ${labelStyle.fontSize} ${labelStyle.fontFamily}`;
    const measure = (text) => softwareMeasureContext.measureText(text).width;
    if (forcedAdobeLine) return Math.ceil(Math.max(measure("Adobe"), measure(forcedAdobeLine)));
    if (words.length === 1) return Math.ceil(measure(words[0]));
    let balancedWidth = Infinity;
    for (let split = 1; split < words.length; split += 1) {
      const firstLine = words.slice(0, split).join(" ");
      const secondLine = words.slice(split).join(" ");
      balancedWidth = Math.min(balancedWidth, Math.max(measure(firstLine), measure(secondLine)));
    }
    return Math.ceil(balancedWidth);
  };
  const sizeSoftwareLabels = () => {
    if (!window.matchMedia("(min-width: 961px)").matches) return;
    if (document.fonts && document.fonts.status !== "loaded") return;
    const items = [...softwareRail.querySelectorAll('.software-set:not([aria-hidden="true"]) .software-item')];
    items.forEach((item) => {
      const label = item.querySelector(".software-label");
      if (!label) return;
      const labelWidth = measureSoftwareLabel(label);
      item.style.setProperty("--label-width", `${labelWidth}px`);
      item.style.setProperty("--item-expanded-width", `${56 + 14 + labelWidth}px`);
    });
    softwareRail.classList.add("is-labels-ready");
  };
  const softwareItems = [...softwareRail.querySelectorAll('.software-set:not([aria-hidden="true"]) .software-item')];
  const adjustSoftwareGaps = (item, open) => {
    if (!window.matchMedia("(min-width: 961px)").matches) return;
    item.style.removeProperty("margin-right");
    item.style.removeProperty("margin-left");
    if (!open || !softwareRail.classList.contains("is-labels-ready")) return;
    const label = item.querySelector(".software-label");
    if (!label || softwareItems.length < 3) return;
    const extraWidth = 14 + measureSoftwareLabel(label);
    const availableGapWidth = softwareRail.querySelector(".software-track").clientWidth - softwareItems.length * 56 - extraWidth;
    const adjacentGap = 12;
    const margin = (adjacentGap * (softwareItems.length - 1) - availableGapWidth) / (softwareItems.length - 2);
    if (margin < 0 && item !== softwareItems.at(-1)) item.style.setProperty("margin-right", `${margin}px`);
  };
  softwareItems.forEach((item) => {
    item.addEventListener("pointerenter", () => adjustSoftwareGaps(item, true));
    item.addEventListener("pointerleave", () => {
      if (!item.matches(":focus-visible")) adjustSoftwareGaps(item, false);
    });
    item.addEventListener("focusin", () => adjustSoftwareGaps(item, true));
    item.addEventListener("focusout", () => {
      if (!item.matches(":hover")) adjustSoftwareGaps(item, false);
    });
  });
  if (document.fonts?.ready) document.fonts.ready.then(sizeSoftwareLabels);
  else sizeSoftwareLabels();
  window.addEventListener("resize", sizeSoftwareLabels, { passive: true });

  const pauseSoftwareMarquee = () => softwareRail.classList.add("is-paused");
  const resumeSoftwareMarquee = () => softwareRail.classList.remove("is-paused");
  softwareRail.addEventListener("pointerdown", pauseSoftwareMarquee, { passive: true });
  softwareRail.addEventListener("pointerup", resumeSoftwareMarquee, { passive: true });
  softwareRail.addEventListener("pointercancel", resumeSoftwareMarquee, { passive: true });
  softwareRail.addEventListener("pointerleave", resumeSoftwareMarquee, { passive: true });
}

elements.play.addEventListener("click", async () => {
  const item = currentItem();
  if (!item.video) return;
  elements.video.src = item.video;
  elements.video.poster = item.poster;
  elements.video.hidden = false;
  elements.poster.hidden = true;
  elements.play.hidden = true;
  elements.mediaFrame.classList.add("is-playing");
  elements.video.load();
  try { await elements.video.play(); }
  catch {
    elements.video.hidden = false;
    elements.play.hidden = false;
    elements.poster.hidden = false;
    elements.mediaFrame.classList.remove("is-playing");
  }
});

elements.video.addEventListener("ended", () => {
  elements.video.pause();
  elements.video.currentTime = 0;
  elements.video.hidden = true;
  elements.poster.hidden = false;
  elements.play.hidden = false;
  elements.mediaFrame.classList.remove("is-playing");
});

if (window.portfolioContacts?.email) {
  const mailto = `mailto:${window.portfolioContacts.email}`;
  document.querySelector("#email-link").href = mailto;
  document.querySelector("#footer-contact").href = mailto;
}
if (window.portfolioContacts?.linkedin) {
  const linkedin = document.querySelector("#linkedin-link");
  linkedin.href = window.portfolioContacts.linkedin;
}
if (window.portfolioContacts?.whatsapp) {
  document.querySelector("#whatsapp-link").href = window.portfolioContacts.whatsapp;
}

renderContent();
syncCompactNavigation();

const heroTitle = document.querySelector(".hero h1");
const heroRole = document.querySelector(".hero-role");
const heroSpecialty = document.querySelector(".hero-specialty");
const heroBio = document.querySelector(".hero-bio");
let heroTypographyFrame = 0;

function fitHeroTypography() {
  const heroLabels = [heroTitle, heroRole, heroSpecialty];
  if (!heroTitle || !heroRole || !heroSpecialty || !heroBio) return;

  cancelAnimationFrame(heroTypographyFrame);
  heroTypographyFrame = requestAnimationFrame(() => {
    const titleEndPadding = Number.parseFloat(getComputedStyle(heroTitle).paddingInlineEnd) || 0;
    const targetWidth = Math.max(0, heroBio.getBoundingClientRect().width - titleEndPadding);
    if (!targetWidth) return;

    heroLabels.forEach((label) => {
      label.style.removeProperty("font-size");
      label.style.whiteSpace = "nowrap";
    });

    const getTextMetrics = (element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      const measuredWidth = range.getBoundingClientRect().width;
      const baseFontSize = Number.parseFloat(getComputedStyle(element).fontSize);
      range.detach?.();
      return { measuredWidth, baseFontSize };
    };

    const title = getTextMetrics(heroTitle);
    const role = getTextMetrics(heroRole);
    const specialty = getTextMetrics(heroSpecialty);
    if ([title, role, specialty].some(({ measuredWidth, baseFontSize }) => !measuredWidth || !baseFontSize)) return;

    const titleSize = title.baseFontSize * (targetWidth / title.measuredWidth);
    if (window.innerWidth <= 600) {
      const referenceWidth = targetWidth + (600 - window.innerWidth);
      const roleSizeAtReference = role.baseFontSize * (referenceWidth * 0.66 / role.measuredWidth);
      const specialtySizeAtReference = specialty.baseFontSize * (referenceWidth * 0.33 / specialty.measuredWidth);
      const widestFixedLabel = Math.max(referenceWidth * 0.66, referenceWidth * 0.33);
      const sharedScale = Math.min(1, targetWidth / widestFixedLabel);

      heroTitle.style.fontSize = `${titleSize}px`;
      heroRole.style.fontSize = `${roleSizeAtReference * sharedScale}px`;
      heroSpecialty.style.fontSize = `${specialtySizeAtReference * sharedScale}px`;
      return;
    }

    heroTitle.style.fontSize = `${titleSize}px`;
    heroRole.style.fontSize = `${role.baseFontSize * (targetWidth * 0.66 / role.measuredWidth)}px`;
    heroSpecialty.style.fontSize = `${specialty.baseFontSize * (targetWidth * 0.33 / specialty.measuredWidth)}px`;
  });
}

window.addEventListener("resize", fitHeroTypography, { passive: true });
if ("ResizeObserver" in window && heroBio) new ResizeObserver(fitHeroTypography).observe(heroBio);
if (heroTitle?.parentElement) new MutationObserver(fitHeroTypography).observe(heroTitle.parentElement, { childList: true, characterData: true, subtree: true });
if (document.fonts?.ready) document.fonts.ready.then(fitHeroTypography);
else fitHeroTypography();
