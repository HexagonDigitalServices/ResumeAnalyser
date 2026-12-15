export const analysisPreviewStyles = {
  section: "analysis-preview mx-auto mt-24 max-w-7xl px-5 sm:px-8 lg:px-10",
  sectionVisible: "is-visible",

  surface:
    "analysis-preview-surface relative overflow-hidden rounded-4xl border border-[#e0dcef] bg-[#17152f] px-5 py-7 text-white shadow-[0_30px_80px_rgba(35,30,77,0.18)] sm:px-8 sm:py-10 lg:px-10",
  orbOne:
    "preview-orb preview-orb-one pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[#7569e8] opacity-30 blur-3xl",
  orbTwo:
    "preview-orb preview-orb-two pointer-events-none -right-24 bottom-0 h-72 w-72 rounded-full bg-[#38c192] opacity-15 blur-3xl",
  revealCenter: "preview-reveal relative mx-auto max-w-2xl text-center",
  badge:
    "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.13em] text-[#cbc6fa]",
  title: "mt-5 text-3xl font-extrabold tracking-[-0.065em] sm:text-4xl",
  intro: "mx-auto mt-4 max-w-xl text-sm leading-6 text-[#b7b3d3]",
  grid: "relative mt-10 grid items-center gap-5 lg:grid-cols-[0.9fr_1.15fr_0.9fr]",

  healthCard:
    "preview-reveal rounded-3xl border border-white/10 bg-[#211e45]/80 p-5 backdrop-blur-sm",
  healthHeader: "flex items-center justify-between gap-3",
  healthLabel:
    "text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#aaa4d9]",
  healthSub: "mt-1 text-xs text-[#c2bddf]",
  sparklesIcon: "text-[#9e92ff]",
  healthScoreRow: "mt-6 flex items-center gap-4",
  scoreRing:
    "preview-score-ring grid h-24 w-24 shrink-0 place-items-center rounded-full",
  scoreInner: "grid h-18.5 w-18.5 place-items-center rounded-full bg-[#211e45]",
  scoreNumber: "text-2xl font-extrabold tracking-[-0.07em]",
  scoreOutOf: "-mt-1 text-[9px] font-bold text-[#aaa4d9]",
  healthTitle: "text-base font-extrabold",
  healthDesc: "mt-1 text-xs leading-5 text-[#b8b3d3]",
  healthStats: "mt-6 grid grid-cols-2 gap-2 border-t border-white/10 pt-4",
  statNumber: "text-lg font-extrabold",
  statLabel: "text-[10px] font-bold text-[#aaa4d9]",

  scanCard:
    "preview-reveal relative min-h-86.25 overflow-hidden rounded-3xl border border-[#dfdbf0] bg-[#fdfdff] p-5 text-[#332f4e] shadow-[0_20px_45px_rgba(6,4,32,0.26)] sm:p-7",
  scanLine:
    "preview-scan-line absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(117,105,232,0),rgba(117,105,232,.13),rgba(117,105,232,0))]",
  scanHeaderRow: "relative flex items-center justify-between",
  scanHeaderLabel:
    "flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#766bd0]",
  exampleFileBadge:
    "rounded-full bg-[#edfaf4] px-2 py-1 text-[9px] font-extrabold text-[#338466]",
  scanTitleBlock: "relative mt-6 border-b border-[#e8e5f0] pb-4",
  scanTitleLine: "h-2.5 w-32 rounded-full bg-[#312d52]",
  scanSubLine1: "mt-2 h-1.5 w-48 rounded-full bg-[#bdb7dc]",
  scanSubLine2: "mt-2 h-1.5 w-28 rounded-full bg-[#dedbea]",
  scanSections: "relative mt-5 space-y-4",
  scanSectionHeader: "flex items-center justify-between",
  scanSectionTitle:
    "text-[10px] font-extrabold uppercase tracking-widest text-[#6f6985]",
  scanAddImpactBadge:
    "rounded-full bg-[#fff0ed] px-2 py-0.5 text-[8px] font-extrabold text-[#be594b]",
  scanLines: "mt-2 space-y-1.5",
  scanLinePrimary: "h-1.5 rounded-full bg-[#e8e5f0]",
  scanLineSecondary: "h-1.5 rounded-full bg-[#efedf4]",
  scanLineWarning: "h-1.5 w-[66%] rounded-full bg-[#f7d9d4]",
  floatingNote:
    "preview-floating-note absolute bottom-5 right-5 rounded-xl border border-[#e3defa] bg-white px-3 py-2 shadow-[0_8px_20px_rgba(52,45,101,.14)]",
  floatingNoteText: "text-[9px] font-extrabold text-[#675bd5]",

  roleCard:
    "preview-reveal rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-sm",
  roleHeader: "flex items-center gap-2",
  targetIcon: "text-[#9e92ff]",
  roleTitle: "text-xs font-extrabold",
  roleSubtitle: "mt-0.5 text-[10px] text-[#b8b3d3]",
  roleMatchBox: "mt-5 rounded-2xl border border-white/10 bg-[#17152f]/50 p-3.5",
  roleMatchHeader: "flex items-end justify-between gap-3",
  roleMatchTitle: "text-sm font-extrabold",
  roleMatchSubtitle: "mt-1 text-[10px] font-bold text-[#aaa4d9]",
  roleMatchPercent: "text-2xl font-extrabold tracking-[-0.06em] text-[#9d92fb]",
  confidenceTrack: "mt-3 h-2 overflow-hidden rounded-full bg-white/10",
  confidenceBar:
    "preview-confidence h-full rounded-full bg-[linear-gradient(90deg,#8175f1,#77dfaa)]",
  scanStepsList: "mt-5 space-y-3",
  scanStepRow: "flex items-center gap-3",
  scanStepIconBase: "grid h-7 w-7 place-items-center rounded-lg",
  scanStepIconComplete: "bg-[#2d795d]/30 text-[#7ee0a6]",
  scanStepIconWarning: "bg-[#8d5d1c]/30 text-[#ffd17b]",
  scanStepIconDefault: "bg-[#6e62d6]/30 text-[#c7c1ff]",
  scanStepTitle: "text-[11px] font-extrabold text-white",
  scanStepStatus: "mt-0.5 text-[10px] text-[#b8b3d3]",

  bottomCallout:
    "preview-reveal relative mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/6 px-4 py-3.5 sm:flex-row",
  bottomText: "text-center text-xs font-semibold leading-5 text-[#c5c1df]",
  bottomLink:
    "inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs font-extrabold text-[#393356] transition-transform hover:-translate-y-0.5",

  previewDelay0: { "--preview-delay": "0ms" },
  previewDelay140: { "--preview-delay": "140ms" },
  previewDelay260: { "--preview-delay": "260ms" },
  previewDelay380: { "--preview-delay": "380ms" },
  previewDelay520: { "--preview-delay": "520ms" },
  scoreRingStyle: { "--score": "74%" },
  scanLineWidth: (width) => ({ width: `${width}%` }),
};

