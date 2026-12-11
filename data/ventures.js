/* ===== 全球女性创业机会「Global Opportunities for Women Founders」=====
   MVP 数据：每周五随周报更新。
   字段说明：
   - id       唯一标识
   - name     机会名称（官方中文名，若无则英文）
   - type     类型：赛事/奖项 | 基金/资助 | 加速器/孵化 | 政府计划 | 平台/资源 | 社群
   - forWhom  适合谁（一句话，写清阶段）
   - region   地区数组，如 ["全球"] / ["香港"] / ["线上"]
   - deadline 截止日期 YYYY-MM-DD；长期开放填 null
   - status   open（可申请）| rolling（滚动/长期）| upcoming（待公布）| closed（已截止）
   - amount   提供什么（奖金/资源），不确定就写"以官网为准"
   - language 申请语言
   - url      官方链接（必须能链回官方申请/介绍页）
   - note     一句提醒（适合/不适合），编辑手写
   - verified 核验日期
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
    verified: "2026-12-11"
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
    verified: "2026-12-11"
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
    verified: "2026-12-11"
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
    verified: "2026-12-11"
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
    verified: "2026-12-11"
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
    verified: "2026-12-11"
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
    verified: "2026-12-11"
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
    verified: "2026-12-11"
  }
];
