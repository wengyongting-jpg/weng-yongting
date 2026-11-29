// Bilingual resume content. Single source of truth for the /resume page.
// Rule: facts and numbers must match the GitHub repositories exactly.
// `life` is intentionally empty — fill it with 2–3 REAL, verifiable lines
// before enabling the section. No invented hobbies or photos.

export const resumeI18n = {
  en: {
    eyebrow: "RESUME / AI PRODUCT · FINTECH",
    roleLine: "AI Product | Fintech & Enterprise Workflows",
    chips: ["AI PRODUCT", "FINTECH DOMAIN", "EVIDENCE-DRIVEN"],
    headline: "Evidence first. Automation second.",
    summary:
      "Enterprise AI master's student with a Financial Management background. I build AI products where deterministic gates decide what a model is allowed to do, and where every claim carries its evidence.",
    note: "Based in Singapore · Open to AI product internships",
    print: "PRINT / SAVE PDF",
    proof: [
      { value: "22/22", label: "ROUTING CORRECT", note: "Independent project" },
      { value: "10/12", label: "HUMAN-RATED ANSWERS", note: "2 failures disclosed" },
      { value: "354 + 283", label: "AUTO TESTS", note: "Backend + frontend" },
      { value: "62.5→90%", label: "A/B/C IMPROVEMENT", note: "Rental copilot" },
    ],
    sections: {
      work: "SELECTED AI × FINANCE WORK",
      experience: "WORK EXPERIENCE",
      leadership: "LEADERSHIP",
      education: "EDUCATION",
      skills: "SKILLS",
      life: "OUTSIDE THE WORK",
    },
    headings: {
      eyebrow: "07 / WORK EXPERIENCE",
      titleA: "WORK",
      titleB: "EXPERIENCE.",
      experience: "EXPERIENCE",
      projects: "SELECTED PROJECTS",
      leadership: "LEADERSHIP",
      education: "EDUCATION",
      skills: "SKILLS",
      studyDirections: "STUDY DIRECTIONS",
    },
    projects: [
      {
        year: "2026",
        name: "Grounded Enterprise Policy Assistant",
        meta: "Individual project · Prototype",
        domain: "ENTERPRISE AI",
        role: "SOLO",
        achievements: [
          "Built a retrieval-first workflow: cite policy evidence before answering, refuse when evidence is insufficient.",
          "Froze thresholds on a separate 90-item calibration set; 22/22 routing, 17/17 citations, 10/12 human-rated answers. Two failures disclosed.",
        ],
        links: [
          { label: "GITHUB", url: "https://github.com/wengyongting-jpg/individual" },
        ],
      },
      {
        year: "2026",
        name: "Health Insurance Claim Decision Agent",
        meta: "Academic team project · PE6201 A2",
        domain: "INSURTECH",
        role: "TEAM · EVALUATION",
        achievements: [
          "Co-built the evaluation harness; designed 6 hostile-input and escalation cases within a shared 40-case suite.",
          "Contributed to live-model evaluation, report preparation and demo assembly.",
        ],
        links: [
          { label: "GITHUB", url: "https://github.com/symbioticshark/A2_HealthInsurance" },
        ],
      },
      {
        year: "2026",
        name: "Singapore Rental Intelligence Copilot",
        meta: "NTU Generative AI · Academic team project",
        domain: "CONSUMER AI",
        role: "TEAM · EXPERIMENT",
        achievements: [
          "Extracted listing facts and checked them against 18 rental rules to generate evidence-grounded landlord questions.",
          "Ran a controlled A/B/C study on 20 cases: 62.5% → 85% → 90% across three system versions.",
        ],
        links: [],
      },
      {
        year: "2026",
        name: "SalesPilot — Agentic WhatsApp Sales Assistant",
        meta: "Hackathon prototype · Team project",
        domain: "AI PRODUCT",
        role: "TEAM · INITIAL CONCEPT",
        achievements: [
          "Initiated the product concept and early scaffold; core implementation by Karthik and Kevin.",
          "Defined stateful opportunity profiles, evidence retrieval requirements and human-in-the-loop escalation for sales signals.",
          "Team repository ships 354 backend + 283 frontend tests; attribution is documented in CONTRIBUTORS.md.",
        ],
        links: [],
      },
    ],
    experiences: [
      {
        year: "2025",
        date: "NOV 2025 — APR 2026 · CHINA",
        company: "Grant Thornton China & RSM",
        role: "Audit Intern",
        achievements: [
          "Uncovered undisclosed pledged deposits and guarantees through bank-statement reconciliation, supporting RMB 850K and RMB 120K audit adjustments.",
          "Verified 500+ sampled assets and 900+ vouchers across 7 audit engagements.",
          "Completed 100% bank confirmation follow-up.",
        ],
      },
      {
        year: "2025",
        date: "JUL 2025 · XIAMEN",
        company: "Huafu Securities, Xiamen Branch",
        role: "Assistant to Director of Investment Advisory",
        achievements: [
          "Authored semiconductor and commercial space-launch research sections adopted into client-facing industry white papers.",
          "Built an Excel return framework and 10-year revenue projections for target companies.",
        ],
      },
      {
        year: "2025",
        date: "JAN — FEB 2025 · FUQING",
        company: "Fuyao Group Fuqing Aluminum Parts",
        role: "General Ledger Accounting Assistant",
        achievements: [
          "Consolidated 800+ vouchers across 3 subsidiaries and corrected 10+ discrepancies for group budgeting and annual audit.",
          "Identified manual data-entry waste from a 114-response warehouse survey and proposed barcode scanning.",
        ],
      },
    ],
    leadership: [
      {
        year: "2024",
        period: "SEP 2022 — JUL 2024",
        org: "Science & Technology Entrepreneurship Centre",
        role: "Director",
        achievements: [
          "Led content, events and cross-functional operations across 5 departments and a 46-member team; delivered 7 competitions and 2 sessions with 650+ participants each.",
        ],
      },
    ],
    education: {
      institution: "Nanyang Technological University",
      degree: "Master's, Enterprise AI · 2026–2027",
      directionsLabel: "STUDY DIRECTIONS",
      directions: ["Generative AI", "AI Automation", "AI Product Development", "Responsible AI"],
      undergradLabel: "BACHELOR'S · FINANCIAL MANAGEMENT",
      courses: [
        { name: "IT Auditing", grade: "100" },
        { name: "Financial Statement Analysis", grade: "94" },
        { name: "Internal Control", grade: "94" },
      ],
      coursesNote: "Relevant coursework available on request",
    },
    skills: [
      { label: "AI PRODUCT", items: ["AI Product Design", "LLM Applications", "Evidence-grounded RAG", "Human-in-the-loop design", "Evaluation design"] },
      { label: "FINANCE DOMAIN", items: ["Audit & Internal Control", "Financial Statement Analysis", "Financial Modelling", "AR/AP reconciliation", "IT Auditing"] },
      { label: "DATA & AUTOMATION", items: ["Excel / VBA", "Data Analysis", "UiPath", "Workflow Automation", "React / Vite"] },
    ],
    life: [],
  },

  zh: {
    eyebrow: "简历 / AI 产品 · 金融科技",
    roleLine: "AI 产品 | 金融科技与企业工作流",
    chips: ["AI 产品", "金融领域", "证据驱动"],
    headline: "先有证据，再有自动化。",
    summary:
      "企业 AI 硕士在读，财务管理背景。我做的 AI 产品遵循同一条原则：先由确定性规则划定模型能做什么，再让每个结论都带上可追溯的证据。",
    note: "现居新加坡 · 求职方向：AI 产品实习",
    print: "打印 / 保存 PDF",
    proof: [
      { value: "22/22", label: "路由判断正确", note: "个人项目" },
      { value: "10/12", label: "人工评分正确", note: "公开 2 例失败" },
      { value: "354 + 283", label: "自动化测试用例", note: "后端 + 前端" },
      { value: "62.5→90%", label: "A/B/C 实验提升", note: "租房助手" },
    ],
    sections: {
      work: "精选 AI × 金融项目",
      experience: "工作经历",
      leadership: "领导经历",
      education: "教育背景",
      skills: "技能",
      life: "工作之外",
    },
    headings: {
      eyebrow: "07 / 工作经历",
      titleA: "工作",
      titleB: "经历。",
      experience: "工作经历",
      projects: "精选项目",
      leadership: "领导经历",
      education: "教育背景",
      skills: "技能",
      studyDirections: "研究方向",
    },
    projects: [
      {
        year: "2026",
        name: "企业政策证据问答助手",
        meta: "个人项目 · 原型",
        domain: "企业 AI",
        role: "独立完成",
        achievements: [
          "搭建检索优先的工作流：先给出政策证据再生成答案，证据不足时拒绝回答。",
          "在独立的 90 题校准集上冻结阈值；路由 22/22、证据溯源 17/17、人工评分 10/12，并公开两例失败。",
        ],
        links: [
          { label: "GITHUB", url: "https://github.com/wengyongting-jpg/individual" },
        ],
      },
      {
        year: "2026",
        name: "健康险理赔决策 Agent",
        meta: "课程团队项目 · PE6201 A2",
        domain: "保险科技",
        role: "团队 · 评测设计",
        achievements: [
          "共同搭建评测框架；在 40 例共享评测集中设计 6 例对抗输入与升级触发场景。",
          "参与真实模型评测、报告撰写与演示。",
        ],
        links: [
          { label: "GITHUB", url: "https://github.com/symbioticshark/A2_HealthInsurance" },
        ],
      },
      {
        year: "2026",
        name: "新加坡租房智能助手",
        meta: "NTU 生成式 AI · 团队项目",
        domain: "消费级 AI",
        role: "团队 · 实验设计",
        achievements: [
          "抽取房源事实并对照 18 条租赁规则核查，生成有证据支撑的房东追问。",
          "在 20 个案例上完成 A/B/C 对照实验，三个系统版本得分由 62.5% 提升至 85%、90%。",
        ],
        links: [],
      },
      {
        year: "2026",
        name: "SalesPilot — WhatsApp 智能销售 Agent",
        meta: "黑客松原型 · 团队项目",
        domain: "AI 产品",
        role: "团队 · 概念发起",
        achievements: [
          "发起产品概念与早期脚手架；主体实现由 Karthik 和 Kevin 完成。",
          "设计有状态的机会画像、证据检索要求，以及识别销售信号后的人工介入升级机制。",
          "团队仓库包含 354 项后端 + 283 项前端测试；署名边界见 CONTRIBUTORS.md。",
        ],
        links: [],
      },
    ],
    experiences: [
      {
        year: "2025",
        date: "2025 年 11 月 — 2026 年 4 月 · 中国",
        company: "致同会计师事务所（中国） & 中瑞诚",
        role: "审计实习生",
        achievements: [
          "通过银行流水核对发现未披露的质押存款与担保事项，支持 85 万元及 12 万元审计调整。",
          "在 7 个审计项目中抽查 500+ 项资产与 900+ 张凭证。",
          "银行询证函跟进完成率 100%。",
        ],
      },
      {
        year: "2025",
        date: "2025 年 7 月 · 厦门",
        company: "华福证券厦门分公司",
        role: "投资顾问总监助理",
        achievements: [
          "撰写半导体与商业航天研究章节，被纳入面向客户的行业白皮书。",
          "搭建 Excel 投资收益框架，完成目标公司 10 年营收预测。",
        ],
      },
      {
        year: "2025",
        date: "2025 年 1 — 2 月 · 福清",
        company: "福耀集团福清铝件有限公司",
        role: "总账会计助理",
        achievements: [
          "汇总 3 家子公司 800+ 张凭证，修正 10+ 处数据差异，支持集团预算与年度审计。",
          "基于 114 份仓库调研识别手工录入瓶颈，提出条码扫描改进方案。",
        ],
      },
    ],
    leadership: [
      {
        year: "2024",
        period: "2022 年 9 月 — 2024 年 7 月",
        org: "科技创业中心",
        role: "总监",
        achievements: [
          "统筹 5 个部门、46 人团队的内容、活动与跨部门运营；落地 7 场竞赛与 2 场大型活动，单场参与 650+ 人。",
        ],
      },
    ],
    education: {
      institution: "南洋理工大学",
      degree: "企业人工智能硕士 · 2026–2027",
      directionsLabel: "研究方向",
      directions: ["生成式 AI", "AI 自动化", "AI 产品开发", "负责任 AI"],
      undergradLabel: "学士 · 财务管理",
      courses: [
        { name: "IT 审计", grade: "100" },
        { name: "财务报表分析", grade: "94" },
        { name: "内部控制", grade: "94" },
      ],
      coursesNote: "相关课程成绩可按需提供",
    },
    skills: [
      { label: "AI 产品", items: ["AI 产品设计", "LLM 应用", "证据接地 RAG", "人在回路设计", "评测设计"] },
      { label: "金融领域", items: ["审计与内控", "财务报表分析", "财务建模", "应收应付对账", "IT 审计"] },
      { label: "数据与自动化", items: ["Excel / VBA", "数据分析", "UiPath", "工作流自动化", "React / Vite"] },
    ],
    life: [],
  },
};