export const brandStyles = {
  root: "group inline-flex items-center gap-2.5",
  iconBase: "grid h-11 w-11 shrink-0 place-items-center",
  iconImage: "h-full w-full object-contain",
  iconHover: "transition-transform group-hover:-rotate-6",
  textBase: "text-xl font-extrabold tracking-[-0.06em]",

  header: {
    text: "text-[#181733]",
    dot: "text-[#7162f6]",
  },
  footer: {
    text: "text-white",
    dot: "text-[#9d93f8]",
  },
};

export const footerStyles = {
  footer: "mt-24 border-t border-[#e9e6f1] bg-[#201d46] text-white",
  innerContainer: "mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:px-10",

  ctaCard:
    "footer-cta relative overflow-hidden rounded-[20px] border border-white/10 bg-[linear-gradient(120deg,#302b67,#242052)] p-5 sm:rounded-[25px] sm:p-8",
  ctaGlow:
    "footer-glow pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#8a7df5] opacity-30 blur-3xl",
  ctaContent:
    "relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center",

  ctaEyebrow:
    "inline-flex max-w-full flex-wrap items-center gap-2 text-[10px] font-extrabold uppercase leading-5 tracking-[0.1em] text-[#c9c3fb] sm:text-[11px] sm:leading-normal sm:tracking-[0.14em]",
  ctaTitle: "mt-3 max-w-lg text-xl font-extrabold tracking-[-0.055em] sm:text-2xl",
  ctaButton:
    "inline-flex shrink-0 self-start items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-[#373052] transition-transform hover:-translate-y-0.5 sm:self-auto",

  midSection:
    "mt-12 flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-start md:justify-between",
  brandDescription: "mt-4 max-w-xs text-xs leading-5 text-[#aaa5cc]",

  navLinks: "flex flex-wrap gap-x-7 gap-y-3 text-xs font-bold text-[#c1bddc]",
  navLink: "transition-colors hover:text-white",

  bottomBar:
    "flex flex-col gap-3 pt-6 text-[11px] font-medium text-[#8e89b3] sm:flex-row sm:items-center sm:justify-between",
};

