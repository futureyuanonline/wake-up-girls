/* ===== 全球女性创业机会「Global Opportunities for Women Founders」=====
   每周五随周报更新（简中为基准；繁中由 tools/build_ventures_hant.mjs 自动生成；英文手写）。
   字段：
   - id / name / type / forWhom / region / deadline / status / amount / language / url / note
   - status: open（可申请）| rolling（长期/滚动）| upcoming（待公布）| closed（已截止）
   - isNew: 本周新增
   - en: 英文字段（name / type / forWhom / amount / note / language）
*/
window.VENTURES = [
  {
    id: "shetrades",
    isNew: true,
    name: "ITC SheTrades",
    type: "平台/资源",
    forWhom: "想对接国际市场、找采购与培训资源的女性创业者",
    region: ["全球", "线上"],
    deadline: null,
    status: "rolling",
    amount: "免费注册；市场对接、培训、采购机会",
    language: "英文为主",
    url: "https://www.shetrades.com/",
    note: "联合国国际贸易中心平台，注册后可持续收到机会；适合已有产品、想找海外买家的团队",
    verified: "2026-12-11",
    en: {
      name: "ITC SheTrades",
      type: "Platform / Resources",
      forWhom: "Women founders seeking international market access, buyers and training",
      amount: "Free to join; market linkages, training, procurement opportunities",
      note: "A UN ITC platform — after registering you keep receiving opportunities; best for teams with a product looking for overseas buyers",
      language: "Mainly English"
    }
  },
  {
    id: "unwomen-wea",
    name: "UN Women · Women's Entrepreneurship Accelerator",
    type: "加速器/孵化",
    forWhom: "关注社会影响的女性创业者",
    region: ["全球"],
    deadline: null,
    status: "rolling",
    amount: "培训、导师、资源网络（以官网为准）",
    language: "英文",
    url: "https://www.unwomen.org/en/what-we-do/economic-empowerment",
    note: "联合国妇女署的女性创业加速项目，不同地区分批开放；适合有明确社会议题方向的团队",
    verified: "2026-12-11",
    en: {
      name: "UN Women · Women's Entrepreneurship Accelerator",
      type: "Accelerator / Incubator",
      forWhom: "Women founders with a clear social-impact focus",
      amount: "Training, mentoring and network (see official site)",
      note: "UN Women's accelerator, opening in batches by region; suits teams with a clear social mission",
      language: "English"
    }
  },
  {
    id: "we-fi",
    name: "We-Fi · Women Entrepreneurs Finance Initiative",
    type: "基金/资助",
    forWhom: "需要融资与能力建设的女性创业者（多通过本地合作机构落地）",
    region: ["全球"],
    deadline: null,
    status: "rolling",
    amount: "资金与项目支持（通过合作机构，以官网为准）",
    language: "英文",
    url: "https://we-fi.org/",
    note: "世界银行体系的女性创业者倡议；个人通常不直接申请，需关注所在地区的合作项目",
    verified: "2026-12-11",
    en: {
      name: "We-Fi · Women Entrepreneurs Finance Initiative",
      type: "Fund / Grant",
      forWhom: "Women founders who need financing and capacity building (mostly via local partner institutions)",
      amount: "Funding and programmes through partner institutions (see official site)",
      note: "A World Bank–backed initiative; individuals usually cannot apply directly — watch for partner projects in your region",
      language: "English"
    }
  },
  {
    id: "cartier-cwi",
    isNew: true,
    name: "Cartier Women's Initiative · Regional Awards",
    type: "赛事/奖项",
    forWhom: "有产品与营收、能用英文申请的女性创始团队",
    region: ["全球"],
    deadline: null,
    status: "upcoming",
    amount: "奖金 + 培训 + 社群（金额以官网当年公布为准）",
    language: "英文",
    url: "https://www.cartierwomensinitiative.com/regional-awards",
    note: "2027 届申请已关闭；官网仍公开申请指南与评分标准，可提前准备下一轮",
    verified: "2026-12-11",
    en: {
      name: "Cartier Women's Initiative · Regional Awards",
      type: "Competition / Award",
      forWhom: "Women-led teams with a product and revenue who can apply in English",
      amount: "Prize + training + community (amounts vary by year — see official site)",
      note: "Applications for the 2027 edition are closed; the official site still publishes the application guide and scoring rubric, so you can prepare for the next round",
      language: "English"
    }
  },
  {
    id: "hk-wef",
    name: "香港妇女自强基金",
    type: "政府计划",
    forWhom: "香港的女性团体与相关机构（以机构申请为主）",
    region: ["香港"],
    deadline: null,
    status: "rolling",
    amount: "项目资助（按轮次公布，以官网为准）",
    language: "中文/英文",
    url: "https://www.wef.gov.hk/",
    note: "民政及青年事务局资助计划；个人创业者通常需通过注册团体申请，注意每轮截止日期",
    verified: "2026-12-11",
    en: {
      name: "HK Women's Empowerment Fund (婦女自強基金)",
      type: "Government programme",
      forWhom: "Women's groups and organisations in Hong Kong (mostly institutional applications)",
      amount: "Project funding, announced in rounds (see official site)",
      note: "An HKSAR government fund; individual founders usually apply through a registered organisation — mind each round's deadline",
      language: "Chinese / English"
    }
  },
  {
    id: "tw-women",
    name: "台湾女性创业飞雁计画",
    type: "政府计划",
    forWhom: "想接受系统培训与国际链结的女性创业者",
    region: ["台湾"],
    deadline: null,
    status: "rolling",
    amount: "课程、辅导、国际交流（以官网为准）",
    language: "中文",
    url: "https://www.sme.gov.tw/women",
    note: "经济部中小企业署计划，定期开放征选；适合想补齐商业能力的早期创业者",
    verified: "2026-12-11",
    en: {
      name: "Taiwan Women Entrepreneurship Program (飛雁計畫)",
      type: "Government programme",
      forWhom: "Women founders who want structured training and international exposure",
      amount: "Courses, mentoring, international exchange (see official site)",
      note: "Run by Taiwan's SME administration, with periodic intakes; suits early-stage founders building business skills",
      language: "Chinese"
    }
  },
  {
    id: "springboard",
    name: "Springboard Enterprises",
    type: "加速器/孵化",
    forWhom: "准备融资的女性领导科技/健康类公司",
    region: ["全球", "线上"],
    deadline: null,
    status: "rolling",
    amount: "加速项目、投资人对接、导师（以官网为准）",
    language: "英文",
    url: "https://sb.co/",
    note: "美国起家的女性创业加速器，项目按批次开放；适合已经有产品的团队",
    verified: "2026-12-11",
    en: {
      name: "Springboard Enterprises",
      type: "Accelerator / Incubator",
      forWhom: "Women-led tech and health companies preparing to raise",
      amount: "Accelerator, investor access and mentoring (see official site)",
      note: "A US-origin accelerator for women founders, with intakes by cohort; best for teams that already have a product",
      language: "English"
    }
  },
  {
    id: "astia",
    name: "Astia",
    type: "基金/资助",
    forWhom: "女性领导的科技公司（早期到成长期）",
    region: ["全球"],
    deadline: null,
    status: "rolling",
    amount: "投资网络、专家评审、融资支持（以官网为准）",
    language: "英文",
    url: "https://www.astia.org/",
    note: "以投资与专家评审为核心的女性科技公司网络；申请前先看它的评审标准",
    verified: "2026-12-11",
    en: {
      name: "Astia",
      type: "Fund / Grant",
      forWhom: "Women-led tech companies, early to growth stage",
      amount: "Investor network, expert review and fundraising support (see official site)",
      note: "An investor and expert-review network for women-led tech companies; read the review criteria before applying",
      language: "English"
    }
  }
];
