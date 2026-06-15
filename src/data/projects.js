const projectImages = {
  p1: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
  p2: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  p3: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  p4: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
  p5: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
  p6: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
};

export const projects = {
  en: [
    {
      id: "p1",
      title: "ShopFlow Dashboard",
      short: "A clean commerce dashboard for tracking orders, revenue, and customers.",
      description:
        "ShopFlow Dashboard is a fictional admin experience built for a growing online store. It brings sales metrics, recent orders, customer activity, and inventory alerts into one responsive interface that stays easy to scan on desktop, tablet, and mobile.",
      tech: ["React", "Vite", "CSS"],
      image: projectImages.p1,
      live: "https://example.com/shopflow",
      repo: "https://github.com/username/shopflow-dashboard",
    },
    {
      id: "p2",
      title: "Insight Analytics",
      short: "A data reporting panel with charts, filters, and export-ready summaries.",
      description:
        "Insight Analytics is a mock reporting product for teams that need quick operational visibility. The layout focuses on compact cards, readable numbers, and responsive chart sections that adapt without breaking the page rhythm.",
      tech: ["React", "Charts", "REST API"],
      image: projectImages.p2,
      live: "https://example.com/insight-analytics",
      repo: "https://github.com/username/insight-analytics",
    },
    {
      id: "p3",
      title: "Finance Pulse",
      short: "A personal finance tracker for budgets, expenses, and monthly goals.",
      description:
        "Finance Pulse is a fictional budgeting app that turns account activity into clear spending categories and goal progress. It uses concise visuals and lightweight interactions so users can understand their finances quickly.",
      tech: ["React", "Node.js", "PostgreSQL"],
      image: projectImages.p3,
      live: "https://example.com/finance-pulse",
      repo: "https://github.com/username/finance-pulse",
    },
    {
      id: "p4",
      title: "LearnHub Platform",
      short: "An online learning interface for courses, lessons, and progress tracking.",
      description:
        "LearnHub Platform is a sample education product with course browsing, lesson previews, and progress states. The project emphasizes clear hierarchy, accessible cards, and a smooth experience across screen sizes.",
      tech: ["React Router", "CSS Modules", "Firebase"],
      image: projectImages.p4,
      live: "https://example.com/learnhub",
      repo: "https://github.com/username/learnhub-platform",
    },
    {
      id: "p5",
      title: "DeployMate Console",
      short: "A deployment console for releases, environments, and build status.",
      description:
        "DeployMate Console is a fictional DevOps interface for monitoring builds, managing environments, and reviewing deployment history. It is designed like a real production tool with practical spacing, visible status information, and links for source and live previews.",
      tech: ["Docker", "Nginx", "CI/CD"],
      image: projectImages.p5,
      live: "https://example.com/deploymate",
      repo: "https://github.com/username/deploymate-console",
    },
    {
      id: "p6",
      title: "Workspace CRM",
      short: "A lightweight CRM for leads, tasks, client notes, and team follow-ups.",
      description:
        "Workspace CRM is a mock customer relationship tool for small teams. It organizes leads, notes, and next actions in a calm interface built for daily use and reliable responsive behavior.",
      tech: ["React", "Express", "MongoDB"],
      image: projectImages.p6,
      live: "https://example.com/workspace-crm",
      repo: "https://github.com/username/workspace-crm",
    },
  ],

  ar: [
    {
      id: "p1",
      title: "لوحة ShopFlow",
      short: "لوحة تجارة إلكترونية لمتابعة الطلبات والإيرادات والعملاء.",
      description:
        "لوحة ShopFlow هي تجربة إدارة وهمية لمتجر إلكتروني متنام. تجمع مؤشرات المبيعات والطلبات الأخيرة ونشاط العملاء وتنبيهات المخزون داخل واجهة متجاوبة وواضحة على سطح المكتب والجوال.",
      tech: ["React", "Vite", "CSS"],
      image: projectImages.p1,
      live: "https://example.com/shopflow",
      repo: "https://github.com/username/shopflow-dashboard",
    },
    {
      id: "p2",
      title: "منصة Insight Analytics",
      short: "لوحة تقارير للرسوم البيانية والفلاتر والملخصات الجاهزة.",
      description:
        "Insight Analytics هو منتج تقارير وهمي للفرق التي تحتاج إلى رؤية تشغيلية سريعة. يركز التصميم على بطاقات مختصرة وأرقام مقروءة وأقسام رسوم بيانية تتكيف بسلاسة مع كل الشاشات.",
      tech: ["React", "Charts", "REST API"],
      image: projectImages.p2,
      live: "https://example.com/insight-analytics",
      repo: "https://github.com/username/insight-analytics",
    },
    {
      id: "p3",
      title: "تطبيق Finance Pulse",
      short: "متتبع مالي للميزانيات والمصاريف والأهداف الشهرية.",
      description:
        "Finance Pulse هو تطبيق ميزانية وهمي يحول نشاط الحسابات إلى تصنيفات إنفاق واضحة وتقدم للأهداف. يعتمد على عرض بصري مختصر وتفاعلات خفيفة تجعل فهم المال أسرع وأسهل.",
      tech: ["React", "Node.js", "PostgreSQL"],
      image: projectImages.p3,
      live: "https://example.com/finance-pulse",
      repo: "https://github.com/username/finance-pulse",
    },
    {
      id: "p4",
      title: "منصة LearnHub",
      short: "واجهة تعلم إلكتروني للدورات والدروس وتتبع التقدم.",
      description:
        "LearnHub هي منصة تعليمية تجريبية تحتوي على استعراض للدورات ومعاينات للدروس وحالات تقدم واضحة. يركز المشروع على ترتيب المحتوى وسهولة القراءة والتجاوب الكامل.",
      tech: ["React Router", "CSS Modules", "Firebase"],
      image: projectImages.p4,
      live: "https://example.com/learnhub",
      repo: "https://github.com/username/learnhub-platform",
    },
    {
      id: "p5",
      title: "لوحة DeployMate",
      short: "لوحة نشر لمتابعة الإصدارات والبيئات وحالة البناء.",
      description:
        "DeployMate هي واجهة DevOps وهمية لمراقبة عمليات البناء وإدارة البيئات ومراجعة سجل النشر. صممت كأداة إنتاجية حقيقية بمسافات عملية وحالات واضحة وروابط للكود والمعاينة.",
      tech: ["Docker", "Nginx", "CI/CD"],
      image: projectImages.p5,
      live: "https://example.com/deploymate",
      repo: "https://github.com/username/deploymate-console",
    },
    {
      id: "p6",
      title: "نظام Workspace CRM",
      short: "CRM خفيف للعملاء والمهام والملاحظات والمتابعات.",
      description:
        "Workspace CRM هو نظام علاقات عملاء وهمي للفرق الصغيرة. ينظم العملاء المحتملين والملاحظات والخطوات التالية داخل واجهة هادئة ومناسبة للاستخدام اليومي.",
      tech: ["React", "Express", "MongoDB"],
      image: projectImages.p6,
      live: "https://example.com/workspace-crm",
      repo: "https://github.com/username/workspace-crm",
    },
  ],
};