export const navbarStyles = {
  header:
    "relative z-30 mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-5 sm:px-8 lg:px-10",

  desktopNav:
    "hidden items-center gap-8 text-sm font-semibold text-[#5c5b74] md:flex",
  navButton: "transition-colors hover:text-[#5b4ee6]",

  desktopCta: "hidden items-center gap-5 md:flex",
  ctaButton:
    "rounded-xl bg-[#1d1b4b] px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_18px_rgba(29,27,75,0.16)] transition-transform hover:-translate-y-0.5",

  menuToggle:
    "grid h-10 w-10 place-items-center rounded-xl border border-[#e5e3f3] text-[#24233e] md:hidden",

  mobileMenu:
    "absolute right-4 top-18 w-56 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#e6e4f1] bg-white p-2 shadow-xl md:hidden",
  mobileMenuItem:
    "block w-full rounded-xl px-3 py-3 text-left text-sm font-semibold text-[#5c5b74] hover:bg-[#f5f3ff]",
};

export const scoreGuideStyles = {
  section: "score-story mx-auto mt-24 max-w-7xl px-4 sm:px-8 lg:px-10",
  introWrap: "mx-auto max-w-3xl text-center",
  badge:
    "inline-flex items-center gap-2 rounded-full border border-[#e3defc] bg-[#f7f5ff] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#675bd5]",
  title:
    "mt-5 text-balance text-3xl font-extrabold leading-[1.08] tracking-[-0.065em] text-[#25213f] sm:text-5xl",
  titleAccent: "text-[#695ce5]",
  subtitle:
    "mx-auto mt-4 max-w-xl text-sm leading-6 text-[#716d83] sm:text-base",

  bodyGrid:
    "mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-14",

  consoleWrap: "score-console-wrap lg:sticky lg:top-7",
  console:
    "score-console relative overflow-hidden rounded-[24px] border border-[#312d69] p-4 text-white shadow-[0_28px_70px_rgba(35,30,80,0.24)] sm:rounded-[30px] sm:p-7",
  consoleGrid: "score-console-grid pointer-events-none absolute inset-0",
  consoleGlow:
    "score-console-glow pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full bg-[#8a7df5] blur-3xl",
  consoleGlowAlt:
    "score-console-glow score-console-glow-alt pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#62d5ad] blur-3xl",

  consoleHeader:
    "relative flex flex-wrap items-center justify-between gap-3 [&>div]:min-w-0 sm:gap-4",
  consoleEyebrow:
    "text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#bab3ec]",
  consoleFilename: "mt-1 truncate text-xs font-semibold text-[#e2dfff]",
  consoleStatusBadge:
    "inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-2.5 py-1.5 text-[10px] font-bold text-[#d9d5fa]",
  consoleStatusDot: "score-status-dot h-1.5 w-1.5 rounded-full bg-[#79e5ac]",

  consoleData: "score-console-data relative",
  dialRow: "mt-7 flex justify-center",
  dial: "score-dial grid h-48 w-48 place-items-center rounded-full sm:h-52 sm:w-52",
  dialCore:
    "score-dial-core grid h-[154px] w-[154px] place-items-center rounded-full text-center sm:h-[170px] sm:w-[170px]",
  dialScore:
    "text-5xl font-extrabold leading-none tracking-[-0.09em] text-white sm:text-6xl",
  dialScoreSub:
    "mt-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#aaa4dc]",
  dialPin: "score-dial-pin",
  dialLabelWrap: "mt-6 text-center",
  dialLabel:
    "text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#aaa4dc]",
  dialTitle: "mt-2 text-xl font-extrabold tracking-[-0.05em] text-white",
  dialDescription: "mx-auto mt-3 max-w-sm text-xs leading-5 text-[#c5c0e6]",

  metricsRow: "mt-6 grid grid-cols-3 gap-2 border-y border-white/10 py-4",
  metricCell: "min-w-0 text-center",
  metricValue: "text-lg font-extrabold tracking-[-0.05em] text-white",
  metricSuffix: "text-xs text-[#aaa4dc]",
  metricLabel: "mt-1 text-[9px] font-bold leading-3 text-[#aaa4dc]",

  nextMoveCard:
    "mt-5 rounded-2xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm",
  nextMoveRow: "flex items-start gap-3",
  nextMoveIcon:
    "grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#8175ef] text-white shadow-[0_7px_18px_rgba(129,117,239,.32)]",
  nextMoveEyebrow:
    "text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#c6c0fa]",
  nextMoveText: "mt-1 text-xs font-bold leading-5 text-white",

  scrollHint:
    "relative mt-5 flex items-center gap-2 text-[10px] font-semibold text-[#bbb6dc]",
  scrollHintIcon: "text-[#91e5b5]",

  storyCol: "relative pb-1",
  storyHeader:
    "mb-6 flex flex-col items-start justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end sm:gap-5",
  storyEyebrow:
    "text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#786bd7]",
  storyTitle:
    "mt-2 text-2xl font-extrabold tracking-[-0.055em] text-[#2c2846] sm:text-3xl",
  storyBadge:
    "hidden shrink-0 rounded-full bg-[#ece9ff] px-3 py-1.5 text-[10px] font-extrabold text-[#6659d5] sm:block",

  timeline: "score-timeline relative space-y-5 pl-6 sm:space-y-7 sm:pl-9",
  timelineLine:
    "score-timeline-line pointer-events-none absolute bottom-8 left-[11px] top-8 w-px bg-[#ded9ee] sm:left-[15px]",
  timelineProgress:
    "score-timeline-progress pointer-events-none absolute left-[11px] top-8 w-px bg-[linear-gradient(#796bea,#6cd8a7)] sm:left-[15px]",

  card: "score-story-card relative",
  cardActive: "is-active",
  node: "score-timeline-node absolute -left-6 top-7 grid h-5.5 w-[22px] place-items-center rounded-full border-4 border-[#fcfbff] sm:-left-9",
  nodeActive: "is-active",

  stepButton:
    "group w-full rounded-[22px] border border-[#e5e1f0] bg-white p-4 text-left shadow-[0_12px_32px_rgba(47,41,91,0.06)] transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-0.5 hover:border-[#cfc8f6] sm:rounded-[25px] sm:p-6",
  stepHeader:
    "flex flex-col items-start justify-between gap-3 sm:flex-row sm:gap-5",
  stepHeaderLeft: "flex min-w-0 items-center gap-3",
  stepIcon:
    "grid h-10 w-10 place-items-center rounded-xl transition-colors duration-500",
  stepIconActive:
    "bg-[#7164e9] text-white shadow-[0_8px_18px_rgba(113,100,233,.24)]",
  stepIconInactive: "bg-[#f0eeff] text-[#7569d9]",
  stepEyebrow:
    "text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#7d72d5]",
  stepNumber: "mt-1 text-xs font-bold text-[#858096]",
  stepTag:
    "max-w-full self-start rounded-full px-2.5 py-1 text-left text-[10px] font-extrabold transition-colors duration-500 sm:self-auto",
  stepTagActive: "bg-[#edfaf4] text-[#398365]",
  stepTagInactive: "bg-[#f6f4fb] text-[#8a859a]",
  stepTitle:
    "mt-5 max-w-lg text-lg font-extrabold leading-[1.15] tracking-[-0.055em] text-[#302b4d] sm:mt-6 sm:text-2xl",
  stepCopy: "mt-3 max-w-xl text-sm leading-6 text-[#777287]",
  stepFooter:
    "mt-5 flex flex-wrap items-center gap-3 border-t border-[#eeebf5] pt-4",
  stepExplore:
    "inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#6558d5]",
  stepInFocus:
    "inline-flex items-center gap-1.5 text-[10px] font-bold text-[#398365]",

  featuresGrid: "mt-7 grid gap-3 sm:grid-cols-3",
  featureCard: "rounded-2xl border border-[#e8e4f1] bg-[#f9f8fd] p-4",
  featureTitle: "text-xs font-extrabold text-[#4b456d]",
  featureCopy: "mt-1.5 text-[11px] leading-5 text-[#7b768d]",

  // Inline style helpers
  scoreAngleStyle: (score) => ({ "--score-angle": `${score * 3.6}deg` }),
  timelineProgressStyle: (progress) => ({
    "--timeline-progress": `${progress}%`,
  }),
};

export const scoreRingStyles = {
  wrap: "relative grid h-32 w-32 shrink-0 place-items-center",
  svg: "absolute inset-0 -rotate-90",
  circle: "score-ring",
  textWrap: "relative text-center",
  scoreText: "text-3xl font-extrabold tracking-[-0.07em]",
  scoreSub: "-mt-1 block text-[10px] font-bold text-[#c5c0e6]",

  ringOffsetStyle: (offset) => ({ "--ring-offset": offset }),
};

export const analysisReportStyles = {
  // Dynamic tone maps
  severity: {
    High: "border-[#ffd7d2] bg-[#fff6f4] text-[#c55245]",
    Medium: "border-[#ffe7b0] bg-[#fffaf0] text-[#a66a09]",
    Low: "border-[#d6e7ff] bg-[#f5f9ff] text-[#4375a9]",
  },
  priority: {
    "Do first": "bg-[#eeeaff] text-[#6153d7]",
    "High impact": "bg-[#fff0ed] text-[#c75a4b]",
    Important: "bg-[#fff6df] text-[#a66a09]",
    Strong: "bg-[#ecf9f1] text-[#378062]",
    Done: "bg-[#ecf9f1] text-[#378062]",
  },

  // Root
  section: "report-enter mx-auto mt-14 max-w-6xl scroll-mt-5",
  headerRow:
    "mb-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-4",
  headerEyebrow:
    "text-xs font-extrabold uppercase tracking-[0.14em] text-[#7469d2]",
  headerTitle:
    "mt-1 max-w-[18rem] text-2xl font-extrabold tracking-[-0.06em] text-[#23213e] sm:max-w-none sm:text-3xl",
  roleBadge:
    "inline-flex max-w-full self-start items-center gap-1.5 break-words whitespace-normal rounded-full border border-[#e4e0f6] bg-white px-3 py-1.5 text-xs font-bold text-[#706b83]",
  roleBadgeIcon: "text-[#7164e6]",

  // Top row
  topGrid: "grid gap-5 lg:grid-cols-[0.86fr_1.14fr]",

  healthCard: "rounded-[22px] bg-[#24204f] p-5 text-white sm:rounded-[25px] sm:p-7",
  healthHeader: "flex items-center gap-2 text-sm font-bold text-[#cbc7f2]",
  healthBody: "mt-6 flex flex-col gap-4 sm:flex-row sm:items-center",
  healthContent: "min-w-0 w-full sm:flex-1",
  healthTitle: "text-lg font-extrabold",
  healthDesc:
    "mt-1 whitespace-pre-wrap break-words text-sm leading-5 text-[#bdb9dd]",
  healthBadge:
    "mt-3 inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#d2cef2]",
  healthBadgeIcon: "text-[#85e5ad]",
  statsRow: "mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-5",
  statValue: "text-xl font-extrabold",
  statLabel: "mt-0.5 text-[10px] font-bold capitalize text-[#aaa6ce]",

  // Score breakdown
  breakdownCard:
    "rounded-[22px] border border-[#e6e3f0] bg-white p-5 sm:rounded-[25px] sm:p-7",
  breakdownHeader: "flex items-center justify-between gap-4 [&>div]:min-w-0",
  breakdownTitle: "text-sm font-extrabold text-[#302d4e]",
  breakdownSub: "mt-1 break-words text-xs text-[#88849a]",
  breakdownIcon: "text-[#7568e8]",
  metricsGrid: "mt-6 grid gap-4 sm:grid-cols-2",
  metricCard: "metric-card",
  metricHeader: "mb-2 flex items-center justify-between",
  metricLabel: "text-xs font-extrabold text-[#4b4863]",
  metricValue: "text-xs font-extrabold",
  metricTrack: "h-2.5 overflow-hidden rounded-full bg-[#eeecf5]",
  metricFill: "metric-fill h-full rounded-full",
  metricNote: "mt-1.5 text-[11px] font-semibold text-[#918da1]",

  // Middle row
  midGrid: "mt-5 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]",

  roleCard:
    "overflow-hidden rounded-[22px] border border-[#dedaf4] bg-white p-5 sm:rounded-[25px] sm:p-7",
  roleHeader: "flex flex-wrap items-start justify-between gap-3 sm:gap-4",
  mutedSub: "mt-1 text-xs text-[#88849a]",
  roleAutoBadge:
    "max-w-full rounded-full bg-[#eeebff] px-2.5 py-1 text-[10px] font-extrabold text-[#6256d5]",
  roleMatchRow:
    "mt-6 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end sm:gap-4",
  roleName:
    "break-words text-xl font-extrabold tracking-[-0.04em] text-[#33304f]",
  roleHint: "mt-1 text-xs font-semibold text-[#817c96]",
  roleConfidence: "text-2xl font-extrabold tracking-[-0.06em] text-[#6b5de0]",
  roleTrack: "mt-3 h-2.5 overflow-hidden rounded-full bg-[#efedf7]",
  roleFill: "metric-fill h-full rounded-full bg-[#7567e9]",
  evidenceRow: "mt-5 flex flex-wrap gap-2",
  evidenceChip:
    "rounded-lg border border-[#e7e3f5] bg-[#faf9ff] px-2.5 py-1.5 text-[11px] font-bold text-[#665f80]",
  roleFallback:
    "mt-6 rounded-xl bg-[#fff9ed] p-4 text-xs leading-5 text-[#89651a]",

  careerCard: "rounded-[22px] bg-[#f4f2ff] p-5 sm:rounded-[25px] sm:p-7",
  careerHeader: "flex items-center gap-2",
  careerIcon: "text-[#6e61dc]",
  careerTitle: "text-sm font-extrabold text-[#302d4e]",
  careerSub: "mt-0.5 text-xs text-[#88849a]",
  altList: "mt-5 space-y-3",
  altHeader: "mb-1.5 flex items-center justify-between gap-3 text-[11px] font-bold",
  altName: "min-w-0 break-words text-[#56516f]",
  altHint: "text-[#827d9a]",
  altTrack: "h-1.5 overflow-hidden rounded-full bg-white",
  altFill: "metric-fill h-full rounded-full bg-[#b8b0f2]",
  altEmpty: "text-xs leading-5 text-[#77718e]",

  // Bottom row
  bottomGrid: "mt-5 grid gap-5 lg:grid-cols-2",
  issuesCard:
    "rounded-[22px] border border-[#e6e3f0] bg-white p-5 sm:rounded-[25px] sm:p-7",
  issuesHeader: "flex items-center gap-2",
  issuesIcon: "text-[#d76c5c]",
  cardTitle: "text-base font-extrabold text-[#312f4c]",
  cardSub: "mt-0.5 text-xs text-[#88849a]",
  issuesList: "mt-5 space-y-3",
  issueCardBase: "rounded-xl border p-3.5",
  issueHeader: "flex flex-wrap items-center justify-between gap-2 sm:gap-3",
  issueArea: "text-[9px] font-extrabold uppercase tracking-widest opacity-75",
  issueSeverity:
    "shrink-0 self-start rounded-full bg-white/70 px-2 py-0.5 text-[10px] font-extrabold",
  issueTitle: "mt-2 text-xs font-extrabold",
  issueDetail: "mt-1.5 text-xs leading-5 text-[#666174]",

  recCard:
    "rounded-[22px] border border-[#e6e3f0] bg-white p-5 sm:rounded-[25px] sm:p-7",
  recHeader: "flex items-center gap-2",
  recIcon: "text-[#7365e9]",
  recList: "mt-5 space-y-4",
  recItem: "flex min-w-0 gap-3 [&>div]:min-w-0",
  recIconWrap:
    "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f0edff] text-[#685add]",
  recPriorityBase:
    "inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold",
  recTitle: "mt-1.5 break-words text-xs font-extrabold text-[#45415d]",
  recDesc: "mt-1 break-words text-xs leading-5 text-[#777389]",

  // Hidden keyword blocks
  hiddenBlock: "hidden",
  keywordsCard: "rounded-2xl border border-[#dceee4] bg-[#f6fcf8] p-5",
  keywordsHeader: "flex items-center gap-2",
  keywordsIcon: "text-[#3b936c]",
  keywordsTitle: "text-sm font-extrabold text-[#306a52]",
  keywordsList: "mt-4 flex flex-wrap gap-2",
  keywordChip:
    "rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#397759] shadow-sm",
  keywordsEmpty: "text-xs text-[#5f7d6d]",
  missingCard: "rounded-2xl border border-[#f0e4c9] bg-[#fffcf5] p-5",
  missingIcon: "text-[#aa790e]",
  missingTitle: "text-sm font-extrabold text-[#8a640f]",
  missingChip:
    "rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#8a681c] shadow-sm",

  // Inline style helpers
  metricDelayStyle: (index) => ({ "--metric-delay": `${index * 110}ms` }),
  metricColorStyle: (color) => ({ color }),
  metricFillStyle: (width, color) => ({
    "--metric-width": `${width}%`,
    backgroundColor: color,
  }),
  metricWidthStyle: (width) => ({ "--metric-width": `${width}%` }),
};

export const bannerStyles = {
  main: "overflow-hidden pb-20 pt-5 sm:pb-24",
  section: "relative mx-auto max-w-7xl px-4 sm:px-8 lg:px-10",

  orbOne:
    "hero-orb pointer-events-none absolute left-[3%] top-2 h-56 w-56 rounded-full bg-[#e9e5ff] blur-3xl",
  orbTwo:
    "hero-orb hero-orb-alt pointer-events-none absolute right-[2%] top-24 h-72 w-72 rounded-full bg-[#e8f8f2] blur-3xl",

  heroWrap: "relative mx-auto max-w-3xl text-center",
  heroBadge:
    "hero-badge mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#e5e1ff] bg-[#f7f5ff] px-3 py-1.5 text-xs font-extrabold text-[#6254d9]",
  heroTitle:
    "text-balance text-[2.65rem] font-extrabold leading-[1.06] tracking-[-0.065em] text-[#181733] sm:text-6xl",
  heroTitleAccent: "text-[#6b5ce7]",
  heroSubtitle:
    "mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-[#66657d] sm:text-lg",

  legacySection: "hidden",
  legacyCard: "rounded-[26px] bg-[#f3f1fb] px-6 py-10 sm:px-10 sm:py-12",
  legacyEyebrow:
    "text-center text-xs font-extrabold uppercase tracking-[0.15em] text-[#7469d2]",
  legacyTitle:
    "mx-auto mt-3 max-w-md text-center text-3xl font-extrabold tracking-[-0.055em] text-[#24223e]",
  legacyGrid: "mt-9 grid gap-5 md:grid-cols-3",
  legacyStepCard: "rounded-2xl bg-white p-5",
  legacyStepNumber: "text-xs font-extrabold text-[#7a6de0]",
  legacyStepTitle: "mt-5 text-base font-extrabold text-[#302d4c]",
  legacyStepCopy: "mt-1.5 text-sm leading-5 text-[#77748a]",
};

export const resumeAnalyzerFormStyles = {
  // Shell
  shell:
    "analysis-shell relative mx-auto mt-11 max-w-6xl overflow-hidden rounded-[22px] border border-white bg-white shadow-[0_28px_80px_rgba(44,39,93,0.13)] sm:rounded-[28px]",
  grid: "grid lg:grid-cols-[1.05fr_0.95fr]",
  mainCol: "p-5 sm:p-9",

  // Header
  headerRow: "mb-7 flex flex-wrap items-start justify-between gap-4",
  eyebrow: "text-xs font-extrabold uppercase tracking-[0.14em] text-[#807d9b]",
  title: "mt-1 text-xl font-extrabold tracking-[-0.04em] text-[#202039]",
  privacyBadge:
    "inline-flex items-center gap-1.5 rounded-full bg-[#edfaf4] px-2.5 py-1 text-[11px] font-bold text-[#338466]",

  // Hidden input
  hiddenInput: "hidden",

  // Uploaded file card
  fileCard:
    "flex items-center gap-2.5 rounded-2xl border border-[#dcd8f0] bg-[#fbfaff] p-3 sm:gap-3 sm:p-4",
  fileIconWrap:
    "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eeeaff] text-[#6758df]",
  fileTextWrap: "min-w-0 flex-1 text-left",
  fileName: "truncate text-sm font-extrabold text-[#34314f]",
  fileStatus: "mt-0.5 text-xs text-[#51856c]",
  removeButton:
    "rounded-lg p-2 text-[#8c89a0] hover:bg-[#eeeaff] hover:text-[#514985]",

  // Upload dropzone
  uploadButton:
    "group flex w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#c6c0e8] bg-[#fbfaff] px-5 py-8 text-center transition-all hover:border-[#7667ec] hover:bg-[#f7f5ff] disabled:cursor-wait sm:py-9",
  uploadIconWrap:
    "grid h-12 w-12 place-items-center rounded-2xl bg-[#ebe8ff] text-[#6b5ce7] transition-transform group-hover:-translate-y-1",
  uploadLabel: "mt-4 text-sm font-extrabold text-[#33314e]",
  uploadBrowseAccent: "text-[#695ae4]",
  uploadHint: "mt-1.5 text-xs font-medium text-[#89869f]",
  spinIcon: "animate-spin",

  // Upload error
  uploadError:
    "mt-3 flex items-start gap-2 rounded-xl bg-[#fff4f2] p-3 text-xs font-semibold leading-5 text-[#b44d41]",
  uploadErrorIcon: "mt-0.5 shrink-0",

  // Detected role block
  roleSection: "mt-6",
  roleLabelRow: "mb-2 flex items-center justify-between gap-3",
  fieldLabel:
    "block text-xs font-extrabold uppercase tracking-[0.12em] text-[#807d9b]",
  automaticTag: "text-[10px] font-bold text-[#7770c9]",
  roleCard:
    "rounded-2xl border border-[#dedaf4] bg-[linear-gradient(110deg,#fbfaff,#f5f3ff)] p-3 sm:p-3.5",
  roleRow: "flex flex-wrap items-center gap-3",
  roleIconWrap:
    "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e9e5ff] text-[#6758df]",
  roleTextWrap: "min-w-0 flex-1 basis-36 sm:basis-auto",
  roleName: "truncate text-sm font-extrabold text-[#373353]",
  roleSub: "mt-0.5 break-words text-[11px] font-semibold text-[#7d7895]",
  autoMatchedBadge:
    "max-w-full rounded-lg bg-white px-2.5 py-2 text-[11px] font-extrabold text-[#6255d5] shadow-sm",
  evidenceRow: "mt-3 flex flex-wrap gap-1.5",
  evidenceChip:
    "rounded-md bg-white px-2 py-1 text-[10px] font-bold text-[#716c8b] shadow-sm",

  // Job description
  jobSection: "mt-5",
  jobLabel:
    "mb-2 block text-xs font-extrabold uppercase tracking-[0.12em] text-[#807d9b]",
  jobLabelOptional: "normal-case tracking-normal text-[#a29eb0]",
  jobTextarea:
    "min-h-24 w-full resize-y rounded-xl border border-[#e3e0ee] bg-[#fdfdff] p-3 text-xs leading-5 text-[#4c4966] outline-none placeholder:text-[#aaa6bb] focus:border-[#786ae8] focus:ring-4 focus:ring-[#ebe8ff]",

  // Analyse button
  analyseButton:
    "mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#6b5ce7] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_20px_rgba(107,92,231,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#5d4fda] disabled:cursor-not-allowed disabled:bg-[#c9c4eb] disabled:shadow-none",

  // Right aside
  aside: "relative overflow-hidden bg-[#23204c] p-5 text-white sm:p-9",
  asideOrb:
    "absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#887bf4] opacity-20 blur-2xl",
  asideContent: "relative",
  asideHeader: "flex items-center gap-2 text-sm font-bold text-[#c8c4f5]",
  asideTitle: "mt-5 max-w-sm text-2xl font-extrabold tracking-[-0.055em]",
  asideDesc: "mt-3 max-w-sm text-sm leading-6 text-[#bbb7dc]",

  // Checklist
  checklist: "relative mt-8 space-y-3",
  checklistItem:
    "flex gap-3 rounded-xl border border-white/10 bg-white/6 p-3.5",
  checklistNumber:
    "grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#6b5ce7] text-[11px] font-extrabold",
  checklistTitle: "text-xs font-extrabold text-white",
  checklistDesc: "mt-1 text-[11px] leading-4 text-[#b7b4d6]",

  // Footer note
  footerNote:
    "relative mt-8 flex items-center gap-2 text-xs font-bold text-[#bcb8dc]",
  footerIcon: "text-[#7ee0a6]",
};
