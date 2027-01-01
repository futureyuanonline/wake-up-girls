/* ===== 周报数据：每期一个对象 =====
   每条新闻：
   - id：站内报道编号（news.html?id=xxx）
   - t / d / body[]：简体中文（标题 / 摘要 / 正文段落，正文为站内原创整理）
   - en：{ t, d, body[] } 英文版
   - src / url：来源与原文链接（报道页结尾注明）
   - region：全球/欧洲/北美/拉美/中东/非洲/南亚/东亚/大洋洲/中国 */
window.ISSUES = [
  {
    "id": "017",
    "date": "2027-01-01",
    "period": "2026.12.28 – 2027.01.03",
    "title": "2027开局：法律、职场与祖母学校的性别平等切面",
    "summary": "本期从非洲立法进展到日本宪法对谈，收录肯尼亚、德国、埃及、巴西、印度、阿联酋等地的女性权益动态，覆盖政策、职场、健康与教育，观察条文与现实之间的落差。",
    "en": {
      "title": "Early 2027: Legislation, Workplaces, and a Grandmothers’ School",
      "summary": "From Kenya's legislative gains to Japan's constitutional dialogue, this issue traces women's rights developments across Africa, Europe, the Middle East, Latin America, South Asia, and beyond, highlighting gaps between law and daily life."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "Dyana Savina Hutadjulu",
      "name_en": "Dyana Savina Hutadjulu",
      "role": "性别平等倡导者",
      "role_en": "Gender equality advocate",
      "region": "东南亚",
      "why": "她在印尼公开主张性别平等不能只停留在纸面，强调法律之外还需改变职场与日常实践，让性别议题从口号落入具体处境。",
      "why_en": "She argues publicly in Indonesia that gender equality must move beyond paper, pushing for changes in workplace and daily practice rather than just legal declarations.",
      "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxObFFiWWs0N2M0LVp1Ul95Y2xFbzVjcUpzMjE5UF96Y0kwUE9SUkhyclBBeE1EeTUtczc1aHNQSDcxVzUxSUhseUZjR2YzbmRoLW1ObnlfMXJzajg5TUc3LWxOUmZuaVlRMVBMc3JJbTNQTjhYRkZGTGVJV0NRS2wyZ3k2MGVZS3lNZW1jRkp2T3hWNjdpS05hRTRNTmF5WWxXV0FMWnVXakc1SG9HZndycnlpTUJMeW9IN0YwbnZ30gHDAUFVX3lxTE92dHowTV9IZFNkOVpCVmtSOThKcnc3MDc4N3NkaU1CVHR6X2lkbW5KblZOemN3VUdfRXBUajFhUkxyV1l2UENldUJvcFRzbkVLMnBvbjRDQWdLWkY4QlJkdlpjVWhYQWZORFZTWkdTMUYxNWEtUkgtakNEMG1sX05sNHdxMXl0Qi1Fb2ZqODduQmZKZ05fMjRCUmYxdTlNbGhMUTNJZjY3T0tBTExCM0pMX2NYUjRZR01zNmNMYUdMUFQ1cw?oc=5",
      "img": ""
    },
    "picks": {
      "film": "小小的我",
      "book": "你的夏天还好吗",
      "art": "梅拉蒂·苏里奥达尔莫"
    },
    "sections": [
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "017-1",
            "t": "埃及律师呼吁修改第50号法律以保障母亲权利",
            "d": "有埃及律师指出，现行第50号法律在母亲权利保障上存在缺陷，修改该法是确保妇女与子女权益的必要前提。",
            "body": [
              "一名律师通过女性新闻机构表示，埃及第50号法律需要修改，以真正保障母亲权利。她认为现行条文在监护、抚养等方面未能充分回应母亲与子女的实际处境。",
              "在埃及等中东国家，家庭法常涉及宗教法与世俗法的交织，母亲在离婚后对子女的监护权、旅行许可和财产分配等问题常处于弱势。法律修改往往牵动宗教机构与世俗改革力量之间的角力。",
              "该呼吁将母亲权利置于法律修订的核心，显示女性法律从业者正在用专业话语推动改革。但修法需经过复杂立法程序，也可能遭遇保守力量抵制，其实质进展值得持续关注。"
            ],
            "why": "律师公开呼吁修改一项具体法律，而不是泛泛谈女性权利，说明争议已经进入可操作的条文层面。",
            "en": {
              "t": "Egyptian lawyer calls for amending Law No. 50 to protect mothers' rights",
              "d": "A lawyer argues that Egypt's Law No. 50 fails to adequately protect mothers and must be amended to safeguard women's and children's rights.",
              "body": [
                "A lawyer has publicly stated via a women's news agency that Egypt's Law No. 50 needs revision to truly guarantee mothers' rights, as current provisions do not fully address their circumstances in custody and care.",
                "In Egypt and other Middle Eastern countries, family law often intersects with religious and secular systems, leaving mothers vulnerable on issues like child custody and property after divorce. Legal reform involves complex negotiations between religious institutions and secular reformers."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "وكالة أنباء المرأة",
            "url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxQZ05FNXp3R2I0TER0TTB0dkxRUF84YUdLdG0xSGo4UXkzd19oM2tJLWs0VmhXdlktekl6Nm9xNVZfalE3LUs1V1VwR05ZT01Ld0lFbVV4N003UVZabThyaGFsN1BMWmlBWkxrSWdjWXhaVFRkUDNGLU1nblJvOEI5MlZVTnZuTm5FYUFvREhLZXg1Zw?oc=5",
            "region": "中东"
          },
          {
            "id": "017-2",
            "t": "德国联邦宪法法院：两名女性在机场庇护程序中未获有效司法救济",
            "d": "德国联邦宪法法院12月30日公布两份裁定，认定法兰克福行政法院在机场加速庇护程序中拒绝两名女性的临时司法保护申请，侵犯其获得有效司法救济的基本权利。",
            "body": [
              "2026年12月30日，德国联邦宪法法院公布两份12月21日作出的裁定（2 BvR 1735/26、2 BvR 1788/26），支持两名庇护申请者的宪法申诉。",
              "法院认定，法兰克福行政法院在机场加速庇护程序中拒绝她们的临时司法保护申请，未充分进行独立审查，侵犯二人依《基本法》第19条第4款享有的有效司法救济权。",
              "裁定涉及司法审查与程序保障，并不等于法院已授予二人庇护。对当事人国籍存在不同认定，本文不作确定性描述。",
              "勘误（2027-01-01）：原文误写为一名索马里女性，且未明确具体被侵犯的权利。现根据联邦宪法法院公告更正为两名女性、有效司法救济权，并厘清该裁定不代表获批庇护。"
            ],
            "why": "当庇护程序被加速时，申请者仍需要真正获得充分而独立的司法审查。这两份裁定具体呈现了程序保障的重要性。",
            "en": {
              "t": "German Constitutional Court: two women denied effective judicial protection in airport asylum proceedings",
              "d": "On 30 December 2026, Germany’s Federal Constitutional Court published two decisions finding that the Frankfurt Administrative Court violated two women’s fundamental right to effective judicial protection when denying interim relief in expedited airport asylum proceedings.",
              "body": [
                "On 30 December 2026, Germany’s Federal Constitutional Court published two decisions issued on 21 December (2 BvR 1735/26 and 2 BvR 1788/26), upholding the constitutional complaints of two asylum applicants.",
                "The court found that the Frankfurt Administrative Court had denied their requests for interim judicial protection in expedited airport asylum proceedings without adequately conducting an independent review, infringing their right to effective judicial protection under Article 19(4) of the Basic Law.",
                "The decisions concern judicial review and procedural safeguards; they do not grant the applicants asylum. Their nationality is disputed, so this article does not state it definitively.",
                "Correction (2027-01-01): The original article referred to one Somali woman without identifying the specific right infringed. We have corrected the number of applicants and identified the right to effective judicial protection, clarifying that the decisions did not grant asylum."
              ],
              "why": "Accelerating asylum procedures must not undermine applicants’ meaningful access to thorough, independent judicial review. These decisions illustrate why procedural safeguards matter."
            },
            "img": "assets/img/womens-rights.png",
            "src": "Bundesverfassungsgericht · 2026-12-30",
            "url": "https://www.bundesverfassungsgericht.de/SharedDocs/Pressemitteilungen/DE/2026/bvg26-085.html?callerId=148438&cl2HtmlFragments_Verfahrensart=bvn+bvm+bvr+bvr+bvc+bvr+bvh+vz+bvn+bvr+bvf+bvf+pbvu",
            "region": "欧洲",
            "additionalSources": [
              {
                "src": "Tagesschau · 2026-12-30",
                "url": "https://www.tagesschau.de/inland/bundesverfassungsgericht-asylverfahren-flughafen-100.html"
              }
            ],
            "modified": "2027-01-01"
          },
          {
            "id": "017-3",
            "t": "肯尼亚2026年女性权利立法取得多项进展",
            "d": "肯尼亚媒体回顾称，2026年该国在女性权利相关立法方面取得进展，涉及反性别暴力、政治参与或经济赋权等议题。",
            "body": [
              "肯尼亚《民族日报》回顾称，2026年女性权利议题在立法层面取得进展。报道没有列出全部细节，但表明议会或政府推动了相关法律或政策修订。",
              "东非地区近年围绕女性割礼、家庭暴力和土地继承权的立法讨论增多，肯尼亚在区域中具有一定引领作用。但法律通过后的执行和基层落实仍面临资源不足与传统观念挑战。",
              "立法进展是女性权利制度化的重要信号，但若缺少司法培训和社区教育，成文法律可能停留在纸面。肯尼亚的推进为非洲其他国家提供参照，也提醒外界关注执行差距。"
            ],
            "why": "媒体用“立法进展”来总结一年，说明肯尼亚女性权利不再只靠民间倡议，而进入国家法律议程。",
            "en": {
              "t": "Kenya sees legislative gains for women's rights in 2026",
              "d": "Kenyan media reports that 2026 brought legislative progress on women's rights, including issues related to gender-based violence and political participation.",
              "body": [
                "Kenya's Daily Nation reported that women's rights made legislative gains in 2026, with parliament or government advancing relevant legal and policy revisions.",
                "In East Africa, discussions on FGM, domestic violence, and land inheritance have increased, with Kenya playing a leading role. However, implementation still faces resource shortages and traditional resistance."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Daily Nation",
            "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxOb1BXWEFyN0s1OE9CRkYzUzBWcEY4QzJCdmF6YURteTN0bERPbmtaRUlmUENvel90SFFzak9nblBYc0pQOUxLY1hhVF9DVHFxMEYybW1ITi1iMzk3R2dObk1TU2J6eGFER1NNY3doT09WajNRUGc0M25USS1HanNpQnVzc0ZqbVJkOU5YZWUwNWJvV19KbDZoa2U5eHY3SWtBUHc?oc=5",
            "region": "非洲"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "017-4",
            "t": "韩国发布2026女性经济活动白皮书，就业与性别差距数据受关注",
            "d": "韩国女性家族部与雇佣劳动部等发布报告，盘点女性经济活动参与、职业隔离与收入差距，为政策调整提供依据。",
            "body": [
              "韩国女性家族部、雇佣劳动部等多部门联合发布《2026年女性经济活动白皮书》，汇总女性就业率、职业分布、工资差距等数据，呈现女性在经济活动中的参与变化。",
              "白皮书通常关注女性劳动参与率虽有上升，但职场晋升通道、非正规就业比例和性别薪酬差距仍然明显。韩国在OECD国家中性别薪酬差距长期靠前，生育与照料责任仍是女性职业生涯中断的主因。",
              "官方发布此类白皮书表明政策层开始把女性经济活动作为整体经济议题，而非边缘福利。但数据能否转化为工时、托育和晋升制度改革，才是衡量其价值的关键；白皮书也可能被用作选择性引用的材料。"
            ],
            "why": "韩国政府多部门联合发布白皮书并不常见，它把女性经济活动从“妇女福利”挪到经济统计的核心位置。",
            "en": {
              "t": "South Korea releases 2026 white paper on women's economic activity",
              "d": "Multiple Korean ministries published a report on women's employment, occupational segregation, and wage gaps to inform policy adjustments.",
              "body": [
                "South Korea's Ministry of Gender Equality and Family, Ministry of Employment and Labor, and others jointly released the 2026 White Paper on Women's Economic Activity, covering employment rates, occupational distribution, and wage gaps.",
                "The paper shows that while women's labor participation has risen, promotion ladders, non-regular employment, and gender pay gaps remain significant. Care responsibilities still cause career interruptions for many women."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "자유방송",
            "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE1OX3A0M1ZabFhZTm9vSENxOVU4bTZwdWdNS0FIMlNtUG40M1dVd0Nla0pQcGU2TDlEQUdVRW9CaW5hT1c1Y3hNVmJhLXBSM1FzZ2FnOHBfaFlKLWtwU2lKMDlhY3lSdw?oc=5",
            "region": "东亚"
          },
          {
            "id": "017-5",
            "t": "印尼媒体报道：职场性别歧视仍然普遍，推动平等成为关键",
            "d": "印尼媒体评论指出，职场中的性别歧视仍在招聘、晋升与薪酬等环节出现，性别平等是提高劳动质量和公平的关键。",
            "body": [
              "印尼媒体发表评论称，性别歧视仍困扰职场，女性在招聘、晋升和薪酬谈判中面临隐形门槛。评论强调平等不是附加价值，而是劳动市场健康运作的前提。",
              "在印尼，女性劳动参与率逐步上升，但管理层女性占比低，许多行业仍默认男性更适合领导岗位。家庭照料责任也常被用作限制女性职业发展的理由，使歧视更具隐蔽性。",
              "该评论把“平等”从道德呼吁转为效率问题，指出歧视会浪费人力资本。但只靠舆论倡导难以改变企业用人惯性，需要反歧视法规和透明的招聘晋升标准配合。"
            ],
            "why": "印尼的公开评论少见地直接点出职场性别歧视仍在“困扰”，而非只谈女性赋权成就。",
            "en": {
              "t": "Indonesian media: workplace gender discrimination persists, equality is key",
              "d": "Indonesian commentary says gender discrimination still appears in hiring, promotion, and pay, making equality essential for fair and productive labor markets.",
              "body": [
                "Indonesian media published commentary stating that gender discrimination still haunts workplaces, with women facing invisible barriers in hiring, promotion, and pay. The piece argues that equality is not an add-on but a prerequisite for a healthy labor market.",
                "Women's labor participation is rising, but managerial representation remains low and care responsibilities are often used to limit career advancement. Discrimination has become more subtle but no less damaging."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "Kompasiana.com",
            "url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxNMkpwZlNxRkFwUzd0eVBnLURPMnhPQjJZcDhmTFBfNlhTYlJ0YjBNbFVfOU1vSW9SM1NOQWhpckFWT3NtZEN3cWRMZERoMWw3cms3VWhGZEJBNlZvQ2Q0T0s3MjRmMlB3bzQ5ZDdkM2xvN2pVMGtBdXJxdkEzUS1vS1hEQU5xTzM4MFdMM3pnNjR5LUVKLTNxVW9MbE9YYjVXM3p5bERxN2JkbkNINzhMZF9uY0NaUFBtTDBiUXNMaVpXeG1uLS1xaXhLbHdCVGdfUGlj?oc=5",
            "region": "东南亚"
          },
          {
            "id": "017-6",
            "t": "阿联酋女企业家2026年创纪录，性别偏见仍未消失",
            "d": "DW报道称，阿联酋女性企业家数量在2026年创下新纪录，但融资、人脉和市场信任方面的性别偏见仍然存在。",
            "body": [
              "据DW报道，阿联酋女性企业家数量在2026年创下新纪录，越来越多女性进入商业和创业领域。但报道同时指出，她们在融资、客户信任和行业网络中仍遭遇性别偏见。",
              "阿联酋近年来通过政策鼓励女性参与经济，包括政府项目和支持女性创业的倡议。然而，银行和投资者对女性主导企业的风险评估往往更严，社会对女性经营者的能力仍存刻板印象。",
              "创纪录的增长与持续的偏见并存，说明法律赋权并不自动带来市场平等。该案例对中东及其他地区有参照意义：女性创业需要的不只是准入资格，还有资本和网络资源的重新分配。"
            ],
            "why": "阿联酋的女性创业数据在增长，却仍被报道与偏见并列，这种“进步中的落差”比单纯增长更值得注意。",
            "en": {
              "t": "UAE women entrepreneurs set records in 2026, but bias persists",
              "d": "DW reports that Emirati women entrepreneurs reached new records in 2026, yet gender bias in funding and networking remains.",
              "body": [
                "According to DW, the number of women entrepreneurs in the UAE hit a new record in 2026 as more women entered business. However, they still face gender bias in financing, client trust, and industry networks.",
                "The UAE has encouraged women's economic participation through policies and initiatives, but investors often apply stricter risk assessments to women-led businesses and societal stereotypes persist."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "DW.com",
            "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNOUUyY0pJSXNBRVFRTWR5Qjl3YXNhclExU3piNHZIWW43bjA5eTdzeVpIZlM0X1ItTk1BVlR2QU9LdnlTRzR2d1VvdkpONml6WEM0UFE0VEpwYU51NnlxM212SXpLMWtiOVQyVDZwT1I4STF2N1VtSkNUbFVDczZaNmpGTWlVcFFNaWs3R2lRWjJLZFJ3UFFHNHN2cG1RRno3ZG800gGjAUFVX3lxTE43VzlNajhiZlV5N01mc0F3amx2NnRCeWo4M1NCU2drMUJiRlVySWpNWEZJRHZCWEE1eUUwb2xDVGtvTEdoZU9JNWVVb2pCeW9zQ3NaQkgydXcyaUg1Z1h2RklxX3BlTjAtTzU1SVFxTnl6Z2daYjlSTkI3ak1WcXdRTnF5Q1lTUkpiR0d6QzhJaG1mUE9ZSWRxaWdQTllLUjRTOUE?oc=5",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "017-7",
            "t": "巴西妇女热线：紧急保护令和专门警局的咨询记录逾翻倍",
            "d": "巴西妇女部统计，2026年12月1日至27日，Ligue 180关于紧急保护令和专门妇女警局的指导记录合计4,739条，去年同期为2,348条；热线总服务次数同比增长10.4%。",
            "body": [
              "巴西妇女部2026年12月29日公布，12月1日至27日，Ligue 180关于紧急保护令及专门妇女警局的指导记录合计4,739条，较2025年同期2,348条增长101.8%。这是两类保护措施的咨询指导记录，不是热线所有咨询或全部服务次数。",
              "同期，电话和WhatsApp总服务次数为79,245次，去年同期为71,766次，同比增长10.4%；登记举报数量同比下降21.4%。服务记录、指导记录及举报记录是不同的统计指标，不能直接推断针对妇女暴力事件的实际发生率。",
              "热线为女性提供权利信息和转介渠道。了解更多女性能否实际得到保护，还需关注后续司法、庇护及其他支持服务的可及性与效果。",
              "勘误（2027-01-01）：原文将这两类保护措施的咨询指导记录翻倍，误写成反家暴热线咨询量总体翻倍。现补充确切统计时段、指标与同比数据，并明确热线数据不能衡量暴力发生率。"
            ],
            "why": "求助入口的咨询量并不直接等于暴力发生率。评估保护机制，应看咨询是否转化为实际可取得的法律与社会支持。",
            "en": {
              "t": "Brazil’s women’s helpline: guidance records on emergency protection orders and specialised police stations more than doubled",
              "d": "Brazil’s Ministry of Women reports 4,739 Ligue 180 guidance records on emergency protection orders and specialised women’s police stations from 1–27 December 2026, versus 2,348 a year earlier. Total telephone and WhatsApp service contacts rose 10.4%.",
              "body": [
                "On 29 December 2026, Brazil’s Ministry of Women reported that Ligue 180 recorded 4,739 instances of guidance on emergency protection orders and specialised women’s police stations between 1 and 27 December, up 101.8% from 2,348 in the same period of 2025. This counts guidance about two specific protection mechanisms, not all helpline consultations or contacts.",
                "Total telephone and WhatsApp service contacts reached 79,245, up 10.4% from 71,766 a year earlier. Registered reports fell 21.4% year on year. Contacts, guidance records and registered reports are distinct indicators and do not directly measure the prevalence of violence against women.",
                "The helpline provides information about rights and pathways to referrals. Evaluating whether women actually gain protection also requires attention to access to and outcomes of subsequent judicial, shelter and other support services.",
                "Correction (2027-01-01): The original article incorrectly described the doubling of guidance records about two specific protection mechanisms as a doubling of overall domestic violence helpline consultations. We have specified the reporting period, metrics and year-on-year changes and clarified that helpline data do not measure the prevalence of violence."
              ],
              "why": "Consultation records do not directly measure violence prevalence. To evaluate a protection mechanism, consider whether access to information translates into effective legal and social support."
            },
            "img": "assets/img/body-choice.png",
            "src": "Ministério das Mulheres (Brasil) · 2026-12-29",
            "url": "https://www.gov.br/mulheres/pt-br/central-de-conteudos/noticias/2026/dezembro/ligue-180-dobra-numero-de-orientacoes-sobre-medidas-protetivas-e-delegacias-especializadas-em-dezembro",
            "region": "拉美",
            "modified": "2027-01-01"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "017-8",
            "t": "日本宪法80年性别平等对谈：转折期中的男性责任与人权视角",
            "d": "日本宪法施行80年之际，宪法学者木村草太与记者国谷裕子对谈，指出性别平等进入转折期，男性应在推动实质平等方面承担更多责任。",
            "body": [
              "日本《冲绳时报》在新年特集中刊出对谈，宪法学者木村草太与记者国谷裕子在宪法施行80年节点讨论性别平等。两人指出当前处于转折期，人权视角正被重新审视，男性在推动质量层面的平等上负有责任。",
              "该对谈结合日本宪法施行80年背景，触及性别平等在制度与现实间的落差。近年来日本在政治和经济领域女性参与有所增加，但决策层女性比例仍偏低；对谈提出需要从男性角色和制度惯性入手，而不只是增加女性人数。",
              "对谈将性别平等从“女性议题”扩展为全社会责任，强调人权视角。它也可能引发保守力量反弹，认为过度强调男性责任会制造对立。但在宪法纪念节点重提性别平等，有助于把抽象原则与日常权力关系联系起来。"
            ],
            "why": "宪法施行80年的官方纪念常聚焦和平主义，这场对谈却把性别平等置于转折点，并让男性承担质量推进责任。",
            "en": {
              "t": "Japan's constitutional dialogue at 80 years: gender equality at a turning point",
              "d": "Constitutional scholar Kimura Sota and journalist Kuniya Hiroko discuss gender equality at the 80th anniversary of Japan's constitution, emphasizing male responsibility and human rights.",
              "body": [
                "Okinawa Times published a New Year dialogue between constitutional scholar Kimura Sota and journalist Kuniya Hiroko, discussing gender equality at the 80th anniversary of Japan's constitution. They argue the country is at a turning point and men bear responsibility for substantive equality.",
                "The dialogue touches on the gap between legal provisions and reality, noting that while women's participation has increased, decision-making positions remain male-dominated. The solution requires addressing male roles and institutional inertia, not just adding women."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "沖縄タイムス社",
            "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE91emV6N3d3S3Q3d0dfeHg3ZnJCQk1pQlRyUVlYYVFESklObFB1TE5udC1MMW41MVFoUHNPLVhra1FaNkRTTTRVZV9vb0ZNc0RYbWZxS0VHbkV4U21wT3c?oc=5",
            "region": "东亚"
          }
        ]
      },
      {
        "cat": "科技与公益",
        "en_cat": "Tech & Philanthropy",
        "items": [
          {
            "id": "017-9",
            "t": "印度祖母学校十周年：教师希望它变得多余",
            "d": "《卫报》报道，印度一所祖母学校开办十年，教授年长女性读写与生活技能，创办者希望有朝一日这类学校不再被需要。",
            "body": [
              "十年前印度开办了一所“祖母学校”，为年长女性提供读写、数字和生活技能教育。《卫报》在十周年节点报道，教师和创办者希望这所学校最终变得多余。",
              "印度大量年长女性因早年失学而无法读写，这限制她们参与家庭决策、获取医疗信息和金融服务的权利。祖母学校通过非正式教育补上这一缺口，也改变了社区对老年女性学习的看法。",
              "“希望学校变得多余”反映了教育公益的悖论：它的成功恰恰建立在结构性的性别失学历史上。该模式对其他地区有启发，但更根本的问题仍是女童教育投入能否阻断代际文盲。"
            ],
            "why": "一所学校把“希望自己消失”作为目标，在公益叙事里很少见，这说明它真正关心的是问题而非机构存续。",
            "en": {
              "t": "India's grandmothers' school turns ten, teachers hope it becomes redundant",
              "d": "The Guardian reports on an Indian school for elderly women that has taught literacy and life skills for a decade, with founders hoping it will no longer be needed.",
              "body": [
                "Ten years ago, a 'grandmothers' school' opened in India to teach elderly women literacy, numeracy, and life skills. The Guardian reports that teachers hope the school becomes redundant one day.",
                "Many older Indian women missed out on education and thus cannot read or write, limiting their participation in household decisions and access to health and financial information. The school fills this gap through informal education."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "The Guardian",
            "url": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxOOWVpajFEVUl0WDlxSjU5MVc1S0pfOWxQUW1STzlkV3d0MEthOEI5MzFfXzdoQUs1MG1tU3lUVk5PLUJjTnFtQ1dEMURtYlk5TnpOSzVveTcxTmZBYk50UUtjMTZ6Zlc5aThfc250dWNCOThfN2RROXNJYy1NdmduLVZ6eXVrZ0FtZFg3akNZUHJ6MzB2X3FGT0xVSVR6Vld0em9sUFpmU2lmUEZBcVVIWlNJQmtFc2FJOXdMRW9aeVppM3ZmZ2F0Z3Z1YnV3RXBU?oc=5",
            "region": "南亚"
          }
        ]
      },
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "017-10",
            "t": "加拿大勋章新入选者含前司法部长、冰球女星与摇滚先驱",
            "d": "加拿大公布新一批勋章获得者，包括前司法部长、女子冰球明星和女同性恋摇滚先驱，表彰她们在公共事务、体育与音乐领域的贡献。",
            "body": [
              "加拿大公布新一批加拿大勋章获得者，其中前司法部长、女子冰球明星和一位女同性恋摇滚先驱入选。勋章用于表彰对加拿大社会有突出贡献的人士。",
              "加拿大勋章涵盖多个领域，此次入选的女性来自政治、体育和音乐，反映了加拿大对多元成就的认可。女子冰球在北美长期缺乏与男子同等的资源和关注，女性摇滚音乐人也常面对行业性别歧视。",
              "把这些不同领域的女性并列表彰，传递出一种信号：公共成就不仅限于传统男性主导的领域。但勋章仪式是否真的能推动结构性改变，还是只是象征性认可，仍需观察。"
            ],
            "why": "把政治人物、运动员和摇滚乐手放进同一份名单，打破了“女性贡献”只集中在某个领域的刻板印象。",
            "en": {
              "t": "Order of Canada honorees include ex-justice minister, hockey star, rock pioneer",
              "d": "Canada named new Order of Canada recipients, including a former justice minister, a women's hockey star, and a lesbian rock trailblazer, honoring contributions across public service, sports, and music.",
              "body": [
                "Canada announced new Order of Canada appointees, including a former justice minister, a women's hockey star, and a lesbian rock trailblazer. The honor recognizes outstanding contributions to Canadian society.",
                "The honorees come from politics, sports, and music, reflecting recognition of diverse achievements. Women's hockey has long received fewer resources than men's, and women in rock face industry sexism."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "National Post",
            "url": "https://news.google.com/rss/articles/CBMi3wFBVV95cUxNUmlpNjcxTU13RnhtMG1heVdIeXpKaFpIa1NwdkpheEU5NnE1MkdqY1FxOWl0ei1QVWNKVUVsT0V1VTF5WFpSNzh2MmdJX1loVFRmYnJCUVBSb1BlSkdoT0lQS1QwQWdic2phV3dnWUdGNjV4RUhkbk5DRmNWRmxfcm9iYmhXQS1pOE5mTFZCMnRaWTN1RWhMSGgyek9HekRDLW9jZm9LSlZXZDdRWUlGZjlRV2E0MjdJWTdYTmZjb3ZyS0RVSWFqcVRFTXduU1dXRWxiM0NNRXI3QXRXMEFV?oc=5",
            "region": "北美"
          }
        ]
      }
    ],
    "modified": "2027-01-01"
  },
  {
    "id": "016",
    "date": "2026-12-25",
    "period": "2026.12.21 – 2026.12.27",
    "title": "司法突破、语言赋权与安全隐忧",
    "summary": "本期周报聚焦印度首位女性首席大法官的突破、马来西亚人权委员会支持医生不得实施女性生殖器切割的职业伦理规定、墨西哥将妇女权利手册译为67种土著语言等进展，同时关注伊朗女性在法律中的不平等、追踪标签威胁女性安全等议题。",
    "en": {
      "title": "Judicial Breakthroughs, Language Empowerment, and Safety Concerns",
      "summary": "This week's edition covers India's first woman Chief Justice, Malaysia’s human rights commission supporting the medical ethics rule against female genital mutilation by doctors, Mexico's translation of a women's rights handbook into 67 indigenous languages, as well as gender inequality in Iran and tracking tag threats to women's safety."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "B·V·纳加拉特纳",
      "name_en": "B.V. Nagarathna",
      "role": "法官",
      "role_en": "Judge",
      "region": "南亚",
      "why": "她将在2027年成为印度独立77年来首位女性首席大法官，此前印度最高法院从未有女性担任这一最高司法职位，她的履历打破司法系统长期由男性主导的局面。",
      "why_en": "She is set to become India's first woman Chief Justice in 2027, breaking a 77-year streak of male leadership in the country's top judicial post.",
      "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPV2RjRjQwUkRJa0I5bzhYNVVNUTB4ZUw3NndJbHE2YXpIUk1LZzRUYW5TdVczRWpQVGtLbld5bWZ2XzhEU1dEWGtrOFN0MURWMWZaM0dyYjNaNk9RZHR0aldrSk5VTXdhTUtTVF9ta2hNclBndmJKM1lvaVRjN29ubUFEWWwzanZiQ0pPejRTUV93V2lmSDJNNDlyejFQd2I5T25qdkphejBIVW4xSWdF?oc=5",
      "img": ""
    },
    "picks": {
      "film": "女人，未知",
      "book": "女性的权利",
      "art": "曹斐"
    },
    "sections": [
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "016-1",
            "t": "伊朗女性在生活和死刑面前遭遇不平等",
            "d": "一篇分析文章指出，伊朗女性在婚姻、继承、就业等日常生活中面临制度性不平等，在死刑判决中也因性别而处于更加不利的地位。",
            "body": [
              "法国媒体The Conversation发表分析指出，伊朗女性在生活的多个层面遭遇系统性不平等，包括婚姻、继承、就业和公共参与。在法律面前，她们与男性并不享有同等权利，这种不平等贯穿于日常生活的细节之中。",
              "在死刑问题上，伊朗的司法实践也存在性别差异。女性被告在涉及“道德犯罪”或家庭暴力反击等案件中可能面临更严厉的判决，法律解释和法官裁量往往带有性别偏见。女性在法庭上常被置于双重标准之下，同样的行为可能因性别而得到截然不同的量刑。",
              "这一分析揭示了法律文本与现实执行之间的性别鸿沟。国际人权组织长期关注伊朗女性权利状况，该文进一步说明了在变革法律之前，女性在司法系统中的脆弱地位难以改善。性别不平等不仅是法律条文的问题，更是整个司法文化和社会观念的反映。"
            ],
            "why": "死刑判决中的性别差异很少被单独讨论，女性可能因反击家暴而面临更重刑罚。",
            "en": {
              "t": "Iranian Women Face Inequality in Life and Before the Death Penalty",
              "d": "An analysis reveals that Iranian women face systemic inequality in marriage, inheritance, and employment, and are also disadvantaged in death penalty cases due to their gender.",
              "body": [
                "The Conversation published an analysis highlighting systemic inequality faced by Iranian women in areas such as marriage, inheritance, employment, and public participation. Women do not have the same legal rights as men.",
                "Gender bias also exists in death penalty cases, where women defendants may face harsher sentences in cases involving 'moral crimes' or self-defense against domestic violence. The analysis underscores the deep gender gap in Iran's legal system."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "The Conversation",
            "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxPdGRFajZ3V0Z2dWlhS2d1aHVoZlBRN0RLdVNyLW5haEprQnl4QkdQZUtvWFVCQmFtVzZGRVhIMFNXQk52MW9xbEpvdjh1YWlPbjR2MUhJdUlWbjc5S2RhaURHOS1jLTAzbXdSQ0ZiLVlNV3pLVmszTHB0amEtODZLMFZrcVJBdURxUU5lcDZETFdyU3NmTmlWVjZkNDBzdw?oc=5",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "016-2",
            "t": "印度女性法官纳加拉特纳有望成为该国首位女首席大法官",
            "d": "印度最高法院法官B·V·纳加拉特纳预计将在2027年成为印度独立以来首位女性首席大法官，打破该国司法系统77年的男性主导局面。",
            "body": [
              "印度最高法院法官B·V·纳加拉特纳按资历将可能在2027年接任首席大法官一职。若成行，她将成为印度自独立以来第一位女性首席大法官，结束长达77年由男性担任该职的历史。这一消息由马来西亚媒体Varnam Malaysia报道。",
              "印度女性在法律职业中的占比长期偏低，最高法院女性法官人数极少。尽管近年来有更多女性进入司法系统，但顶层领导职位仍由男性主导。纳加拉特纳法官此前曾公开就性别平等议题发表意见，强调女性在司法中的代表性不足。",
              "这一潜在任命被视为印度司法系统性别平等的标志性事件，也可能激励更多女性投身法律行业。但评论指出，单一人事变化难以解决女性在司法体系中的结构性障碍，晋升渠道和提名机制仍需进一步改革。"
            ],
            "why": "印度独立77年来从未有女性担任首席大法官，纳加拉特纳的履历将终结这一长期空白。",
            "en": {
              "t": "India's Justice Nagarathna Set to Become First Woman Chief Justice in 2027",
              "d": "India's Supreme Court judge B.V. Nagarathna is likely to become the country's first woman Chief Justice in 2027, ending 77 years of male leadership of the judiciary.",
              "body": [
                "Justice B.V. Nagarathna is poised to become India's first woman Chief Justice in 2027. If confirmed, she will break a 77-year streak of male leadership at the top of India's judiciary, according to a report by Varnam Malaysia.",
                "Women remain greatly underrepresented in India's higher judiciary, and top leadership roles have historically gone to men. Her expected elevation is seen as a landmark moment, though structural barriers for women in the legal profession remain."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Varnam Malaysia",
            "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPV2RjRjQwUkRJa0I5bzhYNVVNUTB4ZUw3NndJbHE2YXpIUk1LZzRUYW5TdVczRWpQVGtLbld5bWZ2XzhEU1dEWGtrOFN0MURWMWZaM0dyYjNaNk9RZHR0aldrSk5VTXdhTUtTVF9ta2hNclBndmJKM1lvaVRjN29ubUFEWWwzanZiQ0pPejRTUV93V2lmSDJNNDlyejFQd2I5T25qdkphejBIVW4xSWdF?oc=5",
            "region": "南亚"
          },
          {
            "id": "016-3",
            "t": "韩国性别平等部建议改善多项政策以促进性别平等",
            "d": "韩国性别平等部发布2025年特定性别影响评估结果，建议对多项主要政策进行改进，以消除性别歧视并推动实质性平等。",
            "body": [
              "韩国性别平等部公布了2025年特定性别影响评估的结果，并向相关部门提出了主要政策的改进建议。该评估旨在审查现有政策对男女的不同影响，找出可能造成性别差距的条款。",
              "特定性别影响评估是韩国推进性别主流化的重要工具。通过分析政策在就业、福利、安全等领域对性别的影响，找出可能加剧不平等的条款，并提出修正方向。这一机制自实施以来已覆盖多项国家政策。",
              "评估结果的公开和建议的提出，体现了韩国政府在性别平等制度化方面的持续努力。然而，政策建议能否被采纳并落实，仍取决于各部门的政治意愿和资源投入，公众监督也至关重要。"
            ],
            "why": "韩国政府主动评估政策对性别的不同影响，而不是只在事后补救，这种机制值得注意。",
            "en": {
              "t": "South Korea's Gender Ministry Recommends Policy Improvements for Gender Equality",
              "d": "South Korea's Ministry of Gender Equality released the results of its 2025 gender impact assessment, recommending improvements to major policies to eliminate gender discrimination.",
              "body": [
                "South Korea's Ministry of Gender Equality published the results of its 2025 gender impact assessment and recommended improvements to several major policies. The assessment aims to examine how policies affect men and women differently.",
                "Gender impact assessment is a key tool for gender mainstreaming in South Korea. The ministry's recommendations highlight areas where policies may inadvertently widen gender gaps, but implementation depends on political will and resources."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "베이비뉴스",
            "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1KX3NrdENsd18xSzFtWS1JSHg3SXh3aW1iNXV0XzdpcTcwY05fYVdOMGFldTVob1FMY1hqWnM4UDA1b0VvMGdLN09xaHljaFdZNm9sc1NoUTFYVEVvQUZlRFpTY2NYaG9WcVdXNg?oc=5",
            "region": "东亚"
          },
          {
            "id": "016-4",
            "t": "巴西面临挑战：让所有遭受暴力的女性获得服务",
            "d": "巴西第四个国家妇女政策计划将普及对遭受暴力女性的服务列为主要挑战之一，突显该国在保障女性安全与救助方面仍存在覆盖缺口。",
            "body": [
              "巴西启动第四个国家妇女政策计划（4º PNPM），其中“普及对遭受暴力女性的服务”被列为关键挑战。这表明在巴西，许多遭受暴力的女性仍无法平等获得庇护、医疗和法律援助。",
              "巴西女性遭受家庭暴力和性别暴力的比例较高，但服务资源集中在城市，偏远地区和低收入群体往往难以获得及时支持。此前政策计划未能完全解决服务可及性问题，一些地方的救助站和热线覆盖不足。",
              "将“普及”明确写入国家计划，意味着政府承认此前的救助体系存在结构性不足。能否落实将影响大量女性的安全与恢复，也需要财政和基层网络的持续投入。"
            ],
            "why": "一个国家把“普及服务”列为挑战本身，就说明许多受害女性至今仍求助无门。",
            "en": {
              "t": "Brazil Faces Challenge of Universal Access to Services for Women Victims of Violence",
              "d": "Brazil's fourth National Plan for Women's Policies lists universal access to services for women victims of violence as a key challenge, highlighting persistent gaps in protection.",
              "body": [
                "Brazil launched its fourth National Plan for Women's Policies (4º PNPM), which identifies universal access to services for women victims of violence as a major challenge. Many women still lack equal access to shelters, healthcare, and legal aid.",
                "Violence against women remains high in Brazil, but services are concentrated in urban areas, leaving rural and low-income women underserved. The explicit inclusion of universal access signals recognition of structural inadequacies in the current support system."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "RADAR DIGITAL BRASÍLIA",
            "url": "https://news.google.com/rss/articles/CBMi1wFBVV95cUxOV2t3empvVW5BNGhUMDNHRUFVNV9Ga2pacHVLcmQydUI0MU9POVU1MlhqbFJ3SmFmVWpsd3J3dzJhRTVHajNra0Z4ME82Y3B4TzExSDBia1gyZWxubThSZjhhSjJXX3diMUFISFNPSVc0LXNtM3FEQ0ZweENCMVIzS1hvRXZkdTdPZURua3MtM0thME9UdHRVc1RZUnFhSzV6RmpYOHBoaGRlZHpXQU9WNjhGSzJhclBxNmY0SVBFOC1id0RzcXNVSFNjbWE0VlQ3VHBhbjNNYw?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "016-5",
            "t": "马来西亚人权委员会支持禁止医生实施女性生殖器切割的职业伦理规定",
            "d": "马来西亚人权委员会2026年12月23日支持马来西亚医药理事会2025年职业伦理指引中的规定：注册医生不应实施女性生殖器切割。这并非新出台的全国性刑事禁令。",
            "body": [
              "马来西亚人权委员会（SUHAKAM）2026年12月23日发表声明，支持马来西亚医药理事会（MMC）关于禁止医生实施女性生殖器切割（FGM）的职业伦理规定。",
              "MMC于2025年11月25日采用的职业实践伦理冲突指引（第二版）第11节指出，从伦理、医学和健康角度应禁止女性割礼。该职业规范针对注册医生；不能据此认定马来西亚近期通过了全国性刑事禁令。",
              "SUHAKAM的声明强调妇女及女童免受伤害的权利。职业伦理规则能规范医生的行为，但非医疗场所的相关做法及规则执行仍需持续关注。",
              "勘误（2027-01-01）：原文将上述职业伦理指引误写为近期出台的禁令，并称此前部分允许“象征性”切割，后者未获所引文件支持。现已核正规定的日期、适用对象与性质，并删除未经证实的表述。"
            ],
            "why": "职业伦理规则与全国性刑事立法不能混为一谈。保护身体自主权既需要明确医生责任，也要关注执行和非医疗场所。",
            "en": {
              "t": "Malaysia’s Human Rights Commission supports medical ethics rule against female genital mutilation",
              "d": "On 23 December 2026, Malaysia’s Human Rights Commission backed a 2025 Malaysian Medical Council ethics guideline against female genital mutilation by doctors. This was not a newly enacted nationwide criminal ban.",
              "body": [
                "On 23 December 2026, the Human Rights Commission of Malaysia (SUHAKAM) issued a statement supporting the Malaysian Medical Council (MMC) professional ethics prohibition on doctors performing female genital mutilation (FGM).",
                "Section 11 of the second edition of the MMC guidelines on ethical implications of doctors in situations of professional practice conflict, adopted on 25 November 2025, states that female circumcision should be prohibited on ethical, medical and health grounds. The professional standard addresses registered doctors; it does not establish a newly enacted nationwide criminal prohibition.",
                "SUHAKAM’s statement emphasises the rights of women and girls to protection from harm. Professional standards govern doctors’ conduct, while implementation and practices outside healthcare settings warrant continued attention.",
                "Correction (2027-01-01): The original article described the ethics guideline as a recently introduced ban and asserted that some ‘symbolic’ cutting had previously been permitted. The cited documents do not substantiate the latter claim. We have clarified the guideline’s date, scope and nature and removed the unsupported assertion."
              ],
              "why": "A medical ethics standard is not synonymous with nationwide criminal legislation. Protecting bodily autonomy requires attention both to doctors’ responsibilities and to enforcement and non-medical settings."
            },
            "img": "assets/img/body-choice.png",
            "src": "SUHAKAM · 2026-12-23",
            "url": "https://suhakam.org.my/wp-content/uploads/2026/12/Kenyataan-Media-No.-90-2026_SUHAKAM-Puji-Inisiatif-Progresif-Majlis-Perubatan-Malaysia-MMC-Dalam-Melindungi-Wanita-Dan-Kanak-Kanak-Perempuan-Daripada-Amalan-Memudaratkan.pdf",
            "region": "东南亚",
            "additionalSources": [
              {
                "src": "Malaysian Medical Council · v2/2025 §11, p.24; p.31",
                "url": "https://mmc.gov.my/wp-content/uploads/2025/12/ETHICAL-IMPLICATIONS-OF-DOCTORS-IN-SITUATIONS-OF-PROFESSIONAL-PRACTICE-CONFLICT.pdf"
              }
            ],
            "modified": "2027-01-01"
          }
        ]
      },
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "016-6",
            "t": "墨西哥将妇女权利手册翻译成67种土著语言",
            "d": "墨西哥官方机构将妇女权利手册翻译成67种土著语言，旨在让更多偏远地区女性了解自身权利，打破语言障碍造成的服务与信息隔绝。",
            "body": [
              "墨西哥国家原住民研究所将《妇女权利手册》翻译成67种土著语言，以覆盖更多语言少数群体。此举旨在让偏远地区的女性能够用母语了解法律赋予她们的基本权利。",
              "墨西哥拥有丰富的土著语言，但许多土著女性因语言不通难以获取法律援助和公共服务。权利信息的缺失使她们在遭受暴力或不公时更难求助。翻译工作将显著扩大信息的可及性。",
              "语言赋权被视为性别平等的基础设施。这一行动不仅认可了语言多样性，也承认土著女性在权利传播中的特殊处境，为后续的社区推广和司法救助创造了条件。"
            ],
            "why": "一个国家把妇女权利手册做成67种语言，说明官方承认权利信息不能只停留在主流语言里。",
            "en": {
              "t": "Mexico Translates Women's Rights Handbook into 67 Indigenous Languages",
              "d": "Mexico's national indigenous institute translated a women's rights handbook into 67 indigenous languages, aiming to break language barriers that exclude many women from vital information.",
              "body": [
                "Mexico's National Indigenous Institute has translated a women's rights handbook into 67 indigenous languages, making legal rights more accessible to women in remote communities.",
                "Many indigenous women face language barriers that prevent them from accessing legal aid and public services. This translation effort recognizes linguistic diversity and the specific challenges indigenous women face in claiming their rights."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Sin Embargo",
            "url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxQMnNKNUZDUGt4Y203UEFuQUp3UVpaN1pOSnJMbVlQczhoMTZ2UDZIM0FmQ1V5VTNwU29EUThBeEhHYWFielFOVXUzU1VRajZ4TnIxcC1mSWRwem1jcVF3V1pmcVhfd0xRQTJyQTF1RF8yVjloNllhSE9ibkpsZjBTTEdOMXFEMFFVRlNCMG9wazdXWHVGVzZIY1ZmS25PV2RMSkoyalF1XzN1MmFtcDdQMzFfNEtCVEVpZjM1Wg?oc=5",
            "region": "拉美"
          },
          {
            "id": "016-7",
            "t": "美国加州将举办‘女性权利即人权’展览",
            "d": "美国加州克莱蒙特将于1月11日举办题为“女性权利即人权”的展览，通过艺术作品和文献呈现女性权利运动的历史与现状。",
            "body": [
              "美国加州克莱蒙特的Wignall博物馆将于1月11日举办一场名为“女性权利即人权”的展览。展览将展出与女性权利运动相关的作品和资料。",
              "“女性权利即人权”这一口号源自1995年北京世界妇女大会，此后成为全球女性运动的共识。此次展览可能聚焦该口号的历史脉络和当代意义，结合本地艺术家的创作。",
              "在地方社区举办此类展览，有助于将全球性别平等议题带回日常生活。它也提醒人们，女性权利不是抽象概念，而是与每个人的生活紧密相关。"
            ],
            "why": "把一个全球口号带进社区展览，说明女性权利议题需要反复在日常空间被看见。",
            "en": {
              "t": "California Museum to Host 'Women's Rights Are Human Rights' Exhibition",
              "d": "The Wignall Museum in Claremont, California will host an exhibition titled 'Women's Rights Are Human Rights' on January 11, featuring artworks and documents on the history of women's rights.",
              "body": [
                "The Wignall Museum in Claremont, California will present an exhibition titled 'Women's Rights Are Human Rights' on January 11, showcasing works and materials related to the women's rights movement.",
                "The phrase originated from the 1995 Beijing World Conference on Women and has since become a global rallying cry. The exhibition brings this message into a local community space, reminding visitors that women's rights are not abstract but deeply personal."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Claremont COURIER",
            "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxQdkxZRXlPNjNHZ24yb3VyRFdmTGNzMzJJczlTQjNjNVl2X3ZremltUnBoRllJN084WG5YeXFsWHVfbndsVnJTazZlSEZJc1E0LUh0ck5YcUR0NnBTZWhNYUJ1UUNXMjJvcUs3QWFNMGJOUEVKazdEZ0x3aWM0YnYtR2NaYS1sWkFleEpJNWhidHVZUUVNUFdIM3otTno4alVCbXMxc3ZGYw?oc=5",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "016-8",
            "t": "1970年代为女权发声的女孩成为顶级律师",
            "d": "一段1970年代视频中为女性权利辩论的女孩，如今已成为资深律师。她的人生轨迹显示早期女性主义教育对个人职业选择的深远影响。",
            "body": [
              "《独立报》报道，一段1970年代的视频在网络上广泛传播，视频中两名女孩就女性权利进行辩论。其中一位女孩后来成为了一名资深律师，她的故事近日被重新发现。",
              "1970年代正值第二波女性主义浪潮，许多女孩在教育和家庭环境中开始接触性别平等观念。视频中的辩论反映了当时社会对女性角色的争论。这位女孩将年少时的信念延续到了法律职业中。",
              "这一故事展示了女性主义思想如何塑造个人命运，也提示早期教育在改变性别观念方面的作用。但个人成功并不等于制度改变，女性在法律界仍面临晋升和薪酬方面的不平等。"
            ],
            "why": "一段几十年前的视频再次走红，让人看到女性主义如何在一个女孩身上生根发芽。",
            "en": {
              "t": "Girl Who Argued for Women's Rights in 1970s Clip Became a Top Lawyer",
              "d": "A girl who argued for women's rights in a viral 1970s video went on to become a senior lawyer, showing how early feminist education can shape a career.",
              "body": [
                "The Independent reported that a video from the 1970s showing two girls debating women's rights has resurfaced online. One of the girls later became a senior lawyer.",
                "The clip reflects the second-wave feminist era, and her story illustrates how early exposure to gender equality ideas can influence a person's path. However, women still face barriers in the legal profession."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "The Independent",
            "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxNOXZldk1maXFrYWQwb0NaenU1WVFXcGdXakZuUDR2QmNZUVFFZHhKX1MzVzJnRUxhQU1GM3VtOUxlX0FmRGJKLTZnR0hta3BWcVczanNOMXZSYU5ZOEpZZW43TnRBNTR1YXBscms1cVV5STNBWjJNMjFjcXpVbUtTOVA0UUZuX3kxWVJxM0diYzN0NHFZTlRxT0pvdldDazQ?oc=5",
            "region": "全球"
          }
        ]
      },
      {
        "cat": "体育",
        "en_cat": "Sports",
        "items": [
          {
            "id": "016-9",
            "t": "天空体育获女子巡回赛转播权 首个女子巡回赛将举行",
            "d": "英国天空体育获得2027年女子巡回赛转播权，并将首次纳入女子系列赛。这标志着女子体育在媒体曝光和商业价值上获得更多认可。",
            "body": [
              "英国天空体育宣布获得2027年Howden女子巡回赛的转播权，并首次增设女子巡回赛。该赛事将在新西兰举行，是女子橄榄球的重要赛事。",
              "女子体育长期面临媒体曝光不足和转播资源匮乏的问题。此次转播权的出售被视为女子体育商业价值提升的信号。此前女子赛事往往被安排在次要频道或非黄金时段。",
              "更多转播意味着更多观众和赞助，能推动女子运动员的职业化发展。但评论认为，女子体育仍需要稳定的媒体投入和公平的酬劳分配，才能实现长期增长。"
            ],
            "why": "女子巡回赛首次被纳入主流体育转播，不再是男子赛事的附庸。",
            "en": {
              "t": "Sky Sports Acquires Rights to Inaugural Women's Tour",
              "d": "Sky Sports secured broadcast rights for the 2027 Howden Women's Tour, marking the first time a women's tour will be included in its coverage, signaling growing commercial value for women's sports.",
              "body": [
                "Sky Sports announced it has acquired the rights to the 2027 Howden Women's Tour, which will be held in New Zealand. This is the first time a women's tour has been included in such a deal.",
                "Women's sports have long suffered from limited media exposure and broadcast resources. This deal is seen as a step toward greater visibility and commercialization for women's rugby, though sustained investment is needed."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "Sky Sports",
            "url": "https://news.google.com/rss/articles/CBMi7wFBVV95cUxNLTF1WGNadUNTZlZWczMydXd2WU5ZWGtGSGs5Vm5nTlpoNVNwdl9tNWFHSDlESkxRVy12N29USjZWc2xBaVF1czJpLVVJamVmTERwM0hadjA3SnRUemJvRGFiNTM2aXhkUzNfX0I1WGR4ZERqZ2tZSkVnUW1ONVhiRm5QYmlwbzNHZEVjd0FReWhBLVE2TTMtVUNzVTRlWi1SZS10UmJTTWV0blNnb01KMU4zeC1mRU03empDdlNXQjZuV0tXSUUwNUJja3dKMk9kTnRhaDM4dWd2UDZoNkUyMjlqOFJCUm9Ga1JoLUJtaw?oc=5",
            "region": "欧洲"
          }
        ]
      },
      {
        "cat": "科技与公益",
        "en_cat": "Tech & Philanthropy",
        "items": [
          {
            "id": "016-10",
            "t": "女性夜间外出后背包上发现追踪标签",
            "d": "BBC报道称，多名女性在夜间外出后发现自己随身物品上被放置了追踪标签，引发对女性安全和隐私的担忧。此类设备可能被用于跟踪或骚扰。",
            "body": [
              "BBC报道，一些女性在夜间外出后，在自己的包或随身物品上发现了不属于自己的追踪标签。这些标签通常用于追踪物品，但被恶意放置在女性身上，可能用于跟踪。",
              "追踪标签体积小、易隐藏，且可与手机应用配合定位。女性在夜店、酒吧或公共交通等场所可能成为目标。事发后，受害者往往难以确定标签是何时被放置，也不知道是谁所为。",
              "此类事件凸显了科技产品被滥用带来的新型安全风险。现有法律对恶意使用追踪设备的规定尚不完善，女性需要提高警惕，同时社会也需推动平台和制造商加强反跟踪设计。"
            ],
            "why": "追踪标签本用于找钥匙，却被用来跟踪女性，技术中性背后藏着明确的性别风险。",
            "en": {
              "t": "Women Find Tracking Tags on Bags After Nights Out",
              "d": "BBC reported that several women found tracking tags on their bags or belongings after nights out, raising concerns about safety and privacy. Such devices can be used for stalking or harassment.",
              "body": [
                "BBC reported that some women discovered tracking tags on their bags or personal items after nights out. These tags are typically used to locate lost items but were maliciously placed on women, potentially for tracking.",
                "Tracking tags are small, easy to hide, and can be paired with phone apps for location. The incidents highlight a new safety risk from technology misuse, and existing laws on malicious use of tracking devices remain inadequate."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "BBC",
            "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFA5RlVyUVpHQmlldmxfWUFmbkt3dlBubC1RSlg3aXBLOXNKZ21VZW5qN09ZMDlmenB3SXRuRllYUmJrNUM2aXVhMzQtWEVTcHoxakxnZ2dKbHlXU3M?oc=5",
            "region": "全球"
          }
        ]
      }
    ],
    "modified": "2027-01-01"
  },
  {
    "id": "015",
    "date": "2026-12-18",
    "period": "2026.12.14 – 2026.12.20",
    "title": "女性权利在全球的进与退：从地方项目到街头抗议",
    "summary": "本期关注从韩国职场支持到美国堕胎政治、哥伦比亚跨性别囚犯权利，以及非洲女性行动者的数字安全。政策和司法在推进，但结构性阻力仍在。",
    "en": {
      "title": "Women's Rights Update: Local Gains and Structural Pushback",
      "summary": "This week covers South Korea's workplace support, US abortion politics, transgender prisoners' rights in Colombia, and African women defenders' digital safety. Progress coexists with structural resistance."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "索拉娅·特罗尼克",
      "name_en": "Soraya Thronicke",
      "role": "参议员 / 女性权益倡导者",
      "role_en": "Senator / Women's rights advocate",
      "region": "拉美",
      "why": "作为巴西参议员，她在离任前公开回顾自己在国会为女性权益所做的工作，将反家暴与女性政治参与置于个人立法履历核心，使性别议题在告别声明中变得可见。",
      "why_en": "As a Brazilian senator, she used her farewell speech to foreground her work on women's rights, making gender equality visible in her legislative record.",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxQMlVFMUhocHFRYTVNNTl1MEkyZl96WTB1ckJqYllsRjZLLTNTV1E1VE9PNHBld2tkd1ExbGZ5TDVEc1pQMGR2dlE0VHpRRmUtakNodTIydTllT2VkSE95MXNCY0xCNUdqN0RGWHBGSmZPNHdaNVI5UGs4RDBUdUp4dXNoQW9famh4VHlqeHRlRklhTjFlc1Y1clVWd3JRTFd4dERfTVdwT01ZY2YzdDliNUw0NGRoS3R0Vnc?oc=5",
      "img": ""
    },
    "picks": {
      "film": "何以为家",
      "book": "黑暗的左手",
      "art": "玛丽·卡萨特"
    },
    "sections": [
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "015-1",
            "t": "欧盟在塞拉利昂启动女性权利项目纪念人权日",
            "d": "欧盟在塞拉利昂启动女性权利项目，以纪念人权日。项目旨在推动性别平等与女性权益，尤其关注社区层面的赋权和法律保护。",
            "body": [
              "欧洲联盟在塞拉利昂启动一项女性权利项目，将人权日作为发布契机。欧盟对外行动署12月15日发布消息称，该项目将在当地社区推进性别平等、女性教育和法律支持，以回应女性面临的系统性不平等。",
              "塞拉利昂在经历长期冲突后，女性仍承受较高的贫困率和性别暴力。国际援助常将女性权利作为发展指标，但项目成效取决于与本地组织的合作深度。此次启动表明国际社会对西非女性议题的持续关注。",
              "外国资助项目若只重视短期可见成果，可能削弱本地女性自主性。真正的赋权需要转让资源与决策权，而非仅复制外部议程。该项目能否转化为长期机制，是评估其价值的关键。"
            ],
            "why": "欧盟选择在人权日启动项目，把女性权利放在国际援助的显眼位置。",
            "en": {
              "t": "EU launches women's rights project in Sierra Leone",
              "d": "The European Union marked Human Rights Day with a new women's rights project in Sierra Leone, aiming to advance gender equality at community level.",
              "body": [
                "The EU launched a women's rights project in Sierra Leone on December 15, according to the European External Action Service. The project targets gender equality, women's education, and legal support in local communities.",
                "Women in Sierra Leone face high rates of poverty and gender-based violence. The effectiveness of such projects depends on deep collaboration with local organizations and whether power and resources are genuinely transferred."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "EEAS",
            "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxQUWI4d2ZTaVo5aHk0MnJ2eEl0OUtJcEtjM3BNM0F3aWg1VmFWSEE2bTlyM2VobTBkRUFWaG8xaV9zVUR5ZmtQV3BiWkl4anFJUmVfLWl0WjRoM1pobjZiQ28xTjFaSGY4WEhQVG40VHFBYVBhWGV1VVU0WnAwYlcxcTRmUktJRUtJT0RIendwYmM4b2FMcE04Q1YyRDlDZHZYT2c1WXNVamN4ckV2azM2eGtZZ2xxX0szRjFFUFZwRQ?oc=5",
            "region": "非洲"
          },
          {
            "id": "015-2",
            "t": "联合国妇女署呼吁将阿富汗女性权利置于每次接触优先",
            "d": "联合国妇女署代表发表讲话，敦促各方在与阿富汗的每一次接触中优先考虑妇女和女童权利，避免以地缘利益牺牲女性基本自由。",
            "body": [
              "联合国妇女署发布讲话，强调在与阿富汗的所有接触中，应将妇女和女童的权利作为优先事项。该讲话于12月10日发布，正值国际人权日前后，反映了联合国对阿富汗女性处境持续恶化的担忧。",
              "阿富汗女性在塔利班统治下面临教育、就业和公共活动的系统限制，许多女性已无法正常上学和工作。国际机构在提供援助和开展对话时，往往需要在人道准入与权利保障之间寻求平衡。",
              "把女性权利列为“每次接触的优先事项”，意味着任何援助、外交或经济合作都不能回避性别议题。但现实中，各方常以稳定和经济利益为由降低标准，使女性权利成为可被交换的筹码。这一呼吁因而具有警示意义。"
            ],
            "why": "联合国明确要求在每次接触中优先处理女性权利，说明这一议题经常被其他利益盖过。",
            "en": {
              "t": "UN Women calls for Afghan women's rights to be a priority in every engagement",
              "d": "A UN Women speech urges all actors to prioritize the rights of Afghan women and girls in every engagement with Afghanistan.",
              "body": [
                "UN Women released a speech on December 10 calling for the rights of Afghan women and girls to be a priority in all engagements. The speech highlights concerns over systematic restrictions on women's education, work, and public life.",
                "Afghan women face severe limitations under Taliban rule. The statement warns that aid, diplomacy, and economic cooperation must not set aside gender equality in exchange for stability or access."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "UN Women",
            "url": "https://news.google.com/rss/articles/CBMi2AFBVV95cUxNS1hldFgtUnVEMXdRb2g5NlN6VVQ5RzVlb0RyTlpPSktTZmZ1VTdKeXlDTGN6cXpZbDU2Ull6ME5qdUQtRTZpSFc0elRFX2hiUGFsZWF1X0YtaWppczN5d05oUHlHQlVSUTZqSTVlNkFwVGlXZ2RTZTFYbl9fVkZWNGpOUTdWTExoZG9lSlMtcjJpSnFKbU5WV3U3MzhyQTNKT2FybThfTmg2Wl9pWWdfbjF2U3lhSmxxUnFnaXZHSGhNTVBCSGVxU3J2Tm5xWFhjZU5RUGxHbHk?oc=5",
            "region": "全球"
          }
        ]
      },
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "015-3",
            "t": "加拿大三女子举“安大略女性说不”牌被捕案进入宪章审理",
            "d": "安大略省三人因未按警方要求放下“Women of Ontario Say No”标语被逮捕，案件进入法院。辩护方以宪章权利挑战执法，关注抗议自由与性别议题表达边界。",
            "body": [
              "加拿大安大略省法院正在审理一起涉及三名女性的宪章挑战案件。三人因未按要求放下写着“Women of Ontario Say No”的标语被逮捕，随后将执法行为诉诸法庭。案件于12月16日由CBC报道，重点在于逮捕是否侵犯了加拿大《权利与自由宪章》所保障的表达与集会自由。",
              "该标语出现在安大略省围绕教育政策与女性权益的公共争论中。抗议者用简短的文字表达对某项政策的不满，警方则以维持秩序为由要求移除。类似事件在加拿大并不常见，因此执法边界引发了关于警察裁量权和政治表达空间的讨论。",
              "此案的意义不仅在于三名女性能否免于处罚，还在于法庭如何界定“合理限制”与“不合理干预”。如果逮捕被认定为合理，可能会给未来针对女性议题的街头表达带来寒蝉效应；若被推翻，则能进一步明确公共空间中的抗议自由。"
            ],
            "why": "三人因为一块标语被逮捕，说明看似温和的女性议题表达也可能被当作秩序问题处理。",
            "en": {
              "t": "Women's rights sign arrests in Ontario lead to Charter challenge",
              "d": "Three people were arrested in Ontario for not putting down \"Women of Ontario Say No\" signs. The court now hears a Charter challenge over freedom of expression and assembly.",
              "body": [
                "A court in Ontario heard a Charter challenge after three people were arrested for refusing to put down signs reading \"Women of Ontario Say No.\" CBC reported the case on December 16. The arrest has raised questions about whether police overstepped limits on freedom of expression.",
                "The signs relate to public debate over education policy and women's rights in Ontario. If the arrests are upheld, future protests on women's issues may face stronger restrictions. If struck down, the case could clarify protections for political speech in public spaces."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "CBC",
            "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxOcTcwd2dya1J3eFhJU19JakJSdm9MeHZ1TVRTM29fRjM5LUJmYXVpWmNpOGhveEdnc1cyOHFpaEpBZTEzWGs1STFEUHJnc0tPN1VLTjVlVG9oUW9tMzY3Sk5tUjFYemdIb0pLTWNKVEdwU1Vwd2VnNS0zbGpjeHBsV3ozTVF6aUVOSFdkY2V5NThrdEpiSzdzTlF0Wkt0TnlhNGc1WThNbWsyaWY1bU9oZDFqSmc?oc=5",
            "region": "北美"
          },
          {
            "id": "015-4",
            "t": "哥伦比亚宪法法院命令保障卡塔赫纳监狱跨性别女性健康与权利",
            "d": "哥伦比亚宪法法院就跨性别女性在卡塔赫纳监狱的健康与权利作出裁定，要求监狱提供必要医疗与尊严保障。裁决源自国家监察专员办公室提起的监护诉讼。",
            "body": [
              "哥伦比亚宪法法院裁定，卡塔赫纳监狱必须保障跨性别女性被监禁者的健康与基本权利。此裁决源于哥伦比亚监察专员办公室提起的监护诉讼，指出监狱未能提供适当的性别确认医疗和人格尊严保护。Pulzo于12月18日报道了这一司法进展。",
              "跨性别者在监禁期间经常面临双重歧视：既因性别身份被排斥，又难以获得与其身份相符的医疗服务。在拉美多国，监狱系统缺乏针对跨性别者的专项规范，导致健康权、隐私权和安全权被系统性忽视。",
              "法院的裁定将跨性别者权利从一般性政策宣示推进到可执行的具体命令，可能为该国其他监狱提供判例。但执行效果仍取决于监狱管理人员的配合与持续监督，否则可能只是纸面胜利。"
            ],
            "why": "宪法法院专为一名跨性别女囚下令保障医疗，说明问题严重到必须司法介入。",
            "en": {
              "t": "Colombia's Constitutional Court orders prison to protect trans women's rights",
              "d": "The Constitutional Court in Colombia ordered a Cartagena prison to guarantee health and rights for transgender women. The ruling came after a defender's office lawsuit.",
              "body": [
                "Colombia's Constitutional Court ordered Cartagena prison to guarantee health and basic rights for transgender women inmates. The ruling followed a lawsuit by the Ombudsman's Office. Pulzo reported the decision on December 18.",
                "Transgender people in prison often face discrimination and lack access to gender-affirming care. In Latin America, prison rules rarely address transgender needs, causing health and safety risks. The court's order may set a precedent for other detention facilities, but implementation remains uncertain."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Pulzo",
            "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxNNDBTVU9QbXRVeXNDd1MyeVh5VXdnNEJJbENybkhTbXczRklNM01nR25QMHoyVENxYnFpeTE1UDJNQ2RZa0NkZmZXa215cVhZcmZ1b19JTjhsRzNVMERSQnh6NE5qWGJEcEhIUXM4bGN5YjZCLWd3LU1PUGc3c3V2MmJEY1kzb2piTDRSUGZIUXZ0WWVFUV9TdGtEX05iNkV4bEpVcUpYM3N5RGstcS1aZkNpbzRSU1VKMUpXaFRyNHdMU1Z6SlBlZVVqNjVNdUXSAdQBQVVfeXFMTnhaRnBvTk9mQ2hxMG5saW5lVF9PTDdkTWFQYnVlSFBxamtPVVFhd0tBWE50LUdDSWUzNHNCd1ByZE5xZEJzTWhod241aE1TM2FWLTVqVUQxWnluZHBES2diUEUwR0EyZUpzc3ZRVDVUQVhZWFh0R3dpM1RicFo0V0FNTzRpcFl0VWJaS1JRUm1DcGZkRklYdmd5c01KanlMYUNhcWZqcGRfZnJaY1dua1h5a3hPOUFVaXp2VUFxc2Z1THgwVVU4dVFqRU9aa2lnZHZua1o?oc=5",
            "region": "拉美"
          },
          {
            "id": "015-5",
            "t": "巴西参议员索拉娅·特罗尼克离任前强调为女性权益辩护",
            "d": "巴西参议员索拉娅·特罗尼克在告别声明中回顾其在国会为女性权益展开的工作，将反家暴与女性政治参与等议题置于个人立法履历核心。",
            "body": [
              "巴西参议员索拉娅·特罗尼克在任期即将结束时发表告别声明，特别提到她在国会中为女性权益所做的努力。12月18日多家巴西媒体转述她的发言，称她将女性保护与反暴力议题作为自己重要工作方向，借此向公众总结立法成绩。",
              "巴西女性在政坛的代表性长期偏低，女性议员往往需要同时应对党派竞争与性别偏见。特罗尼克作为女性参议员，在任内多次围绕女性权益发言，使相关议题在国会内保持可见度，也为地方女性组织提供一定的政治支持。",
              "告别声明既是对个人工作的总结，也是一次政治表态。它提醒选民，女性权利议题在立法机构中并未占据稳固位置。随着其离任，相关议程能否由继任者继续推进，仍是未知数。"
            ],
            "why": "她选择在离任时刻专门讲述女性权益工作，说明这在其政治生涯中并不寻常。",
            "en": {
              "t": "Brazilian Senator Soraya Thronicke highlights women's rights in farewell",
              "d": "Senator Soraya Thronicke used her farewell statement to emphasize her work defending women's rights in Brazil's Congress.",
              "body": [
                "Brazilian Senator Soraya Thronicke highlighted her work on women's rights in a farewell statement reported on December 18. She presented anti-violence and women's political participation as key parts of her legislative record.",
                "Women remain underrepresented in Brazilian politics. Her remarks drew attention to the fragility of gender-related agendas in the legislature, as continued progress depends on whether successors maintain the same focus."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "São Gonçalo Agora",
            "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxQMlVFMUhocHFRYTVNNTl1MEkyZl96WTB1ckJqYllsRjZLLTNTV1E1VE9PNHBld2tkd1ExbGZ5TDVEc1pQMGR2dlE0VHpRRmUtakNodTIydTllT2VkSE95MXNCY0xCNUdqN0RGWHBGSmZPNHdaNVI5UGs4RDBUdUp4dXNoQW9famh4VHlqeHRlRklhTjFlc1Y1clVWd3JRTFd4dERfTVdwT01ZY2YzdDliNUw0NGRoS3R0Vnc?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "015-6",
            "t": "莫香农谷移民拘留所女性被转入单独监禁引发担忧",
            "d": "美国宾州莫香农谷ICE拘留中心有女性被转至单独囚室，一名在押者向外界透露此情况。该做法引发对移民女性身心健康的担忧。",
            "body": [
              "美国宾夕法尼亚州莫香农谷移民与海关执法局拘留中心内，有女性被转移至单独监禁。一名被拘留者向外界透露了这一情况，称该做法给她和其他女性带来巨大精神压力。TribLIVE.com于12月18日报道了该消息，目前尚不清楚官方为何采取这一措施。",
              "单独监禁在医学和心理学界被认为可能造成严重精神伤害，尤其是对被拘留的移民女性，她们往往经历过暴力或家庭分离。在美国，移民拘留并非刑事处罚，但被拘留者仍可能因管理原因被隔离，医疗与心理服务也经常不足。",
              "这种隔离做法引发争议：管理者可能以安全或调查为由，但缺乏透明说明。对处于移民系统中的女性而言，单独监禁会放大脆弱性，也可能构成违反基本人道标准的对待。公众对拘留中心内部监督提出更高要求。"
            ],
            "why": "女性被拘留者被单独隔离，缺少公开解释，本身就是一个反常信号。",
            "en": {
              "t": "Women at Moshannon Valley ICE detention moved to solitary cells",
              "d": "Women detained at a Pennsylvania ICE facility were moved to solitary confinement, a detainee says. The move raises concerns about mental health and oversight.",
              "body": [
                "Women at the Moshannon Valley ICE detention center in Pennsylvania were moved to solitary cells, according to a detainee. The report by TribLIVE.com on December 18 says the move created serious psychological stress. No official explanation has been given.",
                "Solitary confinement can cause significant mental harm, especially for immigrant women who may have experienced violence or family separation. Immigration detention is not criminal punishment, yet isolation is sometimes used for administrative reasons. The lack of transparency has drawn criticism over detainees' basic rights."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "TribLIVE.com",
            "url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxPTFZ2d1Ztanp1S3o2bkFjNU1QQ0k0V0I1eldnc1hlbGZETmpONWYza01wYkZZZk5yamFZZXFQU2d6TV9VMzRRR296dE9XYnJjc053Tml5MHFOeXJLYTdtVS1CU2d0UzFTUDJsM3ExNDJ5Ym0xaDhRU0hod0JEREY4M2d3bEF1MnpBb2lSX1djdWFNT0RUMW9xa190ZV9tWlp5SXFoZjZjYWZiTmhRS0RpZjExVGNEQU1oUEwtQVR3?oc=5",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "015-7",
            "t": "韩国始兴产业园女性职业中心获性别平等部最高A级评价",
            "d": "始兴产业园女性职业中心在全国评估中获A级，显示其女性就业支持服务得到官方认可。韩国正在扩增女性创业辅导人力，但仍面临职业中断与低薪结构问题。",
            "body": [
              "韩国始兴产业园女性职业中心在性别平等与家庭部全国评估中获得最高A级。入选的官方信息称，该中心为女性提供职业规划、培训与再就业支持，成为地方女性就业服务的一个参考样本。此次评价结果由韩国媒体于12月18日报道，显示了中央政府对女性职业服务的认可。",
              "韩国女性长期面临生育后职业中断、回归岗位困难的问题。许多女性在孕期或育儿期离开劳动市场，再就业时往往进入低保障、低晋升空间的岗位。为了应对这一现象，韩国性别平等与家庭部近年持续在各地设置女性职业中心，并扩大创业支援专责人员，希望降低女性重新进入职场的门槛。",
              "A级评价虽然表明该中心服务质量达到全国较高水平，但地方女性就业仍受制于用工习惯和家庭照顾分工。如果政策只停留在评估和人力配置，而不改变企业内部晋升与工时制度，女性职业发展仍难以真正突破，这类中心也可能只能缓解部分求职困难。"
            ],
            "why": "地方女性职业中心获最高评级，说明基层服务被中央看见，但这类新闻平时很少被议论。",
            "en": {
              "t": "Women's career center in Siheung receives top A grade from gender equality ministry",
              "d": "A women's career center in Siheung was rated A in a national evaluation, recognizing its services for women's employment. South Korea is expanding entrepreneurship support staff but still faces career interruption for women.",
              "body": [
                "The Siheung Industrial Complex Women's Career Center received the highest A grade in a national evaluation by the Ministry of Gender Equality and Family. The center provides career planning, training, and re-employment support for women. The result was reported on December 18 and highlights official recognition of local women's employment services.",
                "South Korean women often face career interruptions after childbirth, and many return to low-paid, low-mobility jobs. The government has been expanding women's career centers and entrepreneurship support staff. However, unless workplace promotion and working-hour structures change, such centers can only partially ease women's employment difficulties."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "경기경제신문",
            "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFAtaFdXV3kta09rRjJFNVBQTjlrcHBVQnBkVjVwRmVkcDJwQ2NHeVJ2WVU5X3N0blUtelhXVFkycjNvUVFlVmZrZ01PaFpHX3FqakFRUjZXTUkyTThTeHRhWg?oc=5",
            "region": "东亚"
          }
        ]
      },
      {
        "cat": "生育权利",
        "en_cat": "Reproductive Rights",
        "items": [
          {
            "id": "015-8",
            "t": "反堕胎运动正试图将女性选票拉入美国政治博弈",
            "d": "美国反堕胎运动开始介入选举，试图把堕胎权之争转化为拉票工具。分析指出，这会让女性生殖自主在投票中被更直接地摆上台面，也放大保守势力的动员效果。",
            "body": [
              "关注堕胎议题的美国评论指出，反堕胎运动正在把目光转向女性选民，不再只强调胎儿生命，也开始用“保护女性”的话术影响选票走向。相关分析来自生育权利专栏作家杰西卡·瓦伦蒂，她在12月18日发表文章提醒，反堕胎阵营正试图重新包装限制堕胎的政策主张。",
              "去年以来，多个州在中期选举中围绕堕胎权进行公投，结果多次显示多数选民支持保障堕胎机会。反堕胎组织因此调整策略，不再只依赖最高法院或州议会，而是通过地方候选人、广告和女性面孔来拉拢中间选民，试图削弱支持选择权的投票动员。",
              "把女性作为目标选民，意味着生育问题被进一步政治化。支持者认为限制堕胎是保护生命，反对者则指出这是对女性身体自主的剥夺。当堕胎权进入选举周期，政策不再只是医疗议题，而成为党派竞争的筹码，女性个人选择也更容易被公共话语所吞没。"
            ],
            "why": "反堕胎运动不只推动立法，还直接瞄准女性选票，这种策略转向比法案更值得留意。",
            "en": {
              "t": "Anti-abortion movement turns to women's votes in US",
              "d": "US anti-abortion groups are targeting women voters, reframing abortion restrictions as protection. The strategy turns reproductive autonomy into an election tool.",
              "body": [
                "A reproductive rights commentary warns that the anti-abortion movement in the United States is increasingly targeting women voters. The author Jessica Valenti argues that groups are using \"protecting women\" language to influence elections, rather than focusing only on fetal life.",
                "After several state ballot measures showed majority support for abortion rights, anti-abortion organizations shifted tactics. They are now promoting local candidates and ads aimed at persuading middle-ground voters. This makes reproductive health a partisan battleground and puts women's bodily autonomy at the center of electoral contests."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "Abortion, Every Day | Jessica Valenti",
            "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNOFR6WmFERGFNVnZoei1PbUxYYVprT0stdEtmc0hEdDducG5kVDFZSWhVUWNka2VKMnppSXpMaFI5M1BwUHVJeFBWOEktcEtYNlh3T2UtcXViaVRvZ0RMcWVUMENnOFBtekVydE1XeGtmRHNsWmVWdkg4aVZySUJIY1ZGY1VmaTI5NTIwdnFMMEw2ZHB6S2p2UWdXLVlObzRsYUNPVlV6a0FsTk1Ncnc?oc=5",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "015-9",
            "t": "墨西哥城2026年共同投资计划强化33个社区项目以推动妇女自治",
            "d": "墨西哥城通过Coinversión 2026计划资助33个社区项目，重点提高妇女经济与生活自主能力。项目涵盖社区互助、就业和性别平等议题。",
            "body": [
              "墨西哥城政府表示，通过Coinversión 2026社会计划，共加强33个社区项目，以促进妇女的自主发展。官方消息称，这些项目围绕经济自立、社区事业和性别平等展开，本次结果于12月18日公布，体现地方层面对女性赋权的投入。",
              "社区项目通常比中央政策更贴近女性真实处境，尤其是低收入社区的女性往往难以获得正式就业和贷款。墨西哥城近年将性别平等纳入社会预算，Coinversión作为政府与民间合作机制，为小型项目提供资金和技术支持。",
              "该计划的成效还有待观察：33个项目虽数量有限，但若能持续运作，可在社区内部形成互助网络，减少女性对不稳定工作的依赖。不过，若资金集中于短期活动而缺乏后续支持，妇女自主仍可能难以制度化。"
            ],
            "why": "政府直接资助33个社区项目，把妇女自主从口号变成具体资金分配。",
            "en": {
              "t": "Mexico City program strengthens 33 community projects for women's autonomy",
              "d": "Mexico City's Coinversión 2026 program supported 33 community projects aimed at women's economic and social autonomy.",
              "body": [
                "The Mexico City government said it strengthened 33 community projects through the Coinversión 2026 program, focusing on women's autonomy. The announcement on December 18 highlighted support for economic self-sufficiency and gender equality at the community level.",
                "Such community-based projects often reach women whom formal employment and credit systems leave behind. However, the impact depends on sustained funding and follow-up. Without long-term support, gains in women's autonomy may not become permanent."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "CDMX",
            "url": "https://news.google.com/rss/articles/CBMikAJBVV95cUxNOVYzTHJCQTFlV3RCczBTaEl3OHQwWC1MR0ZTVjY5dEd0ZlV1UEoycXNtQVpSRnZMeE9LMk5MMi12ekoza05idTBUaTlaZ1I1ZldlMGFGNXhoNlIxUG8zbFctOFdCUDVWZTB0aWhEdFJnZ3pOSk1rejBLS1ZwRFJ0ZVlXVXZEcV9qbnRpMTRwbklJdE5uVFE4RGYydW9XQkstV1RsaUtMenJMZ1pUUXh5RHZLTHBRbVJDRFctSko5NXhabzRkaTVpVG84Y1BWY2xlYlcya2FkdzFYV0lERHp0RmtkM3M5UDNDR1VlX2NxdTd4S2c4MUpRd1hLWHBHRlV3eTBBc080QkZpdDFHV1N2Qw?oc=5",
            "region": "拉美"
          },
          {
            "id": "015-10",
            "t": "津巴布韦呼吁男性带头反对基于性别的暴力",
            "d": "津巴布韦有倡议呼吁男性主动参与反对性别暴力行动。该倡议认为，若不改变男性的沉默和纵容，仅靠女性维权难以改变现状。",
            "body": [
              "津巴布韦媒体Herald.co.zw报道，有倡议提出男性应带头参与反对基于性别的暴力。该消息于12月18日发布，强调性别暴力不只是女性议题，男性需要在社区、家庭和公共场所承担更多责任。",
              "在津巴布韦，性别暴力长期高发，许多案件因家庭内部压力或执法不足而未被报道。男性往往被视为问题的制造者，却很少被纳入预防教育。此次呼吁试图改变这一状况，推动男性从旁观者变为积极干预者。",
              "让男性参与反暴力，表面上是扩大动员范围，实则挑战了传统性别角色。它要求男性审视自身特权，并在亲密关系和社交圈中拒绝暴力和性骚扰。若不能触及男性气质中的支配逻辑，这类倡议可能停留在口号。"
            ],
            "why": "男性被要求带头反对性别暴力，这个转向本身暴露出过去运动里男性的缺位。",
            "en": {
              "t": "Zimbabwe calls on men to lead fight against gender-based violence",
              "d": "A new initiative in Zimbabwe urges men to take a leading role in preventing gender-based violence, challenging traditional male silence.",
              "body": [
                "A report by Herald.co.zw on December 18 highlighted calls for men in Zimbabwe to lead efforts against gender-based violence. The initiative argues that men must take responsibility in families and communities.",
                "Gender-based violence remains underreported in Zimbabwe, and prevention often excludes men. Engaging men requires confronting traditional gender roles and male silence around abuse. Without changing masculine norms, such campaigns may remain symbolic."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "Herald.co.zw",
            "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxQVFhmdmdJWklSMEI0bi15UnVfcTA1S19nRDB4TW5pVUpZYUljUmJ3MGw5S1lzRHRzTklhWVJSM0FwcGxsMVd1cFZ2X09FYlBoVDBPTGpSYlZoRHpMMVZjYkFLdUJBeUpxam5PekZUZndlaVR6TkJycDlQM3lMbjBDemZvekl0YzI1eEZWMlJBZ1RSUWZs?oc=5",
            "region": "非洲"
          }
        ]
      },
      {
        "cat": "科技与公益",
        "en_cat": "Tech & Philanthropy",
        "items": [
          {
            "id": "015-11",
            "t": "尼日利亚招募女性人权捍卫者参与数字民主韧性实验室",
            "d": "尼日利亚女权媒体发布招募，邀请女性人权捍卫者加入数字民主韧性实验室，学习对抗网络审查与数字威胁，强化在数字空间的安全能力。",
            "body": [
              "尼日利亚女权媒体发布通知，招募女性人权捍卫者参加“数字民主韧性实验室”。该项目面向在数字空间开展工作的女性，提供针对网络骚扰、审查和数字安全的支持。招募信息于12月17日公开，反映非洲女性行动者所面临的技术风险。",
              "女性人权捍卫者在社交媒体上常遭遇攻击、人肉搜索和虚假信息，却缺乏足够的技术与法律保护。尤其在冲突或政治敏感地区，她们的数字活动可能被监控，个人安全受到威胁。该实验室试图通过培训建立互助网络。",
              "该招募背后是数字时代性别暴力向线上迁移的结构性问题。若女性行动者被迫退出网络，公共讨论将更加单一。因此，提升数字韧性和集体响应能力，对维护公民空间与性别平等都有实际意义。"
            ],
            "why": "女性人权捍卫者需要专门训练来应对网络攻击，说明数字暴力已不是偶然个案。",
            "en": {
              "t": "Nigeria opens digital resilience lab for women human rights defenders",
              "d": "A Nigerian feminist media outlet invites women human rights defenders to join a Digital Democracy Resilience Lab focused on online safety.",
              "body": [
                "Naija Feminists Media announced a call for women human rights defenders to join a Digital Democracy Resilience Lab. The program addresses online harassment, censorship, and digital security for women working in public advocacy.",
                "Women activists across the region frequently face coordinated online attacks and surveillance. By building technical skills and peer support, the lab aims to keep women's voices present in digital civic space."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "Naija Feminists Media",
            "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxPNVRUTVVHdHpNTkRYYjRXTE83T3Y0LVlYQXdHRGNUaDJQc2lyc01qTnBTZkVCaVQ4dWplNnZBdTZfemJ0ZGRGcmtxYVFnaXBVN1Q3eEN1VXRqV3RLdTdTQUh5MkZlSVRCNFRzbndBWjdoRFJJajh5UzNtUXFEZ1RZNzg3dTBqSzlzUEZJbGRxS0hOTGEtMTVUWThjTFF1TC1IUE1TR0tNUjVack1TNVBqUG1mZEl6U01LbTgxSXhrd20?oc=5",
            "region": "非洲"
          }
        ]
      }
    ]
  },
  {
    "id": "014",
    "date": "2026-12-11",
    "period": "2026.12.07 – 2026.12.13",
    "title": "全球女性权益周报：从地方行动到制度承诺",
    "summary": "本期聚焦全球女性权益议题：从韩国广告性别歧视到巴基斯坦反暴力政策，从拉美照护社会共识到阿富汗妇女权利倒退，呈现地方行动与制度挑战并存的图景。",
    "en": {
      "title": "Global Women's Rights Weekly: From Local Action to Institutional Commitment",
      "summary": "This edition covers global women's rights issues, from gender bias in a Korean ad to Pakistan's anti-violence policy, Latin America's care society consensus, and the reversal of Afghan women's rights."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "Reyna",
      "name_en": "Reyna",
      "role": "土著妇女权利捍卫者",
      "role_en": "Indigenous women's rights defender",
      "region": "拉美",
      "why": "长期在墨西哥伊达尔戈州土著社区工作，帮助妇女获取法律、教育、健康和反暴力资源。她填补了国家服务与边缘群体之间的空白，使许多被忽视的女性获得基本权利。",
      "why_en": "She has worked for years in Indigenous communities in Hidalgo, Mexico, helping women access legal, educational, and health services while defending them from violence. Her grassroots work connects marginalized women with essential resources.",
      "url": "https://news.google.com/rss/articles/CBMi5wFBVV95cUxOZU4yM3ByajdOWGNCRjA3cUIyVW41WFJLelctQTdHdl9lWEtSS25MWVN5RjBfZ19pWUFheXJPcm1VQ2RmZ1h3dnhJVGZFMm53Q1dEb3BxbFRJT1VLTEY3ZVBBU2hBR2Nia0d2cXRnMGd1MHdEYk4taTBXWUl5cnFPOG13aTJ0VVNRTHBMcEFHR0Zrd2Nia1VleGNOeGtWa1RfdjU5cjhMeWlnRExBVzhyWmhvTFdXb2I1a25FVHBFaHZJWHBKLV80OGQ2WkhtdkcyQlpzeFlJRUtyMkxMZUhUQ2Y2Y1dRMDg?oc=5",
      "img": ""
    },
    "picks": {
      "film": "伯德小姐",
      "book": "长恨歌",
      "art": "向京"
    },
    "sections": [
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "014-1",
            "t": "韩国广告推倒女球手 媒体揭深层性别歧视",
            "d": "一则广告中女性高尔夫球手被推倒在地，引发韩国舆论对根深蒂固女性歧视的反思。媒体评论指出，该广告不仅是偶然冲突，更暴露了社会对女性运动员的刻板印象与不尊重。",
            "body": [
              "近日，韩国一则广告因画面中将女性高尔夫球手推倒在地而引发争议。广告内容显示，一名女性球手在挥杆时被另一人推倒，镜头被批评为对女性运动员的轻慢和攻击。韩国《文化日报》刊文指出，这并非简单的事故或幽默，而是反映了长期存在的性别歧视。文章以“Never Up, Never In”专栏形式，将广告内容与体育文化中的女性处境联系起来。",
              "在韩国社会，女性参与体育仍面临诸多偏见。女性运动员常被期待保持所谓“优雅”形象，而广告中的暴力画面则强化了女性可以被随意对待的暗示。此前，韩国体育界多次爆出性别不平等事件，从教练辱骂到薪酬差距，公众对女性运动员权益的关注持续增加。这则广告正出现在这样的背景下，因此迅速成为舆论焦点。",
              "该事件的意义在于它不仅是广告伦理问题，更暴露了媒体和商业内容中对女性的隐性暴力。当大众文化产品一再将女性置于被动、可伤害的位置，性别平等的日常实践就会受到侵蚀。韩国社会近年来虽在制度上推进性别平等，但文化层面的歧视惯性仍待清理。每一次对这类广告的批评，都是对公共空间性别规范的重新确认。"
            ],
            "why": "广告用推倒女性的画面博取关注，这种反常设计让人意识到体育广告长期忽略女性运动员的尊严。",
            "en": {
              "t": "Korean ad shoves female golfer, media exposes deep gender bias",
              "d": "A Korean ad depicting a female golfer being pushed down has sparked public anger, with media commentary linking it to entrenched discrimination against women in sports and culture.",
              "body": [
                "A recent Korean advertisement showing a female golfer being pushed to the ground has drawn widespread criticism. The Munhwa Ilbo column argues that the scene is not a harmless joke but reflects deep-seated gender discrimination in sports and media. The ad's release comes amid growing scrutiny of how women athletes are portrayed and treated in Korea.",
                "The controversy highlights how commercial content can reinforce harmful stereotypes. Critics say such imagery normalizes violence against women and undermines efforts to promote respect in sports. The public response shows increasing intolerance for casual sexism in mainstream media."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "문화일보",
            "url": "https://news.google.com/rss/articles/CBMiUEFVX3lxTE9pWi02dUlLX1VBUVVDOW83Wl9ESnB3elJqTUI1ZlZKMGhTb19hYkRzLWNNRmNLYzd0TlYtMkJTMXNQN3RfUFZDUVhtc2VoUGVv?oc=5",
            "region": "东亚"
          },
          {
            "id": "014-2",
            "t": "西班牙赫雷斯雅典耀汇集女性故事谈人权侵犯",
            "d": "西班牙赫雷斯的雅典耀举办活动，通过汇集女性个人故事来讨论人权侵犯。活动旨在让被忽视的女性声音进入公共空间，揭示性别暴力、就业歧视等议题，并推动地方社会反思。",
            "body": [
              "西班牙赫雷斯的雅典耀（文化协会）组织了一场以女性故事为主题的活动，邀请不同背景的女性分享自身经历，以此探讨人权侵犯问题。这些故事涉及性别暴力、职场歧视、移民身份等多个层面，试图通过个体叙事让抽象的“人权”变得具体可感。",
              "西班牙在性别平等法律上较为先进，但实际生活中仍存在大量未被报告的性别歧视和暴力。民间文化机构通过口述史和故事分享，可以捕捉到正式统计之外的沉默声音。赫雷斯的雅典耀长期关注社会议题，此次活动被视为地方文化空间参与性别正义的一种方式。",
              "这一活动的意义在于它强调“讲述”本身的政治性，让边缘经历进入公共讨论。在欧洲右翼势力抬头、性别议题被污名化的背景下，地方层面的对话空间尤为珍贵。但文化活动的局限性在于如何将情感共鸣转化为制度改进，仍需后续行动跟进。"
            ],
            "why": "用普通女性的故事去讲人权，比专家报告更能让人理解侵犯如何发生在具体生活中。",
            "en": {
              "t": "Jerez Athenaeum gathers women's stories to address human rights violations",
              "d": "A cultural association in Jerez, Spain, has organized an event collecting personal stories from women to illuminate human rights abuses often hidden from official data.",
              "body": [
                "The Athenaeum of Jerez brought together women to share personal experiences of gender-based violence, workplace discrimination, and migration challenges. The event used storytelling to make human rights violations tangible for the local community.",
                "Spain has progressive gender equality laws, but many violations go unreported due to stigma and fear. Grassroots cultural spaces play a key role in amplifying these voices. While such events raise awareness, linking them to formal support services remains essential."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Cadiznoticias",
            "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxOVXU2ODd3RXV2RmZ0TUl1VHYxVnZQQmlUZFlRbmRVU2lvNjg4b0RNYy1CRTNHSmp0SVExLXlJYVlwQzhra3ZCQl9Nc214cHc2VzhOdFRpRUp5WGtsYzRxQ1BDRE1WNzZpY2hEYXNFZFZ3WVpOV05mdXk5U0hmN0k2RVNocWxZZFM2d0MxYVk1S0FoY0xTLXNUbUJpaFpNRGR2LUdtTlJvV2prNVNtS3pYc2JTM3h6NVVnTlE?oc=5",
            "region": "欧洲"
          }
        ]
      },
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "014-3",
            "t": "印尼玛琅县获性别平等最高奖 推动发展平等",
            "d": "印尼玛琅县政府因在建设中推动性别平等获得2026年Parahita Ekapraya主要类别奖。该奖项表彰地方政府将性别视角纳入发展规划、促进妇女参与和赋权的努力，显示印尼地方层面的制度进步。",
            "body": [
              "印度尼西亚玛琅县政府因在地方发展中积极推动性别平等，荣获2026年Parahita Ekapraya奖项主要类别。该奖项是印尼政府为表彰在性别主流化方面表现突出的地方政府而设立，玛琅县因将性别视角纳入各项建设政策而获此荣誉。当地官员表示，这一奖项反映了玛琅在保障妇女权益和促进包容性发展上的持续投入。",
              "Parahita Ekapraya是印尼推动性别平等的重要机制，评估各级政府在规划、预算、执行和监测中是否考虑性别差异。玛琅县此前已在教育、健康、经济赋权等领域推出多项针对妇女的政策，并鼓励女性参与社区决策。此次获奖不仅是对过去工作的肯定，也意味着该县在性别平等制度化方面走在区域前列。",
              "这一地方性成就的意义在于展示性别平等如何从国家口号转化为具体的地方治理实践。印尼作为东南亚人口大国，城乡差距和性别不平等问题仍存，玛琅的案例为其他地区提供了可借鉴的路径。然而，奖项也可能掩盖实际执行中的差距，后续仍需关注政策是否真正改变了普通女性的生活处境。"
            ],
            "why": "许多性别平等承诺停留在纸面，玛琅却因具体政策获得全国最高认可，这种落地性不常见。",
            "en": {
              "t": "Malang regency wins top gender equality award in Indonesia",
              "d": "The Malang regency government in Indonesia has received the 2026 Parahita Ekapraya award in the main category for integrating gender equality into local development.",
              "body": [
                "Malang regency in Indonesia has been awarded the 2026 Parahita Ekapraya in the main category, recognizing its efforts to mainstream gender in development planning and budgeting. The award is given by the national government to local administrations that show strong commitment to women's empowerment.",
                "The recognition highlights how local governments can turn national gender policies into concrete action. Malang has implemented programs in education, health, and economic participation for women. While the award is a positive signal, sustained impact will depend on continued monitoring and community involvement."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "malang-post.com",
            "url": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxNcVJtOU1STGR4X2ZwbXIySXg4SEZzdFJVbDR2U2hCNnZ0UHhJaEdjY2FjTXpnRmJ6R2VKNW9xaGtqT1JjVHoxT0lEcWhJUDN0V0N4LXNXb1c0M2pZMThWUlp0YlBLajZWTW1acEVVNXRYcjhUTDBtYWMyWk82NXNRQUQyNTFjQ2ZGOFljek9lMjFRclNsM0dnajRtTmY4Q3RTWnI4alo1TjRkQXlhVmt1TDF2eHlZNXM0RVdkTEhONVF2eTVjb281aQ?oc=5",
            "region": "东南亚"
          },
          {
            "id": "014-4",
            "t": "巴基斯坦总理公布反暴力侵害妇女政策",
            "d": "巴基斯坦总理宣布一项旨在打击暴力侵害妇女的新政策。该政策回应了国内日益严重的性别暴力问题，强调跨部门协调与受害者支持，但舆论关注其执行资源与实际覆盖面。",
            "body": [
              "巴基斯坦总理近日公布了一项针对暴力侵害妇女的政策，旨在加强预防、保护和追责机制。该政策是经过多方磋商后推出，被视为回应国内长期存在的性别暴力危机的举措。政策内容包括建立快速投诉通道、为幸存者提供庇护和医疗支持，以及培训执法和司法人员。",
              "巴基斯坦的性别暴力问题严重，荣誉谋杀、家庭暴力、性侵等案件频发，但定罪率低，社会污名化让许多受害者不敢报案。此前已有多个省份通过反家暴法，但全国性政策一直缺失。此次总理亲自公布，显示联邦层面的政治意愿，但资金和制度配套仍待观察。",
              "这一政策的意义在于将反暴力上升到国家优先议程，为地方和民间组织提供政策依据。然而，巴基斯坦历史上不乏纸面政策难以落地的先例，真正的考验在于执法系统是否愿意改变，以及保守势力是否会抵制。政策的宣布只是第一步，后续执行和社会监督同样关键。"
            ],
            "why": "由总理亲自公布这一政策，在巴基斯坦政治语境中意味着较高的象征优先级。",
            "en": {
              "t": "Pakistan PM unveils policy to counter violence against women",
              "d": "Pakistan's prime minister has announced a new national policy to address violence against women, aiming to improve prevention, protection, and accountability.",
              "body": [
                "Pakistan's prime minister has unveiled a policy to combat violence against women, focusing on quick complaint channels, survivor support services, and training for law enforcement. The move follows years of advocacy by women's groups for a federal response to gender-based violence.",
                "While the policy is a significant step, implementation will face challenges including resource shortages and conservative opposition. Previous provincial laws have had limited enforcement, and advocates stress the need for sustained political will and civil society oversight."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Dawn",
            "url": "https://news.google.com/rss/articles/CBMijgFBVV95cUxNNFI5Szl1X25KTjI5Ti1xbXp2V3ZQbEhxb05iRlRFb0xuc01CcHVWWHV3UG5qRkI0cTkwMGw5MVBEd3BPUWFtUlpmWkhfV3A3ckNrNmEyWFp6R09aSmNDcXZoQ2VweU1PWDJ5WGtEVktSa3MzdFEzOFhzeXI4cmdrWWxwd3BOZG1RU0RHdkJB?oc=5",
            "region": "南亚"
          },
          {
            "id": "014-5",
            "t": "巴西立法将反暴力反种族主义运动永久化",
            "d": "巴西通过法律将针对妇女的暴力和种族主义问题纳入永久性宣传运动。该法旨在持续提高公众意识，反对基于性别和种族的双重歧视，扩大对黑人妇女的保护，推动社会观念转变。",
            "body": [
              "巴西一项新法律正式将反对暴力侵害妇女和种族主义的宣传运动永久化。该法规定，国家应持续开展教育活动，提高公众对性别暴力和种族歧视的认识，特别是关注同时遭受两种压迫的黑人妇女。该法律已在官方公报上公布并生效。",
              "巴西的性别暴力和种族不平等问题严重，黑人妇女面临的暴力风险最高。此前相关宣传多为临时项目，缺乏连续性。立法永久化意味着资金和机构支持可获得更稳定保障。巴西已有多项反家暴法，但执行仍受制于地方资源差异和执法偏见。",
              "这项法律的意义在于承认性别与种族的交叉性，将反暴力和反种族主义结合起来，而不是割裂处理。它也反映出巴西社会运动长期呼吁的“交叉性”视角进入立法。不过，法律效果取决于教育系统的配合和民间组织的持续监督。"
            ],
            "why": "将反暴力和反种族主义合并为永久性运动，在立法中明确交叉性视角并不多见。",
            "en": {
              "t": "Brazil makes anti-violence and anti-racism campaign permanent",
              "d": "Brazil has passed a law making the campaign against violence and racism targeting women a permanent state initiative, with a focus on the combined discrimination faced by Black women.",
              "body": [
                "A new Brazilian law establishes a permanent educational campaign against violence against women and racism. The legislation recognizes that Black women face intersecting forms of discrimination and require targeted protection and awareness efforts.",
                "Previously, such campaigns were often temporary and underfunded. The law provides a stable legal basis for ongoing public education and resource allocation. However, its impact will depend on implementation at state and municipal levels, where access to services remains uneven."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "A Crítica de Campo Grande",
            "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOSDZicXhKeXpaOTI5aXFuVXJkaVBUQ18zRlhTNjBDX0ZFMUJMMU1ZS0ZWczJtZWpHa3YteTJOSzZvWjFQN1F5Zk5EaEhUWk45OUEtaFAwQkxTTDhiVlR2Mm1IdG9GOWpMellBcDhWZkg2WDdiX1VPTDh2SnVqWV9WZjhEVXduZXBpMUNGbXEyTWN4cFJfUEJTbzhvU3JvRnV4djN1WnpwLURRSjNwQmdxR3dRYw?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "014-6",
            "t": "埃及妇女观察站：年初以来收104起家暴与赡养费投诉",
            "d": "埃及全国妇女权利观察站披露，2026年初以来已收到104起涉及赡养费支付和家庭暴力的投诉。该数据揭示妇女在家庭经济保障和人身安全上面临的持续压力，也反映求助渠道的有限性。",
            "body": [
              "埃及全国妇女权利观察站近日公布，自2026年初以来，该机构已收到104起关于赡养费未付和家庭暴力的投诉。这些投诉来自不同省份，显示家庭内部的经济控制和暴力行为仍是埃及妇女面临的突出问题。观察站表示，许多妇女在离婚后难以获得法院判定的赡养费，而家暴受害者往往因社会压力不愿举报。",
              "埃及法律虽规定离婚后男方需支付赡养费，但执行不力长期困扰妇女。家庭暴力在埃及缺少专门立法，受害者多依赖传统调解或非正式途径。观察站的数据仅涵盖主动求助的案例，实际发生数量可能更高。该机构呼吁加强执法并建立更便捷的申诉机制。",
              "这些数字的意义在于它让抽象的家暴和赡养费问题变得可量化，为政策倡导提供依据。同时，这也提醒人们，法律保障若缺乏有效执行和社会支持，对妇女的保护就只是空文。埃及女权组织正推动制定反家暴法，观察站的记录将成为重要的证据基础。"
            ],
            "why": "仅一个观察站年初就收到百起投诉，说明许多妇女在家庭中连基本的经济安全都得不到保障。",
            "en": {
              "t": "Egypt women's observatory logs 104 complaints of alimony and domestic violence",
              "d": "Egypt's National Observatory for Women's Rights has recorded 104 complaints related to unpaid alimony and domestic violence since the start of 2026, highlighting gaps in enforcement and protection.",
              "body": [
                "Egypt's National Observatory for Women's Rights has received 104 complaints about alimony non-payment and domestic violence since early 2026. The figure, though based on self-reported cases, points to widespread economic coercion and abuse within families.",
                "Legal enforcement of alimony remains weak, and Egypt lacks a specific domestic violence law. Activists are using such data to push for stronger protections. The complaints show that for many women, leaving an abusive relationship leads to financial insecurity because court orders are not enforced."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "www.ettayar.net",
            "url": "https://news.google.com/rss/articles/CBMiTkFVX3lxTE1GSDlnUWdDT2tCNU0xMHBvZ0dFUEh2QmI0WHR1bHlPRHhVVG1YVXhiS1ZEWU1lcGtsSm5YelBKSjRVM09RZ09yQWFVeU5GZw?oc=5",
            "region": "中东"
          },
          {
            "id": "014-7",
            "t": "毛里塔尼亚观察站收140起赡养费与家暴投诉",
            "d": "毛里塔尼亚妇女权利观察站披露，已收到140起涉及未支付赡养费和家庭暴力的投诉。这些案件揭示了该国妇女在家庭经济权益和人身安全方面的脆弱性，并引发对现有法律执行力的质疑。",
            "body": [
              "毛里塔尼亚妇女权利观察站透露，该机构已记录140起关于未支付赡养费和家庭暴力的投诉。投诉来自全国多个地区，显示许多离婚或分居妇女面临经济困境，同时遭受暴力。观察站表示，这些投诉只是冰山一角，更多妇女因社会压力保持沉默。",
              "毛里塔尼亚的法律体系混合了现代法和传统习俗，赡养费判决常难以执行。家庭暴力问题同样缺少专门立法和有效救济渠道。妇女组织长期推动法律改革，但进展缓慢。观察站的数据收集工作为改革提供了事实基础，也让公众看到问题的规模。",
              "这140起投诉的意义在于，它证明即使在一个较少进入国际视野的国家，妇女权益侵害同样普遍。对全球性别平等运动而言，非洲法语国家的数据尤其重要，因为它们常被边缘化。观察站的行动也提醒我们，记录本身就是一种抵抗。"
            ],
            "why": "一个国家观察站在短期内收到百起投诉，说明许多妇女连最基本的经济安全都无保障。",
            "en": {
              "t": "Mauritania observatory logs 140 complaints of unpaid alimony and family violence",
              "d": "A women's rights observatory in Mauritania has received 140 complaints about unpaid alimony and family violence, exposing gaps in legal enforcement and protection for women.",
              "body": [
                "The observatory in Mauritania recorded 140 complaints related to non-payment of alimony and domestic violence. Many women face economic hardship after divorce and are at risk of abuse, with few legal remedies available.",
                "The country's legal system struggles to enforce alimony orders, and there is no dedicated domestic violence law. Activists are using the data to advocate for reform. The complaints show that despite cultural stigma, more women are seeking help through formal channels."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "Saharamedias Fr",
            "url": "https://news.google.com/rss/articles/CBMi-wFBVV95cUxOUm1QeXZ4ZTZmYkRyNGFMZWpPUWNkTjNBU2hDSi12MEJkc1p5bm1hRG80R05tWVBtODkwcUtCY2Jna1RuZ2FGVzFvSlQ3Zm9YVXRlVE1UQ18zSkhzMWIxWTlYLWZfb29MY0JEZk1BRVBRVGF5WTJOTFlvcHduV2VqclkwTFg4TXhtaTRvam50cmVSekRfTWhZSHVjTGN1LVM1dXc2eFhBODhNRk1vMkdqbmpqcnBLMUVHZjVudlNQX1hNaEdNMWphVlZtczVGSTBvZ1VTdHZKSlkwZldUeGRrU2NvQzZ1WThjYVM1NHZEZTV6Vlg2M0x5ZmJNMA?oc=5",
            "region": "非洲"
          }
        ]
      },
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "014-8",
            "t": "拉美加勒比承诺推进实质性别平等与照护社会",
            "d": "拉丁美洲和加勒比国家在区域会议上加强了对实质性别平等和照护社会的承诺。该倡议旨在承认无偿照护劳动的价值，推动相关政策，减少性别不平等，并促进经济体系更具包容性。",
            "body": [
              "拉丁美洲和加勒比经济委员会（CEPAL）近日召开会议，区域各国重申对“实质性别平等”和“照护社会”的承诺。会议通过的文件强调，要实现性别平等，必须正视无偿照护劳动这一结构性不平等，并将其纳入经济和社会政策。多国代表表示将推动照护立法和公共照护服务。",
              "该地区的女性承担了大部分育儿、养老和家务等无偿照护工作，这限制了她们参与劳动市场和政治生活。“照护社会”概念主张由国家、市场和家庭共同分担照护责任，而不仅仅是妇女的义务。CEPAL数据显示，若无政策干预，该地区性别差距难以在短期内缩小。",
              "这一区域承诺的意义在于将性别平等从口号转化为经济政策框架，承认照护工作对社会的贡献。但挑战在于各国资源和发展水平不同，能否落实照护服务取决于财政投入和政治意愿。它也为其他地区提供了一个从结构性不平等入手推动性别平等的范例。"
            ],
            "why": "区域多国共同承认照护是性别平等的核心，这种共识在国际场合并不多见。",
            "en": {
              "t": "Latin America and Caribbean strengthen commitment to gender equality and care society",
              "d": "Countries in Latin America and the Caribbean have reaffirmed their commitment to substantive gender equality and building a care society, recognizing unpaid care work as central to economic policy.",
              "body": [
                "The Economic Commission for Latin America and the Caribbean (ECLAC) has led a regional commitment to advance substantive gender equality and the care society. Member states agreed to address the unequal distribution of unpaid care work and promote public care services.",
                "Unpaid care responsibilities disproportionately fall on women, limiting their economic participation. The regional framework calls for shared responsibility among state, market, and families. Implementation will require significant investment, but the commitment marks a shift toward structural gender analysis in economic policy."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "Comisión Económica para América Latina y el Caribe",
            "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxQM3RPVTZ2M3RQenQ2NW5XY2xJMWpCTTZDT0MtUXdQd0dyX3EzREVJbngxT1liSmRiQjVfaFhZVVExVGtiZ1NuTmNFaDlBdHpfeWFPN3JfcHljc2k4bmNhZ1RCdnR1c0NYX3J1c0N6NHd3MTlSN19CcjBET3Z0UFAtdzNHZzlsVkM4RDdsYnFxeDR5TVlVQVRwM25fbEhDVDJsNkNDeE11UjFrdlFfZ1J0RHQxOXh4Q1RHeV9KRDJldjF6b3c?oc=5",
            "region": "拉美"
          },
          {
            "id": "014-9",
            "t": "阿富汗妇女权利持续遭系统性侵犯",
            "d": "联合国官员拉巴布·法蒂玛指出，阿富汗妇女的权利和诉求继续遭到系统性侵犯。在塔利班统治下，女性被逐步排除在教育、工作和公共生活之外，国际社会面临如何有效回应的困境。",
            "body": [
              "联合国官员拉巴布·法蒂玛近日表示，阿富汗妇女的权利和基本诉求继续遭受系统性侵犯。她指出，自塔利班掌权以来，一系列限制措施已使女性几乎无法接受教育、就业或参与公共事务。这些政策通过法令和暴力执行，形成了事实上的性别隔离。",
              "阿富汗妇女曾是过去二十年国际援助的重要受益群体，女童入学率曾大幅提升，女性也进入议会和职场。但政权更迭后，这些成果迅速逆转。国际社会虽多次谴责，但实际施压手段有限，人道援助甚至面临被塔利班政府干预的风险。妇女权利活动人士被迫流亡或转入地下。",
              "这一状况的意义在于它展示了性别平等成果的脆弱性，当政治权力更迭时，制度性保障可能一夜崩塌。它也考验国际社会的原则一致性：是否愿意为人权付出实际代价。阿富汗妇女的处境并非孤立，它提醒所有社会，性别平等需要持续的政治和社会联盟来捍卫。"
            ],
            "why": "一个曾大幅改善妇女处境的国家，在政权更迭后迅速倒退，这种逆转幅度令人警惕。",
            "en": {
              "t": "Afghan women's rights continue to be systematically violated",
              "d": "UN official Rabab Fatima has stated that Afghan women's rights and demands are being systematically violated under the current regime, with women excluded from education, work, and public life.",
              "body": [
                "UN official Rabab Fatima has said that Afghan women's rights continue to be systematically violated, with girls and women barred from education and employment. The restrictive measures amount to gender apartheid, enforced through decrees and violence.",
                "The reversal follows two decades of gains in women's education and political participation. International condemnation has not translated into effective action. Afghan women activists, many in exile or hiding, continue to demand accountability and a restoration of their rights."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "8AM Media",
            "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNUEZPM0xPTl8tbGJkSHRzZzNYVkJFTm1PSWdjbUp4blNIcndUdWpId2NkV0VXcTFfMWM3MWdERGVFbVpVQVRCWExYSllKbGVudkJTcXBXb3lGUHlSNVdIMC01WWlNS2tjRHdSMUdZNlNybVUzOV9DOElfbFFKN2NoUl9zNTdoREp0dXFCYVVZN21IZGlnSUtUWW0tYW0xNjFLbDZmMXFzMmRQd0Q5VkE?oc=5",
            "region": "南亚"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "014-10",
            "t": "澳大利亚原住民祖母获最高人权荣誉",
            "d": "澳大利亚维拉杜里族长老格伦德拉·斯塔布斯阿姨因其在人权领域的长期贡献，获得澳大利亚最高人权荣誉。她致力于原住民社区、妇女和儿童权益保护，其工作跨越多年，被视为社区韧性与领导力的象征。",
            "body": [
              "澳大利亚维拉杜里族（Wiradjuri）长老格伦德拉·斯塔布斯（Aunty Glendra Stubbs）被授予澳大利亚最高人权荣誉。该奖项表彰她在原住民权利、妇女和儿童保护方面数十年的服务。斯塔布斯长期参与社区支持项目，帮助受家庭暴力和司法系统影响的妇女儿童。",
              "澳大利亚原住民女性面临健康、就业和暴力等多重不平等。原住民长老在社区中承担重要的文化传承和调解角色，但官方认可往往不足。此次国家级荣誉将社区层面的工作推到台前，也反映了澳大利亚对原住民人权议题的缓慢正视。",
              "这一荣誉的意义在于它肯定了来自边缘社区的女性领导力。斯塔布斯的工作并非依赖体制资源，而是扎根于社区网络和文化实践。她的获奖也提醒人们，原住民妇女的贡献长期被主流历史书写忽略，此类表彰有助于修正这种叙事。"
            ],
            "why": "一位基层社区长老获得国家最高人权奖，说明真正持久的工作常不在聚光灯下。",
            "en": {
              "t": "Australian Indigenous elder Aunty Glendra Stubbs receives top human rights honour",
              "d": "Wiradjuri elder Aunty Glendra Stubbs has been awarded Australia's highest human rights honour for her decades of work supporting Indigenous women, children, and communities.",
              "body": [
                "Aunty Glendra Stubbs, a Wiradjuri elder, has received Australia's top human rights award for her long-standing commitment to protecting the rights of Indigenous women and children. Her work includes community-based support for those affected by family violence and the justice system.",
                "Indigenous women in Australia face disproportionately high rates of violence and disadvantage. Honoring a community elder highlights the importance of grassroots leadership in human rights. The award also challenges mainstream narratives that often overlook Indigenous women's contributions."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "Women's Agenda",
            "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxPUFM5b2pYUzZEQVRrSzRNejFBRDAzOXRXVEtWc1pFU1NTcGprTjk5RGkwb21QLWowdUotZUpNT3ZJNml5Yms1azhuYjl6ZEswUjhxWm5maXRCZjRlLTNveWRabW9Rcy0xTjN3WURpTmYzbjRsOUZEWjR6SjRVUVpPdEVqZVBhLUtLVHNXWEdwQXlVVWNyYWF4Z0FHcHp3NHZBNEdGN1E1aVdPTFd0bktxenJKVzB1QVhlSjRwX0lFUUs?oc=5",
            "region": "大洋洲"
          },
          {
            "id": "014-11",
            "t": "墨西哥Reyna获银光奖 捍卫土著妇女权利",
            "d": "墨西哥伊达尔戈州的Reyna因长期捍卫土著妇女权利，获得2026年银光奖章。她致力于为土著社区女性争取土地、教育、健康和免受暴力等权利，其工作填补了国家机构与边缘群体之间的空白。",
            "body": [
              "墨西哥伊达尔戈州的Reyna被授予2026年银光奖章，以表彰她在捍卫土著妇女权利方面的贡献。Reyna长期在土著社区开展工作，帮助女性了解法律权利，并在土地、教育、健康和反暴力等领域提供支持。她的行动使许多原本被排除在公共服务之外的妇女获得了基本资源。",
              "墨西哥土著妇女面临多重歧视：作为原住民和女性，她们在语言、地理和经济上均处于边缘位置，暴力、贫困和司法不公问题突出。国家政策虽设有专门机构，但往往难以触及偏远社区。像Reyna这样的社区行动者成为连接国家与边缘群体的关键桥梁。",
              "这一荣誉的意义在于它承认了草根女性领导者在推动性别正义中的不可替代作用。Reyna的工作不仅是个案帮助，更是在构建社区内部的支持网络和权利意识。她的获奖也向其他土著妇女传递了信号：她们的声音和经验值得被承认和尊重。"
            ],
            "why": "一个来自土著社区的普通女性获得全国性奖章，说明边缘群体内部的力量正在被看见。",
            "en": {
              "t": "Mexican Indigenous women's rights defender Reyna receives Silver Aurora Medal",
              "d": "Reyna, a defender of Indigenous women's rights in Hidalgo, Mexico, has been awarded the 2026 Silver Aurora Medal for her work supporting women in Indigenous communities.",
              "body": [
                "Reyna has been honoured with the Silver Aurora Medal for defending the rights of Indigenous women in Hidalgo. She works directly in communities, helping women access legal information, education, health services, and protection from violence.",
                "Indigenous women in Mexico face compounded discrimination due to ethnicity, gender, and geographic isolation. Community defenders like Reyna bridge the gap between state services and those most in need. Her recognition highlights the importance of grassroots leadership in advancing gender equality."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "El Sol de México",
            "url": "https://news.google.com/rss/articles/CBMi5wFBVV95cUxOZU4yM3ByajdOWGNCRjA3cUIyVW41WFJLelctQTdHdl9lWEtSS25MWVN5RjBfZ19pWUFheXJPcm1VQ2RmZ1h3dnhJVGZFMm53Q1dEb3BxbFRJT1VLTEY3ZVBBU2hBR2Nia0d2cXRnMGd1MHdEYk4taTBXWUl5cnFPOG13aTJ0VVNRTHBMcEFHR0Zrd2Nia1VleGNOeGtWa1RfdjU5cjhMeWlnRExBVzhyWmhvTFdXb2I1a25FVHBFaHZJWHBKLV80OGQ2WkhtdkcyQlpzeFlJRUtyMkxMZUhUQ2Y2Y1dRMDg?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "体育",
        "en_cat": "Sports",
        "items": [
          {
            "id": "014-12",
            "t": "新西兰TVNZ获女足世界杯独家转播权",
            "d": "新西兰电视台TVNZ获得国际足联女足世界杯在新西兰的独家转播权。这一协议将提升女子足球的可见度和商业价值，为女足运动发展提供更广泛的观众基础，也体现主流媒体对女子体育的投入增加。",
            "body": [
              "新西兰国有电视台TVNZ宣布获得国际足联女子世界杯在新西兰的独家转播权。该协议意味着新西兰观众将能免费观看女足世界杯赛事，包括本国球队的比赛。TVNZ表示，这一合作旨在让更多人关注女子足球，并支持女运动员。",
              "女子足球近年来在全球获得快速发展，上届女足世界杯创下收视纪录，商业赞助也随之增长。但相较男子足球，女足赛事的转播覆盖和版权价值仍差距显著。新西兰作为女足传统强队之一，曾多次参加世界杯，此次转播权落在公共电视台，有助于扩大观众群。",
              "这一转播协议的意义在于它不仅是商业交易，更是对女子体育价值的公共承认。当女足比赛能够在免费频道播出，年轻女孩更容易看到榜样，从而参与运动。它也反映出媒体在推动性别平等中的责任：不只在特殊年份关注女足，而是持续提供平台。"
            ],
            "why": "公共电视台拿下女足世界杯转播权，意味着女足不再只是付费频道的小众内容。",
            "en": {
              "t": "TVNZ secures exclusive rights to FIFA Women's World Cup",
              "d": "New Zealand's TVNZ has won exclusive broadcast rights for the FIFA Women's World Cup, boosting visibility for women's football in the country.",
              "body": [
                "TVNZ has acquired exclusive rights to broadcast the FIFA Women's World Cup in New Zealand. The deal will make matches available to a wide audience on free-to-air television, increasing exposure for the women's game.",
                "Women's football has seen record viewership and commercial growth, but still lags behind men's football in media coverage. Public broadcasters can play a key role in normalizing women's sports and inspiring the next generation of female athletes."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "1News",
            "url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxPSUozSVJZaEM0RFBlTnE1ajBRXzc4V2lqdmNfU0REQ1NZSktqUFd6dDlTU2VfMDZ5OGZTdXhzWWpCQ3NsakhjMnByMlJoZ0lGdkMtQTk5YVJNRkx0Z2lzdWg1Y3lScHNXV0Z1UnVKRTdNSTNZY0pXenFnbGR5MFI0Q05mMXNtajIxMG5aSQ?oc=5",
            "region": "大洋洲"
          }
        ]
      }
    ]
  },
  {
    "id": "013",
    "date": "2026-12-04",
    "period": "2026.11.30 – 2026.12.06",
    "title": "从判决到日常：女性权利的十处推进与阻力",
    "summary": "本期周报聚焦多地区女性权利进展与挑战：日本法院确认酒店歧视，肯尼亚应对经期贫困，多国加强反暴力行动，全球性别平等仍遥不可及。从地方个案到结构性不平等，我们记录那些推动改变的人和事。",
    "en": {
      "title": "From Everyday Discrimination to Global Data: Resistance and Action on Women's Rights",
      "summary": "This week's edition covers advances and challenges in women's rights across regions: a Japanese court ruling on discrimination, Kenya's period poverty initiative, anti-violence efforts in multiple countries, and the long road to global gender equality."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "Sylvie Jacqueline Ndongmo",
      "name_en": "Sylvie Jacqueline Ndongmo",
      "role": "女性权利与和平行动者",
      "role_en": "Women's rights and peace activist",
      "region": "非洲",
      "why": "她在法国媒体访谈中指出，女性应被视为变革的行动者而非被动的受助者。她长期参与非洲妇女和平与社会运动，推动女性进入决策领域。",
      "why_en": "She argues that women should be seen as agents of change, not passive recipients of aid, and has worked in African women's peace and social movements.",
      "url": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxQWDJsNW5US3VNNzUyWnVwUnBVTFJIdGJUVldqNFJqbkRSZ2lXY2thODUtQzRvTWxiQXRsRlpWMUVQcEJNS3pVd1oxSzJma3p1MlN1QzBkMlBlT3cySDNLbXkwd0N2b29hYm9lOFNRT09ZMVZBZmUwdWpSc3EwSG1MczJzN3pScXl6Q0p1cUdSbldaOGxuZGFwZWVaUkpMdTVmSTZCVkpiZXFseDM4ZFVHNFRRbUdFUTVzNFo1SXBrMjZLeV9JR2NNLWljXzl3NEZYTUgxYQ?oc=5",
      "img": ""
    },
    "picks": {
      "film": "小妇人",
      "book": "简·爱",
      "art": "施林·奈沙"
    },
    "sections": [
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "013-1",
            "t": "神户地方法院认定酒店拒绝在日女性住宿构成歧视并达成和解",
            "d": "日本神户地方法院就一家酒店拒绝在日女性住宿一案作出歧视认定，双方达成和解。该案引发对日常歧视与司法救济的关注。",
            "body": [
              "日本神户地方法院近日认定一家酒店以“安全考虑”为由拒绝在日女性住宿的行为构成歧视，并促成原告与酒店方面达成和解。案件源于一名在日女性通过网络预订房间后被酒店单方面取消，理由涉及国籍与性别。法院认为该做法缺乏合理依据，违反了平等对待原则。",
              "在日外国女性长期面临租房、住宿等领域的隐性排斥。日本虽有反歧视相关法律，但住宿设施作为公共场所的平等准入标准仍不明确。此案中，原告并未要求高额赔偿，而是希望以司法确认方式推动行业正视偏见。法院的认定虽非判例，但传递出法律不纵容基于身份差异的拒绝服务行为。",
              "此案的意义在于将日常生活中的歧视置于法律框架下审视。它提醒公众，歧视往往以“安全”“卫生”等借口出现，却对边缘群体造成真实伤害。若司法机关能够持续回应此类个案，将有助于形成更明确的平等规范，促使服务业者改进内部审核与员工培训。"
            ],
            "why": "原本以为酒店拒绝住宿是个案，但法院明确认定为歧视，显示日常排斥有了司法定性。",
            "en": {
              "t": "Kobe court finds hotel refusal to host resident woman discriminatory, settlement reached",
              "d": "A Japanese court ruled that a hotel discriminated against a resident woman by cancelling her booking, and the parties agreed to a settlement.",
              "body": [
                "A district court in Kobe, Japan, found that a hotel discriminated against a woman of foreign descent by cancelling her reservation, citing 'safety concerns.' The court ruled the cancellation lacked reasonable grounds and violated the principle of equal treatment. The parties reached a settlement.",
                "The case highlights the everyday barriers faced by foreign-born women in Japan, where housing and accommodation discrimination remains under-addressed. The ruling may encourage stronger enforcement of anti-discrimination norms in the hospitality sector."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Yahoo!ニュース",
            "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTFBDODMxcjM3dm9ZNExzeGZteExEZnF0TFNfeFlOc3lSV2xQUzFsVldXSUhLTThZZVdLNF9BV3NMNmRnZzZoZTZucXBpZ3RQTHJGcWVXMWZIRnJtSVIzQWJYZHh1UWREV3dyTUJZc092UWNWUHJucmxWbkxXWjFOaGs?oc=5",
            "region": "东亚"
          },
          {
            "id": "013-2",
            "t": "英国多塞特警方从内部着手应对针对女性暴力",
            "d": "英国多塞特郡警方启动内部改革，处理警务系统中的性别暴力问题，以更好回应针对妇女和女孩的犯罪。",
            "body": [
              "英国多塞特郡警方宣布一项内部行动计划，旨在应对警察队伍中存在的针对妇女和女孩的暴力行为。该计划包括加强投诉机制、培训警员识别受害者，以及审查涉及家庭暴力的案件处理流程。",
              "英国警方长期面临信任危机，多起案件显示警员自身卷入性别暴力或对受害者报案处理不当。多塞特郡的举措借鉴了全国性审查建议，试图从组织文化上消除性别偏见，重建公众信任。",
              "警务机构内部的性别暴力不仅损害执法公正，也影响外部受害者报警意愿。这一尝试的意义在于承认权力机构本身可能是问题的一部分，并开始系统性地纠正，而非仅做表面承诺。"
            ],
            "why": "通常警方是打击暴力的角色，但这里警方承认自身内部也存在问题，这种翻转值得关注。",
            "en": {
              "t": "Dorset Police tackle violence against women from within",
              "d": "The force is reforming internal procedures to address gender-based violence and rebuild trust.",
              "body": [
                "Dorset Police in England has launched an internal initiative to address violence against women and girls, including improved complaint mechanisms and officer training. The plan follows national scrutiny of police handling of gender-based violence.",
                "The force faces a crisis of public trust after incidents involving officers. This reform aims to change organizational culture and ensure victims are treated seriously."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Bournemouth Echo",
            "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxOV2xLZEtjbkx1NHYyMkk1OWJuNHNvLXZObTg2MmhoRFNBbUp5SDctWUVuRlNkRm1CZVdEYXE3YjVrQzZ3VW5iTDhKTDhZdFJMdGZmNEtQSllvdHVPQmtHM0xDWHFvdk50Y3NWbFBfdU9rMEt6V2liLU93c1p1XzZjaHNTNkhRcWhNUTRTd0NjbHdHT3lOakJ2bUpXUDU1U3VmdDNBVg?oc=5",
            "region": "欧洲"
          },
          {
            "id": "013-3",
            "t": "西班牙极右翼接近掌权，女性选民能否再次帮助执政党？",
            "d": "西班牙极右翼政党支持率上升，分析称女性选民的投票倾向可能影响选举结果，成为执政党能否继续执政的关键。",
            "body": [
              "随着西班牙极右翼政党在民调中支持率上升，其进入政府的可能性增加。舆论关注女性选民是否会像以往选举那样，倾向于支持中左翼政党，从而阻止极右翼获得执政权。",
              "西班牙极右翼在性别议题上持保守立场，反对全面堕胎权、削减性别暴力保护预算。与此同时，执政的社会党政府近年来推动多项女性权益立法，包括月经假和更严格的同意法律。女性选民因此可能成为关键力量。",
              "女性作为独立政治力量的角色日益凸显，但性别并非唯一决定因素。经济、移民等问题同样影响投票选择。该事件提醒人们，女性不是铁板一块，但争取女性支持确实是遏制极右翼的重要策略之一。"
            ],
            "why": "极右翼崛起通常伴随性别议题倒退，西班牙选举因此成为观察女性政治影响力的窗口。",
            "en": {
              "t": "Spain's far right on cusp of power; can women voters rescue Sanchez?",
              "d": "As far-right support grows, analysts debate whether women's votes will again block a right-wing government.",
              "body": [
                "Spain's far-right party is gaining momentum, and its entry into government could threaten recent gender equality advances. Women voters, who have previously leaned toward the ruling Socialists, are seen as crucial.",
                "The far right opposes abortion rights and has questioned gender violence protections. The government's feminist agenda may mobilize women to vote against the far right, but economic concerns also shape outcomes."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "France 24",
            "url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxQOEI5dDliOWRtN3ROTjVLTEs1TDBYRHJRVUdlMzl5V3IxQ2RrYkpZNlh2Ykg1bEpwNnl2ODI4QW5zTDZ6MHp1WXBXZHBScG9QT0NkWFdrYU5qTldQTTlhVmtmRDYyck5GVi1DVFBPYWZlQXhLM3dLekcxbUNobUdJd0lUZ0xHMVI1VnlyZjZCcjFHejY3b2tNYkNoeklZaHc5RzdjbTBYM0s2cWtFNDc5YU9MeEo?oc=5",
            "region": "欧洲"
          },
          {
            "id": "013-4",
            "t": "BBC：塔利班未禁女性名字，但女性在公共领域仍在被抹去",
            "d": "BBC报道指出，塔利班并未正式禁止使用女性名字，但一系列限制措施正在从公共生活中抹去女性存在。",
            "body": [
              "BBC近日报道，关于塔利班禁止使用女性名字的说法并不准确。塔利班没有发布这样的正式法令。然而，女性名字在许多公共场合和官方文件中被避免提及，形成事实上的隐去。",
              "自塔利班重新掌权以来，阿富汗女性被禁止接受中学教育、进入大多数工作场所，并须遵守严格着装和出行限制。名字的消失是这些限制的延伸，它试图将女性完全排除在公共生活之外。",
              "区分“没有禁令”与“实际抹除”很重要。前者可能被用来淡化压制，后者才是女性日常经历的现实。国际社会需警惕语言游戏，关注系统性性别隔离的实质。"
            ],
            "why": "“未禁止”与“实际消失”之间的差距，暴露了用法律文本掩盖系统性压迫的话术。",
            "en": {
              "t": "Taliban didn't ban women's names, but erasure is real, BBC explains",
              "d": "While no formal decree bans women's names, public usage has dwindled under Taliban restrictions.",
              "body": [
                "BBC reports that the Taliban has not issued a formal ban on women's names. However, in practice, women's names are increasingly avoided in public and official contexts.",
                "This reflects broader restrictions that exclude women from education, work, and public space, effectively erasing them from social life."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "BBC",
            "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1DcGoySmswQ1FEb25XUmFHTGk5cGZJNTZMczBjT3VtSUQ1ZGttN1AzNWhKOHNyVUtTcXdvZXJKai0ybWcyTDZ0azhaTU1rY1BrVkNmdkZ2LVhCOGM?oc=5",
            "region": "南亚"
          },
          {
            "id": "013-5",
            "t": "摩洛哥加强协调以完善妇女保护机制",
            "d": "摩洛哥采取措施加强多部门协调，以改善对妇女的保护，涉及反暴力和法律援助等方面。",
            "body": [
              "摩洛哥有关部门正在加强跨部门协调，以提升妇女保护工作的效率。新举措包括整合警察、司法、社会服务和医疗资源，为遭受暴力的妇女提供一站式支持。",
              "摩洛哥近年来通过法律改革强化性别平等，例如修订家庭法和反暴力法。然而，服务碎片化、基层执行不力等问题依然突出。协调机制的建立旨在弥补制度缝隙，确保法律落地。",
              "妇女保护不能仅靠单部法律，需要整个支持系统的有效运转。摩洛哥的尝试为其他中东和北非国家提供了参考，也表明制度化协作是消除性别暴力的关键环节。"
            ],
            "why": "法律存在不等于保护到位，摩洛哥抓的是部门协调这个常被忽视的执行环节。",
            "en": {
              "t": "Morocco steps up coordination to protect women",
              "d": "The country is integrating services across sectors to improve support for women facing violence.",
              "body": [
                "Morocco is strengthening coordination among police, justice, social services, and health systems to better protect women from violence. A one-stop support model is being developed.",
                "Recent legal reforms have advanced gender equality, but implementation gaps remain. The coordinated approach aims to ensure laws are enforced and survivors receive timely help."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "The Arab Weekly",
            "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNbG5ROV93QnN3VlRmODJxaTMwNWt0RjJkb0RHZFA5V250aTFqcXpuNGt2clF4YlJ3ZV9XdkZuMmdya2p2SDUxRFlCa0VBVmphcm5KWFJfQ2cxS2E5bHpJT20xbEhDdEp1b0hfSzZBN2pldUFQV0JsaHA0Y3Yxb1RiSA?oc=5",
            "region": "非洲"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "013-6",
            "t": "肯尼亚巴林戈郡启动卫生巾计划应对经期贫困",
            "d": "肯尼亚巴林戈郡推出卫生巾供应计划，以解决经期贫困问题并保护女童受教育权利，减少因月经导致的缺课。",
            "body": [
              "肯尼亚巴林戈郡政府启动一项卫生巾供应计划，旨在为当地女学生提供免费或低价的经期用品。计划同时包含月经健康教育，以减少因经期贫困造成的缺课和辍学现象。",
              "在撒哈拉以南非洲，许多女孩因买不起卫生用品而在月经期间无法上学，甚至被迫使用不卫生的替代品，导致感染风险。巴林戈郡的举措响应了国家层面对经期健康管理的重视，也尝试打破围绕月经的禁忌。",
              "该计划的意义在于将经期贫困纳入公共卫生和教育公平框架。它不仅提供物质支持，更通过教育改变社区对月经的负面认知，帮助女孩持续就学，从而改善她们的长期发展机会。"
            ],
            "why": "经期贫困很少进入公共政策议程，一个郡级计划直接回应了女童无法上学的具体障碍。",
            "en": {
              "t": "Baringo County launches sanitary pad initiative to tackle period poverty",
              "d": "The program distributes menstrual products and provides education to keep girls in school.",
              "body": [
                "Baringo County in Kenya has launched a sanitary pad initiative to address period poverty among schoolgirls. The program provides menstrual products and hygiene education to reduce absenteeism and dropout rates.",
                "Period poverty remains a major barrier to girls' education in sub-Saharan Africa, where many cannot afford sanitary products. The initiative seeks to normalize menstruation and improve health outcomes."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "Education News",
            "url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxQUktkYk14NG1LRDQwMmFwb3J2N3VfQ2pyYjA5WTlOU1FtekpVS29zcnNXeFZlWUlLNUFJSG8tazAxWW8xSmZRUjV5ZTFvdTBsTGJ2NndGSERIWTJucm5KaHU3WjFBbDk3ZFg4M0tocjNTOW1pN0lGbXJfYm1mc2owcnM2b3gteE1UNldSby1yVXN4ODcyUktPank3TUZ2a1VtSjljcWRNN0VtdENVckJBaWhKTjdkVmM?oc=5",
            "region": "非洲"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "013-7",
            "t": "埃及全国妇女委员会持续推进16天反性别暴力运动",
            "d": "埃及全国妇女委员会在各省继续开展“反对暴力侵害妇女16天行动”系列活动，以提高公众意识并推动保护机制建设。",
            "body": [
              "埃及全国妇女委员会正在全国各省开展反对性别暴力的16天行动，活动包括社区宣讲、法律咨询和媒体宣传。该运动与国际社会同步，旨在引起公众对家庭暴力、性骚扰等问题的关注，并鼓励受害者寻求帮助。",
              "埃及近年来多次修订法律以加强对妇女的保护，例如将性骚扰定为犯罪、加重婚内暴力处罚。然而，执法与社会观念仍存在差距，许多妇女因害怕污名化而不愿报案。16天行动试图通过基层动员减少这种沉默文化。",
              "此类运动的意义不仅在于短期曝光，更在于推动制度性改变。通过持续、系统的公共教育，国家机构能逐步建立对性别暴力零容忍的社会共识，并促使执法部门更积极介入。"
            ],
            "why": "16天运动不是临时作秀，而是连续多年推进，说明国家层面对性别暴力的持续投入。",
            "en": {
              "t": "Egypt's National Council for Women continues 16-day anti-gender violence campaign",
              "d": "The campaign across governorates includes community outreach, legal aid, and media awareness to combat violence against women.",
              "body": [
                "Egypt's National Council for Women is running a 16-day campaign against gender-based violence across governorates. Activities include community education, legal clinics, and media campaigns to encourage reporting and support survivors.",
                "Despite legal reforms criminalizing sexual harassment and domestic violence, social stigma and inconsistent enforcement remain major barriers. The campaign aims to shift public attitudes and strengthen protection systems."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "اليوم السابع",
            "url": "https://news.google.com/rss/articles/CBMi8ANBVV95cUxPSFpvbDcxNmhyVHBpa1JMZkVSNXREN0dtV3QxWk5pY2RwYzFqd1FIRDVjdTlHWGo4cGtJb0tlc01BZzM3Mkl3aG8xd21WSWNwbWVOcXZ3eWlPcVRyNUwzQU9ienBoanpFalBnMWM2Mktxa0xFZW14RFowNWctbGpOX3pYUk8xRnhPaDczQmlDb3lXT0p2M2xNMTdSQUVpc0ZuaGtBelc4S3UyWGZjLVNoR245b1MxTW5rT2ltU010ZHRBUzEtR2FUcUZxay1CSXZjRlVDdjY0OEgweTJFb3FwSF9JVzJlUFFkQWhrd2hsRGo1VlBZLTY2WENkazFHYnkyR0lUbzc1UXB6QVl6WDV5RGFMbHAzTGxMRG5FUUlvR0NGN3d4M2Z6cU1yQ3M0SHlBLTJRNnllOS1TTzBZRGFKSmFYWDdyUG1oRnFBR2pURXJFT0lDX1NkX09RS0ExOGpiV0VlZzZZdEFDalZNclhaMTZUWDVvY01HQzhnaWZYaUdpaEhuN0VURVcwSEI5Z21HN3RNOHZQVHhKMjB4V25HSU1WQmk3R19VZW1FQ3ktLTF4STZYRlVMTmdrX1ZLci1qZU9CdWFSU1BFZy1RaUFfM3dSeG9OdmN6cFlTMFBzbWhETzdHdXZuWkg3XzZ4SE1G0gHrA0FVX3lxTE9iSmctMlBFZW9Da2w3ZlR5bU5NXzBzZ08yT2l4TDlobFVsYWpwOGJsbVB0NF9rMzZOSXpzMUN0WUlZOTFBX1FpU2Q2UUxsb0tVZS01SEpFaVcxYXVIVG95Z1dERjB5Q3dwYXE1WmpKVjFxX2RSRGNTa3BaM19lcVNod1Nxc2dBaXJHUXFqRkoxTjN2ZjNLV3JqNGI1X3BYaXlBWjV5R2xYVXpWbGFZbzg3dzhDWU55c09CR3dEYUZPczBiREFVcHFMSE9tZm0zMW41eXFtaGNlMHJ3SWpzQUd3WTJuTlA5c2hweUVVTGhBMWt3czNvclNPRnRKdEt1S1JWU1dGQnVRLS1Jc18xNDM5OWFfVkh4b3dVV3lRQlFTR01mNC1ra3FLb21VdUxNMk5jYzN5eFlGLWRoOXd3VURHQ2ZpTzdlVTM3aFhsdDV0ZEZNMF9ESzl5eW9Oc25TRmlkY0lOZFJoTFF3RzM5Vk4wa0hvOXlBdXJHSDFsMGRzR2VBVlFOeURHaHF5dzd4SEVQa1EtZXBoQjd1QWZCNGg3NDliM180UHQ4RmQ5by1nN2tqcWM4amt3WThWLW1wR050R0VGUWVZaDY2OVlRMFU2RXYzQ3R2dE4zQTNlZkc4NGdKSW5mYmpGSmxn?oc=5",
            "region": "中东"
          },
          {
            "id": "013-8",
            "t": "印度媒体：女性为何在家庭的悲伤叙事中缺席？",
            "d": "印度媒体刊文反思，在家族哀悼和纪念活动中，女性的名字与贡献常被忽略，折射出性别不平等的深层文化。",
            "body": [
              "印度快报刊登一篇评论文章，作者观察到在自己的家族悲伤记忆中，女性的名字和故事往往不被提及。无论是讣告、纪念仪式还是口头叙事，女性似乎消失在家庭的历史里。",
              "这种现象并非个案。在许多南亚家庭中，女性的社会身份依附于男性亲属，她们的生命经历不被单独记录。即使在死亡与哀悼这样的终极时刻，性别等级依然决定谁被记住、谁被遗忘。",
              "文章引发对日常性别不平等的反思：如果女性在家族记忆中都难以留下痕迹，那么在公共历史、政治叙事中的缺席就更不意外。记住女性，是承认她们完整存在的一部分。"
            ],
            "why": "哀悼本应最平等，但连死亡仪式都排除女性，说明性别等级渗透到私人领域的最后角落。",
            "en": {
              "t": "Why are women missing from family grief? Indian essay raises question",
              "d": "An Indian newspaper essay notes women's names and stories are often left out of mourning and memory.",
              "body": [
                "An essay in The Indian Express observes that in family grief and remembrance, women's names and contributions are frequently omitted. The author reflects on how women vanish from obituaries, rituals, and oral histories.",
                "This absence reflects broader gender hierarchies that subordinate women's identities to male relatives. Recognizing women's lives in family memory is a step toward addressing their erasure in public history."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "The Indian Express",
            "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPeklDMjdfRlhZczhoNUpjUUx5cFF2M1JiY3RLV0s3RUVkWEdsTjFVLXdYN0JoRWYzYVdzalVWdV9xOEQ1eWJSSlBHVUZCa1hZc2sybkxZT1hTWDBZV1RuaGZOZjJZY18wS1VHZDI0WU1RUURNU1o5Sng1Nm1CWEdqYmJOM2FzbEM2TXBiU0lWVzl3a1gwb0Rac2dXZmlIMEpvdklLYVg1Slg2ZmlfYV9pVDNudmFTUdIBvAFBVV95cUxQam5zeTVxcGFhb2dTa0lEU2pLZF9TV1hWck1LUC1xS0NQX0JYRDFwM3hUd3I1eFh6ZVl2aWFndTEyck8tQWVvdkdwbld4UzVwamozR0lNV3VRV3RXMmFsREt4eEZFVzQzb0p4VGJ1Ml94Um82WDVuRmtwM0x0V2ZpcklNc1dvYkVnQzVqcG1zUHBwZ19EbjZxc0VqcGk5bVpTVWpuOXg4YzBYZW1Yd2xfVGhlTmxfb2pybWRsNA?oc=5",
            "region": "南亚"
          },
          {
            "id": "013-9",
            "t": "毛里塔尼亚女性活动人士持续打击性别暴力并声援受害者",
            "d": "毛里塔尼亚女性活动人士继续开展反性别暴力行动，为受害者提供支持并呼吁法律改革，以改变社会现状。",
            "body": [
              "毛里塔尼亚的女性活动人士近日持续开展反对暴力侵害妇女的行动，包括为受害者提供法律咨询、心理支持，并组织社区宣传。她们还呼吁当局严格执行现有法律，并修订不完善条款。",
              "毛里塔尼亚的性别暴力问题长期严重，童婚、家庭暴力等普遍，但报案率极低。女性活动人士填补了官方服务的空白，她们往往在资源匮乏的情况下坚持工作，面临社会压力和威胁。",
              "基层女性团体的韧性是推动变革的核心力量。它们不仅提供直接服务，还在构建对性别暴力的社会敏感度。支持这些活动人士，是对整个地区女性权利运动的重要投资。"
            ],
            "why": "在官方保护几乎缺位的地方，女性活动人士自己成了受害者的第一道防线。",
            "en": {
              "t": "Mauritanian women activists fight violence against women, support victims",
              "d": "Activists in Mauritania are providing services and advocating for legal reform to combat gender-based violence.",
              "body": [
                "Women activists in Mauritania are continuing their work against gender-based violence, offering legal aid, psychosocial support, and community education. They urge authorities to enforce laws and close legal gaps.",
                "Despite limited resources and social pressure, these activists serve as a frontline response, building awareness and pushing for systemic change."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "Medi1 News",
            "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE9IQWt1eGZQcHBMUkZZcndQRDNldjlOS1RtdXN2akpKaVBMcHJLcHY5Uy00NG5NUGtKWlh2RzAtUnctM0dCWGtha3l3bzZYNTB6VFRrSUFSc0R1ZmZo?oc=5",
            "region": "非洲"
          }
        ]
      },
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "013-10",
            "t": "巴西圣埃斯皮里图联邦大学接收女性故事地图集",
            "d": "巴西圣埃斯皮里图联邦大学副校长接收一份记录当地女性故事的地图集，旨在保存和传播女性历史经验。",
            "body": [
              "巴西圣埃斯皮里图联邦大学（Ufes）副校长近日接收了一份“女性故事地图集”。该地图集汇集了圣埃斯皮里图州各地女性的口述历史、照片和个人经历，展现她们在社区建设中的角色。",
              "巴西女性在公共历史中长期被边缘化，尤其在地方叙事中，她们的贡献常被简化为家庭角色。该地图集通过社区参与方式收集素材，让普通女性成为历史书写的主体。",
              "这一项目不仅是档案保存，更是文化赋权。通过让女性讲述自己的故事，它挑战了传统史学男性中心视角，也为年轻一代提供了可追溯的榜样。"
            ],
            "why": "历史记录很少由普通女性自己书写，这份地图集把话语权交给了被忽略的讲述者。",
            "en": {
              "t": "Brazilian university receives atlas of women's stories from Espírito Santo",
              "d": "The collection documents local women's oral histories and their contributions to community life.",
              "body": [
                "The Federal University of Espírito Santo has received an atlas compiling stories of women from the state, including oral histories and photographs. The project aims to preserve women's experiences.",
                "By centering ordinary women's voices, the atlas counters male-dominated historical narratives and offers role models for younger generations."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Grafitti News",
            "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxOdXdLcnlPMzQwTXBNeXNwMEZnbEhER2t5cWNBUzltZGZlV3g5TUtlUVFhX0ZQTDd3TGJ3ZGpuRVp6TzV1Wi1mdkdvQ0hLLWNRa05ZVThKVFg3VTFQVlNtSGdraTNtQlE4RTRFZEljZHpaWnd2V1NEanRUUWx0SFg5UFozQjhPdEgtNHZlVkhTYTc0dlh3TllycEh4RVFNeUlmSGs4NXJ3YXRtQQ?oc=5",
            "region": "拉美"
          }
        ]
      }
    ]
  },
  {
    "id": "012",
    "date": "2026-11-27",
    "period": "2026.11.23 – 2026.11.29",
    "title": "全球女性议题周报：从法律倒退到医疗限制，行动仍在继续",
    "summary": "本期聚焦12条新闻：南亚婚内强奸法律保护缺失、阿富汗女性医疗受限、个人身份法遭遇反弹、体育界反暴力行动等，覆盖8个地区与7个分类，记录制度性倒退与民间反弹。",
    "en": {
      "title": "Global Women's Issues Weekly: Legal Backlash, Healthcare Restrictions, and Ongoing Action",
      "summary": "This edition highlights 12 stories across 8 regions and 7 categories, from lack of marital rape protection in South Asia to healthcare restrictions in Afghanistan and grassroots actions in sports and land rights."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "Retno Marsudi",
      "name_en": "Retno Marsudi",
      "role": "印尼前外交部长、性别平等倡导者",
      "role_en": "Former Foreign Minister of Indonesia, Gender Equality Advocate",
      "region": "东南亚",
      "why": "她公开指出性别平等不能只靠女性推动，要求男性承担支持角色；在外交和国内场合持续为女性争取政策空间。",
      "why_en": "She publicly argues that gender equality requires men's support, and has used her diplomatic platform to push for women's policy space in Indonesia.",
      "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxOYXVlcWt6ZDQ3SHRMOWlLRVp6Xy00M2QyR0tEZEZVMzRodkQ5RVh6dFg5TXFobWlMR1IxN3k3eDB0UlNGUWZJZTBFal8tYVNNQ2FhemRaamo2SThIQS1uMTZFWnZHZ1N1UE5tLUlwR3BoYUNuaWZTNGl5STlWSWx1aEFmbG5rYW1QTGJpRTcwTnB6SzRyNWhZZUlHeV9XLXIzR1E?oc=5",
      "img": ""
    },
    "picks": {
      "film": "钢琴课",
      "book": "你当像鸟飞往你的山",
      "art": "草间弥生"
    },
    "sections": [
      {
        "cat": "政策与法律",
        "en_cat": "Policy and Law",
        "items": [
          {
            "id": "012-1",
            "t": "南亚数百万妻子仍无法因婚内强奸获得法律保护",
            "d": "一项研究指出，南亚多国婚内强奸未入罪，已婚女性难以就配偶性暴力寻求法律救济。",
            "body": [
              "一项关于南亚已婚女性的研究报告显示，该地区多国法律仍未将婚内强奸规定为犯罪，数百万妻子在遭受配偶性暴力时无法获得刑事法律保护。这项由媒体披露的研究，依据各国现行刑法和人口数据，描绘出婚姻内豁免长期存在的现实。",
              "许多南亚国家的刑法仍保留殖民时期条款，将婚姻视为对性行为的持续性同意，即使妻子明确拒绝也不能构成强奸。这种法律逻辑使婚内性暴力被归入家庭私事，警察往往不愿立案，医院也不会主动提供性暴力证据收集。",
              "婚内强奸豁免不仅剥夺了女性的身体自主，也影响她们在离婚、监护权和财产分割中的谈判地位。随着印度、巴基斯坦等国的女权运动持续推动入罪，改革仍面临宗教团体和家庭观念的强烈反对，法律变革缓慢但方向明确。"
            ],
            "why": "婚内强奸在多个南亚国家仍不算犯罪，21世纪还保留这样的法律豁免令人难以接受。",
            "en": {
              "t": "Millions of Wives in South Asia Still Lack Legal Protection from Marital Rape",
              "d": "A study finds that in several South Asian countries marital rape is not criminalized, leaving millions of women without legal recourse for spousal sexual violence.",
              "body": [
                "A study on married women in South Asia reveals that several countries in the region do not treat marital rape as a crime. Millions of wives cannot seek criminal protection when they experience sexual violence from their spouses.",
                "Many penal codes retain colonial-era exemptions that treat marriage as permanent consent. This denies women bodily autonomy and weakens their position in divorce and custody proceedings, despite growing feminist campaigns for reform."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "BBC",
            "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE42cGh4M0ZPVTUyeTh1cmxMZWowSDB0NGp1QmV2X19MOE9KbjNGRlUzcm5rcnY4NkJ3QW1aS2xhZzJBcFVhRkU4Zng3MVJOQ3I1cWRaVmJ6Q3BwbTF2YlE?oc=5",
            "region": "南亚"
          },
          {
            "id": "012-2",
            "t": "突尼斯个人身份法：从女性权利成果变成被攻击的稻草人",
            "d": "突尼斯个人身份法曾扩展女性婚姻、继承等权利，如今却成为保守派制造恐惧的靶子。",
            "body": [
              "突尼斯的个人身份法长期被视为阿拉伯世界在女性权利上的进步样本，曾在婚姻、离婚和继承等方面赋予女性更多自主权。然而近期讨论显示，这部法律正被重新描述为社会分裂与家庭瓦解的根源。",
              "保守派和部分宗教势力将法律条款与西方化、精英化叙事绑定，通过媒体和布道制造恐慌，使公共舆论从支持改革转向怀疑。原先被视为进步的成果，如今在政治辩论中被当作稻草人反复攻击。",
              "法律的倒退风险提醒我们，纸面上的权利并不能自动延续。性别平等成果必须不断在公共生活中重新论证，否则即使已经通过的法案，也可能在意识形态回潮中被侵蚀。"
            ],
            "why": "一部曾被当作进步样本的法律，现在却被保守派当作破坏家庭秩序的稻草人来攻击。",
            "en": {
              "t": "Tunisia's Personal Status Law: From Women's Rights Gain to a Scarecrow",
              "d": "Once seen as a progressive gain for women's rights, Tunisia's personal status law is now being turned into a target of fear by conservative campaigns.",
              "body": [
                "Tunisia's personal status law has long been considered one of the most progressive legal frameworks for women's rights in the Arab world. Recently, however, it is being reframed as a cause of family breakdown and social instability.",
                "Conservative and religious voices have linked the law to Westernization and elite narratives, fueling public backlash. This shows that legal gains for gender equality are not permanent and must be defended in changing political climates."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "وكالة أنباء المرأة",
            "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxNSFZBdld0elI3X3hKZ2I2NVg0dXZzY05aVmpHc1A5aWZMOHJfLWp4STNJQTY2bC16LThHZl9ZNU9FeXA2ZlN0YUZEdjc1X09PaTBEUTd3cVhNVXRram00emZqNE1Nd0NndTYxSTNyRU9hMWgtRVAyOWtGdkJsdlgzVmp0Y3JNZ1N6UWQ4NWhDOFBoSWM?oc=5",
            "region": "中东"
          },
          {
            "id": "012-3",
            "t": "墨西哥首办女农人会议，强化土地财产权性别平等",
            "d": "墨西哥土地发展部召开首次女农人会议，聚焦女性对公有土地和社会财产的参与与管理权。",
            "body": [
              "墨西哥土地发展部举办首届女农人会议，目标是加强女性在共有土地、村社土地制度中的所有权与管理权。会议汇集了来自不同农村社区的女性代表和相关政策官员。",
              "墨西哥许多农村土地以集体形式登记，传统上以男性户主为代表，女性即使长期耕作和居住，也常被排除在土地证书、收益分配和社区决策之外。土地性别不平等直接影响女性的经济独立与家庭地位。",
              "将性别视角纳入土地政策，关系到农村生产、粮食安全和社区治理。官方举办这类会议本身是承认问题，但真正改变仍取决于基层登记规则和司法途径是否对女性开放。"
            ],
            "why": "女性长期在集体土地上劳作，但在登记和决策中却常常没有名字，这是一种制度性的隐形。",
            "en": {
              "t": "Mexico Holds First Meeting of Women Agrarians to Strengthen Land Rights",
              "d": "Mexico's land development ministry convenes the first meeting of women agrarians to improve women's ownership and management of social property.",
              "body": [
                "Mexico has held the first national meeting of women agrarians to address gender inequality in collective land tenure. Women are often excluded from land certificates, revenue distribution, and community decisions despite their farming and residence.",
                "Integrating a gender perspective into land policy is critical for economic independence, food security, and rural governance. Official recognition is important, but practical access also requires changing registration and judicial processes."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Hoja de Ruta Digital",
            "url": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxOelAwLU9CNG1kajJFWHNQYnU3Y0RObVhGeEFDa3h0aE95SzhjS2hfUV9jUUVxS1NaOVJROXFfODJQaThJVlpNX1Y0TjJkTEdpRTlYNWtYQXhJTVB6QWtkVmhMR3ZwNlRsMzhVOUVhNVJHa0xYWmNUZ1I3c21qbGFDQXZlTjJMX2E5OUt4QjRLbnpCSTZCNkRTZFdFQjVhRHFZUVBQak9faVpVc09fNUN2VWZfbkl5V1RFQ1I2a1Via1lXWHBZdlNNaE1UMXBmdzZPSWZGcg?oc=5",
            "region": "拉美"
          },
          {
            "id": "012-4",
            "t": "美国防部长导师牧师反对女性参政权引发争议",
            "d": "一名与美国防部长关系密切的牧师被曝反对女性投票权、主张神权国家，引发舆论争议。",
            "body": [
              "一名与美国国防部长有密切关系的牧师，因公开反对女性参政权、主张以宗教法治理国家而陷入争议。美国媒体和韩国媒体均关注这名牧师的言论及其与高官的关系。",
              "女性参政权在西方历史上经过长期斗争才逐步确立，反对者常以宗教教义和家庭秩序为理由。今天类似观点在部分政治圈层中仍存在，且可能通过人事安排间接影响政策。",
              "这起争议提醒我们，性别平等并非理所当然，公共人物的关联者若持有极端反女权立场，公众有理由追问其影响范围。政治与宗教的边界模糊，往往让女性权利成为最先被牺牲的议题。"
            ],
            "why": "一位高官的亲密导师公开反对女性投票权，说明反性别平等的观念并不只在边缘群体中存在。",
            "en": {
              "t": "Mentor Pastor of US Defense Secretary Sparks Controversy Over Opposition to Women's Suffrage",
              "d": "A pastor closely linked to the US defense secretary is under fire for opposing women's suffrage and advocating a theocratic state.",
              "body": [
                "A pastor with close ties to the US defense secretary has drawn scrutiny for opposing women's voting rights and calling for a government based on religious law. The remarks have raised concerns about influence on high-level officials.",
                "Women's suffrage was won through long struggles, but opposition still exists in some political and religious circles. The controversy shows that gender equality remains contested even in established democracies."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "연합뉴스",
            "url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBsUm1mYXJQZko2NElScmktNEZvRlc4S3Vqb1ZPSjVldVNnYWYweFlmTUlwTUZpSVpwNk1SaG41azAxUnphY1A4eGN1V2lJNFQyeXZIdEczdmQxb1NKcWVmdtIBYEFVX3lxTFBsUm1mYXJQZko2NElScmktNEZvRlc4S3Vqb1ZPSjVldVNnYWYweFlmTUlwTUZpSVpwNk1SaG41azAxUnphY1A4eGN1V2lJNFQyeXZIdEczdmQxb1NKcWVmdg?oc=5",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "012-5",
            "t": "印尼商界呼吁将性别平等纳入公司治理以推动增长",
            "d": "印尼企业治理讨论强调女性进入决策层不是象征，而是促进实际增长的重要杠杆。",
            "body": [
              "印尼近期围绕公司治理的一场讨论把焦点放在性别平等上，与会者认为女性进入董事会和高级管理层不只是象征性安排，还能带来更稳健的决策和经营表现。",
              "尽管印尼女性在劳动力市场的参与并不低，但企业高层中女性比例仍然有限，招聘和晋升机制中的隐性偏见、以及缺乏弹性工作安排，常使女性难以进入核心职位。",
              "将性别平等写入公司治理规则，意味着薪酬、晋升和绩效评估都要接受性别视角的检视。企业若只把多元当作公关语言，而不改变权力结构，增长叙事也难有实质进展。"
            ],
            "why": "企业谈论性别平等时往往先说它能促进增长，而不是说女性本来就该拥有平等权利，这种话术值得警惕。",
            "en": {
              "t": "Indonesian Businesses Call for Gender Equality in Corporate Governance",
              "d": "Corporate governance discussions in Indonesia argue that women's participation in decision-making is not symbolic but a lever for real growth.",
              "body": [
                "Indonesian business forums are urging companies to include gender equality in corporate governance, arguing that women on boards and in senior management improve decision-making and performance.",
                "Despite women's strong workforce participation, female representation in top roles remains low due to hidden biases in hiring and promotion. Linking governance rules to gender equity could help remove structural barriers."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "Vietnam.vn",
            "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxNSUN1MThfeFA5T211N1R1TEh3Nk9INTRPb1lkVlJjQTUzZHJBWFBVenJuZldaZER2YndyTDNzYmhSeVVLS0xLTk81MUpjdlk1SE5ZR3czTmd5VWJyeEhPMWYzV1dvVzl2SDRMMGNGTEVFSkNtUFpWd0dqRUpYX0RjRFBQTXF5UW9jZGMtcmktZDFnbEN6VkMzRnZ0aHB4RkU?oc=5",
            "region": "东南亚"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "012-6",
            "t": "伊拉克女性持续面临暴力，法律与社会保护仍然薄弱",
            "d": "伊拉克针对妇女的暴力事件频发，社会习俗和执法不力使受害女性难以获得保护。",
            "body": [
              "伊拉克妇女持续经历家庭暴力、公共场所骚扰等不同形式的暴力，许多女性在缺少安全网络的情况下被迫沉默。法律虽有一定保护条款，但执行率低，施暴者很少被追责。",
              "连年冲突、经济恶化和保守社会规范相互叠加，使女性处境更加脆弱。警察和法院常把家庭暴力视为私事，女性庇护所等服务机构数量不足，幸存者求助渠道有限。",
              "性别暴力不仅是个人悲剧，也削弱了整个社会的信任与安全。改变需要同时加强法律执行、社区教育和受害者支持体系，而不是仅靠个别公益项目填补缺口。"
            ],
            "why": "伊拉克女性的暴力问题很少进入国际头版，除非出现极端案件，日常暴力被长期忽略。",
            "en": {
              "t": "Violence Against Women in Iraq Persists amid Weak Legal and Social Protection",
              "d": "Iraqi women continue to face domestic and public violence, with weak law enforcement and conservative norms leaving survivors without adequate protection.",
              "body": [
                "Iraqi women experience multiple forms of violence, including domestic abuse and street harassment. Legal protections exist but are poorly enforced, and offenders are rarely held accountable.",
                "Years of conflict, economic decline, and conservative social norms have worsened women's vulnerability. Police and courts often treat domestic violence as a private matter, and few support services are available."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "DW.com",
            "url": "https://news.google.com/rss/articles/CBMi3wJBVV95cUxOb25wTHY1aElwN09PckVsVXFfRURDYXZvUEo4Ti1vTkpIWlduRndVNUhKZ0N0aUZLNV9fWmlQMFRPa1JGdHE5UGg1Wmt5VE9MeHF4anI3bWoxdzlWZ2JpNTRUNkROMU91VVQyRjdRVGkzSlYxbVhaMVJZRHhWLVpWRzEwaUZVeXpxaVc2ZXpsUnNVWnVpTkc2WVhESGtueVUwal9aSXVmWlRDT3lyRU1lSkRaZlR5cE1VZ3c5SGZlekg5V1pmdnRnNEllY2tPN29pbVVERTIxcDhZWmxaMldZRzg4QU92akFxRDNmakstWmpEYm9zWUU3bHY1cmFfR1BfOEVjblkyQmhUckxIeUM5b1B2d0hTeXlDRWxUbU9KazBYeUs5TWFSX0J1N0lrMmlVQlRKbWNaNFhyY2FpWWtiZzhzd29YZ3hkaVhuVTFSbUVVblljTFR1N25HdEtrWlk?oc=5",
            "region": "中东"
          },
          {
            "id": "012-7",
            "t": "孟加拉女性农民要求承认身份并终结结构性暴力",
            "d": "孟加拉女性农民组织在反暴力集会上表示，女性农业劳动长期不被承认，要求政策正视其贡献。",
            "body": [
              "孟加拉一个女性农民组织在反对暴力侵害妇女的集会上提出，女性农业劳动长期被忽视，她们不仅要求保护免受直接暴力，还要求结束制度性的排斥。",
              "在许多官方统计中，女性下田、饲养牲畜和收割的劳动常被归类为家务协助，而非生产性劳动。这使她们难以获得农民身份，进而无法申请土地、贷款和农业补贴。",
              "结构性暴力不表现为拳脚，而是通过政策和统计把女性排除在资源之外。承认女农的劳动和身份，是改变农村性别不平等的起点，也需要土地改革和普惠金融配套跟上。"
            ],
            "why": "女性农民干了大量农活，却被官方统计当作“家务助手”，这种制度性忽视比个体歧视更难察觉。",
            "en": {
              "t": "Bangladeshi Women Farmers Demand Recognition and End to Structural Violence",
              "d": "At an anti-violence gathering, Bangladesh's women farmers' organization says women's agricultural labor is systematically unrecognized and calls for policy change.",
              "body": [
                "A women farmers' organization in Bangladesh has demanded recognition of women's agricultural work and an end to structural violence. Officially, women's farming labor is often classified as household assistance, denying them farmer status and access to land, credit, and subsidies.",
                "Structural violence works through statistical and policy exclusion rather than direct harm. Recognizing women as farmers is a necessary first step toward addressing rural gender inequality."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "https://www.businesstimes-bd.com/",
            "url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9HRHlJVHI0V1JzQmZSXzc5N3VmWEZvZUYyYXlUSjRranVYQ1JwMmVzS0luUDl6ZVRrdkRuaHYzVEt2dnV6VzBwSG9mV1VEQkd3OEZveGw2MEZpa28?oc=5",
            "region": "南亚"
          },
          {
            "id": "012-8",
            "t": "韩国举办移民背景女性人权与性别平等讨论会",
            "d": "韩国政策讨论会关注跨国婚姻、女性移工等群体在家庭、就业中的权利缺口。",
            "body": [
              "韩国日前举行一场政策讨论会，专门检视移民背景女性在人权和性别平等方面的处境。与会者包括政策部门、支援团体和研究者，讨论家庭暴力求助、就业歧视和医疗可及性等议题。",
              "跨国婚姻女性常因语言障碍和移民身份而难以获得独立居留权，面对家庭暴力时不敢报警，担心被驱逐；外籍女性劳工则在非正规就业中缺乏劳工保护，处境更为脆弱。",
              "韩国的性别平等政策若只以本国女性为默认对象，就容易忽视多元处境。将移民女性纳入政策框架，不仅是人道关怀，也关系到社会融合与公共安全网是否真正覆盖所有女性。"
            ],
            "why": "移民背景女性在韩国常同时承受性别、国籍和语言三重不利，暴力求助时最容易被系统忽略。",
            "en": {
              "t": "South Korea Holds Policy Forum on Human Rights and Gender Equality for Immigrant Women",
              "d": "A policy forum in South Korea examines gaps in family protection, employment, and healthcare for women with migrant backgrounds.",
              "body": [
                "South Korea has held a policy forum focusing on the human rights and gender equality of immigrant women, including victims of domestic violence, foreign female workers, and marriage migrants.",
                "Language barriers, dependent residency status, and informal employment make these women especially vulnerable. Including them in gender equality policy is essential for a truly inclusive social safety net."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "환경일보",
            "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5ocVhEVnRGeEJpazlxQmlwNVZlRzltTnJ0NnlrVms1d1ZYRTJpblh0cWd3ekVHQlU5OEtHRTc1alZjY0FpaUdfUUI2cmYxNjl2V0xGSUh0NHFRcUkzX1ZVdWlwR2x1U0U0?oc=5",
            "region": "东亚"
          }
        ]
      },
      {
        "cat": "科技与公益",
        "en_cat": "Tech and Philanthropy",
        "items": [
          {
            "id": "012-9",
            "t": "加纳北部妇女赋权项目报告23.3%改善",
            "d": "一个国际发展项目量化评估显示，加纳北部妇女在决策、收入等赋权指标上取得改善。",
            "body": [
              "一个在加纳北部实施的妇女赋权项目发布了最新评估结果，称参与妇女的赋权综合指标改善了23.3%。这一数字被用于说明项目干预在提高女性收入和家庭决策权方面的成效。",
              "这类项目通常结合小额信贷、农业技术培训和社区性别意识教育，以帮助女性获得独立经济来源，并在家庭和社区中争取更大话语权。量化评估虽便于向上级和资助方展示成果，但难以完全捕捉权力关系的微妙变化。",
              "对妇女赋权进行百分比排名，可能掩盖项目受益者内部的差异，也无法说明改善是否可持续。不过，公开数据至少提供了一次检视：国际援助如何在务实的指标与真实的女性生活之间找到平衡。"
            ],
            "why": "一条项目新闻给出23.3%的精确数字，背后是把复杂的女性生活压缩成可报告的指标。",
            "en": {
              "t": "Women's Empowerment Project in Northern Ghana Reports 23.3% Improvement",
              "d": "An international development project reports a 23.3% improvement in composite women's empowerment indicators in northern Ghana.",
              "body": [
                "A women's empowerment project in northern Ghana has reported a 23.3% improvement in indicators such as income and household decision-making. The figure is used to demonstrate the impact of microcredit, agricultural training, and community education.",
                "While quantifiable results help secure funding, they cannot fully capture changes in power relations. The challenge remains how to measure real and lasting shifts in women's autonomy rather than short-term gains."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "MyJoyOnline",
            "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOYjFnQ3l0V1JkcUhXM2RBQWFGV0VmT1VuUjN3TmMzYklzbk8yOXU4cnBYS3pZWUpoS3pUYWV3Y1QzNy0zWW9ndDBwMVlXdWxhNE5oZHhSRTV1SHo0dFJkTF9pY0YzWWhpOE8xT19yS05fdEJPWHJpNjJib3Y4bGx2Z1ZnenNlWlhjOUZEMlR4Uk9VRWt0RDZyT2FsTWpIRW81Q3RCT0xEZ2hybTdOR0E?oc=5",
            "region": "非洲"
          }
        ]
      },
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "012-10",
            "t": "国际专家呼吁打击针对举报暴力女性的滥用诉讼",
            "d": "欧洲委员会专家会议指出，施暴者利用诉讼恐吓公开讲述暴力经历的女性，要求各国采取行动。",
            "body": [
              "欧洲委员会一场国际专家会议呼吁各国正视一种针对女性的报复手段：对公开讲述暴力经历的女性提起滥用诉讼。这些诉讼常以诽谤、名誉侵权等名义出现，目的并非胜诉，而是消耗和恐吓。",
              "滥用诉讼与家庭法、监护权争议相交织，有时还伴随刑事反诉，令原本的受害者被迫长期应诉，陷入经济与精神双重压力。举报暴力的女性因此可能选择沉默，避免二次伤害。",
              "越来越多国际机构讨论立法限制此类滥用诉讼，例如对明显无依据的起诉进行早期驳回，并培训法官识别报复性诉讼。若缺少具体机制，法律也可能成为施暴者延续控制的工具。"
            ],
            "why": "施暴者把法庭当成报复工具，用诽谤诉讼让举报暴力的女性闭嘴，这种手法比直接威胁更隐蔽。",
            "en": {
              "t": "International Experts Urge Action Against Abusive Lawsuits Targeting Women Reporting Violence",
              "d": "A Council of Europe expert meeting calls on states to address retaliatory lawsuits used to silence women who speak out about violence.",
              "body": [
                "International experts convened by the Council of Europe warn that abusers are increasingly using defamation and libel suits to intimidate women who report violence. These lawsuits often aim to exhaust and silence survivors rather than win.",
                "States are urged to adopt early dismissal mechanisms and train judges to recognize retaliatory litigation. Without such measures, the legal system can become another tool of control for perpetrators."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "www.coe.int",
            "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxOaF9RVHQ4dVBpVEhwejFrZy1JTG5nc3NlM3dIQXVmeHRNWnRWZlNiQXYxczRad0lQekpZUVhmSFhQY1MxdmxhQy1ZSEhhOVBENlUxZVpxZ2t5QmlzbTh0SnJzZ2VwM3pmMkFoOW1IRWpoeTAyXzRZVUhlWEZ3dENLY291NUFXZDVxVVlXaURubGhhMF9mX3hJalR3em1iTllrT2x6c2J6SGp2SElqbldMTDNXTUxpS0p1a09DM1IyM29PdVZQY2R1a0d2Rnk2UQ?oc=5",
            "region": "全球"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health and Rights",
        "items": [
          {
            "id": "012-11",
            "t": "阿富汗女性医疗受限加剧，权利系统性倒退",
            "d": "联合国妇女署指出，阿富汗对妇女女童的限制不断升级，基本医疗服务变得更加难以获得。",
            "body": [
              "联合国妇女署发布声明称，阿富汗妇女和女童的权利持续遭受系统性打击，医疗保健服务的获得受到日益严重的限制。许多女性无法独立前往医疗机构，女医务人员也面临就业限制。",
              "按照现行规定，女性患者外出就医常需男性监护人陪同，且女性医护人员被禁止在多数岗位工作，导致医疗服务供应出现性别断裂。孕产妇和女童的常规健康检查因此被严重耽误。",
              "当基本健康都受制于性别，权利的倒退已经直接威胁生命。国际机构持续记录和发布这些事实，是对否认与沉默的最小抵抗，但还需在援助与外交层面保持压力。"
            ],
            "why": "阿富汗女性的医疗限制很少被当作紧急新闻，但它每天都在造成无法统计的延误与死亡。",
            "en": {
              "t": "Healthcare Restrictions Deepen for Afghan Women as Rights Erode",
              "d": "UN Women says Afghan women and girls face escalating restrictions that are cutting off access to essential healthcare services.",
              "body": [
                "UN Women has warned that Afghan women and girls are experiencing systematic erosion of rights, with growing restrictions on healthcare. Many women cannot visit medical facilities without a male guardian, and female health workers face employment bans.",
                "When basic health depends on gender, rights violations directly threaten lives. International bodies continue to document these restrictions, but stronger diplomatic and aid pressure is needed."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "UN Women",
            "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNcEVhUGtaS3ZnR1Brc29wczRzX2F0U2MxOW41M2NGTkR0SnVRZi1UOTJ5enU5c2Fuei1OZl9ZWllkdFVXcFdmOFRCc2hBLWVmXy1vaWRIS0xKSzRZVTk2LVdubWJ3eTZLcVlpTlRtN3RhNkxDS1J4UW02VzVYODNWQlBSSS1pdUFNYzZIcmhMLUdwWHhFaHpET1E5X2FsX0ZETEVjaHFMdV9RUjN4b1NF?oc=5",
            "region": "南亚"
          }
        ]
      },
      {
        "cat": "体育",
        "en_cat": "Sports",
        "items": [
          {
            "id": "012-12",
            "t": "尼斯足球俱乐部加入反对暴力侵害女性行动",
            "d": "法甲尼斯俱乐部承诺在球场内外开展反暴力倡导，利用体育影响力推动性别平等。",
            "body": [
              "法国尼斯足球俱乐部宣布参与反对暴力侵害女性的行动，计划在比赛日、社区活动和球队内部开展宣传与培训。这一承诺正值国际社会关注女性暴力议题之际。",
              "男子足球拥有庞大的观众群体，但针对女性的暴力长期以来在体育文化中被边缘化，更衣室中的性别歧视和暴力玩笑常被当作无关紧要。体育机构公开反暴力，有助于挑战这种氛围。",
              "表态不能只停留在球衣标语或比赛日海报。真正的改变需要俱乐部建立举报渠道、对球员和员工进行常态培训，并把反性别暴力的价值观落实到机构治理中。"
            ],
            "why": "足球俱乐部是最具男性气概符号的场所之一，公开反对性别暴力，比公益广告更有冲击力。",
            "en": {
              "t": "OGC Nice Joins Action Against Violence Against Women",
              "d": "The French football club OGC Nice pledges to promote anti-violence messages in stadiums and communities.",
              "body": [
                "OGC Nice has announced its commitment to combat violence against women through campaigns at matches, in communities, and within the club. Men's football has a huge audience, making this an important platform for changing attitudes.",
                "However, symbolic support is not enough. The club must establish reporting channels, provide regular training, and embed anti-violence values in its governance."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "OGC Nice",
            "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxPSVJQYzE2Zy1hLW1qSmNVUjNCT0xLaW5OS3VoNVlmNVJqSVFkNWlySENqLS1DSnBVLWtKYUt2ZkhONXZ4RFlNdm5oOEZVcy1yRkRkZXpxcS1FWEtCeTNlZXlHQkNzY2ZZb0k5dUJqNGluaFdNeGc5d1VpZVFjUWdLOGNMSnlyWTFtVHl4SlZMSWZSdE42VUNFU25ySElXSk91b0E?oc=5",
            "region": "欧洲"
          }
        ]
      }
    ]
  },
  {
    "id": "011",
    "date": "2026-11-20",
    "period": "2026.11.16 – 2026.11.22",
    "title": "全球女性权益动态：从薪酬裁决到文化行动",
    "summary": "本期聚焦韩国、日本、越南、叙利亚、阿富汗、新西兰、澳大利亚、巴西、墨西哥与美国等地女性议题，涵盖法律诉讼、职场平等、数字安全与文化表达，呈现女性在结构性不公中的持续行动。",
    "en": {
      "title": "Global Women's Rights: From Pay Equity to Cultural Action",
      "summary": "This edition highlights women's issues across East Asia, Southeast Asia, the Middle East, South Asia, Oceania, Latin America, and North America, covering legal challenges, workplace equality, digital safety, and cultural expression."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "奥兰普·德古热",
      "name_en": "Olympe de Gouges",
      "role": "作家、女权活动家",
      "role_en": "Writer and feminist activist",
      "region": "欧洲",
      "why": "她在1791年发表《女权与女公民权宣言》，主张女性与男性享有同等公民权利，后因此被处决。其思想成为现代女权主义的源头之一。",
      "why_en": "She published the Declaration of the Rights of Woman and of the Female Citizen in 1791, demanding equal citizenship for women. Her ideas remain foundational to feminist thought.",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxQUEVjc18tSjkzVWE5LUpZdjVuZ1llcmRfandVOGJla0JBSjM5VDgzaGYwX3Y2bEp0YTRWeVRsZTBIR0V3SEtJdlAyc0FKc0J1THMxOWZGYXBaZG5fUWFmN2pDYTJUV3dHZGNycnAwV2VhOWlXbWR3bmQ4UFBPcmtlbDd5R29QNjdkczktQ0gtWTBhZTdnd3hpNXE2ZVhuTDh0YXdMdWQtMHBNX1hUdjQ1eVhFSzZtM1RMVWdTMEp4aHp5VzU0V3JtTVFB?oc=5",
      "img": ""
    },
    "picks": {
      "film": "《无依之地》",
      "book": "《那不勒斯四部曲》",
      "art": "辛迪·舍曼"
    },
    "sections": [
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "011-1",
            "t": "韩国女性财团启动2027性别平等社会项目征集",
            "d": "该财团公开征集创新方案，寻找促进性别平等的新尝试，支持民间团体与个人参与社会变革。募集项目预计于2027年实施，聚焦结构性性别不公与日常实践。",
            "body": [
              "韩国女性财团近日宣布启动“2027性别平等社会营造项目”公开征集，面向社会广泛寻找能够推动性别平等的新尝试。征集范围包括但不限于教育、媒体、职场与社区领域，投稿者需提交具体可行的项目方案。财团表示，希望通过开放平台发现未被主流话语覆盖的性别议题与创新实践。",
              "韩国女性财团长期致力于支持女性权益与性别平等事业，通过资助和孵化项目推动制度改善。近年韩国社会围绕性别冲突与平等立法争议不断，民间基金会的角色日益重要。此类征集通常为小额资助，但能帮助草根组织和个人启动项目，缓解资源匮乏困境。",
              "公开征集的意义不仅在于资金支持，更在于承认性别平等需要持续的社会实验。它把改变的可能交还给普通人，而非仅依赖政府或大机构。这也反映出官方政策与民间诉求之间的落差，民间力量正在寻求自己的路径。"
            ],
            "why": "一个民间基金会用公开征集的方式寻找性别平等方案，说明资源与渠道仍稀缺。",
            "en": {
              "t": "Korean Women's Foundation launches call for gender equality projects",
              "d": "The foundation invites public proposals for innovative initiatives to promote gender equality, supporting grassroots organizations and individuals to drive social change. Projects are expected to be implemented in 2027.",
              "body": [
                "The Korean Women's Foundation has announced an open call for '2027 Gender Equality Society Projects', seeking new approaches to advance gender equality. Submissions may cover education, media, workplace, and community fields, with applicants required to propose practical plans.",
                "This call highlights the role of civil society in addressing gender inequality amid ongoing social debates. Small grants can empower grassroots initiatives that often lack stable funding and institutional support."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "더나은미래",
            "url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE5RbnA5dDBuOTVyamJzdEhNbWRxWU5ESEY3bWFqYl9EaWowcXMwWU93LXpxZDBHVXdFS09kSWdLQklxTmlnYXFMaVR0dVR6YXRhX3c?oc=5",
            "region": "东亚"
          },
          {
            "id": "011-2",
            "t": "叙利亚会议呼吁共同责任以结束对妇女暴力",
            "d": "一场聚焦妇女权益的会议在中东地区召开，与会者强调结束针对妇女的暴力需要全社会共同承担责任，并呼吁加强法律保护与社区干预。会议涉及冲突后地区妇女安全议题。",
            "body": [
              "中东地区近日举行一场以“结束对妇女暴力”为主题的会议，与会者包括地方组织与妇女代表。会议强调，家庭暴力、冲突性暴力与制度性歧视相互交织，需要政府、社区与民间团体共同行动。会议呼吁落实保护妇女的法律与政策。",
              "中东多国长期受冲突影响，妇女在流离失所与安全危机中承受更高暴力风险。同时，法律体系对家庭暴力惩治不足，传统观念常将暴力归为私事。此次会议将焦点从“受害者责任”转向“共同责任”，试图改变归因方式。",
              "共同责任框架的提出，意味着结束对妇女暴力不是妇女自身的问题，而是整个社会的义务。在冲突后重建中，妇女安全直接关系到和平与稳定的可持续性。会议成果能否转化为实际行动，仍有待观察。"
            ],
            "why": "一场会议明确使用“共同责任”来定义结束对妇女暴力，突破了个人归因。",
            "en": {
              "t": "Conference in Syria calls for shared responsibility to end violence against women",
              "d": "Participants at a Middle East meeting emphasized that ending violence against women requires collective action from governments, communities, and civil society, with stronger legal protections.",
              "body": [
                "A conference in Syria focused on ending violence against women brought together local organizations and women's representatives. It stressed that domestic and conflict-related violence are interconnected and demand joint responsibility.",
                "The framework shifts the burden from individual victims to society as a whole. In conflict-affected regions, women's safety is critical for sustainable peace, but legal enforcement remains weak."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "ANHA",
            "url": "https://news.google.com/rss/articles/CBMiRkFVX3lxTE44STVTeUdtZXY1QV9pSmgtMVRKTm1SOVpVXzNmUnVQTDYtNnZuNVVUN3BUcW5oR0RyTnA4YS1ROGN0MU9sZmc?oc=5",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "011-3",
            "t": "日本作家就旧宫家养子制度提起诉讼 称构成女性歧视",
            "d": "作家小林善范向国家索赔100万日元，主张旧宫家养子制度本质上是对女性的歧视，并质疑现行皇室继承规则排除女性皇族继承权。诉讼引发对皇室制度与性别平等的讨论。",
            "body": [
              "日本作家小林善范近日向法院提起诉讼，要求国家赔偿100万日元，认为旧宫家养子制度涉及血统与女性歧视。他主张应恢复女性皇族的继承权利，并批评现行制度将女性排除在皇位继承之外。案件已进入司法程序。",
              "日本皇室典范规定皇位仅由男性继承，女性皇族婚后必须脱离皇籍。近年日本社会对女性天皇的讨论逐渐升温，但保守势力仍以传统为由反对改革。小林善范的诉讼试图通过法律途径挑战这一性别不平等的制度安排。",
              "该诉讼若被受理，将迫使司法系统回应皇室制度中的性别歧视问题。它不仅是个人维权，更触及国家象征与性别平等的张力。在宪法保障男女平等的背景下，皇室继承规则的特殊性受到拷问。"
            ],
            "why": "一位男性作家为女性皇族继承权提起诉讼，挑战被默认的性别规则。",
            "en": {
              "t": "Japanese writer sues government over imperial succession gender bias",
              "d": "Writer Yoshinori Kobayashi seeks 1 million yen in damages, arguing the old imperial branch adoption system discriminates against women and excludes female members from succession.",
              "body": [
                "Yoshinori Kobayashi has filed a lawsuit against the state, claiming the old imperial branch adoption system is discriminatory and demanding 1 million yen. He contends that female imperial members should have equal succession rights.",
                "Japan's Imperial Household Law restricts the throne to males, and women lose royal status upon marriage. This case challenges that gender inequality through the courts, reflecting broader public debate over female emperors."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Yahoo!ニュース",
            "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE5KTWFJV2F4a0cyTVV0ZnpPUmVWTkxRY0x5MEllWHRaLW9FaFB4aFJSOWtkay1Ubk9YeVdob0Z6d2dzZEFBQndxZEVYbmoxZ3VZVlMxeW1sMHNPUmxIN1dRS2xEdjdLUmZsVmlEN25hSVVCbWZaanFoUVlXVm80Y0U?oc=5",
            "region": "东亚"
          },
          {
            "id": "011-4",
            "t": "新西兰法院裁定政府薪酬公平改革侵犯女性权利",
            "d": "高等法院认定政府推行的薪酬公平调整方案非法损害了女性权益，特别是低薪女性主导行业的薪酬评估与补偿机制。该裁决被视为历史性胜利，要求政府重新制定公平标准。",
            "body": [
              "新西兰高等法院近日作出判决，确认政府在薪酬公平改革中的某些调整非法侵犯了女性权利。法院认为，政府对低薪女性主导行业的薪酬评估方法存在缺陷，导致补偿不足。该裁决具有历史意义，迫使政府重新审视相关立法。",
              "新西兰长期存在性别薪酬差距，女性多集中于护理、教育等低薪行业。薪酬公平制度旨在通过跨行业比较，纠正女性主导行业系统性低估。然而政府此前的调整被指削弱了机制效力，引发工会和妇女组织诉讼。",
              "法院裁决重申了同工同酬原则的宪法地位，表明薪酬公平不是可以随意缩水的政策选项。它也提醒其他国家，法律承诺若不落实为具体机制，女性仍将承受结构性不公。后续政府的执行态度是关键。"
            ],
            "why": "法院罕见地裁定政府薪酬政策本身违法，而非仅处理个案歧视。",
            "en": {
              "t": "New Zealand court rules government pay equity changes breached women's rights",
              "d": "The High Court found the government's adjustments to pay equity legislation unlawfully harmed women, especially in female-dominated low-paid sectors. The ruling is hailed as historic.",
              "body": [
                "New Zealand's High Court has ruled that the government's changes to pay equity provisions unlawfully breached women's rights, particularly affecting those in female-dominated low-paid jobs. The decision requires the government to revisit its approach.",
                "This ruling reinforces equal pay principles and challenges the tendency to weaken pay equity mechanisms. It has significant implications for how governments value work traditionally done by women."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "1News",
            "url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxPMHBvRmQzdXlmcTQ3OGxURXNZZ2hfRHE1RkpENENKaVRhajM4b1NEZXFkeTRLZS1YVl9lMW5VVTlxSjNJWDg1N2xBSmwwY0x6WDN6S2lPWjB6MzFLZGJxVmwteWtXa2RDU2xtZHJNV3dJSmdxMHZSYTNXbHNsOVBVOWs3SUk0RTlHNEk4bjdTT00yd21Ja2JrS2I3bVV0eXV6UVE?oc=5",
            "region": "大洋洲"
          },
          {
            "id": "011-5",
            "t": "墨西哥农业部门称妇女土地权利仍是重大挑战",
            "d": "墨西哥农业检察官办公室指出，农村妇女获得土地所有权与使用权的比例显著偏低，土地权利不平等阻碍女性经济独立与农业生产。机构呼吁改革土地分配与继承制度。",
            "body": [
              "墨西哥农业检察官办公室近日表示，保障妇女土地权利仍是农村领域的重大挑战。数据显示，女性在土地所有权和使用权中的占比远低于男性，且在继承和分配中常被排斥。官方呼吁采取措施矫正这一不平等。",
              "在墨西哥农村，土地是生产与生计的核心资源，但传统习俗和法律实践倾向将土地传给男性。妇女即使参与农业劳动，也缺乏正式权利，难以获得贷款与技术支援。这加剧了农村贫困的女性化。",
              "土地权利不仅关乎经济，也关乎女性在家庭与社区中的议价能力。拥有土地的女性更能抵御暴力、保障子女教育。墨西哥的挑战反映出全球南方国家普遍存在的性别与土地结构问题。"
            ],
            "why": "官方机构公开承认妇女土地权利不平等，并将之列为重大挑战，并不常见。",
            "en": {
              "t": "Mexico says women's land rights remain major challenge in agriculture",
              "d": "The Agrarian Prosecutor's Office states that women's access to land ownership and use is significantly lower than men's, hindering economic independence. Reforms in distribution and inheritance are urged.",
              "body": [
                "Mexico's Agrarian Prosecutor's Office has identified women's land rights as a major challenge, noting that women hold a much smaller share of land ownership and use. Official data shows persistent exclusion in inheritance and allocation.",
                "Land is critical for rural livelihoods, yet traditional norms favor male heirs. Without formal land rights, women face difficulties accessing credit and agricultural support, deepening feminized poverty."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "La Jornada",
            "url": "https://news.google.com/rss/articles/CBMi9wFBVV95cUxQdU91cXd5cDhSdnVpSll3Ni1vRVBEVUExakFOMXh6eGd5aEc0Tjh0QXg5VzhvUkNmbGUyN2hnY0NGSHVQazJSdk9IOExNS2g1VW9VSUM5LU4yakN4MHFacTFVNXJYcE85QkZTOEI1RG83WUl5YWpsU095d0xNWXR0QjJtcEU2MkhSNkpPS1J4UVl2N3pEZ25LU0Rfdl9VYzkyMXZldlM0enAtY3NDUWx0WXdKdEdyNkZOb1h0UE9BdU5BN2NFamNUTHh2TjF6VkpxNmwtMlRjODhFWUpQSWV3b2xhRF9UQ19IMjJyQ0YyRUJJaGlnMDdv?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "011-6",
            "t": "越南宁平电力公司推动性别平等与女性职业进步",
            "d": "该公司在运营中引入性别主流化措施，提升女性员工参与决策与技术岗位的比例，并开展专项培训与晋升支持。此举被视为国有企业推进职场平等的实践样本。",
            "body": [
              "越南宁平电力公司近期推出系列措施，旨在提高性别平等并促进女性员工职业发展。具体包括增加女性在技术与管理岗位的比例、提供针对性培训以及建立公平晋升机制。公司表示，将性别平等纳入企业日常运营。",
              "能源与电力行业长期以男性为主导，女性多集中在行政或后勤岗位，职业天花板明显。越南政府近年来倡导性别主流化，要求国有企业在用工和晋升中消除性别歧视。宁平电力公司的做法顺应这一政策方向。",
              "企业层面的性别平等实践比法律条文更贴近日常，它直接改变女性员工的经济地位与职业预期。如果此类措施能持续并推广，可能带动整个行业的文化转变，让更多女性进入技术核心领域。"
            ],
            "why": "一家电力公司主动推进性别平等，在男性主导行业里显得反常。",
            "en": {
              "t": "Vietnam's Ninh Binh Power Company promotes gender equality",
              "d": "The company implements gender mainstreaming measures to increase women's representation in technical and managerial roles, offering training and fair promotion opportunities.",
              "body": [
                "Ninh Binh Power Company in Vietnam has introduced measures to advance gender equality and women's career growth, focusing on technical and management positions. It provides targeted training and equitable promotion pathways.",
                "The energy sector has long been male-dominated. By embedding gender equality into operations, this state-owned enterprise aligns with national policies and challenges occupational segregation in a traditionally masculine industry."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "Vietnam.vn",
            "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxQRktjY3NlU1RkY2xfYnc3cHZUcEZsVVhnWTU1RU04d3JiMWt6TUZmdnR0ZkdabTFSQjZYejNhNDJPZHk4LUNsX1R4VzZTdllkMW9ybmhtM1lLWEhaTU02dmk4b2ZTZm9VdEQ0bTdmTG02TXdrNjUtSVg4bDYzY1RSSlhYcW9CdmpucVVIYUU3OFBKMzVxR28wbEFmU1ZNMGVtZmVfazluQmRpYkhNdFN2M3A3VQ?oc=5",
            "region": "东南亚"
          },
          {
            "id": "011-7",
            "t": "澳大利亚性别薪酬差距首次降至20%以下",
            "d": "最新数据显示澳大利亚全国性别薪酬差距降至20%以下，创历史新低。改善主要来自低薪女性行业薪酬调整与政策推进，但女性仍比男性平均收入低近两成，结构性差距犹存。",
            "body": [
              "澳大利亚统计局公布的最新数据显示，全国性别薪酬差距首次降至20%以下，这是自记录以来的最低水平。性别薪酬差距衡量男女全职平均周薪的差异，下降意味着女性相对收入有所改善。",
              "推动差距缩小的因素包括低薪女性主导行业的薪酬调整、提高最低工资以及企业薪酬透明化措施。不过，行业性别隔离依然严重，女性在兼职和临时岗位中占比过高，抵消了部分进步。",
              "突破20%的心理关口具有象征意义，但距离真正同工同酬仍有很长的路。薪酬差距不仅是数字，它累积成女性一生的收入劣势，影响退休储蓄与经济安全。持续的政策关注不可或缺。"
            ],
            "why": "首次跌破20%看似进步，但女性仍平均少拿近五分之一的收入。",
            "en": {
              "t": "Australia's gender pay gap drops below 20% for first time",
              "d": "New data shows Australia's gender pay gap fell below 20 percent for the first time, aided by pay adjustments in female-dominated low-paid sectors, though structural gaps remain.",
              "body": [
                "Australia's national gender pay gap has dropped below 20 percent for the first time on record, according to official statistics. The improvement reflects pay rises in low-paid female-dominated industries and minimum wage increases.",
                "Despite this milestone, occupational segregation and overrepresentation of women in part-time roles continue to drive the gap. Continued policy efforts are needed to address long-term income inequality."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "The West Australian",
            "url": "https://news.google.com/rss/articles/CBMi_AFBVV95cUxNTExlb1VJZjJheTlCaUVsdDZWV3pYaWoyaW9rdXRTZUNkN2c5Y0FZNVpRbmJjNlB6Vk9td0VSVzRJaU11MnNrOFlOR2d1Z1VVMnZ3ZjhZSDNvRUt6cC1aRTB6OU1sQWxMRm42TUZpbE5xWm1GQUtHbC04T0FjSGFMek01Q190ZGZRYnRtRXVRMmlyS1REOWVzV3FMQXoyak9QMjA2RWJpaGNCYkxZcVJ1eFd3ZWlpNWl5YUViSVM4bm1SZkx6WVBQUXNrLVlfenhLakc1QWh3RWRZWjdxQmtGY0M4N3h3VzFyV3RJdFpoQTBsU0JYNF92MTVLSmc?oc=5",
            "region": "大洋洲"
          }
        ]
      },
      {
        "cat": "科技与公益",
        "en_cat": "Tech & Philanthropy",
        "items": [
          {
            "id": "011-8",
            "t": "巴西政府发起保护数字环境中女性安全的运动",
            "d": "巴西政府启动专项运动，旨在防范网络暴力、未经同意传播私密影像与数字跟踪等侵害女性行为。运动将通过宣传、举报渠道与法律支持，提升女性在数字空间的安全感。",
            "body": [
              "巴西政府近日发起一项全国性运动，重点保护女性在数字环境中的安全。运动针对网络骚扰、仇恨言论、未经同意散布私密影像及跟踪等行为，提供举报指引与法律援助。官方表示，数字暴力同样构成对女性权利的侵犯。",
              "随着社交媒体普及，针对女性的网络暴力日益严重，巴西女性常成为攻击目标。现行法律虽有处罚条款，但执行滞后，受害者往往面临二次伤害。新运动试图通过公共教育和技术手段降低风险。",
              "数字空间并非法外之地，对女性的网络暴力会延伸至现实生活，造成心理与人身安全威胁。政府行动表明，保护女性权益必须适应技术变迁，同时需要平台、司法与社会协同应对。"
            ],
            "why": "政府专门针对数字暴力发起运动，说明线上侵害已被视为公共安全问题。",
            "en": {
              "t": "Brazil launches campaign to protect women in digital spaces",
              "d": "The Brazilian government has started a national campaign to combat online violence against women, including harassment, non-consensual image sharing, and digital stalking.",
              "body": [
                "Brazil's government launched a campaign to protect women in digital environments, addressing online harassment, hate speech, and unauthorized sharing of intimate images. It includes reporting channels and legal support.",
                "Digital violence has become a major threat to women's safety. This initiative recognizes that online abuse is a form of gender-based violence requiring coordinated action from state, platforms, and civil society."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "Agência Brasil",
            "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxNWXd1Z2hwaWZCWlRzamVkZ0ZzMTRUX0N6Y1dzZGg2REd4TGh2TnJYNHlOazFkV3VuaDdKYWl4ajlYVE1CcGlfcWR0a3lZNENvNnR3S0g3SnRoSnU2QWdjaHRnZjJKOWY1dGU3d21lUDR6MHE1b05HRjdlR2RNQWNrTk9mdzkwM3dvY1VmaGtudWlhQmJnaE1mYXdvXzdRc1prNlRzWWhqekpMX1pYUEdPWURmYWsxV2M1M3MxamNXaVZMZEpUa0E?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "011-9",
            "t": "阿富汗女性通过议会大厦外艺术展呈现塔利班统治下的现实",
            "d": "阿富汗妇女与女孩在议会大厦外举办艺术展示，以绘画、摄影等形式表达塔利班统治下的生活经历，揭露系统性歧视与性别隔离。活动由国际特赦组织支持，呼吁国际社会关注。",
            "body": [
              "阿富汗妇女与女孩近日在议会大厦外举办艺术展示，通过绘画、摄影和装置等形式，呈现塔利班统治下的真实生活。作品内容涉及教育限制、行动自由受限与家庭暴力等议题，直接呈现她们的日常困境。活动由国际特赦组织支持。",
              "自塔利班重新掌权以来，阿富汗女性被系统性排除在公共生活之外：中学教育被禁止，工作机会大幅减少，外出需男性陪同。艺术成为她们发声的少数渠道之一，既能绕过封锁，又能触动国际受众。",
              "这场展览将阿富汗女性的处境从新闻标题带到公共空间，迫使观众面对具体的人与故事。它也挑战了“受害者无声”的刻板印象，展示女性的主体性与创造力。国际社会的回应将影响未来的支持力度。"
            ],
            "why": "阿富汗女性用艺术在议会外亮相，把被禁止的声音变成可见的图像。",
            "en": {
              "t": "Afghan women use art outside parliament to show life under Taliban rule",
              "d": "Afghan women and girls held an art display outside parliament, using paintings and photos to reveal daily realities of systemic discrimination and gender apartheid under Taliban rule.",
              "body": [
                "Afghan women and girls organized an art exhibition outside the parliament building, showcasing works that depict restricted education, limited mobility, and domestic violence under Taliban rule. Amnesty International Australia supported the event.",
                "Art has become one of the few available channels for Afghan women to speak out. The exhibition brings their individual stories into the public sphere, pushing back against the erasure of women's agency."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Amnesty International Australia",
            "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxQZk9UWHpyMjRicFZsS01ud0ZpekRTbTdfbmsyRUZTMWNVMGN4cndWVkFsS0E1djhPN2laSlJuQ3dVLU5OeVdMUm5qMm9NbmFGS3pOOE9jdV9zSDB6MWFVUHdPNXhiRmZvM0RtRjIyQ3pUMzdPX2l1N1NUbnRoel9RR0pHa2RHQi1sM01zaEpGSGhrQi1HeUNqenhvYXBpUHJTeUxQVFd5aTgyMV9QQWVibWhmbmpwSE5iZHRQTmwyQTA5VDR6Q2p1WDNB?oc=5",
            "region": "南亚"
          },
          {
            "id": "011-10",
            "t": "波特兰揭幕纪念十位妇女参政论者的壁画",
            "d": "美国波特兰市揭幕一幅公共壁画，纪念十位为女性投票权斗争的先驱。壁画位于公共场所，旨在让公众记住女性参政运动历史，并激励当代性别平等行动。",
            "body": [
              "美国波特兰市近日揭幕一幅大型壁画，纪念十位在妇女参政运动中作出贡献的女性。壁画描绘了这些活动家的肖像与标语，安装在城市公共空间，向路人展示争取女性投票权的历史。",
              "美国妇女在1920年获得宪法保障的投票权，但运动历经数十年，许多有色人种女性直到更晚才真正享有此权利。波特兰壁画的十位人物来自不同背景，反映了运动的多元性。此类公共艺术常被用作历史教育工具。",
              "壁画不仅是纪念，也是对当下的提醒：投票权并非天然赋予，而是抗争结果。在部分国家与地区，女性仍无法平等参与政治。公共艺术让历史走进日常，激发对民主与平等的持续讨论。"
            ],
            "why": "壁画选在公共场所，让被历史课本简化处理的女性抗争变得可见。",
            "en": {
              "t": "Portland unveils mural honoring ten suffrage women",
              "d": "A public mural in Portland, USA, commemorates ten women who fought for women's voting rights, bringing their stories into everyday public space.",
              "body": [
                "Portland has unveiled a large mural honoring ten women who played key roles in the suffrage movement. The artwork features their portraits and slogans, placed in a public space for passersby.",
                "The mural reminds viewers that voting rights were hard-won and that the movement was diverse, though many contributions remain underrepresented. Public art serves as a living history lesson."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Wisevoter",
            "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxPZkZwZWR4RzhEYlNiMkVlbkZNRF9jbDNNOTExZUx3WGNodWdkandhNnBaa0NiaTFoeU9DejFUbzhUVFdiSnRRLXBZVWxxUlg4WmQtZjhtbmYtRUR4MmhyUW5NY3ZoWEMyU3I3TVpnVzFocHlTemZIMDJxS01hdzJ1QWJOZGMzeGJoOWRQZ2NLTzJ6aElxSWdmWW50cmtYMjg?oc=5",
            "region": "北美"
          }
        ]
      }
    ]
  },
  {
    "id": "010",
    "date": "2026-11-13",
    "period": "2026.11.09 – 2026.11.15",
    "title": "全球女性权益周报：政策突破、健康风险与基层反抗",
    "summary": "本期聚焦匈牙利批准《伊斯坦布尔公约》、英国年轻群体暴力风险评估、美国女性长途行走，以及非洲、东南亚、中东等地的性别平等行动，呈现制度推进与日常挑战并存的复杂图景。",
    "en": {
      "title": "Global Gender Equality Digest: Policy Progress, Health Risks, and Grassroots Resistance",
      "summary": "This week covers Hungary's move to ratify the Istanbul Convention, a UK risk assessment on violence against young people, a women's rights walk in the US, and gender equality actions across Africa, Southeast Asia, and the Middle East."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "Marcela Lagarde",
      "name_en": "Marcela Lagarde",
      "role": "女性主义学者/行动者",
      "role_en": "Feminist scholar and activist",
      "region": "拉美",
      "why": "她长期参与墨西哥女性主义运动，推动将杀害女性纳入刑法，并提出“女性杀害”概念，使性别暴力获得法律命名，影响拉美多国立法与公共讨论。",
      "why_en": "She has long worked in Mexico's feminist movement, helping to criminalize femicide and giving legal language to gender-based killings.",
      "url": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxPSzItTXYzNHczVm5WMFBhM3BvTWlwRzVwY0MxdU5weUVaaS01UDhoS1ZYUjluZFpOdDU2RlYxMTNFVU1sei1XYlJyZG1oZ2I5SGJGR3JJSTZON3huMEc0OW1VZmN6WnhzcXo3S3pEZXdGcnRlMnNNVG54b1hyc1hXeE9pMEo3cUVEd0luZnUzeFMwanFTaTBYRjF1OTRRSC0wdWh0WkNzTHdSNm1ZTzZLUnJjM3dzZWEzV1pV?oc=5",
      "img": ""
    },
    "picks": {
      "film": "正发生",
      "book": "使女的故事",
      "art": "乔治亚·欧姬芙"
    },
    "sections": [
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "010-1",
            "t": "匈牙利将批准《伊斯坦布尔公约》打击对女性暴力",
            "d": "匈牙利政府宣布将批准欧洲委员会《伊斯坦布尔公约》，该公约旨在预防和打击暴力侵害妇女和家庭暴力，此前匈牙利曾长期拒绝。",
            "body": [
              "匈牙利政府近日表示将批准《伊斯坦布尔公约》，这是欧洲委员会为预防和打击暴力侵害妇女及家庭暴力制定的法律文书。此举意味着该国将接受公约设定的预防、保护、起诉和协调政策框架。",
              "此前匈牙利是少数尚未批准该公约的欧盟成员国之一，国内保守派曾以“破坏传统家庭价值观”为由反对。公约要求缔约国建立庇护所、强奸危机中心和免费热线等服务，并推动警察与司法系统改革。",
              "批准公约将有助于把性别暴力纳入匈牙利法律优先事项，但执行效果仍取决于资源投入与政治意愿。舆论认为这是回应欧洲压力与国内妇女运动的结果，能否真正改善受害者处境有待观察。"
            ],
            "why": "匈牙利曾是欧盟中拒绝《伊斯坦布尔公约》的少数国家，此次转向出人意料。",
            "en": {
              "t": "Hungary to Ratify Istanbul Convention Against Violence Toward Women",
              "d": "Hungary has announced it will ratify the Council of Europe's Istanbul Convention on preventing and combating violence against women and domestic violence. The move follows years of resistance.",
              "body": [
                "Hungary's government said it would ratify the Istanbul Convention, a legal instrument designed to prevent violence against women and domestic violence, and to hold states accountable for protection and prosecution.",
                "The decision marks a reversal after years of conservative opposition. Implementation will require funding for shelters, hotlines, and law enforcement training; rights groups urge attention to enforcement beyond formal approval."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "franceinfo",
            "url": "https://news.google.com/rss/articles/CBMi8wFBVV95cUxOcW15d2dobGxfTXJfRUpRTzdvY1ZtTDR2cFNvZGhlSHVNdWEwU3pVcGtpb3FnSjJMNDJtWXZBSUFVS0MtaWFETUIwdVA1el95Z2xNc3pnRWcxYkRHTW8wLVFINE83X2hYa0hiNE9WLTZxaHdGM1VOT0FUcjk4cTZkcW5yTWRCckFvd012TV9mc01vRGN0QnVSV2VBR3FFcTViLXFHSXVUUGFCOEVidXNmRm9Sb0tkeXk5d1JRVlhfM00ydG5OTG1Kek9EN1RMTjM5QVVra2JEMkVESWVOb1VTTXlDejVrM0xUWExibkV0a0lmMFU?oc=5",
            "region": "欧洲"
          },
          {
            "id": "010-2",
            "t": "尼日利亚女性要求土地财产政策更多参与",
            "d": "尼日利亚女性权益组织呼吁政府在土地与财产权政策制定中增加女性代表，指出现行规则常忽视女性在农业生产和家庭资产中的实际贡献。",
            "body": [
              "尼日利亚多个女性团体呼吁国家在土地与财产权利政策中给予女性更大参与空间。她们指出，现有决策过程常由男性主导，导致女性难以在土地分配、继承和登记中获得公平对待。",
              "在尼日利亚许多地区，女性承担大部分农业生产，却因习俗和法律障碍无法拥有土地。数据显示，女性获得土地所有权的比例远低于男性，这限制了她们获取贷款和改善生计的机会。",
              "政策制定若继续忽视女性声音，不仅加剧经济不平等，也削弱减贫与粮食安全目标。分析人士认为，提高女性在土地治理中的代表性是打破贫困循环的关键步骤。"
            ],
            "why": "女性承担大部分农业劳动却很少拥有土地，这是长期被忽略的统计反差。",
            "en": {
              "t": "Nigerian Women Demand Greater Voice in Land and Property Policy",
              "d": "Women's groups in Nigeria are urging the government to include more women in land and property rights policy-making, saying current rules overlook women's contributions.",
              "body": [
                "Nigerian women's organizations are calling for greater participation in land and property policy. They argue that male-dominated decision-making often excludes women from land allocation, inheritance, and registration.",
                "In many parts of Nigeria, women do most agricultural work but face legal and customary barriers to owning land. This limits their access to credit and economic independence, and undermines food security."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Punch Newspapers",
            "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxNQ25nV3BFWUtVYWVCZS05UFFFSVhmMzM1d2F6WG5xTEhIRkhjNkV5RmhJd0FCVUg0Q082UG5hcUhGNEVmN3Y3Rks1cVR3VlZPNkx3czZzVnVoemtXMUJobnVxWExDRUlJYklibjZkMTF2Wk9KRnV1dzdkQ3N0bzZCQjFaMWI?oc=5",
            "region": "非洲"
          },
          {
            "id": "010-3",
            "t": "阿拉伯多国仍拒绝母亲传递国籍",
            "d": "中东多个阿拉伯国家的女性无法将国籍传给子女，而男性可以，导致无国籍风险、教育和医疗受限。妇女权利活动者呼吁修改国籍法消除歧视。",
            "body": [
              "在中东多个阿拉伯国家，母亲仍无法将本国国籍传给子女，而父亲却享有这一权利。这种性别歧视使许多儿童陷入无国籍状态，影响其获得教育、医疗和合法居留。",
              "联合国和多个非政府组织长期呼吁修改国籍法，强调国籍权是基本人权。约旦、黎巴嫩等国的妇女运动持续施压，但改革进展缓慢，一些政府以国家安全或人口结构为由拒绝。",
              "国籍不平等不仅剥夺女性公民身份完整法律地位，还使整个家庭面临行政壁垒。改变这一现状需要立法机关正视性别平等，并回应日益增长的国际人权监督。"
            ],
            "why": "父亲和母亲在法律上不对等，这种差别直接制造无国籍儿童。",
            "en": {
              "t": "Many Arab Countries Still Deny Mothers the Right to Pass Nationality",
              "d": "In several Middle Eastern countries, women cannot transmit citizenship to their children while men can, leaving many children stateless and without basic rights.",
              "body": [
                "Women in several Arab states are denied the right to pass nationality to their children, unlike men. This gender-based legal gap creates statelessness and limits access to education, healthcare, and legal residence.",
                "Rights groups and UN bodies have long urged reform, but governments often resist, citing security or demographic concerns. Activists continue to press for equal nationality laws as a fundamental human right."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "L'Orient Today",
            "url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxQUW5waXB3RnVmc3FlbnNUWDVVQVVxSUdsUGVvMVg2MHpIR0RFbGpSOC1kQUdkMUt4eTlDWV9RdTVia0kzVm5PcWZhMFpXeDR1TkI3cHN4eEgwWFBUZ2J2QkVZdFdycXluZVpCZWJueVlQY1M5SEY4LW9tc0lTZVdlSWRFNG5CNmJtSTIxTE56eUJGdHpLWEJQU0J2OVZBN0RMS1RlbVc1QnMyc3JyMUlTSk9yc05UZWxqNnlvdVdLbkxVZWhISXhQYW93S3RqX0s1RGpxNnFaUHZOQQ?oc=5",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "010-4",
            "t": "英国首份VAWG风险评估：年轻人受虐风险高",
            "d": "英国发布首份全国性暴力侵害妇女女童战略风险评估，指出年轻群体面临最严重的虐待风险，需要更有针对性的预防和干预。",
            "body": [
              "英国发布首份全国性暴力侵害妇女和女童战略风险评估，结论显示年轻人处于虐待风险的最前沿。评估呼吁政府与地方机构调整资源，优先保护这一群体。",
              "这份风险评估是英国制定打击性别暴力国家战略的一部分。此前政策多关注家庭暴力和性侵，对青少年遭受亲密伴侣暴力、网络骚扰等关注不足。",
              "报告指出，年轻女性更容易因经济依赖、社交压力和数字环境而陷入虐待关系。若不采取行动，早期伤害可能影响终身健康与社会参与。"
            ],
            "why": "年轻人常被视为“风险较低”的群体，这份评估推翻这一假设。",
            "en": {
              "t": "UK's First VAWG Risk Assessment Finds Young People at Sharp Edge of Abuse",
              "d": "The UK has published its first national strategic risk assessment on violence against women and girls, finding that young people are at the sharp edge of abuse.",
              "body": [
                "The UK's first national strategic risk assessment on violence against women and girls concludes that young people face the highest risk of abuse. It calls for targeted prevention and support.",
                "Previous policies have focused on domestic violence and sexual assault, but the assessment highlights gaps for adolescents facing intimate partner violence and online harassment, urging early intervention."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "End Violence Against Women",
            "url": "https://news.google.com/rss/articles/CBMizwFBVV95cUxPbWstNUM2VEtqWTc0NnFCVmhlMWoxTzJJbERiYlc1OEZpYzJDSDdTQ2c4OU1hdDVTS0R1SDhSeTB6SjkwSGNzUVI3MFhvV2dyc0EzSThyNGlxRnhlNUQ0WFItQ2FBQXpGNXBzWmVKcWthdDVsWXhWRnliTUFPZE9wOHZteVpLQ1h2bDBfdndhMGRMcVc3S2o4cFhDclQ2TjRDZHBlSDJBT04tanhDMFRQT1U1d24yNnRCOEs1VDlTbXVGRFhqTXV4WXJjZHdIZkk?oc=5",
            "region": "欧洲"
          },
          {
            "id": "010-5",
            "t": "津巴布韦干旱加剧女孩安全与健康风险",
            "d": "一项研究发现，干旱导致津巴布韦女孩面临安全、教育和生殖健康威胁，学校停课、家庭生计崩溃使女孩更易辍学和早婚。",
            "body": [
              "一项最新研究发现，干旱正在威胁津巴布韦女孩的安全、教育和生殖健康。缺水导致学校关闭、家庭农业歉收，迫使女孩承担更多取水与家务劳动。",
              "在气候危机背景下，女孩遭受的冲击往往被忽视。经济压力促使家庭减少对女童教育的投入，或安排早婚以减轻负担，同时性暴力风险在流离失所和资源争夺中上升。",
              "该研究强调，应对气候灾害必须纳入性别视角，提供安全的取水点、教育支持与生殖健康服务。否则，气候适应措施可能进一步边缘化最弱势群体。"
            ],
            "why": "气候报道很少追问“谁受影响最重”，而这项研究把女孩置于中心。",
            "en": {
              "t": "Drought Threatens Girls' Safety, Education and Reproductive Health in Zimbabwe",
              "d": "A new study finds that drought is worsening safety, education, and reproductive health risks for girls in Zimbabwe, as water scarcity disrupts schooling and household livelihoods.",
              "body": [
                "A study warns that drought in Zimbabwe is threatening girls' safety, education, and reproductive health. Water shortages close schools and force families to cut spending on girls' schooling.",
                "Economic stress pushes some families into early marriage for daughters, while displacement and resource competition raise sexual violence risks. The study calls for gender-responsive climate adaptation."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "263Chat",
            "url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFAyOWhpVnNoUmtKYXJpTGtxLXliZGN2UWlSMGVETVJPWEtfZC1aZzUwZVg3OXJVYkhXSkZOUV9iUmNTLWVwMlQtMnZLZlV3Z1JzQ01uUE9HdlFLc2N0MFNmT0g0OEZNRFVPYWpaVA?oc=5",
            "region": "非洲"
          },
          {
            "id": "010-6",
            "t": "印尼媒体：月经贫困是性别平等议题",
            "d": "印尼媒体分析月经贫困如何体现性别不平等，包括卫生用品负担、月经污名、女孩缺课等，呼吁政策制定者正视这一被忽视的健康权益。",
            "body": [
              "印尼媒体刊文指出，月经贫困是一个被长期忽视的性别平等议题。许多低收入女性无力购买卫生巾等基本用品，不得不用旧布或树叶替代，导致感染风险增加。",
              "月经污名使女孩在学校和社会中遭受羞辱，部分女生因缺乏卫生用品而每月缺课数日，学业落后。经济压力还迫使女性在购买食物和经期用品之间做出选择。",
              "文章认为，解决月经贫困需要税收减免、免费供应和安全教育等多重手段。只有将经期卫生纳入公共健康与教育政策，才能减少此类性别不平等。"
            ],
            "why": "卫生用品被当作奢侈品征税，而它关乎每月数天的基础生活。",
            "en": {
              "t": "Indonesian Media: Period Poverty Is a Gender Equality Issue",
              "d": "Indonesian media analysis argues that period poverty reflects gender inequality, citing unaffordable hygiene products, stigma, and girls missing school.",
              "body": [
                "An Indonesian media article explains why period poverty is a gender equality issue. Many low-income women cannot afford sanitary products and face health risks from makeshift alternatives.",
                "Menstrual stigma leads to shame and school absenteeism among girls. The article calls for tax reduction, free supplies, and health education to address the overlooked problem."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "IDN Times",
            "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNOHJGLWFkR1gtWGFyOEdPVlg5ZGFyb3Z6QjREajluQnU0cTdkTTFsSHRLNlluQm9TVkhoMFdLa1pEamhrTUM3ekhmLUZuNkFJRWdXajVPaVo3c0w5OGIwdTRua2EzNjBsakJicUpET1U0bzFST3pCeDR6bk1qQzhUWm1fU3hfQkNCSlVxQkg3eC1QbjRZWHN6VmdaeDJhMEJRMVN6eTZwYmhvN3R6QnfSAbMBQVVfeXFMT3RzZXVWUkltTnU0YW1ncEptcjFBWXYwX3VQUzFvLXBLbWZvb2V2ZmNrQURKZGhfQmMwVl9TMWEySnlRbU0xMGtzN3hnQkJkdzNsVGU0YXZmV200aU9kdGVNdmozWlppYjhYa2pZcFV4Zm5kR1ZKV2sxVVpLRDJoOVgwX0ktQm1HdWFXUERwZ3VIQVc0MEtFNDhSOVVqMUp3a0ZrT1RQM1RvNVVLTDJMUXRROEk?oc=5",
            "region": "东南亚"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "010-7",
            "t": "美国女性权利长途步行抵达华盛顿集会",
            "d": "美国一场从俄勒冈州出发的女性权利长途步行活动抵达华盛顿特区，在集会中呼吁关注女性权益，展现基层动员的持续力量。",
            "body": [
              "一场始于俄勒冈州、横跨美国多地的女性权利长途步行活动近日在华盛顿特区结束，参与者举行集会，呼吁保障女性权利。这场行动历时数月，吸引众多支持者沿途加入。",
              "长途步行是美国社会运动传统之一，象征通过身体力行表达政治诉求。参与者用脚步串联不同社区，把女性在医疗、就业、安全等方面的议题带入公共讨论。",
              "分析认为，此类草根行动虽难以立即改变政策，却能够维持议题热度并建立跨地域网络。在政治极化背景下，它展示了公民参与和集体表达的可能。"
            ],
            "why": "从西海岸走到首都，用身体距离丈量制度回应之间的距离。",
            "en": {
              "t": "Cross-Country Walk for Women's Rights Ends with D.C. Rally",
              "d": "A long-distance walk for women's rights that began in Oregon concluded with a rally in Washington, D.C., drawing attention to women's issues across the US.",
              "body": [
                "A women's rights walk that started in Oregon ended in Washington, D.C., with a rally calling for protections and equality. Participants traveled for months, building support in communities along the way.",
                "The walk follows a tradition of using physical endurance to draw attention to political demands. It focused on healthcare, employment, and safety, keeping gender issues in public view."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "Daily Kos",
            "url": "https://news.google.com/rss/articles/CBMi1AFBVV95cUxNMlg4U0dONkU1WnVraGhEVFNOVV9ZWUhvMmxoYnNkeGlSOWNNQTlVc1Z1SkhYS1ZFVzRjWFN5aTdNd2hRNWVlY1hjQnpWTWgzNUx1LVJ3Z3BUMC0wSTI3dFpTMGlCVDQtYk9oam16a0hHYXJMYmYxa1g0bW16SVBwUFhRZnNYSG8ydW5nZjRHU0lVWmxIUzJqcHJibTEzb3pQZ2dhWDg2OXp6WHp1RjZ3NW90NE5LWkhyRTh2TVpnT3pGQXpFQi1QRkdEZEtZSFhsd05mSw?oc=5",
            "region": "北美"
          },
          {
            "id": "010-8",
            "t": "阿富汗性别暴力与迫害16天行动启动",
            "d": "国际特赦组织澳大利亚分部发起“16天行动”，关注阿富汗女性面临的性别暴力与系统性迫害，呼吁国际社会采取行动保护。",
            "body": [
              "国际特赦组织澳大利亚分部发起“16天反对性别暴力行动”，聚焦阿富汗女性遭受的暴力与迫害。行动旨在唤起国际关注，推动对塔利班政权性别压迫的问责。",
              "自塔利班重新掌权以来，阿富汗女性在教育、就业和公共活动方面遭受全面限制，许多人被迫留在家中。针对女性权利捍卫者的袭击和任意拘留持续发生。",
              "国际社会的关注多集中于制裁和人道援助，但对阿富汗女性权利的系统性支持不足。“16天行动”强调保护女性人权是国际法律义务，而非可有可无的慈善。"
            ],
            "why": "阿富汗女性被排除在几乎一切公共生活之外，却很少成为头条。",
            "en": {
              "t": "16 Days of Activism Against Gender Violence in Afghanistan",
              "d": "Amnesty International Australia is marking 16 Days of Activism by highlighting violence and persecution against women in Afghanistan, calling for international action.",
              "body": [
                "Amnesty International Australia has launched 16 Days of Activism focusing on gender violence and persecution in Afghanistan, urging accountability for abuses against women.",
                "Since the Taliban regained power, Afghan women face sweeping restrictions on education, work, and public life. Rights defenders are targeted, and the international community must strengthen support."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "Amnesty International Australia",
            "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPN1JZTzg0ZEZTU2l1bHZUeHgybmNZc0piTE5neEpJdk9aZjlwR1pOTG9IZ2E1b3NQeV9HaWhodlV1Ylo5M29HNWt4N3lkUWxrX3V6ZkVQbi1YM3dNZHpfc0ZQNC1zTGZYMm0xbFBuY21mb3VhX2Y2R05ybjIxNHlyOGpxSFZrNTZka0tYWV9Nd0RQTXFUMmd3bGdHYjdrZ3BjNVdzVA?oc=5",
            "region": "南亚"
          }
        ]
      },
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "010-9",
            "t": "日本艺术展“悲之器”触碰性别暴力人生",
            "d": "日本一场名为“悲之器”的艺术展通过作品呈现性别暴力幸存者的生活，为被忽视的伤痛提供表达空间。",
            "body": [
              "日本一场名为“悲之器”的艺术展正在展出，通过绘画、装置等形式触碰性别暴力受害者的生活经验。展览试图将私密伤痛转化为公共对话。",
              "性别暴力在日本常被视为家庭私事，受害者难以启齿。艺术展为幸存者提供非语言表达出口，也帮助观众理解暴力对心理和身体的长期影响。",
              "策展人认为，艺术能够打破社会沉默，促进预防教育。此类展览越来越多地出现在美术馆和社区空间，显示文化机构开始回应性别议题。"
            ],
            "why": "用“器”隐喻身体与记忆，让难以言说的经验获得形状。",
            "en": {
              "t": "Japanese Art Exhibition Touches Lives Shaped by Gender-Based Violence",
              "d": "An art exhibition in Japan titled \"Vessels of Sorrow\" addresses the lives of those affected by gender-based violence, creating space for expression and dialogue.",
              "body": [
                "A Japanese art exhibition uses painting and installation to explore the lives of survivors of gender-based violence. It turns private pain into public conversation.",
                "Gender-based violence is often treated as a private matter in Japan. The exhibition offers non-verbal expression and aims to break social silence around trauma."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Vietnam.vn",
            "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxOeTVqWS1tcHA4d29RWWVLbi1xMjJfMHZJWTNJVGg4d3BWNmZkVTkyLS1qNGtnTFg0cTBiOVpocy1KUkw5VDVydXdSMjFDa2pJSnljMUk5REhsZ0lRblJ2WWZ6VnN6WDAwNEp4ZTVmNHBPdHJCOElEYjNYLUo1QUoxQWx3UWlXUU5FQ2JJQUdmdUNwNGdyelVDbm5XMGs?oc=5",
            "region": "东亚"
          },
          {
            "id": "010-10",
            "t": "拉美女性主义学者Marcela Lagarde遗产",
            "d": "墨西哥女性主义学者Marcela Lagarde在女性权利建设中的贡献被回顾，她提出“女性杀害”概念并推动立法，影响拉美多国。",
            "body": [
              "墨西哥女性主义学者与活动家Marcela Lagarde近日再次成为媒体焦点，她长期参与女性权利运动，并将“女性杀害”概念引入拉美公共讨论与法律实践。",
              "Lagarde呼吁将杀害女性罪写入刑法，推动墨西哥及多个拉美国家承认这是有别于一般谋杀的性别暴力形式。她的工作也被联合国相关机制引用。",
              "她的遗产不仅限于法律条文，更在于培养了一代女性主义行动者，让“因性别而被杀害”成为可命名、可追责的社会事实。"
            ],
            "why": "“女性杀害”这个词在她推动下才成为拉美法律分类。",
            "en": {
              "t": "The Legacy of Marcela Lagarde in Building Women's Rights",
              "d": "Mexican feminist scholar and activist Marcela Lagarde is being remembered for her role in advancing women's rights and promoting the legal recognition of femicide.",
              "body": [
                "Marcela Lagarde, a Mexican feminist scholar and activist, has been central to women's rights movements in Latin America. She introduced the concept of femicide into public and legal discourse.",
                "Her work led to the criminalization of femicide in Mexico and influenced other countries. Her legacy extends to training generations of activists."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "cimacnoticias.com.mx",
            "url": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxPSzItTXYzNHczVm5WMFBhM3BvTWlwRzVwY0MxdU5weUVaaS01UDhoS1ZYUjluZFpOdDU2RlYxMTNFVU1sei1XYlJyZG1oZ2I5SGJGR3JJSTZON3huMEc0OW1VZmN6WnhzcXo3S3pEZXdGcnRlMnNNVG54b1hyc1hXeE9pMEo3cUVEd0luZnUzeFMwanFTaTBYRjF1OTRRSC0wdWh0WkNzTHdSNm1ZTzZLUnJjM3dzZWEzV1pV?oc=5",
            "region": "拉美"
          }
        ]
      }
    ]
  },
  {
    "id": "009",
    "date": "2026-11-06",
    "period": "2026.11.02 – 2026.11.08",
    "title": "女性安全倒退与制度缺口：从突尼斯到全球",
    "summary": "本期关注突尼斯、尼日利亚等地针对女性的暴力上升，英联邦与联合国报告揭示性别平等倒退，同时也有越南数字安全、韩国女农权益、女子体育转播等局部进展与结构困境。",
    "en": {
      "title": "Women's Safety Backlash and Institutional Gaps: From Tunisia to the World",
      "summary": "This issue tracks rising violence against women in Tunisia and Nigeria, reports from the Commonwealth and UN revealing gender equality backlash, and local progress in Vietnam, South Korea, and women's sports."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "克莱尔·福格斯",
      "name_en": "Clare Foges",
      "role": "专栏作家 / 评论员",
      "role_en": "Columnist",
      "region": "欧洲",
      "why": "她撰文指出，进步左翼虽高喊平等，却在具体争议中把女性权利置于最后；其观点在英国舆论场引发讨论，提醒人们关注性别议题内部的复杂张力。",
      "why_en": "She wrote that the progressive left, while preaching equality, places women's rights last in practice, sparking debate in UK media.",
      "url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxQT3BZRHM4MXVhV1ZpV1I1QjJqVWxvVkx5bTMxZWt5QWFIa0FGMEx0RHJUbDJPcnpSYVE5TWkyM2JHTUEtdV9YNVVZNmF4MmU3bXFXclNIWDZGc2E1S3hCUDZFZElNVDJXU1g5VGZyNU5xVFZqR3ROTzV3eFJLYV9HTlRrQUQzcWRkT3FZTXlLTGhZalhoRGEzOGFwZUJmOVBMb0JPTFd6NG5ieFlITmZjZEJ1eGJFcUZHR1FMMlpGTjNQYTFPelJjMU9B0gHPAUFVX3lxTE83eGF1TUs2eGI3VFZkR0ZlUHdLemotMUNFM2pRdHpYRFdyd3huNUN1TXpGUGRULWJPVUQzaXVqWVpQZHJBSnFpOUNFNlh0SHFGVjFGcFNqSDY1cXpxLUdiY3JoU1FTMC1zRk8zelpiVnhicVRfbF9lQWd6TGNaU3ltVFZSWEs4ZVdhYWllU2dReXR4OXdzcW5HMldzSkg1Wl9QTnVUZXd0clhrRTNNb19wZmF6cUFlaUNkNURwYmw3WURFclhlQWpDelFwdzhBNA?oc=5",
      "img": ""
    },
    "picks": {
      "film": "嘉年华",
      "book": "82年生的金智英",
      "art": "阿尔泰米西娅·真蒂莱斯基"
    },
    "sections": [
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "009-1",
            "t": "英联邦报告呼吁抵制性别平等倒退",
            "d": "一份英联邦报告建议采取行动，应对日益增长的性别平等倒退压力，指出全球女性权益面临多方挑战。",
            "body": [
              "英联邦发布报告，建议成员国采取行动，以应对针对性别平等成果的持续反弹。报告指出，在部分国家，女性权利受到立法、宗教保守势力和网络攻击等多重压力。",
              "近年来，多个地区的性别平等议程遭遇阻力，从生育权、教育机会到反家暴法律都出现倒退迹象。英联邦作为跨区域组织，试图通过政策建议和同行压力推动成员国履行已有承诺。",
              "报告的警示在于，性别平等并非线性进步，既有成果可能被迅速逆转。它提醒各国政府，保护女性权益不能只靠一次性立法，而需要持续的社会动员和制度防御。"
            ],
            "why": "国际组织专门就性别平等倒退发出警告，说明这不是个别国家的局部现象。",
            "en": {
              "t": "Commonwealth report urges action against gender equality backlash",
              "d": "A Commonwealth report recommends coordinated action to counter growing pushback against gender equality across member states.",
              "body": [
                "The report warns that progress on women's rights is being reversed in several countries through legal and social backlash.",
                "It calls on governments to defend existing commitments and strengthen accountability mechanisms against rollback."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "Scoop - New Zealand News",
            "url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxOdmx6a09OdldVcGtnS0lhazdSSWcyMEZMTTE2Nk53R1VDOHJxNURFZE1QQVlKSm9RODJya29RUzNQMnN3RFdmbV9FTE5VQkxsQkNtVjR4dUVOX3Bua3lDY3pmcDBfLVg5Ykd0Mnc4UlJ4dmVKUkFFdWpUcDI1MjJjb3VjRi16Y2JlYmYtakR4MjJwdTZxMUZQRGUzMlpFY3Q4WlVWa1RYZnBDWG4xTDRUZ1Rjakxzb254MmhoTXczQTlTQWx3R1RkMEhZQ3VITHRnMFJrTFRR?oc=5",
            "region": "全球"
          },
          {
            "id": "009-2",
            "t": "联合国委员会认定英国侵犯女性权利",
            "d": "联合国委员会在一宗个案中认定英国侵犯一名女性的权利；该裁决引发对英国法律与实践的进一步审视。",
            "body": [
              "联合国一个委员会就一名女性提起的申诉作出认定，认为英国侵犯了她的权利。该案的具体细节尚未广泛披露，但裁决本身表明国际机制对英国国内法律提出了约束性意见。",
              "英国在性别平等立法上历史悠久，但仍有女性在就业、生育、移民或家庭暴力等场景中遭遇制度性不公。联合国人权条约机构的意见虽不具强制执行力，却能对政策辩论和司法实践产生压力。",
              "这一裁决使英国政府被迫面对国际法与国内现实之间的差距。它也提醒人们，即使在高收入国家，女性权利也未必得到充分保障，跨国监督机制仍有价值。"
            ],
            "why": "一向以法治和人权自居的英国被国际委员会裁定侵权，形成鲜明反差。",
            "en": {
              "t": "UN committee finds violation of woman's rights in Britain",
              "d": "A UN committee has found that the UK violated a woman's rights, adding pressure on British authorities to review relevant policies.",
              "body": [
                "The finding, though not legally binding, challenges the UK's record on women's rights and may influence domestic legal debate.",
                "It highlights that even established democracies can fail to meet international standards in individual cases."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "UA.NEWS",
            "url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxNcjZfSWlnSTVqMVkyNzRDUnVSc2ZOX2NjSndCZ2xwRnVlTDNrZ0ludkphNmUwYUlYczZKVHVJYTkySjZFQ3VZV3RsLTdMT2ZPbGNydThyYTdveHdmUkgyV2h1eVFQS2x4UE9KWEdZWGRCZ3BKV3g3cktjX19jcnl3b1lRRWxNbHluZV9WTDNld3B3TEJYSXpV?oc=5",
            "region": "欧洲"
          },
          {
            "id": "009-3",
            "t": "非洲特使促尼日利亚打击杀害女性",
            "d": "非洲权利特使呼吁尼日利亚采取行动，应对杀害女性和男性暴力侵害妇女问题，强化法律与执法。",
            "body": [
              "一名非洲权利特使公开呼吁尼日利亚政府采取行动，打击杀害女性及针对女性的暴力。他强调，女性被杀案增多已经构成严重人权危机。",
              "尼日利亚部分地区安全形势复杂，家暴、群体暴力和武装冲突中的性暴力并存。女性在冲突和非冲突环境中都面临高度风险，而法律保护与执法资源严重不足。",
              "国际特使的呼吁将焦点放在政府责任上，要求将反杀害女性纳入公共安全议程。尼日利亚的行动不仅影响本国，也会为非洲其他地区树立先例。"
            ],
            "why": "特使点名尼日利亚，说明该国女性被杀问题已严重到引起区域机制介入。",
            "en": {
              "t": "African rights envoy calls on Nigeria to act on femicide",
              "d": "An African rights envoy has urged Nigerian authorities to tackle femicide and male violence against women.",
              "body": [
                "The call highlights a serious human rights crisis, with women at risk in both conflict and domestic settings.",
                "It demands that Nigeria prioritize gendered violence within public security and legal reform."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "Naija Feminists Media",
            "url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxPa004bGdNT1RRX2VBNlpDdFNYNTRDU0ExVTVfLUZOU1NLR08yQ01zRmZDem5NdWhVeXZrRUxKUU00Zi1LYklhVy04dGZoREpHNGZDQUNwakhEQzFUYjdiLWxRbUJIU0d2Q1YtdEdQTHpORFNvdzJkVTJWZGZ1Sk41TUhWM1g0d0xZMnZmZFRLWFc4emhhXzV5bHpOODExVDRuRDhxSFJ6Mmlfby1NcDFuTWFiYXlNakZpV0loeVZnM2ZpYXFMQ2I0MHByaTBPQQ?oc=5",
            "region": "非洲"
          }
        ]
      },
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "009-4",
            "t": "埃及国家人权委员会讨论反妇女儿童暴力",
            "d": "埃及国家人权委员会就打击针对妇女和儿童的暴力举行讨论，聚焦法律执行、社会保护与跨部门协作。",
            "body": [
              "埃及国家人权委员会近期召开会议，讨论如何更有效应对针对妇女和儿童的暴力。会议关注现有法律框架的执行情况，以及司法、警务和社会服务之间的协调问题。",
              "埃及近年多次被曝出性骚扰、家暴和童婚等案件，妇女权益组织持续呼吁改革。国家层面的讨论表明，暴力问题已从边缘议题进入正式政策议程，但资源投入仍待观察。",
              "这一讨论的意义在于，官方机构开始承认系统性失败，但若仅停留在会议层面，女性受害者的处境难以真正改善。后续是否有具体行动计划，将成为评估诚意的标准。"
            ],
            "why": "官方人权机构主动讨论针对妇女儿童的暴力，说明该问题已进入体制视野，但在埃及并不多见。",
            "en": {
              "t": "Egypt's national rights council discusses violence against women and children",
              "d": "Egypt's National Council for Human Rights held discussions on combating violence against women and children, focusing on law enforcement and protection.",
              "body": [
                "Egypt's National Council for Human Rights has convened to discuss measures against violence targeting women and children, including enforcement gaps and coordination.",
                "The move signals official attention to a long-neglected issue, but activists say discussions must lead to concrete protections and resource allocation."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Masrawy",
            "url": "https://news.google.com/rss/articles/CBMiwARBVV95cUxPU1NSZDE1Y050ckpLRDFaZ2VHRGM1ZUJZYnM2TDdyZDd6N285T19YQjNwUF9Fd2R3eTBUZkZzWDg1dExCdEFKTGxEQThMZWhFd0lTOGRTMzdrREFWOGh4M084dWJSc2FVYVlkS3NqeWo2akNBVEJQd2Q1SjZMdFNrMmpyV2doMzhxR1BBSm1DN2pTM3ktOEdMdnZFUXJUSDRRbUJjclNwRHlpVHA4cmstUTBNV29oNGN1NnRUTkdsOWNsVGdPNGl0bkZwWDRsTjhpRXFrXzlROEMwUlZIelNsdDllOWJ0OXRmV0F6MkdVb3p5dDVJa1dGaTJxWmVXXzlhS2JBY3hvd2Q1RXZJNXc3cFEwVDF4RHZiMm9GS1VtTElsOUZ0THZhLUZfVzFMMHFIdWVMb3pYT3BOd3kzbk5SclliaHNOckRfN3hXQ0tCQzlNSi02Q1ROeEZwNlAtQkJuT1EyTkttNFF0T1hNc0d5dVpTbERoTnJJQnc5RGpmWDdBaUcwMjNRTm4zTFFCazRSaFEwUUpzd2tVMUVmUmJkSk5VWS1vd3BSWTQ1WFpjdGtqbkY5RDF2Zk9fVkhnTGdGMlpWWjd1WlZsQUx2VDYwdy1henpJSVRNU0tTSG1wTG1aZzBScmI1d0RPQW5wMDBTNXRtc2d6NGl0TTdwQWl0dUpkNmtqcWhSMkpQR0RSWEFpYXFfbEFaOFhQLW9fLU5McXU2MXBiOG00MXVKUS14VkQ4bVRRU2M2bXBYeU0xenPSAcYEQVVfeXFMUDczWkxCcGZUb2d3V2hDdjB0VFQxeFBpTGlmTXpQZWViMTQ2ZE83V3pDZDkwai1SZURDLXFvRnA1Qmg1ZFhNRkM0NHdMZzNnUWxDMEdJWlowT3JiWXNqcF8xMVNlQlRtNzJXWFR1YlZ6TDNmOXdCQWRYeU5vWUtRRU5IdF8taFdfUTdRcFQycTJNX09LbWdTT0ZaUjFpb1BUTmhxd01YTFJCRk9ieHN1LV95NWZyWjFqWTJkVE9TTF9qaE1Jb2tOWndTeW9QamFXOFVFM2FYeDJYRkFJYlAwOGNjcDZ1WGFPT2g2Vl9aRzdkTEk3U285RGFQcl8wYWs4MEVPOEExbHVGQ1F1TG5kTnVHa3dWUDNGQ0ZVUVpjWUhpVnlNTWpnUGdYai1iaTBQTWNGZnBTM2g5SnhwekRTcEhmNDBNTkk4OFJwakJKSHBlRWhQdGhMVnJIcmlNblVBZ3NuUUxVMlZKMi1hM0RONXJidnA0U3ZZQ2tHNXgzUmlNSkFyOEZUNnBqRW9RMmhROUxZckRuZFVSdUUtS0ZUWDRhbzhmQm5MdmVkU3o5NlFTZWhnUUNDQVdGbTNqeWNoVGRlUjVtX2MxRGZmN3dDdTdTZzQtVmljSC1JOUpGR1Jzd0xLYzZfTXN6bDItaWdLSC1nOE1TTXBUZk9uZzF6b3RKWUJHTWNBYkVNdlVsOW5rOFRoX0JUTEJYbENQckczTkFtUmc3RU5zZkd6eGxoNmEwcUI5QkMxa1Y2WkFydmIzRDVSRDBn?oc=5",
            "region": "中东"
          },
          {
            "id": "009-5",
            "t": "韩国推女性农民权益提升与性别平等教育",
            "d": "韩国高城地区开展女性农民权益提升和性别平等教育，改善农村女性在农业经营与社会保障中的地位。",
            "body": [
              "韩国高城地区推出针对女性农民的支持项目，内容包括权益提升培训和性别平等教育，意在改变农村女性在家庭和农业生产中被边缘化的状况。",
              "在韩国农村，女性承担大量农活却极少拥有土地和经营决策权，社会保障也常依附于男性户主。随着农村人口减少，女性农民的经济角色愈发重要，但制度承认仍然不足。",
              "将性别平等教育带入农村，是改变传统观念的尝试。若地方层面能持续投入，女性农民有望获得更公平的资源分配和参与机会。"
            ],
            "why": "女性在农业中的劳动长期被当作家庭辅助劳动，未进入正式统计和福利体系。",
            "en": {
              "t": "South Korea promotes rights and gender equality education for women farmers",
              "d": "Goseong county in South Korea is running programs to improve women farmers' rights and provide gender equality education.",
              "body": [
                "The initiative addresses the undervalued role of women in agriculture, where they work heavily but hold little land or decision-making power.",
                "It aims to change rural norms and improve women's access to resources and social security."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "고성신문",
            "url": "https://news.google.com/rss/articles/CBMifEFVX3lxTE0ya2pBOExHRTNBOWFwdl9lcHExdTNfT0ZtYURkTjBGb1VZLWRZVUtsU0IyeU9EazRvY0NhN2lrUUU0dkdsWGVuaDRyU2Z4RlQ2RTdEYjBoa2R3VmpaNDA3MFpiYzVsQUJISU5wb2xpbFE2bzhsRHhfbXRiemM?oc=5",
            "region": "东亚"
          },
          {
            "id": "009-6",
            "t": "越南国会女议员小组将深入研究性别议题",
            "d": "越南国会女性议员小组被要求深入研究涉及妇女、儿童和性别平等的议题，以提升立法质量。",
            "body": [
              "越南国会中的女性议员小组计划对妇女、儿童和性别平等相关议题开展深入研究。此举旨在使立法过程更充分考虑女性经验和需求。",
              "女性议员在决策层的比例仍低，性别议题常被简化为福利或家庭事务，缺乏结构性分析。小组的深入工作有助于在法案起草阶段引入性别视角。",
              "这反映了一种将性别平等嵌入立法程序的尝试。若研究能转化为具体条款，则可能改善越南女性的劳动、教育和社会保障权利。"
            ],
            "why": "由女性议员组成的团体主动承担性别议题研究，使立法不再只是男性主导的议程。",
            "en": {
              "t": "Vietnamese women parliamentarians to deepen research on gender issues",
              "d": "The women's parliamentary group in Vietnam's National Assembly plans in-depth research on women, children and gender equality.",
              "body": [
                "The initiative aims to bring gender perspectives into legislation, where women are underrepresented.",
                "Deeper research could help turn equality commitments into concrete legal provisions."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Vietnam.vn",
            "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxOMmpGTkJzTHhhMldZd2JRSXpoTWxwOHJLekpVWk85OUtYcnhiT2llNEs0T1FUNTRRekJfMEtWU3FOb3hXb2NIWXh0bFhNcVRBTkNndThyZU5GdTJHdWtiendhWU5TSXU2RVEzSkFNeHczci1LTGwzczhYM3FVUlFhY2FKTHlTMTlxX0xYR0R6Z2pHbGMtMjJDVWtEYzdfOUFuZkhtdGNuSWRoUQ?oc=5",
            "region": "东南亚"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "009-7",
            "t": "突尼斯杀害女性案增多，家暴问题再受关注",
            "d": "近期突尼斯多名女性被杀，案件数量上升，家庭暴力重新成为公共讨论焦点。舆论要求政府加强预防和问责。",
            "body": [
              "据报道，突尼斯近期出现多起女性被杀案件，数量较以往明显上升。这些事件在社交媒体和媒体上引发激烈讨论，家庭暴力议题再次回到公共议程中心。公众开始追问：为何类似案件反复发生，现有保护措施是否失效。",
              "突尼斯法律虽然对家庭暴力有禁止规定，但实际执行长期面临警力不足、受害人举报困难等问题。许多女性在经济依赖和社会压力下难以离开暴力环境，村委会和调解机制又常把家暴当作家庭私事处理，干预滞后。",
              "这一波舆论压力可能促使政府加强执法和庇护服务，但女性权益组织担心，没有系统改革，关注仍会很快消退。家暴是否被当作严肃犯罪对待，是衡量性别平等承诺真伪的关键。"
            ],
            "why": "同一时段连续曝光多起女性被杀案，说明实际暴力规模可能远高于公开记录。",
            "en": {
              "t": "Femicide rise in Tunisia puts domestic violence back in focus",
              "d": "Several women have been killed recently in Tunisia, reviving public debate on domestic violence and protection failures.",
              "body": [
                "Reports indicate a recent increase in women killed in Tunisia, sparking renewed attention to domestic violence. The cases have triggered public demands for stronger prevention and accountability.",
                "Tunisia has laws against domestic violence but enforcement remains weak. Many women lack safe options due to economic dependence and social pressure, and authorities often treat such cases as private family matters."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "برلمان.كوم",
            "url": "https://news.google.com/rss/articles/CBMiwwJBVV95cUxNdWtZM1FQd09nQWdkSWpaaHN1azNtM2dWUG9KUkNlWmFRbzBBRDZfQlY0c1RMS1pPNGMxcGVwWjdaR2lXd01xeVFINUpzUGRZZVM4bXU3QU9zaUp2cW14RmpTQnpXak9IVjVxZXRmVm9Ya1RsRWVrT0NQY1dGRjloN01zbFN0TWR3dTFlbWxOZXBxWGVMRlF3MXdBTnR1Q0tOZHJoNjBOWGVLSElQSjRLSmhnMHk4cUVSR3pVdHhKVV8tVjFfZlR5VEVPem9GbzJGQUJvaDhTSkdmci1XNDJ2UTVVRlVJQkxjQXJ1QlZTNWZ5cXI2V2swWkVEM0p0ZEhwdngyU2EtaU5pTlI1dTRLQ20xcHlGQjZOdmkzRnB4ekRRQ1JIOHJiT2ZnWmpqNHo0YW1QakNxTE9XU3hnd1RnUFM3TQ?oc=5",
            "region": "中东"
          },
          {
            "id": "009-8",
            "t": "巴西组织要求保护监狱中的女性",
            "d": "巴西组织“Matria”要求当局采取措施，保护被关押在Colmeia的女性，关注其安全、健康与尊严。",
            "body": [
              "巴西组织“Matria”公开要求政府保护被关押在Colmeia监狱的女性。该组织指出，这些女性面临安全威胁和恶劣条件，基本权利得不到保障。",
              "巴西监狱长期过度拥挤，女性囚犯尤其容易遭受忽视、性暴力和医疗匮乏。许多被监禁女性是贫困人口或家暴受害者，司法系统对其处境缺乏敏感度。民间组织因此扮演了监督和倡导的角色。",
              "这一呼吁凸显出，女性在司法系统末端也承受着性别不平等的后果。监狱改革若忽视性别视角，就无法真正保护女性人权。"
            ],
            "why": "女性囚犯的遭遇很少进入公众视野，此次公开呼吁让监狱内的性别暴力浮出水面。",
            "en": {
              "t": "Brazilian group demands protection for women in Colmeia prison",
              "d": "Organization Matria is calling on authorities to protect women held in Colmeia prison, citing threats to their safety and dignity.",
              "body": [
                "The group highlights severe conditions and risks faced by female prisoners, including neglect and violence.",
                "It calls for gender-sensitive reforms in Brazil's prison system, where women's specific needs are often ignored."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "Diário Causa Operária",
            "url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxNMHVLMGo3M2ZxUnp6YWJidF9jMmVRNWp3QUFyc09yaVhVTEhKcEhYZ2Z6Tlp5TzlSUDRnOWRNa0ZBNXhUNENNUWhWMzZuT2QtTzZpaHphcXRJZVhaSV9hejd3aVNLWi1STVZaY2lmV3MyaEQ2NkNBVDRJT2d2T3dGTGhLZGtCZDFkQzdCZWRqRFJkaVE5Y0E?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "科技与公益",
        "en_cat": "Tech & Public Welfare",
        "items": [
          {
            "id": "009-9",
            "t": "玛雅语暴力测量仪助原住民妇女辨风险",
            "d": "相关方面推出玛雅语版暴力测量仪，帮助原住民妇女识别暴力风险并了解求助电话和权利。",
            "body": [
              "在玛雅语地区，一份以玛雅语呈现的暴力测量仪被推广使用，目的是让原住民妇女能够识别多种暴力信号，并掌握紧急求助电话。该工具将复杂的法律概念转译为当地语言。",
              "许多原住民妇女不熟悉官方西班牙语，也缺乏对权利和救济渠道的了解，导致家暴和性暴力持续隐蔽。服务提供商的法律文本往往没有本土语言版本，使得求助门槛极高。",
              "语言适配不仅是翻译，更是一种赋权。它使权利信息进入偏远社区，让女性在暴力升级前能够辨认危险并作出反应，也考验地方政府是否真正回应多元文化需求。"
            ],
            "why": "用母语制作暴力风险工具，在官方服务普遍使用主流语言的地区很少见。",
            "en": {
              "t": "Mayan-language violence meter helps indigenous women know their rights",
              "d": "A violence meter in the Mayan language has been introduced to help indigenous women identify abuse and access emergency numbers.",
              "body": [
                "The tool translates legal and safety information into an indigenous language, addressing a critical access gap.",
                "Many indigenous women face language barriers that keep them from seeking help, so this initiative can improve early intervention."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "NewsDay Caribe",
            "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTFBwN1htYlRuamFTYzR6TEkxQkJsZEZGaVlIeUQyUEJXbmtnM0ZtR1BTS3lxNFRmSnVndElMQkZhcGstTk5WSTRTQ25la2R5UHpKQ0Jub2lMRFg5a3NaenJraDlsTWhGUQ?oc=5",
            "region": "拉美"
          },
          {
            "id": "009-10",
            "t": "越南讨论数字环境中妇女儿童安全",
            "d": "越南举办活动，呼吁共同合作保护数字环境中的妇女和儿童安全，防范网络暴力与性剥削。",
            "body": [
              "越南相关方面发起活动，强调需要多方合作，保护妇女和儿童在数字环境中的安全。网络骚扰、诱骗和未经同意传播私密影像等问题日益受到关注。",
              "越南互联网普及迅速，但数字素养和执法能力尚未同步。妇女儿童尤其容易成为网络暴力和性犯罪的目标，而举报和处理机制仍不健全。",
              "数字安全正在成为性别平等的新前线。若网络空间任由骚扰和厌女文化滋长，女性参与公共生活将会退缩。平台责任和公共教育必须跟上技术发展。"
            ],
            "why": "妇女儿童在网络空间遭遇的暴力往往被当作“线上摩擦”，未受到和线下犯罪同等重视。",
            "en": {
              "t": "Vietnam calls for cooperation on digital safety for women and children",
              "d": "Vietnamese events have highlighted the need to protect women and children from online violence and exploitation.",
              "body": [
                "Digital platforms have created new risks, including harassment and sexual exploitation, with weak accountability.",
                "The initiative stresses cross-sector cooperation to improve digital literacy and enforcement."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "Vietnam.vn",
            "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxPbGNmN0FrWmJGbWNENlhCVThyZGc4dWctbzdISjZJY3FmaGQ3ZDA2amtqRFoweG5tWmp4cFpVT24tZ2FXNFN1eXNXUkRGU2FwRmNGeUVielVodFRTQTVWOHJmLUJ2dUJyMEtINEllQzRMelEtRFM2X1BfbE5oZHBsbldWSUw?oc=5",
            "region": "东南亚"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "009-11",
            "t": "性别平等有回报，但企业行动不足",
            "d": "分析指出，推进性别平等能为企业带来经济回报，但许多公司在承诺之后实际投入反而减少。",
            "body": [
              "商业分析显示，性别平等对企业绩效有正向影响，包括创新、人才留存和市场表现。然而，不少企业近期在相关项目上的投入却在收缩，承诺多于行动。",
              "过去几年，企业纷纷发布多元与包容报告，设立相关岗位。但经济压力下，这类部门常被优先裁撤，性别平等目标成为声明而非运营指标。",
              "若企业只把性别平等当作品牌形象，而不嵌入招聘、晋升和薪酬机制，回报将无从谈起。投资者和公众日益关注实际行动，而不是年度报告里的漂亮措辞。"
            ],
            "why": "声称重视平等却在削减投入，这种言行差距在企业界比想象中更普遍。",
            "en": {
              "t": "Gender equality pays off, but businesses are doing less",
              "d": "Analyses show gender equality brings business benefits, yet many companies are reducing action despite public commitments.",
              "body": [
                "Firms often treat equality as branding rather than operational practice, cutting diversity budgets under pressure.",
                "To realize gains, companies need to embed gender targets in hiring, pay and promotion systems."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "thephilbiznews",
            "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxQUkM5SW5jZmxWV2RZZ2FTbk1zVHRBOUpjbHJXUk9JZUVsLUtQdUVRVFVsYXJiY2FSSkJJeU1CM0tPYmRZWF9IQXJkVmlqc1JhVmQ5U3lIWmlKSnJ4YWJTQU1YRGNNNk50cjVuQUp1MElCbF9ubC1iaDhMa1ZxaFdWcmFSNTFvaEtmZ3RQeUxsRExCU2M?oc=5",
            "region": "全球"
          }
        ]
      },
      {
        "cat": "体育",
        "en_cat": "Sports",
        "items": [
          {
            "id": "009-12",
            "t": "天空体育获女子高尔夫联赛转播权",
            "d": "天空体育获得首届女子TGL在英国和爱尔兰的独家转播权，为女子高尔夫赛事带来更高曝光。",
            "body": [
              "天空体育宣布获得首届女子TGL高尔夫联赛在英国和爱尔兰的独家转播权。这一合作使女子高尔夫赛事能够进入更广泛的电视观众视野，提升商业价值。",
              "女子运动长期面临转播时间不足、赞助稀少的困境。男子赛事占据主要频道和黄金时段，女子赛事常被安排在边缘时段或仅网络播出。此次独家协议是一剂强心针，体现了媒体对女性体育市场的信心。",
              "转播权的授予不仅关乎商业利益，也影响年轻女孩对运动的参与和职业想象。当女性运动员获得同等曝光，性别刻板印象和平等薪酬议题也会随之获得更多推动力。"
            ],
            "why": "女子高尔夫联赛获得主流体育频道独家转播，意味着市场开始正视女子赛事价值。",
            "en": {
              "t": "Sky Sports secures exclusive rights to inaugural Women's TGL",
              "d": "Sky Sports has acquired exclusive UK and Ireland broadcast rights for the first Women's TGL golf league.",
              "body": [
                "The deal gives women's golf a prominent platform, addressing long-standing gaps in coverage.",
                "Increased visibility can drive sponsorship and inspire more girls to pursue sports professionally."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "Ministry of Sport",
            "url": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxOMlZsN0JMbUdiaVNmQmxXMXl5cEs4ZVQwSkI2WVp6Y0pjTmNhcTROZ29uUFpld0loMXd1SEFFM0tHblNkbDhyUWZJVlZ0bE5LN1pjZWpZbjloeEprZmNwcjJ5dFBVZTFmem1JMWNyWU9icmk4M1FwWEMyOHp0bW5fbVhGQnJ5VV9MbWlIbUZyd0duamJRakpxYjJXaTBpeWJUZHpWRGhtM25jZ0JNWmlHXy1JRHFIRzRZbnlV?oc=5",
            "region": "欧洲"
          }
        ]
      }
    ]
  },
  {
    "id": "008",
    "date": "2026-10-30",
    "period": "2026.10.26 – 2026.11.01",
    "title": "地方行动与跨国呼吁：女性权益的多线推进",
    "summary": "本期关注女性权益的多线推进：韩国地方性别会议、摩洛哥和平决策倡导、澳大利亚竞选性别争议；印尼与印度职场开放；美国与墨西哥生育权利；也门围困呼吁、监禁分娩束缚禁令；以及金子文子电影重映。",
    "en": {
      "title": "Local Actions and Transnational Calls: Advancing Women's Rights",
      "summary": "This week covers multiple fronts of women’s rights: local gender meetings in South Korea, peace decision-making in Morocco, Australian election gender disputes, workplace openings in Indonesia and India, reproductive rights in the US and Mexico, Yemen’s siege appeal, shackling ban in childbirth, and a film re-screening about Kaneko Fumiko."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "林阳子",
      "name_en": "Yoko Hayashi",
      "role": "律师 / 前联合国消除对妇女歧视委员会主席",
      "role_en": "Lawyer / former Chair of the UN Committee on the Elimination of Discrimination against Women",
      "region": "东亚",
      "why": "她长期参与国际妇女人权审查，曾任联合国消除对妇女歧视委员会主席，现在在松户市男女共同参画中心活动上做基调解说，将国际标准带入地方性别平等讨论。",
      "why_en": "She has long worked on international women's human rights review, serving as Chair of the UN CEDAW Committee. Now she brings international standards into local gender equality discussions through a keynote speech in Matsudo.",
      "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTFA5Ti1UR2ZWR3IwdVk5TjdyQlZEVXlLZzdwSWVuR2NtU2RheHFnV0U2ZVRpemwxMGhxbnlVQkVxVWdUZy1POG4tUlVORVc2bXc?oc=5",
      "img": ""
    },
    "picks": {
      "film": "燃烧女子的肖像",
      "book": "房思琪的初恋乐园",
      "art": "潘玉良"
    },
    "sections": [
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "008-1",
            "t": "仁川桂阳区召开女性亲善性别平等会议",
            "d": "韩国仁川桂阳区近日召开女性亲善与性别平等会议，讨论如何将性别平等政策落实到地区治理和市民日常生活中。",
            "body": [
              "仁川桂阳区近日召开以“女性亲善”和“性别平等”为主题的会议，区政府与相关机构围绕提升女性生活质量和促进性别平衡展开讨论。会议议程包括地方政策评估与下一步计划，意在让性别视角进入社区公共服务和城市空间规划。",
              "韩国地方政府普遍设有性别平等相关委员会或协商机制，通过社区层面的政策推动女性就业、安全与参与。此类会议虽属常规行政程序，但在地方选举临近时往往被赋予更多政策信号意义，成为检验执政者性别议程诚意的窗口。",
              "地方层面的性别平等会议常被批评流于形式，但若能落实具体项目，也可能成为改善女性公共服务的起点。关键在于后续预算与执行是否跟进，以及市民能否有效监督，避免会议沦为拍照和新闻稿。"
            ],
            "why": "韩国地方政府主动召开女性亲善会议并不罕见，但此类活动常缺乏公众关注，具体成果难以追踪。",
            "en": {
              "t": "Incheon Gyeyang-gu holds women-friendly gender equality meeting",
              "d": "The district government of Gyeyang-gu, Incheon, convened a meeting on women-friendly and gender equality policies, aiming to bring gender balance into local governance and daily life.",
              "body": [
                "Gyeyang-gu, Incheon, recently held a meeting under the theme of women-friendly and gender equality. District officials and related organizations discussed local policies and next steps.",
                "Such local meetings are common in South Korea, but their impact depends on implementation and budget follow-up. Critics often question whether they produce concrete change beyond administrative routine."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "CNB뉴스",
            "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5zVFRfYjlwSU82VE9jNWdRV1JKNWpORGxQZWJvNnB2QkFxaG1tMGFvb0kwLTN3TkhJOVlJdUJZZ1pzcFUyU0phMUlhYXkxd2VTd1FyYWlZeWhienV3VHF2ZVJGSjVlUVdIMW5V?oc=5",
            "region": "东亚"
          },
          {
            "id": "008-2",
            "t": "摩洛哥研讨呼吁扩大女性决策参与以促进可持续和平",
            "d": "摩洛哥一场研讨会呼吁提高女性在决策层的代表性，并将性别平等纳入和平建设，以推动可持续和平。这是北非国家近期又一次关于女性与和平议程的公开讨论。",
            "body": [
              "摩洛哥举办了一场专题研讨会，与会者呼吁扩大女性在决策中的参与，并将性别平等纳入和平与安全议程。会议强调了女性领导力对可持续和平的作用，并提出将女性视角引入安全部门与冲突调解机制。",
              "联合国安理会第1325号决议通过后，多个国家制定国家行动计划，但在北非地区，女性在安全与决策领域仍面临明显代表性不足。摩洛哥近年来在家庭法等方面有所改革，但政治与安全领域女性占比仍低，社会阻力依然存在。",
              "这类研讨会能否转化为实际政策，取决于政府是否愿意在安全部门和高层职位中吸纳女性。对摩洛哥而言，增加女性参与既是外部压力，也与国内改革诉求相互交织，可能成为推动更广泛政治改革的切入点。"
            ],
            "why": "在和平与安全议题上，女性通常被视为受害者而非决策者，这场研讨试图扭转这一视角。",
            "en": {
              "t": "Morocco seminar calls for more women in decision-making for sustainable peace",
              "d": "A seminar in Morocco urged greater representation of women in decision-making and inclusion of gender equality in peacebuilding.",
              "body": [
                "Participants at a seminar in Morocco called for expanding women's participation in decision-making and integrating gender equality into peace and security policies.",
                "Despite international frameworks like UN Resolution 1325, women remain underrepresented in security and political leadership in North Africa. Real change depends on government willingness to appoint women to senior roles."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "إيلاف",
            "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1KWEoyNnBjZUdWODlTcHVlUTZNNmFqeml0SUNZNjJfenBfb19YbTNzaVJBeW1Hay1KU3FUUURGVFRYTE1uV2EwazZCam5sWDd6TWdzNnVrRUxFT29Qanc?oc=5",
            "region": "非洲"
          },
          {
            "id": "008-3",
            "t": "澳大利亚自由党候选人谈性别平等承诺时遭嘘声",
            "d": "在澳大利亚一场竞选活动中，自由党候选人提出性别平等主张时被现场观众喝倒彩，显示公众对政党性别政策缺乏信任。",
            "body": [
              "澳大利亚自由党一名候选人在竞选活动中就性别平等进行表态时，遭到部分观众嘘声。现场反应显示选民对政党在性别议题上的承诺持怀疑态度，竞选活动一度陷入尴尬。",
              "自由党近年来在女性议员比例、性别薪酬差距和家庭暴力应对等问题上受到持续批评。反对者认为，该党虽有政策宣示，但制度上尚未形成真正的性别平等文化，女性在党内高层仍属少数。",
              "竞选中的嘘声未必反映完整民意，却揭示出性别议题已成为澳大利亚政治中难以回避的试金石。政党若只口头上支持平等，可能失去女性选民支持，并在选举中付出实际代价。"
            ],
            "why": "竞选场合通常经过安排，公开嘘声透露出该党在性别平等上的信用赤字已被选民直接表达。",
            "en": {
              "t": "Australian Liberal candidate booed while pitching gender equality",
              "d": "A Liberal candidate in Australia was booed by the audience while making a gender equality pitch during an election campaign.",
              "body": [
                "During an Australian election event, a Liberal candidate faced boos when addressing gender equality, signaling public distrust of the party's commitment.",
                "The Liberal Party has faced criticism over women's representation and domestic violence policies. The incident shows that gender equality has become a contentious issue in Australian politics."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "The Canberra Times",
            "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxNaHhtR3VhZm0ySmRYMlY0SWpxb3puWWxLVFRzMDVGU1JPc2M5X2dOVVRfN0xHelNnWk1NTlZ3a2ZpZldfVXlQYVpGYXdkOV83cGlhbklVYWlDUTJ5M3VYNkJGM3AyQkl0d3R5S0Z5YkQ5LWRqRkxUejUtaEMyYlppVmVZNUNBaEoycUFxVDYtLUwxZnJzcURHcTJxeHY4SG8yRmlROQ?oc=5",
            "region": "大洋洲"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "008-4",
            "t": "联合国妇女署公布2026年印尼WEPs奖得主",
            "d": "联合国妇女署公布2026年印度尼西亚女性赋权原则奖得主，表彰在职场推动性别平等的企业。该奖鼓励私营部门采取具体措施支持女性发展。",
            "body": [
              "联合国妇女署公布2026年印度尼西亚女性赋权原则（WEPs）奖得主，表彰在性别平等方面表现突出的企业。奖项覆盖职场机会、领导力与供应链等类别，多家印尼企业因推行女性友好政策而获认可。",
              "WEPs 由联合国妇女署与全球契约共同发起，为企业提供赋权女性的行动框架。在印尼，越来越多企业参与该倡议，但性别薪酬差距和管理层女性比例仍待改善，中小企业对于系统性改革仍缺乏资源。",
              "企业获奖提升了性别平等在商界的可见度，但如何防止奖项沦为公关包装，需要外部审计与持续承诺。获奖不是终点，而是企业需要继续接受公众检验的起点。"
            ],
            "why": "企业性别平等常被当作品牌宣传，获奖名单背后的实际政策是否落实，外界很难知晓。",
            "en": {
              "t": "UN Women announces 2026 WEPs Awards winners in Indonesia",
              "d": "UN Women announced the winners of the 2026 Women's Empowerment Principles Awards in Indonesia, recognizing companies for gender equality efforts.",
              "body": [
                "The 2026 WEPs Awards in Indonesia honored companies for promoting gender equality in workplace opportunity, leadership, and supply chains.",
                "While more Indonesian companies join the WEPs initiative, gender pay gaps and low female representation in management remain challenges. The awards need to avoid becoming mere public relations tools."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "RM.ID",
            "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPT05lRGNLR0htQ2hSeXNLNm5hZXA5Ui1mV0xpbXhrR0J4czV3djEtdzRrcTR0ZUhPTnFNVUVjZDVRR1E3bmx4bW1JYVVsVEhrSDY4eVBmRTlFdEtaaEhTc3RnaldxNS1PUzB4cDFWRldnMWFVajZjT2haRDl6ZDRldmZicVhwZTVQSnF0OWdHMW9hTGNKZ2Zka2JXVDU?oc=5",
            "region": "东南亚"
          },
          {
            "id": "008-5",
            "t": "喀拉拉邦托迪酒铺向女性开放工作权",
            "d": "印度喀拉拉邦的托迪酒铺开始向女性开放工作机会，挑战该行业长期由男性主导的传统。这一变化与女性就业权扩展相关。",
            "body": [
              "印度喀拉拉邦的托迪酒铺近日向女性开放工作权，允许女性进入这一传统上由男性主导的行业。此前，相关岗位通常不面向女性，招聘广告中往往明确限定男性。",
              "印度许多邦对女性从事酒精销售和夜间工作有严格限制，部分因历史保护性立法，实际也限制了女性的就业选择。喀拉拉邦在女性识字率和劳动参与率上曾表现较好，但女性正规就业比例并不高，行业隔离仍然明显。",
              "向女性开放此类工作既是权利延伸，也可能引发关于安全与道德争议。支持者认为应保障女性自由选择，反对者担忧工作环境风险。这一争议反映出社会对女性职业选择权的双重标准。"
            ],
            "why": "酒铺工作常被视为“不适合女性”，这条新闻打破了职业性别隔离里的一小块砖。",
            "en": {
              "t": "Kerala toddy shops open doors to women's right to work",
              "d": "Toddy shops in Kerala, India, have begun opening jobs to women, challenging male dominance in the trade.",
              "body": [
                "Women in Kerala can now apply for work at toddy shops, a sector traditionally closed to them.",
                "Protective laws in India often restrict women's employment in alcohol-related and night work. This change is a test of whether women can choose such jobs freely despite safety concerns."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "Urban Acres",
            "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNTTZOZ3h6V3ZwQ3E0THp0cGhBUS00T0JDbjBvWUFmOWp1RWdzT2k3dDNUMVFPcXZtLTFfVWFIT2VzTkh0VHgxaGRmRG4zYUxxREowdEczdWx6MURPbEdBclV3d09GRU1ZMElFQnhBclRxbHpGaHJ3YjFzZFB3eUdURQ?oc=5",
            "region": "南亚"
          }
        ]
      },
      {
        "cat": "生育权利",
        "en_cat": "Reproductive Rights",
        "items": [
          {
            "id": "008-6",
            "t": "美国多州女性权益相关选票措施受关注",
            "d": "美国佐治亚、俄亥俄、明尼苏达等州的选票措施成为女性权益倡导者关注焦点，涉及堕胎权、投票权与性别平等条款。中期选举结果将影响政策走向。",
            "body": [
              "美国佐治亚州、俄亥俄州、明尼苏达州等地的选票措施成为女性权益与民主倡导者关注重点。这些措施涉及堕胎权、投票权及性别平等相关条款，各州选民将通过直接投票决定是否修改州法。",
              "在联邦层面堕胎权保护被削弱后，各州通过直接民主方式决定是否保留或扩大生育权利。中西部和南部多州出现激烈拉锯，倡议团体投入大量资源动员选民，尤其是年轻女性和郊区选民。",
              "州级选票结果不仅决定当地法律，还将影响2028年大选议程与最高法院相关案件的舆论气候。每一次州级公投都在重塑美国生育权利的地理版图，也考验草根动员能否抵抗保守立法。"
            ],
            "why": "堕胎权本被视为既定权利，如今却要一个州一个州地投票重新确认，这种倒退本身就很反常。",
            "en": {
              "t": "US state ballot measures on women's rights draw attention",
              "d": "Ballot measures in Georgia, Ohio, Minnesota and other states are being closely watched by women's rights advocates, covering abortion and voting rights.",
              "body": [
                "Voters in several US states will decide ballot measures related to abortion rights, voting access, and gender equality.",
                "After federal abortion protections were weakened, state-level direct democracy has become a key battleground. Results will shape reproductive rights and political momentum for years."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "Ms. Magazine",
            "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQLTZwWXFScVhMMHRubVJDMTNWeElDNE1ua2pfNlJ4bkhsTjM2Q3p4Zy1rRjJIWjFFMUJHcXh1RUdrZHZoTUpxaHYxTXhuV01zYnRqbUE5WU05UU1EUV9TUU4wWHkzbnRMb3B0SzFUZTBIaDVJNmlaby1ZTzY3YnhKb1hicFpwQmlULXd4RGZsc2pNUnNUdmc5aWRQcTZuN1k?oc=5",
            "region": "北美"
          },
          {
            "id": "008-7",
            "t": "墨西哥参议院肯定米却肯州推进性与生殖权利",
            "d": "墨西哥参议院在论坛上肯定米却肯州在女性性权利和生殖权利方面的工作。此举被视为地方与联邦在堕胎及健康政策上协同的信号。",
            "body": [
              "墨西哥参议院在一次论坛中肯定了米却肯州在女性性与生殖权利方面所做的努力。论坛讨论了地方政策与联邦框架的衔接，米却肯州代表介绍了扩大服务可及性的具体做法。",
              "墨西哥近年来部分州逐步放宽堕胎限制，但各州法律差异仍大。米却肯州推动相关服务的可及性，被视为墨西哥联邦制下进步政策的地方实践，为其他保守州提供了参照。",
              "参议院公开背书可能为其他州提供示范，但也面临保守力量反对。性权利与生殖健康服务的实际落地仍需资源和基层执行，否则可能停留在论坛上的口头肯定。"
            ],
            "why": "在一个天主教文化深厚的国家，地方政府公开推进生殖权利本身就需要承担政治风险。",
            "en": {
              "t": "Mexican Senate recognizes Michoacán's efforts on sexual and reproductive rights",
              "d": "The Mexican Senate recognized Michoacán state's work on women's sexual and reproductive rights during a forum.",
              "body": [
                "The Mexican Senate praised Michoacán's efforts to advance sexual and reproductive rights for women, highlighting coordination between state and federal policies.",
                "Abortion access varies widely across Mexican states. Recognition from the Senate could encourage other states, though implementation still faces resource and political challenges."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "El Congresista",
            "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxPQ0R2c05sdWtrck1EQVV6UE1QYVFmVXNpMXF3NHJfdTl5WW5BVnJWVlBKQVZsQWhGdDVST01oUjZRWnZ2aS14SjNKQ1FrYmxuWmRMWDBhcWtJeElKZ0R2VXJ1WVdBd3owbDJDeEdwUTBELVJOeFNXWldKeEJUVEZ6ZC0wV2c?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "008-8",
            "t": "金子文子反抗歧视题材电影在冲绳重映",
            "d": "以日本女性金子文子为主角的电影将在冲绳市再次上映，并举办映后座谈。影片描绘她反抗歧视与不公的经历，呼应女性抗争主题。",
            "body": [
              "一部以金子文子为主角的电影将在冲绳市再次上映，放映后安排座谈活动。影片讲述她面对社会歧视与压迫时的反抗，主创和研究者将与观众交流。",
              "金子文子是20世纪初日本的无政府主义者，因参与反抗活动而被捕，后死于狱中。她的故事长期被边缘化，近年通过影像和文学被重新发掘，成为讨论女性与权力结构的素材。",
              "电影重映不只关乎历史，也连接当下：女性对结构性不公的反抗，在不同时代以不同形式延续。冲绳作为曾受歧视与军事化影响的地方，为重映增添了现实注脚。"
            ],
            "why": "一个世纪前的女性反抗者被现在的电影重新讲述，说明她的经验尚未过时。",
            "en": {
              "t": "Film about Kaneko Fumiko's resistance re-screened in Okinawa",
              "d": "A film about Japanese woman Kaneko Fumiko, who resisted discrimination and oppression, will be re-screened in Okinawa City with talk sessions.",
              "body": [
                "The film depicting Kaneko Fumiko's resistance against discrimination will be shown again in Okinawa City, accompanied by post-screening discussions.",
                "Kaneko Fumiko, an early 20th-century Japanese anarchist, died in prison. Her story has been rediscovered in recent years, linking past struggles to current feminist resistance."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "沖縄タイムス社",
            "url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBVWTBiNmJrQzhDR20zR0plREpaSW1JLTl4TGVtQlozVFF1MjVPVUdMZzI1M3VSbVBfdWpEb2kxbmZSYjZUdE44RFBacUJFYmtiSmg3OEdsNXJVVjdPN3c?oc=5",
            "region": "东亚"
          }
        ]
      },
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "008-9",
            "t": "也门妇女委员会呼吁国际行动解除塔伊兹围困",
            "d": "也门全国妇女委员会敦促国际社会采取紧急行动解除塔伊兹围困，并停止针对妇女儿童的侵犯。围困已加剧当地人道危机。",
            "body": [
              "也门全国妇女委员会呼吁国际社会紧急介入，解除对塔伊兹的围困，并要求停止针对妇女和儿童的侵犯行为。声明指出持续冲突严重侵害女性权益，使她们无法获得基本安全与医疗。",
              "塔伊兹长期处于交战方包围之中，物资进入受限，医疗、食品短缺，妇女儿童首当其冲。人道组织多次警告当地状况恶化，孕产妇和新生儿死亡率上升，暴力事件频发。",
              "妇女委员会的呼吁将性别视角带入冲突叙事，但国际响应往往受地缘政治制约。如何让人道保护不被武器化，确保妇女参与和平进程，仍需持续施压。"
            ],
            "why": "当城市被围困时，最先被忽视的往往是妇女的医疗与安全需求，这份呼吁把它推到台前。",
            "en": {
              "t": "Yemeni women's committee urges action to lift Taiz siege",
              "d": "Yemen's National Women's Committee called for urgent international action to lift the siege on Taiz and stop violations against women and children.",
              "body": [
                "The Yemeni National Women's Committee demanded international action to end the siege of Taiz and halt abuses against women and children.",
                "The prolonged siege has caused severe shortages of food and medicine, with women and children bearing the brunt. The call aims to bring a gender perspective into conflict response."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "https://www.sabanew.net/",
            "url": "https://news.google.com/rss/articles/CBMiUEFVX3lxTE13V2ZpR1RQUmU4UXo0QlhJVWxRM1B4d1BBXzVUMUFnR3ZXS3RueHhvT1lnWU9VWTJiYUZSazhZUm1wSTcwdzZndzR3R2lPN1lE?oc=5",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "008-10",
            "t": "人权观察：女性不应在分娩时被铐住",
            "d": "人权观察发布报告称，监禁中的女性不应在分娩时被锁链束缚，呼吁废除这一侵犯人权的做法。",
            "body": [
              "人权观察发布声明或报告指出，女性在监禁期间分娩时被使用镣铐，这种做法应被禁止。报告呼吁各国监狱系统停止对孕妇和产后妇女使用束缚，保障其安全与尊严。",
              "在美国多个州，法律曾允许或未明确禁止对在押分娩女性使用镣铐，尽管医学组织长期警告其危害。近年部分州已立法限制，但执行不均衡，联邦监狱与地方看守所标准也存在差异。",
              "分娩时使用镣铐不仅关乎医疗安全，更触及尊严与平等对待。监禁不应成为剥夺基本人权的理由，对孕产妇的约束措施必须接受严格审查和公众监督。"
            ],
            "why": "女性在人生最脆弱的时刻仍被当作危险对象锁住，这种画面极少被公开讨论。",
            "en": {
              "t": "Women should never give birth in shackles, says Human Rights Watch",
              "d": "Human Rights Watch stated that incarcerated women should not be shackled during childbirth, calling for an end to the practice.",
              "body": [
                "Human Rights Watch has called for a ban on shackling pregnant women during labor and childbirth in prisons.",
                "Despite medical warnings, many jurisdictions still allow the practice. The report urges states to ensure dignified and safe childbirth for incarcerated women."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "Human Rights Watch",
            "url": "https://news.google.com/rss/articles/CBMigwFBVV95cUxNODVyUEk1RmZMdXNWbVdUeGc3Z3dLdmtkWU5LVkJUaUxlVTVFeFZyeE9GbktHbjNZclR4R2FRSUZ1OVNfSENCLU4yTzUydEQ2eGRnNC1mTzFJYW9rcXpRSUpPbWZQQmVCbzB5bk8xUi1YVVJHSzJFdF9RT203czU1aVVYUQ?oc=5",
            "region": "全球"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "008-11",
            "t": "洪都拉斯人权部举办女性权利主题讲座",
            "d": "洪都拉斯人权部举办了一场关于女性权利的讲座，旨在提升公众对暴力侵害妇女和性别平等的认识。",
            "body": [
              "洪都拉斯人权部举办了一场关于女性权利的讲座，面向公众普及女性权益相关知识。活动内容包括法律保护、暴力预防和求助渠道，政府代表和社区成员参与。",
              "洪都拉斯长期面临高女性被杀率和家庭暴力问题，尽管有专门立法，执法与司法保护仍薄弱。此类官方讲座是扩大意识的一种手段，但无法替代结构性改革与资源投入。",
              "单次讲座无法改变结构性问题，但若能与基层服务和司法改革衔接，可能成为改善女性处境的起点。否则容易停留在宣传层面，难以触及真正需要帮助的女性。"
            ],
            "why": "在暴力率极高的国家，官方出面讲女性权利，本身就说明问题严重程度。",
            "en": {
              "t": "Honduras ministry holds talk on women's rights",
              "d": "Honduras' Ministry of Human Rights held a talk on women's rights, focusing on violence prevention and gender equality awareness.",
              "body": [
                "The Honduran Ministry of Human Rights organized a talk on women's rights, covering legal protections, violence prevention, and support channels.",
                "Honduras faces high rates of femicide and domestic violence. While such talks raise awareness, real change depends on law enforcement and comprehensive services."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "Canal 6 Honduras",
            "url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxNdVQ5U2lkTHFQX29jZEVvbHQ4MXgxNmFwOUc2Ym5hMGMxNjJSSWVUVHBPazU3cHI4V3JFYldQdVpXa0xDSkxoM1lvT281WUxDdGtEeEUtZ1RMRFRnQjZYdTZoZmh3bFRwOXI2MTJfM1BHUktfVDh0WE4xUHZydHdNTERjQzMtZjc1Y0Q3bFpBazI2U25OektIWWhjWTIzc0dUR1VpZ0lxZVVxT0xUcWt6R1ZNcjMwQ0MxanhkZEh6LWRiY3JadXUwR2dwcGNkWThJVW81MWl3?oc=5",
            "region": "拉美"
          }
        ]
      }
    ]
  },
  {
    "id": "007",
    "date": "2026-10-23",
    "period": "2026.10.19 – 2026.10.25",
    "title": "女性权利周报：土地、身体与政治空间的争夺",
    "summary": "本期聚焦女性在土地、医疗、暴力与政治参与中的权利斗争，覆盖非洲、大洋洲、中东、北美和拉美等地。从摩洛哥女童遇害到澳大利亚移民拘留女性被忽视，再到南非和肯尼亚的土地权争议，展现结构性性别不平等的多重面向。",
    "en": {
      "title": "Women's Rights Weekly: Struggles over Land, Body and Political Space",
      "summary": "This issue focuses on women's struggles over land, healthcare, violence and political participation, covering Africa, Oceania, the Middle East, North America and Latin America. From a girl's killing in Morocco to neglected women in Australian immigration detention, and land rights disputes in South Africa and Kenya, it reveals structural gender inequality."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "亚历山德里娅·奥卡西奥-科尔特斯",
      "name_en": "Alexandria Ocasio-Cortez",
      "role": "美国众议员、政治人物",
      "role_en": "U.S. Representative, Politician",
      "region": "北美",
      "why": "她在特朗普政府推出系列跨性别政策时公开警告，指出针对跨性别者的打压可能演变为对全体女性公民权利的限制。她将性别身份权利与更广泛的女性权利联系起来，推动了相关立法辩论。",
      "why_en": "She publicly warned that the Trump administration's policies targeting transgender people could erode civil rights for all women, linking gender identity restrictions to broader rollbacks. Her intervention reframed the debate around the definition of sex and women's rights.",
      "url": "https://news.google.com/rss/articles/CBMiiAJBVV95cUxPN19Rd3hOWDRja2FKdzJUUXp3Nl9IUkc4ckc3dWVNMmdmYmphMTlsZW9KOFFtYU1IeVgtc1QwanJPLVZuZXlyS19NWmExZF9nS2dpVEpnVzgtTWotV0p0Z0JCSTYwdzVpb2Q5QzdHSTdPV3BiMk9aWEdxemZvbFVXTVY5NEo5R20yaWQ3a0xsUHFuRktjYU1hYVEwOW15c2hJVThFUDh5enhnb1RDXzFSQUZ5TFcwYnVPTjd6QWpTVlBDdzg1M0I5Z1BzQVNnajFEaFM5VnY5YTJVcEk1aUV1UlNKaGZLbi11LUhfSmU4eUJCNUJDcHpUZVRmNFNacFJtaXN4MGYzTS3SAY4CQVVfeXFMTlg2NDJBdGh1X1N5TzEyWHRKV3U0b1BfVUxrNEhSdjIxOWVQVlRMaTJLRlE4cGl1aVJBeUlLUWRoY1JfSVZDTnNVVnRoTUN6MDUyalpvbDhzZHZ4OXdsNTJUazlXY2tBdXFqQ2VxNk1rRGVBZFk4TDUtYUc3aFFRaGJ0azdITWRvRG1nWGRRbzdGdFhwYnRqb0FjdXg5OEY3RDdjTnowWGNzN21QVm1ET1RkOU04WlpxbkZyVFhtR29qazVSdzloWWJyWG1RZ0ZTV01MVFZGcWFoOTdZRFF3VmRyNUFtbEtZRkxGczVNYWhMOVB3NExFb1BiNndncDFXamszeVN6MXA3ZjAxMXdR?oc=5",
      "img": ""
    },
    "picks": {
      "film": "芭比",
      "book": "秋园",
      "art": "陆扬"
    },
    "sections": [
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "007-1",
            "t": "摩洛哥女童遇害，妇女权利联盟要求最严厉惩罚",
            "d": "卡萨布兰卡机场区一名女童遇害，妇女权利联盟谴责暴行，要求司法系统处以最严厉惩罚，以遏止针对女童的暴力。事件引发社会震惊，暴露儿童保护机制薄弱。",
            "body": [
              "摩洛哥卡萨布兰卡“机场区”一名女童遇害，妇女权利联盟公开要求司法机关对凶手处以最严厉惩罚。消息经当地媒体报道后，舆论广泛关注。事件细节尚在调查中，但初步信息显示女童遭受极端暴力，其死亡方式被描述为“惨案”。妇女权利组织正跟进案件，呼吁公众不要沉默。",
              "摩洛哥近年多次发生针对女童和女性的暴力案件，女性团体持续批评法律保护不足，执法滞后。尽管刑法对谋杀有不同程度量刑，但针对家庭内或熟人作案的暴力仍常被轻判。妇女权利联盟长期收集类似案件，推动修法加强对未成年人和妇女的保护。",
              "此案再次将儿童保护和性别暴力问题推向公共议程。支持者认为严厉司法能起威慑作用，但批评者指出仅靠重刑无法消除结构性性别不平等。如何在惩罚与预防之间取得平衡，成为摩洛哥妇女运动面临的难题。"
            ],
            "why": "一名女童以惨烈方式遇害，而凶手身份和动机有待查明，案件性质超出普通犯罪。",
            "en": {
              "t": "Morocco: Women's rights group demands harshest penalties after girl's killing",
              "d": "A girl was killed in Casablanca's airport district, and a women's rights federation is demanding the strictest punishment. The case highlights weak child protection and widespread gender-based violence.",
              "body": [
                "A girl was killed in the 'airport district' of Casablanca, Morocco, and a women's rights federation is publicly demanding the harshest possible punishment. Local media report broad public shock, with initial information suggesting extreme violence. The group is monitoring the case and urging people not to remain silent.",
                "Morocco has seen repeated violent cases against girls and women, with women's groups criticizing weak legal protection and slow law enforcement. Even when murder charges are filed, violence within families or by acquaintances is often treated leniently. This case has reignited debate on child protection and how to combine punishment with prevention."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "LeSiteinfo.com",
            "url": "https://news.google.com/rss/articles/CBMi1wJBVV95cUxPZ2xLal80Z2NYVEkzRnpVZmV2X1Nhdm5VbDJBbGtUdk50R05NalU5ZDl6S3RBc0tVMnJVaHNZdkRIVk5Qa2ZpdFlRQnFZWE5uWllxRkZBM3ZjV3RONHZMWHdFQ3NaWGRRV2l4Q3hJdk15aVR1eUhmWjdrSlhJZ1JRM1I3ZlJZNy1UWnd0ZXVrNkdnSzFILVNqMG1mTTJiX054QnVhUllfVjFDS01HZFBnYW5XOVFkWWhxQjUzVTRIOF8zY0JPcHlkZnVpa09wS0RQTmNZVGVsOFowcVpjaVY3b2RKdE5UckEyOW9rVkNqSE1SLUZ1TF9IcnZ0bm9lV2tvTjg5RXlhbUV3TFZkcEJsS2lXWFh6a3dqcnhxRGhvS2JkZ0lXNVZZcWg4cUE2MVBGbkNFQnk0OERoaFdsMVhQZllCMy0zX1pWejFjWFlXVjNidEVtblVN?oc=5",
            "region": "非洲"
          },
          {
            "id": "007-2",
            "t": "伊拉克女子被父杀害，人权机构要求不以家庭纠纷定性",
            "d": "伊拉克苏莱曼尼亚一名女子遭父亲杀害，当地人权监测机构呼吁停止将此类杀戮女性案件标签为“家庭纠纷”，应认定为基于性别的谋杀，并追究责任。",
            "body": [
              "伊拉克苏莱曼尼亚地区一名女子被其父亲杀害，事件被部分舆论和当局称为“家庭纠纷”。人权监测机构公开反对这一标签，认为这是典型的杀戮女性（femicide），要求以谋杀罪公正调查和起诉。",
              "在伊拉克部分地区，家族内的“荣誉杀人”或家暴致死常被司法系统降格处理，凶手可能因亲属身份获减刑。人权组织长期指出，这种法律文化纵容了对女性的暴力，使致命攻击被掩盖在“家事”名目下。",
              "命名方式影响司法走向和公共认知。将父杀女定义为“家庭纠纷”不仅淡化凶手的责任，也向其他家庭传递错误信号。改变语言和分类，是争取女性生命权的重要一步。"
            ],
            "why": "父亲杀害女儿却被轻描淡写为“家庭纠纷”，这种定性本身掩盖了谋杀性质。",
            "en": {
              "t": "Iraq: Rights monitor says father's killing of daughter is femicide, not family dispute",
              "d": "The killing of a woman by her father in Sulaimaniya must be treated as gender-based murder, not a 'familial dispute,' a rights monitor said, calling for proper investigation.",
              "body": [
                "A woman in Sulaimaniya, Iraq, was killed by her father, and some authorities and media described it as a 'family dispute.' A human rights monitor rejected that label, calling it a clear case of femicide and demanding a murder investigation and prosecution.",
                "In parts of Iraq, so-called 'honor killings' or domestic violence deaths are often downgraded by the justice system, with perpetrators receiving reduced sentences due to family ties. Rights groups say this legal culture enables violence against women by hiding lethal attacks under the guise of 'family matters.'"
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "The New Region",
            "url": "https://news.google.com/rss/articles/CBMiS0FVX3lxTFBMbTNJT2NMVjZia1pwYUliTnpxM2dDMnluSkZGQTRmQ2p6c09BTktTZHlUV2pfYlpIZVY5WVIxcmloS0V3d3RIVHBOTQ?oc=5",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "007-3",
            "t": "澳大利亚检查发现移民拘留中的女性仍被忽视",
            "d": "澳大利亚人权委员会后续检查显示，移民拘留体系中的女性仍处于制度盲区，基本医疗、安全与尊严保障不足，委员会呼吁立即改革。",
            "body": [
              "澳大利亚人权委员会发布后续检查报告，指出女性在移民拘留中仍被当作“事后才想到的群体”。她们在获得经期用品、隐私保护、心理健康支持和安全住宿方面面临持续障碍，许多人报告恐惧与无助。",
              "此前检查已发现类似问题，但改善有限。女性被拘留者中不少是寻求庇护者或签证逾期者，因非刑事原因被长期关押。拘留中心设计以男性为主，缺乏性别敏感服务，孕产妇和创伤幸存者处境尤为艰难。",
              "这份报告再次引发对移民拘留制度的合法性争议。批评者认为拘留本身对女性造成二次伤害，尤其当她们并未对公共安全构成威胁。保障被拘留女性基本权利，是移民政策不可回避的人道底线。"
            ],
            "why": "检查报告用“afterthought”（事后才被想起）形容女性，说明制度设计初期就未考虑女性需求。",
            "en": {
              "t": "Australia: Women in immigration detention remain an afterthought, inspection finds",
              "d": "A follow-up inspection by the Australian Human Rights Commission finds women in immigration detention still lack adequate healthcare, privacy and safety, calling for urgent reform.",
              "body": [
                "The Australian Human Rights Commission's follow-up inspection found that women in immigration detention continue to be treated as an afterthought. They face persistent barriers in accessing menstrual products, privacy, mental health support and safe accommodation, with many reporting fear and helplessness.",
                "Earlier inspections identified similar problems, but improvements have been limited. Many detained women are asylum seekers or visa overstayers held for non-criminal reasons. Detention centers are largely designed for men, lacking gender-sensitive services, and pregnant women and trauma survivors face particularly harsh conditions."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Australian Human Rights Commission",
            "url": "https://news.google.com/rss/articles/CBMi3AFBVV95cUxQMHBPZG5wb25HYmNHTmE1RnZWWDVRV1BaOGlKU3FhelhQc3VCc0JqbnJRZEFyRUlqbFFwcnRhNVRfOXZEaDhIZExqR0Q5allxbE51Mll2SDlleC1Odk1uT3lMRVFHRVd5cDBTeUVtQ3VpY3E3c2swRzdBSkdUeGlMd19DMl9BNWNxNW1LOW1IS2V3ZTFhUjFza1p0X0xfaTg2dXhzTk1nMXowTmxvWUxlYmtBVl9XbkZwWVBIbXRKUXBFU2lNVS13M2VZYTkxQnJrQTZxN1ZFRVd1T0Rj?oc=5",
            "region": "大洋洲"
          },
          {
            "id": "007-4",
            "t": "澳洲性别歧视专员：现行法律未能保护母亲",
            "d": "澳大利亚性别歧视专员指出，反性别歧视法律在孕期歧视、育儿负担和职场排斥方面保护不足，母亲群体面临制度性失败。",
            "body": [
              "澳大利亚性别歧视专员公开表示，现行反性别歧视法律未能有效保护母亲。许多女性在怀孕、休产假或重返职场时遭遇歧视，却难以通过法律途径获得救济，投诉门槛高、赔偿有限。",
              "尽管澳大利亚有《性别歧视法》，但实际执行中，母亲在招聘、晋升和工作安排上仍处劣势。雇主常以“业务需要”为由规避责任，法律对间接歧视和结构性偏见的认定标准严苛，导致维权者望而却步。",
              "专员的批评直指法律与现实的落差。当生育成为女性职场惩罚的起点，性别平等立法若不能回应母职惩罚，就只是纸面权利。法律改革需要降低举证难度，并将照顾责任纳入反歧视框架。"
            ],
            "why": "专员罕见承认法律“失败”，说明现有条文对母亲保护并不足以对抗职场现实。",
            "en": {
              "t": "Australia: Sex discrimination laws are failing mothers, commissioner says",
              "d": "Australia's sex discrimination commissioner says current laws fail mothers, with pregnancy and parental discrimination persisting and legal remedies hard to obtain.",
              "body": [
                "Australia's Sex Discrimination Commissioner has publicly stated that current anti-discrimination laws are failing mothers. Many women face discrimination when pregnant, on parental leave or returning to work, but find it difficult to obtain legal remedies due to high barriers to complaints and limited compensation.",
                "Despite Australia's Sex Discrimination Act, mothers remain disadvantaged in hiring, promotion and workplace arrangements. Employers often evade responsibility by citing 'business needs,' and the strict tests for indirect discrimination and structural bias deter many from seeking justice. The commissioner's criticism highlights the gap between law and reality."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "ABC News & Headlines – Australian Broadcasting Corporation",
            "url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxPcVNtTUY4TmlYN3REcTRTTzJFdnhfakFlTVhoenljX1hMZGgtbE9hN3Qwc1o4WnJuTEd2Zmpjcmc1NS1SWG4tbTNJUWdxUFBUUThUdnVWMjdPLWZ0bVczQVdpRVlhaGFaNjN3cEdqM0xDd193MjBlTmwxM29kLWJMUWZvZHA5TlNCbDhtM2lUZlV6Y3JxdWRidUpmU2I2UmlMblQ0TVotbnVmZk5OUHFoQXh3MA?oc=5",
            "region": "大洋洲"
          },
          {
            "id": "007-5",
            "t": "AOC警告特朗普跨性别政策或威胁女性民权",
            "d": "美国众议员亚历山德里娅·奥卡西奥-科尔特斯表示，将跨性别者作为目标的政策可能侵蚀所有女性的公民权利，引发对性别平等的担忧。",
            "body": [
              "美国众议员亚历山德里娅·奥卡西奥-科尔特斯（AOC）公开警告，特朗普政府针对跨性别者的政策可能并非孤立行动，而会波及其他女性的公民权利。她指出，“针对跨性别者”的行政举措正在制造恐惧，并可能为限制更广泛女性权利铺路。",
              "特朗普执政期间，联邦层面试图重新定义性别、限制跨性别者使用公共设施和参与体育，这些政策引发大量法律挑战。AOC认为，当国家把性别本质化并压缩性别表达空间时，所有不符合传统性别角色的女性都可能成为审查对象。",
              "AOC的言论凸显跨性别权利与女性权利之间的复杂关联。支持者认为保护跨性别女性不会削弱顺性别女性权益，而是扩展自由边界；反对者则坚持单性别空间需要生物标准。争议背后是性别定义权的争夺。"
            ],
            "why": "一位知名女性议员把跨性别政策和女性民权联系起来，指出攻击一个群体可能危及其他群体。",
            "en": {
              "t": "AOC warns Trump's transgender policies could threaten women's civil rights",
              "d": "U.S. Representative Alexandria Ocasio-Cortez said policies targeting transgender people could erode civil rights for all women, linking gender identity restrictions to broader rollbacks.",
              "body": [
                "U.S. Representative Alexandria Ocasio-Cortez warned that the Trump administration's policies targeting transgender people are not isolated but could spill over into the civil rights of all women. She said such measures create fear and could pave the way for broader restrictions on women's rights.",
                "During the Trump era, federal attempts to redefine gender and restrict transgender people's access to public facilities and sports sparked legal challenges. AOC argues that when the state enforces a narrow biological definition of sex, all women who do not fit traditional gender roles become subject to scrutiny."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "The Economic Times",
            "url": "https://news.google.com/rss/articles/CBMiiAJBVV95cUxPN19Rd3hOWDRja2FKdzJUUXp3Nl9IUkc4ckc3dWVNMmdmYmphMTlsZW9KOFFtYU1IeVgtc1QwanJPLVZuZXlyS19NWmExZF9nS2dpVEpnVzgtTWotV0p0Z0JCSTYwdzVpb2Q5QzdHSTdPV3BiMk9aWEdxemZvbFVXTVY5NEo5R20yaWQ3a0xsUHFuRktjYU1hYVEwOW15c2hJVThFUDh5enhnb1RDXzFSQUZ5TFcwYnVPTjd6QWpTVlBDdzg1M0I5Z1BzQVNnajFEaFM5VnY5YTJVcEk1aUV1UlNKaGZLbi11LUhfSmU4eUJCNUJDcHpUZVRmNFNacFJtaXN4MGYzTS3SAY4CQVVfeXFMTlg2NDJBdGh1X1N5TzEyWHRKV3U0b1BfVUxrNEhSdjIxOWVQVlRMaTJLRlE4cGl1aVJBeUlLUWRoY1JfSVZDTnNVVnRoTUN6MDUyalpvbDhzZHZ4OXdsNTJUazlXY2tBdXFqQ2VxNk1rRGVBZFk4TDUtYUc3aFFRaGJ0azdITWRvRG1nWGRRbzdGdFhwYnRqb0FjdXg5OEY3RDdjTnowWGNzN21QVm1ET1RkOU04WlpxbkZyVFhtR29qazVSdzloWWJyWG1RZ0ZTV01MVFZGcWFoOTdZRFF3VmRyNUFtbEtZRkxGczVNYWhMOVB3NExFb1BiNndncDFXamszeVN6MXA3ZjAxMXdR?oc=5",
            "region": "北美"
          },
          {
            "id": "007-6",
            "t": "南非土地改革委员会呼吁强化妇女土地权利",
            "d": "南非议会土地改革委员会表示，现行改革措施对妇女土地权保障不足，需采取更有力行动，确保女性平等获得土地和资源。",
            "body": [
              "南非议会土地改革委员会公开呼吁，在土地改革中采取更有力行动保障妇女土地权利。委员会指出，尽管宪法和多项法律承认性别平等，但女性在土地获取、所有权登记和继承方面仍面临巨大障碍。",
              "南非土地分配长期受殖民和种族隔离影响，黑人女性处境最为脆弱。习惯法常将土地归于男性户主，寡妇和单身女性常因传统规范失去土地。政府改革方案若忽视性别维度，可能加剧不平等。",
              "土地不仅是生产资料，也是居住安全、食物来源和身份基础。委员会呼吁将妇女土地权纳入改革核心指标，并配套法律援助和性别预算。能否落实妇女土地权，考验南非承诺的社会转型是否覆盖最边缘群体。"
            ],
            "why": "官方委员会主动承认改革对妇女土地权保障不足，这种自我批评在政策领域少见。",
            "en": {
              "t": "South Africa: Land Reform Committee calls for stronger action on women's land rights",
              "d": "The South African Parliament's Land Reform Committee says current reforms fail women, urging stronger measures to ensure equal access to land and resources.",
              "body": [
                "The South African Parliament's Land Reform Committee has publicly called for stronger action to secure women's land rights. It said that despite constitutional and legal commitments to gender equality, women still face major obstacles in land access, title registration and inheritance.",
                "Land allocation in South Africa has long been shaped by colonialism and apartheid, leaving Black women especially vulnerable. Customary law often assigns land to male household heads, and widows or single women frequently lose land due to traditional norms. The Committee wants women's land rights integrated into core reform indicators with legal aid and gender budgeting."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Parliament of the Republic of South Africa",
            "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxOZUY3OWZMTWFhcUVlcmJ1Q1dGUk43Tkt5bkhmRGJCUUxXVjFmeE9fZVVGZ0lrMzBGbXZjRlZDVEF2cnBpTUwtNUVEbmxPRzBtaWo2OWl5cHlhbVlxVWVRYUJ0cDFibGJuZlZoT2lUbkxYaFZKdV83NTVOZkszaGZ6NUxXUEpHdFNqODZQa2cyMTQ5Uy1hX3BGUjdBT1RLdw?oc=5",
            "region": "非洲"
          },
          {
            "id": "007-7",
            "t": "墨西哥奇瓦瓦培训公职人员预防妇女政治暴力",
            "d": "墨西哥奇瓦瓦市政府培训公职人员，提高预防和应对妇女政治暴力的能力，落实保护女性参政权利的承诺。",
            "body": [
              "墨西哥奇瓦瓦市政府对公职人员进行专项培训，内容聚焦预防和处理针对妇女的政治暴力。培训旨在让公务员识别性别暴力形式、掌握投诉渠道，并在公共事务中避免歧视性言论和行为。",
              "墨西哥女性参政比例虽逐步提高，但政治暴力事件频发，包括威胁、诽谤、强制辞职和人身攻击。联邦和州法律已定义政治性别暴力，但基层执行不力，公职人员缺乏性别敏感度，导致受害者投诉无门。",
              "地方政府的培训是落实法律的第一步，但象征意义大于实质的风险也存在。若缺乏后续监督和制裁机制，培训可能流于形式。妇女政治暴力的减少，最终取决于权力结构是否真正向女性开放。"
            ],
            "why": "政府主动培训公职人员识别政治性别暴力，说明官方承认这一问题在基层普遍存在。",
            "en": {
              "t": "Mexico: Chihuahua trains public servants to prevent violence against women in politics",
              "d": "The Municipality of Chihuahua is training public servants to prevent and respond to political violence against women, aiming to protect women's participation in politics.",
              "body": [
                "The municipality of Chihuahua, Mexico, is training public servants on preventing and responding to political violence against women. The training aims to help officials recognize gender-based violence, know complaint channels, and avoid discriminatory speech and behavior in public affairs.",
                "Women's political participation in Mexico is increasing, but political violence remains frequent, including threats, defamation, forced resignation and physical attacks. Although federal and state laws define political gender violence, enforcement is weak at the local level, and many officials lack gender sensitivity, leaving victims without recourse."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Municipio Chihuahua",
            "url": "https://news.google.com/rss/articles/CBMi6gFBVV95cUxPUXFmYlRnSE9ZZWFFdWpwdlRBMzRGbzdLWmRpdFk4UjVQWGZqZHBpR01RMzZXVGdNNG1uQjdWekI0eU5BNjBFdzFZMzU0RG5yeDAxRWRtWm42aVNFMzJ4QnlBa0k5TEc2NVlibkwzekY1TmVLLXBYRElKWi1xYWwxVDg3OTdoalhyQUpjOHRtVmdlX2RSTEdsWGRIZmc1MlNReVZDUFQwOHVBQUU1WEg4anVjMWQ5WWFPNlBhbmdQaDRUR21qUXoxTmVwYVRWSUJFZjU5ZW13UTdHOHpHSy15RVdZOE4zRHVpSkE?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "007-8",
            "t": "新西兰倡议：女性有权知晓乳房密度",
            "d": "活动人士和慈善机构呼吁政府支持，确保所有接受乳腺筛查的女性获知其乳房密度信息，以便评估乳腺癌风险和选择进一步检查。",
            "body": [
              "新西兰乳腺筛查活动人士发起倡议，称女性“有权知道”自己的乳房密度。高密度乳腺组织会降低X光筛查的敏感性，增加漏诊风险，但许多女性至今未被告知这一指标。慈善机构呼吁政界介入。",
              "乳房密度是乳腺癌风险因素之一，致密型乳房在X光片中呈白色，可能掩盖肿瘤。部分国家已立法或制定指南，要求筛查机构向受检者提供密度信息，但新西兰尚未形成统一强制规定，信息告知取决于不同地区做法。",
              "支持者认为，知情权是患者自主决策的基础，女性应根据自身风险决定是否接受补充超声或MRI。反对者担忧过度检查引发焦虑和资源浪费，但隐匿信息可能让高风险女性错过早期诊断。政策辩论仍在继续。"
            ],
            "why": "一项影响乳腺癌检出率的关键指标，却长期不告知受检女性，信息不对称令人意外。",
            "en": {
              "t": "New Zealand: Campaigners say women have the right to know their breast density",
              "d": "Campaigners and a charity are calling for political support to ensure women receiving breast screening are told their breast density, which affects cancer detection.",
              "body": [
                "Breast screening campaigners in New Zealand say women have the right to know their breast density. High-density breast tissue can reduce the sensitivity of X-ray screening and increase the risk of missed cancers, yet many women are not informed of this metric. A charity is urging political parties to take action.",
                "Breast density is a known risk factor for breast cancer, as dense tissue appears white on X-rays and can mask tumors. Some countries have laws or guidelines requiring screening services to provide density information, but New Zealand has no uniform requirement, and practice varies by region. Supporters argue that informed consent is fundamental, while opponents worry about over-testing and anxiety."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "The Press",
            "url": "https://news.google.com/rss/articles/CBMi0AFBVV95cUxNWHFuWWp6R2FGQkhldjNEZFotU05mZGp1R29qZ1hMa3JqZDZzTXhKblZPb1VJRGFPZlE2VjY0YWdZRUdJQ1lqb1Z1SFJhYlY1NXdoUHFWMGlJRzRWZ2dRUFZxeHc0ckdYbnVGX1g3dlpqbTI0ZUFvUWlOdEMtTmJHQWVVQ24tbDl1aExnX20zbS1BeDFndklwNXI5dWNpZFRUQ2xmVGlTemltdENwNzhRQXRoRWNaSWJFU1kxelVRcFNGS3pQbEVuSlpiZ2dkVFJ3?oc=5",
            "region": "大洋洲"
          },
          {
            "id": "007-9",
            "t": "巴西乳腺癌宣传月：议会提案保障女性患者权利",
            "d": "巴西圣路易斯市议会借“粉红十月”讨论乳腺癌患者权利提案，涉及治疗期间的工作保障、假发提供和心理支持等内容。",
            "body": [
              "巴西圣路易斯市议会在“粉红十月”乳腺癌宣传月期间，提出多项保障乳腺癌女性患者权利的提案。提案内容涉及治疗期间的工作保障、假发等医疗辅助用品提供以及心理支持服务。",
              "乳腺癌是巴西女性常见癌症，治疗过程漫长且昂贵，许多女性因化疗脱发、身体虚弱而遭受就业歧视或社会孤立。现行公共医疗虽提供部分治疗，但辅助支持如假发、义乳和心理咨询尚未纳入普遍权利。",
              "地方议会提案若通过，将在市级层面为患者建立更系统的支持网络。支持者认为，癌症治疗应被视为完整的社会权利而非单纯医疗问题。反对者可能担忧财政负担，但支持者强调预防性支持能减少长期社会成本。"
            ],
            "why": "提案聚焦治疗期间的具体需求如假发和心理支持，而非仅谈筛查，展现出对患者尊严的细致关注。",
            "en": {
              "t": "Brazil: Breast cancer month sees proposals to protect patients' rights",
              "d": "In Brazil's 'Pink October', São Luís city council discusses proposals to guarantee rights for women undergoing breast cancer treatment, including work protection and support aids.",
              "body": [
                "During 'Pink October' breast cancer awareness month, the São Luís city council in Brazil is discussing proposals to guarantee rights for women undergoing breast cancer treatment. The proposals include job protection during treatment, provision of wigs and other aids, and psychological support services.",
                "Breast cancer is common among Brazilian women, and treatment is long and costly. Many women face employment discrimination or social isolation due to chemotherapy hair loss and physical weakness. While the public health system covers some treatment, aids like wigs, prostheses and counseling are not yet universal rights. The local proposals aim to close that gap."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "Câmara Municipal de São Luís",
            "url": "https://news.google.com/rss/articles/CBMi9AFBVV95cUxOM1ZsdmFDazJIZjZxWVpnNnVjNmpQNlh6OXlkdE1JSVhjVzdxT1ZiTTkxUnRrc0NLREJvQ1F4S3c4RW5OZ1ZVOWxsVDhPcmM1ekVsUHZyZ1FZWWIxQmVwNDh0RFhVVXNVM3htVlJMdDFZSEpJSVY4M29TbXZseWlNSnJIelRpc3laZnpjaDl5Q3JWRnp4ZEtkd1BVSkxBd2NWaGQyUkNoV2NEUXFiZzFuVFlacXZyNFhRQkJudmhYT3Y4SjdpTl9NdjRZNnp5ajVHOXNHdmhuVFh6Q0VhSk1raF9JUllxQWRqVlZCMDRWYjI4WTJT?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "007-10",
            "t": "休斯顿纪念女权活动人士壁画再次遭破坏",
            "d": "美国休斯顿高地一幅纪念女性权利活动家的壁画再次遭到涂鸦破坏，当地警方已介入，活动人士谴责针对女性历史记忆的攻击。",
            "body": [
              "美国休斯顿高地一幅纪念女性权利活动家的壁画再次被人为破坏。这不是该壁画第一次遭涂鸦，此前已修复过。这次破坏发生在上次事件后不久，社区成员和艺术家表示失望与愤怒。",
              "该壁画描绘的是一位在当地推动女性权利的历史人物（名称未在报道中详细说明）。公共艺术常成为社会价值冲突的靶子，涉及女性、少数族裔或LGBTQ+主题的壁画尤其容易遭到蓄意损毁。",
              "壁画的反复被毁不只关乎财产损失，更反映部分人对女性公共记忆的敌意。支持者认为应加强保护并公开谴责，也有人主张通过教育消除偏见。公共空间中的女性形象能否被接纳，是性别平等的直观标尺。"
            ],
            "why": "同一幅壁画多次遭破坏，说明攻击并非偶发，而是有针对性的持续行为。",
            "en": {
              "t": "Houston mural honoring women's rights activist vandalized again",
              "d": "A mural honoring a women's rights activist in Houston Heights has been vandalized again, sparking condemnation and police investigation.",
              "body": [
                "A mural honoring a women's rights activist in Houston Heights, Texas, has been vandalized again. This is not the first time the mural has been defaced; it was previously repaired. Community members and artists expressed disappointment and anger.",
                "The mural depicts a local historical figure who advanced women's rights. Public art often becomes a target in social value conflicts, and murals featuring women, minorities or LGBTQ+ themes are especially vulnerable to deliberate damage. Repeated vandalism reflects hostility toward women's public memory, not just property crime."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Houston Chronicle",
            "url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxNeVE5X012cmgtTzlIaUxLbmprRTUzT2l5WXRHUXVZLW42UmxPa3dQQXVMamNwdHZmNFhWai1VX1lYMGNUSDB2WnN0UF9wOVppOTRvNVdrb1RfdWYyZkFlc1BsRTg2RWdvdWpRZHZqZllKOERRUWF5NjBzNE9wYnphWURBNE9xVV9melRua05qLVptVGl1VEhYY0tBUmFKam9QbE1RU0hUNkU5LUd2cE5qMzNB?oc=5",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "007-11",
            "t": "OIC重申支持阿富汗女孩接受教育",
            "d": "伊斯兰合作组织重申支持阿富汗女孩教育，呼吁确保女童平等接受各级教育，国际社会持续关注阿富汗性别隔离政策。",
            "body": [
              "伊斯兰合作组织（OIC）重申支持阿富汗女孩接受教育，这一表态在国际压力持续之际发出。阿富汗事实当局限制女性教育，女孩被禁止进入中学和大学，数百万女童学业中断。",
              "OIC作为伊斯兰国家间组织，其立场具有特殊意义。此前部分国家曾以文化或宗教理由容忍限制性政策，但越来越多成员承认教育与伊斯兰教义并不冲突。OIC内部对是否承认阿富汗当局存在分歧，表态力度仍待观察。",
              "阿富汗女孩教育问题是全球性别平等的标志性危机。OIC的表态若不能转化为具体外交杠杆，实际效果有限。如何在尊重主权与维护基本权利之间施压，是国际社会面临的持续难题。"
            ],
            "why": "一个伊斯兰国家间组织公开支持女孩教育，这本身就打破了“文化相对主义”的沉默。",
            "en": {
              "t": "OIC reaffirms support for girls' education in Afghanistan",
              "d": "The Organization of Islamic Cooperation has reaffirmed its support for girls' education in Afghanistan, where restrictions keep millions out of school.",
              "body": [
                "The Organization of Islamic Cooperation (OIC) has reaffirmed its support for girls' education in Afghanistan amid ongoing international pressure. Afghan authorities restrict female education, barring girls from secondary schools and universities, leaving millions out of school.",
                "As an intergovernmental body of Islamic states, the OIC's stance carries particular weight. While some members have previously tolerated restrictive policies citing culture or religion, a growing number now acknowledge that education does not conflict with Islamic teachings. The OIC's internal divisions over recognizing Afghan authorities may limit the impact of its statement."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "8AM Media",
            "url": "https://news.google.com/rss/articles/CBMihgFBVV95cUxNSEFHU3c5SktZYkJZeUIzTEo2OVA4SFdmWkdnUWE0Tm5xMndnOC0zMXk1bmkzMUdTZWJUX3pUSEg1bmdoc0V2UVFWUjgxS3JhOFo4ckt0WGlqTnVNSy1HczRYdzU1UlFIZDlsQndBTWlyWldaZnVGc0MtME5jNGd4YVFxbkV2QQ?oc=5",
            "region": "南亚"
          }
        ]
      }
    ]
  },
  {
    "id": "006",
    "date": "2026-10-16",
    "period": "2026.10.12 – 2026.10.18",
    "title": "全球女性议题周报：制度指标、职场与生育权利",
    "summary": "本期从韩国、日本、东南亚、中东、非洲、南亚与拉美选取九则报道，涉及性别平等指标、农业职场、委员会代表性、库尔德女性声音、生殖健康与生育选择、墨西哥结构性暴力预防，呈现女性权益在制度与日常中的推进与阻力。",
    "en": {
      "title": "Weekly Brief: Gender Equality in Local Governance, Workplaces, and Reproductive Autonomy",
      "summary": "This edition selects nine reports from East Asia, Southeast Asia, the Middle East, Africa, South Asia, and Latin America, covering gender equality indicators, farming careers, committee representation, Kurdish women's voice, reproductive health, and structural violence prevention."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "Ilham Ahmed",
      "name_en": "Ilham Ahmed",
      "role": "库尔德女性政治人物",
      "role_en": "Kurdish political figure",
      "region": "中东",
      "why": "她在采访中同时谈论政治一体化、女性角色与库尔德权利，指出稳定议程可能压缩女性已获得的公共空间。这种将性别与族群议题置于地缘政治中的表达，在主流报道中少见，值得关注。",
      "why_en": "She publicly linked political integration to weakened women's roles and Kurdish rights, highlighting how stability agendas can erode gains for marginalized groups.",
      "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNa29SN0ozSHNTN1FXZmtORW1maXRZcmFBQzF1bTRtdk4tVlNJelJORU5SeVNsZDlpMVJHcU41X0tRdThMZWNseS16RVp2b1g0SkNib0VrTmN0aEx0UktUTmIwZDgwOVE3aXF2M1lZVDhvVE12U1l2ajR4TkJqOXBrdmVOZUR4YnowcERObERXdDRiVVloeHNjUTd5QXpWRW5KbkpzY05OMHlBQzhVM0E?oc=5",
      "img": ""
    },
    "picks": {
      "film": "出走的决心",
      "book": "第二性",
      "art": "路易丝·布尔乔亚"
    },
    "sections": [
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "006-1",
            "t": "韩国全南女性家族财团办论坛，推议会与市民共建性别平等",
            "d": "全南女性家族财团举办论坛，讨论在地方行政整合中如何使议会与市民共同参与性别平等议题，推动地方性别主流化。",
            "body": [
              "全南女性家族财团近期举办一场公开论坛，主题为“议会与市民共同打造性别平等全南光州广域特别市”。该论坛把地方议会、市民团体和关注性别议题的人士聚在一起，讨论如何将性别平等原则带入地方行政整合的决策与执行中。",
              "全南与光州正在推进行政整合，性别平等是其中的一项重要议程。女性家族财团作为地方公共机构，试图通过论坛收集现场意见，避免整合方案只讨论行政区划和财政，而忽略女性在公共服务、就业和照护中的实际需求。",
              "地方行政整合往往优先考虑效率与经济发展，性别议题容易被边缘化。此次论坛让性别平等成为可见的讨论对象，也提醒决策者：整合不只是合并机构，更应重新分配资源，使女性在不同层级的治理中真实参与。"
            ],
            "why": "地方行政整合议题中专门讨论性别平等并不多见，且同时邀请议会与市民参与，形式直接。",
            "en": {
              "t": "Jeonnam Women & Family Foundation Holds Forum on Gender Equality in City Integration",
              "d": "A South Korean women's foundation organized a forum to involve local councils and citizens in gender equality issues during administrative integration.",
              "body": [
                "Jeonnam Women & Family Foundation recently held a public forum titled 'Building a Gender-Equal Jeonnam-Gwangju Integrated City with Councils and Citizens.' The event brought together local council members, civic groups, and residents to discuss how gender equality can be embedded in the administrative merger.",
                "Administrative integration often prioritizes efficiency and economic development, leaving gender issues on the margins. By creating a space for dialogue, the forum makes gender equality visible and urges policymakers to allocate resources so that women can genuinely participate in local governance."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "여수넷통뉴스",
            "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5nSWZlUU5mWVZiblNUc0QyZHB5ZmxHeDFnWXJTQ3NHMVR3Z3l2WFdVZ0p5RTNXaVlPZWlHVnJkMlRUcWlSLWZvVGttNXMwNXRmSjVtUEJpa1Q2QzRNWmVSanBzdzByaDVzWXc?oc=5",
            "region": "东亚"
          },
          {
            "id": "006-2",
            "t": "印尼政治人物批评性别平等指标只聚焦高层职位",
            "d": "印度尼西亚有声音指出，现有性别平等指标过度关注高层领导岗位，忽视基层女性在教育、健康和非正规就业中的处境。",
            "body": [
              "印度尼西亚政治人物 Heri Pudyatmoko 公开表示，当前使用的性别平等指标过于聚焦高层职位，难以反映普通女性的真实状况。他认为，仅以领导层女性比例衡量进展存在明显局限。",
              "许多性别平等评估确实把女性在议会、企业高管等岗位的比例作为核心标准，这容易导致公共资源和政策注意力集中在少数精英女性身上，而教育机会、健康服务、非正规就业和基层参与等更广泛领域被忽视。",
              "批评者认为，性别平等不应被简化为高层数字。重新设计指标，将基层女性的就业、安全和决策参与纳入衡量，有助于让政策惠及更多女性，避免性别议程变成精英化改革。"
            ],
            "why": "性别平等评估常被高层女性比例绑架，基层女性的真实处境反而被指标遮蔽。",
            "en": {
              "t": "Indonesian Voice Criticizes Gender Equality Indicators Focused on Top Positions",
              "d": "An Indonesian political figure says gender equality indicators that focus only on leadership posts miss the reality of ordinary women.",
              "body": [
                "Indonesian political figure Heri Pudyatmoko publicly criticized gender equality indicators that overemphasize high-level positions. He argues that measuring progress mainly by the number of women in leadership ignores wider inequalities.",
                "Such indicator design can concentrate resources on a small elite while leaving education, health, informal work, and grassroots participation underfunded. The criticism calls for measurements that reflect the daily situations of most women."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Indoraya News",
            "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOc2tNbDdvekNWVzExeE1WdnR1ODI3cjVNWkI1ck1BakpUZzRMZ2p2VlJ4R2dZZjJaQUE3S3hibVRNUHJjTUhuQjNWcVJETTZJQnRHVmsxZnNZRDhNVnlqWHBpUHc3b0pub1RJVHluREhIUS1TcndHdHBEMFo3MzhLS09PTEV5TEdwbE1nc0FlUTd4aHJzQlhTNTB0cFR0X0pGYzRjV29HMUFoSDg3ZUE?oc=5",
            "region": "东南亚"
          },
          {
            "id": "006-3",
            "t": "越南美福社接受性别平等法实施监督",
            "d": "越南 My Phuoc 公社成为性别平等法实施监督对象，相关方面检查基层执行情况，评估法律落地成效与障碍。",
            "body": [
              "越南 My Phuoc 公社近期被纳入性别平等法实施监督范围，相关方面对该基层单位的法律执行情况进行检查。监督内容涉及性别平等政策宣传、地方制度安排以及妇女参与公共事务的具体情况。",
              "越南早已制定性别平等法，但在基层落实中仍面临传统观念、资源不足和问责机制薄弱等障碍。许多乡级单位缺乏专门人员和经费，法律要求容易停留在文件层面，妇女的实际处境改善有限。",
              "对基层单位开展监督，说明法律不能只停留在纸面，而需要通过常态化评估和问责来推动执行。此次行动如果能够形成可复制的方法，将为其他地区落实性别平等法提供参考。"
            ],
            "why": "法律条文在乡级单位是否真正生效，往往缺少公开监督，这次行动让基层执行进入视野。",
            "en": {
              "t": "Vietnam Monitors Gender Equality Law Implementation in a Commune",
              "d": "A Vietnamese commune came under supervision to check how the gender equality law is being implemented at the grassroots.",
              "body": [
                "My Phuoc commune in Vietnam was recently subject to supervision over its implementation of the gender equality law. The review covered policy dissemination, institutional arrangements, and women's participation in public affairs.",
                "Laws often face weak enforcement at the local level due to traditional attitudes and limited resources. Grassroots supervision is a key step in turning national gender equality legislation into real changes in daily life."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Vietnam.vn",
            "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQZUtHUU5TaTVIdGlYaXRwVU1QbHlCaFpuSG9vM2lBZmJpZVctV0JHMGR4QVBKZFFsOFVFWl9oMDVqMFdFUVFQZmRRMnhYZ3pmZnhtRHpBdEc2Szdkd0gwUG1yNW5NV0dEQ1d2aHFGNUFheGJUT21kMjdFZkRTX2RyaDVSVHBXdWNpNFRFXzZMQXAxQkdpSGlhRGFHUzQ?oc=5",
            "region": "东南亚"
          },
          {
            "id": "006-4",
            "t": "女性权利联合会批评委员会主席女性代表性不足",
            "d": "一家女性权利联合会批评议会委员会主席职位中女性比例过低，认为决策层的性别失衡限制了女性议题进入核心议程。",
            "body": [
              "一家女性权利联合会公开批评，称议会委员会主席职位中女性代表性明显不足。该联合会认为，委员会主席掌握议程设置权，性别失衡意味着女性的立法关切难以被优先处理。",
              "在部分中东和北非国家，女性在议会中的总体比例虽有所提升，但领导职位仍由男性主导。女性议员往往被分配到社会、教育等被认为“适合女性”的委员会，难以进入财政、安全等核心委员会。",
              "代表性不足不仅是人数问题，更关系到政治权力的实际分配。该批评试图推动制度改变，让更多女性进入决策层，从而改变立法方向与资源分配，使性别平等不只停留在选举口号。"
            ],
            "why": "公众常关注女性议员数量，却忽略委员会主席这类真正掌握议程权力的职位。",
            "en": {
              "t": "Women's Rights Federation Criticizes Low Female Representation in Committee Chairs",
              "d": "A women's rights federation says too few women hold committee chair positions, weakening women's influence over legislative agendas.",
              "body": [
                "A women's rights federation publicly criticized the low proportion of women chairing parliamentary committees. Committee chairs control agenda-setting, so the imbalance reduces the likelihood that women's concerns will be prioritized.",
                "In some Middle Eastern and North African countries, women's overall parliamentary presence has grown, but leadership remains male-dominated. The criticism highlights that access to top committee roles matters as much as the number of seats won."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "جورنال 24",
            "url": "https://news.google.com/rss/articles/CBMi0AJBVV95cUxNZ3BjMkpPNm1GeWpYbDViaW9ZOEx2Yk9SdnNDOGxlRWFQOXZOQnNOUmRMczdyMVpYTHJWRm9jSFZKeTRRT0hneHJPcDNyZkJpNGhCeHFtUEZLU2k3ZDRJMlNpNFRVRGY2WGUtWHg4QWdwVzBJQlB4aDZ4ckY1dFpUZDZWS3F0ME5nY2EtNFJYdFMtZ1ZQTUN0ZXptMjRHUWwzbzA1Ni01WEw0RlU4MzA3N1VoZnFFVnFiWVBHZjJsTUdTSUN0b3VianVaeElyRk1mSEJ0Y1hqeXB4dC1hT2dDWWpBMVlRSDhyNmlvdmk0bE44cFREaXBGajR5TTR0cHpTQVNPbnFoT2FLS0l2OVpacFlGQkllU3R6b2NaZTBDLXE0WXFWMzV3VFhuUmxMX0tNcTFUSnFHTjZpdmdWZlRuVTNZSVJLcENGVHZER0psbi0?oc=5",
            "region": "中东"
          },
          {
            "id": "006-5",
            "t": "Carolina Viggiano要求资源应对女性暴力结构性根源",
            "d": "墨西哥政治人物 Carolina Viggiano 呼吁拨出资源，从结构性原因入手预防和减少针对女性的暴力，而非仅依赖事后惩处。",
            "body": [
              "墨西哥政治人物 Carolina Viggiano 公开呼吁，应分配更充足的资源来应对针对女性暴力的结构性原因。她指出，仅靠事后救援、起诉和惩罚无法从根本上减少暴力，必须投资于预防。",
              "墨西哥长期面临严重的女性被杀与失踪问题，暴力根植于性别不平等、贫困、司法有罪不罚和有组织犯罪交织的环境。若干预措施只停留在案件发生后的应急响应，难以改变高发趋势。",
              "将资源导向结构性预防，意味着要改变教育、就业、司法和社会保障中的性别歧视。这比单一严惩更能触及问题根源，也为基层女性建立更可靠的安全网。"
            ],
            "why": "她明确区分了应急反应与结构性预防，指出只处理案件后果无法减少暴力。",
            "en": {
              "t": "Carolina Viggiano Demands Resources for Structural Causes of Violence Against Women",
              "d": "Mexican political figure Carolina Viggiano called for resources to address the structural causes of violence against women, not just its aftermath.",
              "body": [
                "Mexican political figure Carolina Viggiano publicly urged the allocation of more resources to tackle the structural causes of violence against women. She said emergency responses, prosecution, and punishment are not enough on their own.",
                "Mexico has long faced high rates of femicide and disappearances, rooted in inequality, poverty, impunity, and organized crime. Directing resources to prevention—through education, employment, justice, and social protection—aims to build a safer environment for women."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "senado.gob",
            "url": "https://news.google.com/rss/articles/CBMihAJBVV95cUxOLW5Bbk14WGZRbE9aZGhiVGIzWDJhbjUwX3RDMVNvYkNpRGRjTmlpZ19FM1VYSFY1el9pMmVheDk5YVBNUEFPSFJId3QzYVcxeDBPaExZamRfUGs2NXQwTnNFWnl6RzZYZ1dLOGFZcTdmRGlpOWVfd0Z6XzN5RlJnNjdMMDJMeFN0RU0yVmtzYVJ2VE9NcDlPaUlkRGJiMmdaNEdxSVhjQmxwSXEtZFYzNDY5Vm82RFlXcWY4aFZhVjIzdWFURnlqN0RWaXN0ZHFzMXlncGYzcFFHdUQzYjU2ZXpxVW9GU3VMWkhQRjR2REl3ZGFKeVE2VnJSeDhKWEtxWlNubg?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "006-6",
            "t": "日本举办农业女性研讨会，讨论性别平等与女性活跃",
            "d": "日本举行以“思考农业女性活跃、迈向性别平等”为主题的研讨会，关注农村女性在农业经营中的角色与发展障碍。",
            "body": [
              "日本近期举行以“思考农业女性活跃、迈向性别平等”为主题的研讨会。与会者围绕农业经营、地方经济与女性参与展开讨论，试图找出让女性在农村和农业领域获得更多主导权的路径。",
              "日本农业人口持续减少，女性在农业劳动力中占有相当比例，但往往被当作辅助劳动力，很少拥有土地、资金和经营决策权。性别平等政策在地方农业部门落实有限，农村女性的职业发展缺少制度支持。",
              "农业女性的发展不仅关系个体收入，也影响地方经济和食品安全。研讨会将性别视角带入农业政策讨论，意在改变长期忽视女性贡献的结构，推动农村社会重新认识女性的生产与经营角色。"
            ],
            "why": "农业常被视为男性主导行业，专门为农业女性举办的性别平等研讨会并不多见。",
            "en": {
              "t": "Japan Symposium Focuses on Rural Women and Gender Equality in Farming",
              "d": "A symposium in Japan examined how to boost rural women's participation and promote gender equality in agriculture.",
              "body": [
                "Japan recently held a symposium on women's advancement in agriculture under the theme of moving toward gender equality. Participants discussed land access, business leadership, and the structural barriers rural women face.",
                "Rural policies and gender policies are often separate, leaving women in farming without sufficient institutional support. The event aimed to bring a gender perspective into agricultural policy and make women's contributions to rural economies more visible."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "琉球新報デジタル",
            "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFBEUGZobkp3QmZnT0NHWVY0MkRPdGsxOVZ1OGxpcFZSR0lPWXpsOXM4ZnN6WVNzWFJteVk2dkZoMk5hRFRBZWRGekN6M1AtV21ld0lWVVJNZWk3YzFE?oc=5",
            "region": "东亚"
          }
        ]
      },
      {
        "cat": "生育权利",
        "en_cat": "Reproductive Rights",
        "items": [
          {
            "id": "006-7",
            "t": "尼日利亚NGO呼吁各方支持女性生殖健康权利",
            "d": "尼日利亚一家非政府组织寻求利益相关方支持，以推进女性生殖健康权利，强调生殖健康服务应被视为基本权利而非特权。",
            "body": [
              "尼日利亚一家非政府组织公开寻求利益相关方支持，以推进女性生殖健康权利。该组织强调，获得避孕、安全孕产和生殖保健服务应当是女性的基本权利，不应因经济或地域差异而受阻。",
              "在许多非洲国家，女性获得生殖健康服务仍面临障碍，包括设施不足、费用高昂以及宗教和文化观念的限制。非政府组织往往通过社区教育、政策倡导和服务提供来弥补公共体系的缺口，但资源长期有限。",
              "将生殖健康明确定位为权利问题，有助于推动政府承担责任，并改变社会对女性身体的传统评判。没有身体自主，女性在教育和就业等领域的平等就难以实现。"
            ],
            "why": "生殖健康权利常被简化成医疗问题，但该组织直接把它作为政治与社会议题提出。",
            "en": {
              "t": "Nigerian NGO Seeks Support for Women's Reproductive Health Rights",
              "d": "A Nigerian non-governmental organization called on stakeholders to support women's reproductive health rights as basic rights.",
              "body": [
                "A Nigerian NGO publicly sought stakeholder support to advance women's reproductive health rights. It emphasized that access to contraception, safe motherhood, and reproductive care should be treated as a basic right, not a privilege.",
                "Many women in Africa still face barriers such as inadequate facilities, high costs, and cultural restrictions. Positioning reproductive health as a rights issue helps push governments to take responsibility and changes how society views women's bodies."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "News Agency of Nigeria",
            "url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxQcGtKaFJYc2hPQXVKNHdid0c2a1o0eGlsaFlYRjI5R2dUYjZOX1RMT0tiMXdGLUNYSkZmcm5LbDhXbl9oWF81WHdReUt0WUstTHRtdHBEZG5XbTVNWVRFRFZZRGM5LU5YMUM0V2ptQnZBY3RyMzlXU3VFWlZ2YTBWS2hEUTFUZjAyaE0wa2xRR08yQQ?oc=5",
            "region": "非洲"
          },
          {
            "id": "006-8",
            "t": "印度媒体：生育与否应是女性自己的选择",
            "d": "印度媒体刊登评论，主张是否生育、何时生育应由女性自主决定，不应受家庭或社会强迫，强调身体自主权。",
            "body": [
              "印度《时报》近日刊登评论，主张生育决定权应属于女性本人。文章认为，女性对于是否生育、生育几个孩子拥有最终选择权，家庭和社会不应以传统期待施加压力。",
              "在印度，围绕婚姻和生育的社会压力仍相当普遍。许多女性在结婚后很快面临来自亲属的生育期待，家庭计划的实际决策往往落在丈夫或长辈手中，女性自身的意愿被忽视。",
              "将生育定义为个人选择而非家庭义务，是对传统性别角色的直接挑战。这需要法律保障，也需要社会文化改变对女性身体的认知，否则选择权仍难以真正实现。"
            ],
            "why": "主流媒体直接以“女人的选择”为标题，在生育议题上表意明确，打破常见的中性化表达。",
            "en": {
              "t": "Indian Media: Having Children Should Be a Woman's Own Choice",
              "d": "An Indian newspaper commentary argues that decisions about childbearing should belong to women, free from family or social coercion.",
              "body": [
                "The Times of India published a commentary asserting that women should have the final say over whether and when to have children. It argues that family expectations should not override a woman's bodily autonomy.",
                "It acknowledges that social pressure around marriage and childbirth remains strong in India, with many women facing demands from relatives soon after marriage. Framing childbearing as an individual choice challenges traditional gender roles and calls for legal and cultural change."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "The Times of India",
            "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxQSll4MzFlM0hsejNFNXNIUXl4S2RPUHpaQnRNdGVCRWNvVWpGSDQtT0ZUWUZSempOOEx0cnZzOGdVcElZUkE0YjhHcUhaS0NzakhwdEF5Z1RtRUhLSUk2RUJnOUlTNlBuNU4wVGc0aHRtVFMxYjc3Z2VyaEF2SlUycDBkSW03TXRwNTg5VVJlTkpOY2pEMmFPWnVzRjRRUjhZdGZ0Nlo5QUptUdIBrwFBVV95cUxPSmNnSFY1a3Fhc05oMjJ6U3lBWVBvZk5udVlfTW9YUDE0Z2ZvZzlISEV6cHRENng0ZVZXRXBGOWVzNlo4SG5pWHZFUnZXek5oWjAyMHlYblVXSkpuZjdvYUFpbjRVLWFpMzVkZ3lDbThUVkVzXzBKaGlNd2xZOGRSR3BHOGo2dzU0UXV2Q1FiZzJ2Y0VOeFp6cldnSUVvTDZFREtpZkZaUnlxVkY5Wk5r?oc=5",
            "region": "南亚"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "006-9",
            "t": "Ilham Ahmed：一体化增强稳定但削弱女性与库尔德权利",
            "d": "库尔德女性政治人物 Ilham Ahmed 认为，地区一体化虽可能带来稳定，却会削弱女性已取得的公共角色与库尔德权利。",
            "body": [
              "Ilham Ahmed 在一次采访中表示，地区一体化进程虽然有助于加强稳定，但也对女性已经取得的公共角色以及库尔德权利构成压力。她提醒，稳定不应以牺牲多元权利为代价。",
              "在叙利亚东北部等地，女性曾在地方治理与自治中占据相对突出的位置，参与决策和安全事务。政治整合要求统一法律与行政框架，可能改变这些既有安排，使女性代表权和族群自治空间缩小。",
              "她的观点揭示了稳定与权利之间的张力：在追求政治统一的过程中，少数群体和女性的既得权利容易被当作次要问题。这种提醒对任何处于转型中的地区都有参考价值。"
            ],
            "why": "她同时谈论一体化、女性角色与族群权利，将性别视角嵌入地缘政治讨论，较少见于主流报道。",
            "en": {
              "t": "Ilham Ahmed: Integration Brings Stability but Weakens Women's Roles and Kurdish Rights",
              "d": "Kurdish political figure Ilham Ahmed said regional integration may improve stability but risks eroding women's public roles and Kurdish rights.",
              "body": [
                "In an interview, Ilham Ahmed argued that integration processes can strengthen stability but also put pressure on the public roles women have achieved and on Kurdish rights. She warned that stability should not come at the expense of plural rights.",
                "In parts of northeast Syria, women have held relatively prominent positions in local governance and security. Political integration may unify legal and administrative frameworks and thus alter those arrangements, shrinking women's representation and minority autonomy."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "ANHA",
            "url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNa29SN0ozSHNTN1FXZmtORW1maXRZcmFBQzF1bTRtdk4tVlNJelJORU5SeVNsZDlpMVJHcU41X0tRdThMZWNseS16RVp2b1g0SkNib0VrTmN0aEx0UktUTmIwZDgwOVE3aXF2M1lZVDhvVE12U1l2ajR4TkJqOXBrdmVOZUR4YnowcERObERXdDRiVVloeHNjUTd5QXpWRW5KbkpzY05OMHlBQzhVM0E?oc=5",
            "region": "中东"
          }
        ]
      }
    ]
  },
  {
    "id": "005",
    "date": "2026-10-09",
    "period": "2026.10.05 – 2026.10.11",
    "title": "女性权利的多重前线：从校园到警队，从法庭到球场",
    "summary": "本期聚焦全球女性议题：东京大学首位女校长、英国警员家暴停职、新西兰医院安全疏忽、埃及寡妇赡养权，以及体育欠薪与气候倡导；呈现权利保护在制度、医疗、家庭和公共空间中的复杂博弈。",
    "en": {
      "title": "Women's Rights on Multiple Frontlines: From Campus to Police Force, Courtroom to Pitch",
      "summary": "This edition covers women's issues worldwide: first female president of the University of Tokyo, UK police suspensions over abuse, hospital safety failure in New Zealand, widows' alimony rights in Egypt, plus sports wage gaps and climate advocacy."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "Viridiana Regino",
      "name_en": "Viridiana Regino",
      "role": "原住民女性权利推动者",
      "role_en": "Indigenous women's rights advocate",
      "region": "拉美",
      "why": "她因在墨西哥普埃布拉州推动土著女性权利工作获国家奖，具体参与社区法律赋权、组织支持和能力建设，让边缘社区女性获得更多话语权。",
      "why_en": "She received Mexico's National Prize for Promoting Indigenous Women's Rights for her work in Puebla, focusing on legal empowerment and community organizing.",
      "url": "https://news.google.com/rss/articles/CBMi3AFBVV95cUxOdjZ5dGJaY3JmSDZ1a2M0VGJhbGNCQmJiMnhWdEl4WjV4cXZwSHdLVml1bUdvTmlXVVk4ZDhmakJNR1ExSXFNdEl0S1lubVJ1Tmxnc085ZXZRaEYxUlQ0TDVmOTY3d0NnU3ZvUWRkYU5jWjcwR1oyZUFsRGJ2VjlHQkZrUm9Wa1VXWmtqdG5JY2pFeWxQSnBHYUI5NlFmMUJLQ3EtcGxHazZZeWNLNFpKS0k2Q3B2eHJ3OTYtWnFrbU14S3VJM09HeGZGcjB6ZGtCWlROc0dXYmtJaGt6?oc=5",
      "img": ""
    },
    "picks": {
      "film": "热辣滚烫",
      "book": "知晓我姓名",
      "art": "玛丽娜·阿布拉莫维奇"
    },
    "sections": [
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "005-1",
            "t": "联合国呼吁塔利班停止因着装规范逮捕阿富汗女性",
            "d": "联合国敦促阿富汗塔利班当局停止以着装违规为由逮捕女性，指出此类行动进一步限制女性公共空间与基本自由。",
            "body": [
              "联合国发声，要求阿富汗塔利班当局立即停止因所谓着装规范违规逮捕女性。近期有报道称，多名女性因被指穿着不符合规定而被拘押。",
              "塔利班重新掌权后，逐步恢复对女性着装的强制性规定，并限制其教育、就业和出行。国际社会多次谴责，但塔利班以国内法和宗教传统为由拒绝改变。",
              "以着装为名实施逮捕，将性别压迫日常化，严重侵犯女性基本权利。联合国呼吁国际社会持续施压，为阿富汗女性争取公共空间和尊严。"
            ],
            "why": "仅仅因为穿着不合规定就遭逮捕，性别控制变得无比具体。",
            "en": {
              "t": "UN Calls on Taliban to Halt Arrests of Afghan Women for Dress Code Violations",
              "d": "The United Nations urges Afghan Taliban authorities to stop arresting women for alleged dress code offences, warning of further erosion of women's freedoms.",
              "body": [
                "The UN has called for an end to arrests of women in Afghanistan over dress code violations. Reports indicate women have been detained for clothing deemed non-compliant.",
                "Since returning to power, the Taliban has tightened restrictions on women's dress, education, and movement. The arrests are seen as part of broader efforts to push women out of public life."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "UN News",
            "url": "https://news.google.com/rss/articles/CBMiV0FVX3lxTFBJM1FSM2RHRDMtR000YWdST2VGZUZWbW1xNVFTQWZ1bVl2SmZaRExxcDNUZHlYTHh5WXl5NWpMTE11cm1adXlLQnNaU0Q3YzVLdWFkQlhZRQ?oc=5",
            "region": "南亚"
          }
        ]
      },
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "005-2",
            "t": "英国大型警队45名在职警员因涉家暴女性被停职",
            "d": "一支英国主要警察部门对45名在职警员作出停职处理，他们涉嫌对妇女和女童实施暴力，引发对执法机构内部文化的审视。",
            "body": [
              "英国一支大型警察部门宣布，45名在职警员因涉嫌对妇女和女童实施暴力被停职。此次大规模停职涉及多项指控，包括家庭暴力和性侵。",
              "此前英国警方已因多起警员施暴案受到批评，内部投诉处理不透明。数据显示，执法机构中针对女性的暴力并非孤立事件，而是与职场文化和权力滥用相关。",
              "警员本应是保护者，却成为施害者，严重损害公众信任。事件促使公众要求独立监督、严格筛查和更有效的内部追责机制，以保障女性安全。"
            ],
            "why": "45名警员同时停职，法律守护者集体涉案，极具冲击。",
            "en": {
              "t": "45 Serving UK Police Officers Suspended over Violence Against Women",
              "d": "A major British police force has suspended 45 serving officers over allegations of violence against women and girls, triggering new scrutiny of police culture.",
              "body": [
                "A UK police force has suspended 45 serving officers over alleged violence against women and girls, including domestic abuse and sexual assault.",
                "The case renews concerns about impunity and internal handling of complaints. Public trust in police protection is undermined when officers themselves are accused of abuse."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "The Independent",
            "url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxNWlpLeDM4NFNoLWFjZWl2dVd2amlUbmRLTThFZ2xMWmtnY2dBanBsM2doSmkwaGluVERrWUhyN0EtcmlXenU0OFQ5YTAyQURZeVZDUE82MWNvR2x0OVpqdThyZmkzVnlLVndlYWQ2aUhTSElHa3Frd09WZUtjU2wxQ1ZFWE5RQXprbEh3Q3d2UGRPdlVRS183LVRuaFdRZnVTbVJGQUtJVmU2X3V5NF8yY2FMbjBsRDVI?oc=5",
            "region": "欧洲"
          },
          {
            "id": "005-3",
            "t": "巴切莱特警告：女性权利倒退是发展主要风险",
            "d": "智利前总统巴切莱特在拉加经委会会议上表示，女性权利倒退是该地区发展面临的主要风险之一，呼吁将性别平等纳入核心议程。",
            "body": [
              "智利前总统米歇尔·巴切莱特在拉丁美洲和加勒比经济委员会（CEPAL）会议上警告，女性权利出现倒退，是地区发展面临的主要风险之一。",
              "近年来拉美多国出现保守政策回潮，女性在生殖权利、政治参与和人身安全方面的保障受到侵蚀。巴切莱特长期推动性别平等，曾任联合国人权事务高级专员。",
              "将女性权利与发展指标联系起来，指出退潮不仅关乎公平，也影响经济增长和社会稳定。她的发言意在促使各国政府重新评估政策优先次序。"
            ],
            "why": "前国家元首在区域重要平台把女性权利与发展风险直接挂钩，罕见而有力。",
            "en": {
              "t": "Bachelet Warns: Backsliding on Women's Rights Is a Major Development Risk",
              "d": "Former Chilean president Michelle Bachelet told CEPAL that regressions in women's rights are a key risk to development in Latin America and the Caribbean.",
              "body": [
                "At a CEPAL meeting, former Chilean president Michelle Bachelet said the erosion of women's rights poses one of the main risks to regional development.",
                "Recent policy shifts in several Latin American countries have restricted reproductive rights and political participation. Bachelet urged governments to place gender equality at the center of their agendas."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "CNN Chile",
            "url": "https://news.google.com/rss/articles/CBMi7gFBVV95cUxPUjBsYWlYZ3NKeWgycGo3ZU1zUXNrT0Z0LVhmWHBUZ0VKSWk0NV9qQm9VZTc4WDI1RTE0MV9JM3hVeFRKNm5EYTliNFFpNHRRLWJvSTRzdjBQdzAyM0szUm1MaE9SV0M1WVBBbG84LXkyZm9jZ1YwVnptQzBMVTEzQkVoaUJjWXY0VVNnT21qbzlXbXBfM3BkZGQwbjNvQzhlX1J2NGNfRnI1X3lWT3F1YW5pZkl4Unh6b29kWWtpU0QxdzZDNERIaUY2SjUwbXZCOVlVeHdTcXhjaE1TQW96TGt2Q2Fya2ZZNHJMbmVB?oc=5",
            "region": "拉美"
          },
          {
            "id": "005-4",
            "t": "埃及女性工会要求总理把妇女权利列为政府优先",
            "d": "埃及女性工会向总理公开呼吁，要求将妇女权利纳入政府优先事项，以解决女性在就业、法律保护等方面面临的长期差距。",
            "body": [
              "埃及女性工会要求总理曼苏里将妇女权利作为政府优先事项。工会发表声明，呼吁采取具体措施改善女性处境。",
              "埃及女性在就业、财产权和人身安全等方面存在法律与社会障碍，女性组织长期争取政策倾斜。当前经济困境加剧了女性在劳动力市场中的脆弱性。",
              "直接向政府首脑提出诉求，显示女性团体从街头抗议转向制度内的政策倡导。能否成为优先议题，取决于政府是否愿意分配资源和政治意愿。"
            ],
            "why": "女性工会跳过部门层级，直接向总理提出妇女权利诉求。",
            "en": {
              "t": "Egyptian Women's Union Urges PM to Make Women's Rights a Government Priority",
              "d": "The Egyptian Women's Union has publicly called on the prime minister to place women's rights at the top of the government agenda.",
              "body": [
                "The Egyptian Women's Union issued a statement urging the prime minister to make women's rights a government priority, citing gaps in employment and legal protection.",
                "The move reflects a shift toward institutional advocacy rather than street protest. Whether the demand translates into policy depends on political will and resource allocation."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "24saa.com",
            "url": "https://news.google.com/rss/articles/CBMivAJBVV95cUxQZ3V2UElnbGhydWRCdEUxd2lCQk5ndE1JWnlHVDM3UUE0TVg1cHVmQ19qMG1kOFlRS2V5Tm9GanZsVW9DQnk5a1BVbVU1Y2djY2MwVHJIVkdvQy12NWM0MnRtTktiVXVvZDh1Q2FGVGV1Y2tEWHZFNG83a1UxbTh2dTdySGdGaFAzN3ZMNHRWOXB5OUU4Y3Bnb2J5RmlySUp6bFNqbGxULTZlYUlXRXkxMVVMbTdjM0pETTlQVXZEbVFwUXU0VG55bGJmc1V4bEYzNmdLMWoxTVRFbkItdllEcGNGa2FuU083R3kwajdNcVJxTHo3cEh2UVZkbjNKRFdMZGpxY3Y0alNTaUc0M2RoZ0FGUG5XdzhzMk9wbDBvTVpRcGVtM1JWeTVySjdadlhsdHpJUGJzVXRqZHhf?oc=5",
            "region": "中东"
          },
          {
            "id": "005-5",
            "t": "埃及律师：寡妇有权向亡夫父兄追讨赡养费",
            "d": "阿拉伯律师协会妇女委员会成员表示，寡妇可对已故丈夫的父亲和兄弟提起赡养诉讼，为丧偶女性获得经济支持提供法律依据。",
            "body": [
              "阿拉伯律师协会妇女委员会一名成员表示，根据相关法律解释，寡妇有权对已故丈夫的父亲和兄弟提起赡养费诉讼。该观点旨在澄清女性在丈夫去世后的经济权利。",
              "在埃及等国的家庭法中，夫家亲属有时对丧偶女性负有照顾义务，但实践中常被忽视或推诿。许多寡妇在失去主要经济来源后陷入贫困。",
              "这一法律解释为寡妇提供了新的救济途径，也挑战了传统上女性依附夫家、无权主动求偿的规范。但实际执行中能否落实，仍取决于司法实践和社会压力。"
            ],
            "why": "赡养义务被扩展到夫家亲属，突破了以往只向丈夫本人求偿的局限。",
            "en": {
              "t": "Egyptian Lawyer Says Widows Can Sue Deceased Husband's Father and Brother for Alimony",
              "d": "A member of the Arab Lawyers Union's women's committee says widows have the right to file alimony claims against a deceased husband's father and brother.",
              "body": [
                "A legal expert stated that widows in Egypt may seek alimony from their deceased husband's father and brother, clarifying an often-overlooked obligation.",
                "Such claims could provide economic security for widows who lose their main source of income. Enforcement, however, will depend on courts and social attitudes."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "المصري اليوم",
            "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE9sVGxvWGRJcnAxSDVxdGtlV0g3cjNxbUlEaTFlZzd4VGlkVEV2RHNJbW8yZktBUHhhSXVUaWQ4MVRtMHlWUFk1VnFtRG8yZXpOY1p1SHBSRWJKTzVPVXBZ?oc=5",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "005-6",
            "t": "新西兰医院无视女性安全警告，让患者与危险友人独处",
            "d": "一名女性曾告知医院工作人员她对朋友感到不安全，院方仍安排两人独处，事件暴露医疗系统对亲密关系暴力风险响应不足。",
            "body": [
              "新西兰一名女性在医院看病时，明确告诉工作人员她对陪同朋友感到不安全，但院方依然让她与对方单独相处。该事件经媒体曝光后引发关注。",
              "医疗场所往往缺乏对亲密关系暴力的系统筛查，医护人员很少接受识别和响应风险的培训。女性在就医时若处于被控制关系中，医院可能成为危险环境。",
              "这一案例表明，女性主动发出求助信号，专业机构却未重视。医疗系统需要建立安全评估和转介机制，确保寻求健康服务不附带伤害风险。"
            ],
            "why": "女性已经开口说害怕，仍被安排和对方独处，风险被轻率处理。",
            "en": {
              "t": "NZ Hospital Left Patient Alone with Friend She Deemed Unsafe, Despite Warning",
              "d": "A woman told hospital staff she felt unsafe with a friend, but they left her alone with him, highlighting gaps in healthcare responses to violence risk.",
              "body": [
                "A woman in New Zealand warned hospital staff that she felt unsafe with a friend, but they still left her alone with him. The incident was reported by media.",
                "Healthcare settings often lack systematic screening for intimate partner violence, leaving vulnerable patients exposed. The case calls for better staff training and safety protocols."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "NZ Herald",
            "url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxNeHhIMFYxZk90WHA5X2pjbjNxVWxta29zWnNIUHhIY3FSQ0s2aWk1V0l0V3MxeGVPbDhZZU5yYV9jVUY4R2JzSUc4WFNMLUUya0VyRUJkWElmWlRjSzVNMnZuOVBJN0s0TEl3dTNBVWJGb29UdVVMcmJ4c2NLWGxPVG1SdjFQYnJDUGxZaUwwTEFEVV95WEpxNnB4dmlGQXlGMGJuYlc1SDZLOGtpcmF2bVUxQlpHTWY3cHgtN2p0RjVucTcyeEk0?oc=5",
            "region": "大洋洲"
          },
          {
            "id": "005-7",
            "t": "坦桑尼亚议员敦促立法保护妇女儿童健康权",
            "d": "坦桑尼亚议员图利娅博士推动制定法律，以保障妇女、儿童和青年的健康权利，回应医疗资源不足与法律保障薄弱的问题。",
            "body": [
              "坦桑尼亚议员图利娅博士呼吁通过立法，保护妇女、儿童和青年的健康权利。她在公共场合表示，现有法律不足以应对医疗可及性和质量问题。",
              "非洲多国在孕产妇保健、儿童营养和青年生殖健康方面指标落后，部分地区因资金短缺和设施不足导致可预防死亡。法律框架的缺失使问责困难。",
              "议员主导的立法倡议可能将健康权从政策宣示提升为可诉权利。若通过，将为弱势群体提供法律工具，推动政府履行健康投入义务。"
            ],
            "why": "由本土女性议员推动健康立法，而非等待外援或外部压力。",
            "en": {
              "t": "Tanzanian MP Pushes for Laws to Protect Health Rights of Women and Children",
              "d": "Tanzanian MP Dr Tulia is advocating for legislation to safeguard health rights for women, children, and youth, amid persistent gaps in healthcare access.",
              "body": [
                "Dr Tulia, a Tanzanian member of parliament, has called for new laws to protect the health rights of women, children, and young people.",
                "She argues that current legal protections are inadequate, and that binding legislation would hold the government accountable for delivering equitable healthcare."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "Daily News",
            "url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxOTDkxUFlhdjJ0bzBTYk5YTUV3MkdQTzZSakliMHE3VVkwY3N4akZqc2Z6Y2Y1VGNHQlJTclQ0SEVKZ1R2Yk4zZE9iU3c4XzVGOEZzMXU5cHV6OXpyTjRjMXJzaXdjUkxXaHdZX19pOVFzU0J0SF9DZ2VaS2wyZEg5TEE0ckxYbDJCZEd2U2F4XzFlY2p0dVYzMy1Oenprb1VpRmlOQw?oc=5",
            "region": "非洲"
          }
        ]
      },
      {
        "cat": "体育",
        "en_cat": "Sports",
        "items": [
          {
            "id": "005-8",
            "t": "科林蒂安结清女球员形象权欠款，奖金仍拖欠",
            "d": "巴西科林蒂安俱乐部支付了女足球员的形象权欠款，但赛事奖金尚未结清，凸显女足领域普遍的资金拖欠与投入差距。",
            "body": [
              "巴西科林蒂安俱乐部宣布已结清其女足队员的形象权欠款，但确认赛事奖金仍未支付。球员们此前通过法律或集体谈判追讨欠款。",
              "女子足球在巴西乃至全球长期面临资金不足，赞助和奖金远低于男子项目。即使像科林蒂安这样拥有女足强队的俱乐部，也出现拖欠现象。",
              "形象权欠款清除虽是一步进展，但奖金未结清意味着薪酬保障仍不完整。女足球员需要更透明的财务管理和合同执行，才能真正实现职业化。"
            ],
            "why": "豪门俱乐部也拖欠女球员报酬，说明欠薪不是个案而是行业常态。",
            "en": {
              "t": "Corinthians Pays Women's Image Rights Arrears, Prize Money Still Unpaid",
              "d": "Brazil's Corinthians has cleared image-rights arrears for its women's footballers, but prize payments remain outstanding, reflecting persistent wage gaps in the women's game.",
              "body": [
                "Corinthians confirmed it has paid outstanding image-rights dues to female players, though tournament prize money is still owed.",
                "The case highlights chronic underfunding in women's football, where even top clubs struggle to guarantee timely payment. Financial transparency and contract enforcement remain critical."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "OneFootball",
            "url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxNZmdXaWlWRVNDNHl3WnY3czNkTG9xb18xaGhqSWFRV1lndHZlc0FLQmV4SXdSRW5CTzU0MEo5ckNWY1JrLXQ4T2VIdEtTaHhQR1RMYUVmMkRHSm5VZzVXcFNlTGlwMGstSzhwN0lrVTdIZHkzU1MwUmxRRElkQUdPX1V4dEV1ZVBaNy1rOHJPRmg4cklUcTh2NDNtekN2YUlmNG4zM2hLNVcyZjBFUHRXbXdET3diakpNRDFMLTFldUI?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "005-9",
            "t": "东京大学首位女校长折射日本性别平等现状",
            "d": "联合早报刊发柴思原文章，从东京大学建校以来首位女性校长任命切入，讨论日本高等教育与社会的性别平等进展与深层阻力。",
            "body": [
              "日本最高学府东京大学近日产生首位女校长。作者柴思原撰文指出，这一任命打破了该校长期由男性主导的最高领导层惯例，成为观察日本性别平等现状的一个窗口。",
              "日本在全球性别差距指数中排名长期靠后，大学管理层与教授席位中的女性占比远低于国际水平。女性学者往往因家庭责任、评审偏见和缺乏导师网络而难以晋升至顶层。",
              "首位女校长具有象征意义，但单一任命并不自动改变结构。评论认为，需要检视招聘、晋升和学术文化中隐性的性别筛选机制，否则个别突破可能掩盖系统性的不平等延续。"
            ],
            "why": "日本最保守的学术权力中心首次由女性执掌，反差鲜明。",
            "en": {
              "t": "University of Tokyo's First Female President Reflects Japan's Gender Equality Reality",
              "d": "Columnist Chai Siyuan uses the first female president of the University of Tokyo to examine progress and persistent obstacles for gender equality in Japanese higher education.",
              "body": [
                "Japan's University of Tokyo has appointed its first female president. The author notes that this breaks a long tradition of male leadership at the country's top academic institution.",
                "Yet Japan ranks low on global gender gap indexes, and women remain rare in senior academic roles. The appointment is symbolic, but structural barriers in promotion and workplace culture still need to be addressed."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "联合早报",
            "url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9ZcjJqY0dCTmN2RmJlaVRHSGp4RmVibWl2ZTRISWpZa0hiVVFneTRMQjFuY0l2S3BZcHhqalJNVTM1YTFJemNGOXZmQ0RyN1RUQnlfRmJSaGVQbTBPYXNhTjJIblR0NFE5OE9J?oc=5",
            "region": "东亚"
          },
          {
            "id": "005-10",
            "t": "国际女孩日：从加沙到图瓦卢，女孩在行动",
            "d": "在国际女孩日报道中，来自加沙、图瓦卢等地的女孩通过教育、社区组织等方式推动变革，展现女童作为行动者的力量。",
            "body": [
              "在国际女孩日当天，Women's Agenda 报道了来自加沙、图瓦卢等不同地区的女孩，她们通过教育和社区活动改善自身处境。",
              "全球范围内，女童在武装冲突、气候变化和贫困中承受更高风险，受教育机会和人身安全常被剥夺。但许多女孩选择组织起来、表达诉求。",
              "从受害者到行动者的叙事转变，提醒政策制定者应倾听女童的声音。支持女孩的领导力，需要资金、安全空间和教育机会的实质性投入。"
            ],
            "why": "报道没有停留在苦难展示，而是聚焦女孩改变现状的具体行动。",
            "en": {
              "t": "International Day of the Girl: Girls from Gaza to Tuvalu Taking Action",
              "d": "On International Day of the Girl, stories highlight girls in Gaza, Tuvalu and beyond who are driving change through education and community organizing.",
              "body": [
                "Women's Agenda marked International Day of the Girl by featuring girls from conflict zones and climate-vulnerable islands who are leading local initiatives.",
                "These stories shift the narrative from victimhood to agency. Supporting girls' leadership requires investment in education, safe spaces, and real participation."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "Women's Agenda",
            "url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxNSmJSdVdvOGg4Q0t4OVliYVNxTFdZaFdrSkRPclU1cUpURm5VdFpqSWxrS0pONmNQTVZpLTM5Nklkc1hmWm5ic1F6N1AweHg3MExvTVcyMGdVNHdjSUQtMVUxTXFGR2piMmE2VGY2MnA0ZTNGSUZYcmRfZk91dUdCQmxrTFVtZmR2cVhrZ2ZXckZkb0VnRElYWXk2TzV3NWc4REhVNktiNVNqamdvQWR4T0RscXYwUW5jc1ViQ1BXME1sUQ?oc=5",
            "region": "全球"
          }
        ]
      }
    ]
  },
  {
    "id": "004",
    "date": "2026-10-02",
    "period": "2026.09.28 – 2026.10.04",
    "title": "Wake Up Girls 全球女性议题周报：法律、身体与政治参与",
    "summary": "本期聚焦日本首例性骚扰诉讼、韩国职场晋升歧视、伊朗鞭刑、尼日利亚继承权与印度性暴力等议题，横跨亚非拉美欧澳，呈现女性在法律、职场、身体自主与公共参与中的处境。",
    "en": {
      "title": "Global Women's Issues Weekly: Law, Bodies, and Political Participation",
      "summary": "This issue covers Japan's first sexual harassment lawsuit, workplace discrimination in South Korea, flogging in Iran, inheritance denial in Nigeria, and sexual violence in India, spanning Asia, Africa, the Americas, Europe and Oceania."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "迪亚米拉·里贝罗",
      "name_en": "Djamila Ribeiro",
      "role": "哲学家 / 作家 / 行动者",
      "role_en": "Philosopher / Writer / Activist",
      "region": "拉美",
      "why": "她在巴西主流媒体撰文追问“何时轮到女性”，长期以黑人女性主义视角剖析种族与性别交叉的不平等，推动公共教育和政策讨论。",
      "why_en": "A leading Black feminist intellectual in Brazil, she uses public writing to challenge structural racism and sexism.",
      "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQVWliSG9TeUhwN283cVo5clJuX0ZyeTBwb3pCbHpLYjNYakxUYzZFa2pPVmJPN3c2c2pBVkRIVUoybHFia0ZlVENLNjZYd1hOUHBkbGd6NThxQTRxTXlwNjlSZWRuOWNpSmJHM3pzdXR0d2F6MmhtcF9Fa21meHB2VHdFTEJLakFZaFVxX0xkS2kzV2wwaklyTkJlMTMzWFE?oc=5",
      "img": ""
    },
    "picks": {
      "film": "好东西",
      "book": "一间自己的房间",
      "art": "小野洋子"
    },
    "sections": [
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "004-1",
            "t": "日本首起性骚扰诉讼女律师：女性歧视现实未变",
            "d": "日本首起性骚扰诉讼的代理女律师回顾案件，指出职场性骚扰与性别歧视如今依然普遍，法律改革势在必行。",
            "body": [
              "日本首起性骚扰诉讼的女性代理律师近日接受采访，讲述了当年推动这一前例性案件的经过。她表示，发起诉讼不仅为当事人争取正义，更希望唤醒社会对职场性骚扰问题的关注。该案在当时几乎没有先例可循，面临很大风险。",
              "该案发生在日本经济高速增长后，女性大量进入职场却面临不平等待遇的时期。性骚扰概念当时尚未被日本法律普遍承认，多数受害者选择沉默，企业也缺乏预防和处理机制。律师团队需要克服法律和舆论的重重阻力。",
              "律师指出，尽管如今性骚扰防治已被写入法律，但女性在职场中仍面临隐性歧视与报复。此案的意义在于确立了司法先例，但真正的性别平等仍需制度与文化的持续改变，不能止步于个别胜诉。"
            ],
            "why": "日本首例性骚扰诉讼，意味着法律首次承认职场中女性身体尊严受损可诉。",
            "en": {
              "t": "Japan's First Sexual Harassment Lawsuit Lawyer: Discrimination Reality Unchanged",
              "d": "The lawyer behind Japan's first sexual harassment lawsuit reflects on the case, noting workplace harassment and gender discrimination remain widespread.",
              "body": [
                "The woman lawyer who led Japan's first sexual harassment lawsuit spoke about the case, which established a legal precedent for workplace harassment claims in the country.",
                "Despite legal reforms, she says discrimination persists, and women still face retaliation and silence when reporting abuse."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "現代ビジネス",
            "url": "https://news.google.com/rss/articles/CBMiT0FVX3lxTE1WaEV6VWxUc2prUGwtWEpsUVNSSkpiYTB3VzhkTmVfV0F5bTcxNmx3SThrQlo1eWV5QmV1Xy1sbmQxQmtYOW1DcTNnRG9mVjQ?oc=5",
            "region": "东亚"
          },
          {
            "id": "004-2",
            "t": "尼日利亚女性继承权仍遭剥夺，律师指加剧贫困与暴力",
            "d": "尼日利亚独立66年后，许多地区仍依习俗剥夺女性继承权，律师称这加剧女性贫困和家庭暴力，亟待改革。",
            "body": [
              "尼日利亚女性律师埃泽洛指出，该国独立66年来，众多社区仍依据传统习俗否认女性的土地和财产继承权，使女性在丧偶或离婚后失去经济来源。她呼吁政府优先处理这一长期被忽视的问题。",
              "尽管尼日利亚宪法禁止性别歧视，但继承事务多由习惯法和宗教法主导，女性难以通过司法途径获得救济。经济弱势导致女性更易陷入贫困并遭受家庭暴力，甚至被迫接受不公正的安排。这一状况在农村地区尤为严重。",
              "这一议题将继承权与女性安全直接联结。活动人士呼吁政府通过立法和司法改革消除歧视性习俗，否则性别平等的承诺难以落实。财产权保障是女性独立与免于暴力的基础。"
            ],
            "why": "尼日利亚独立66年仍未保障女性继承权，法律与习俗之间差距巨大。",
            "en": {
              "t": "Nigeria Still Denies Women Inheritance Rights, Lawyer Says, Fueling Poverty and Violence",
              "d": "A Nigerian lawyer says many communities still deny women inheritance rights 66 years after independence, worsening female poverty and domestic violence.",
              "body": [
                "Lawyer Ezeilo highlights that customary and religious laws often override constitutional protections, leaving women without land or property after a spouse's death.",
                "Without economic security, women face higher risks of poverty and abuse. Activists urge the government to prioritize legal reform on inheritance."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Sahara Reporters",
            "url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxPXzhzV2hQLUhoaG1NMER4ZXFGTVZ0YUQzN0pKS21WYS0zOEZ1SUNDT1l2Y1lBUHExUU1ycGkxaHhlM1I2THh0TmtLbmYwOEZmTjl0Ty1xSmVaOXBMMm4ycTBPcXQyUlVqVlpreTJnRTdrM1lsalFEektBTlFpMDBRZ3BqR1lHdVpGTW1mQWdOeXNPa091cGFJMTJ3S1VyOEVvT3o0VzVzWjJkdzNDUkhRSTJGLW9JM0hpemhzeVpZemFTd1ZKTUE?oc=5",
            "region": "非洲"
          },
          {
            "id": "004-3",
            "t": "美国教育部推翻拜登时期第九条规则，恢复女性保护",
            "d": "美国教育部宣布撤销拜登政府时期的第九条民权规则，称将恢复对女性及女孩的保护，引发不同解读。",
            "body": [
              "美国教育部宣布废除拜登政府时期的第九条规则，该规则曾扩展对跨性别学生的保护。教育部称，新措施将恢复对女性和女孩的权益保护，避免性别概念被扩大解释，从而影响女性专属空间。",
              "第九条是美国禁止教育领域性别歧视的联邦法律。近年来，围绕跨性别学生使用设施和参与体育的争议不断，不同政府上台后政策反复，学校和学区在执行上面临混乱。各州之间的差异也日益扩大。",
              "此举被保守派视为恢复传统性别秩序，但民权组织担忧会削弱对跨性别学生的保护。政策摇摆凸显美国性别政治的高度对立，以及法律解释对弱势群体的直接影响。"
            ],
            "why": "同一部法律在不同政府下被赋予完全相反的性别定义。",
            "en": {
              "t": "US Education Department Reverses Biden-Era Title IX Rule, Says Restores Protections for Women",
              "d": "The US Education Department revoked the Biden administration's Title IX rule, saying it restores protections for women and girls.",
              "body": [
                "The reversal changes how schools interpret sex discrimination, particularly regarding transgender students' access to facilities and sports.",
                "Supporters call it a return to fairness, while critics say it endangers transgender students and deepens political polarization."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Campus Reform",
            "url": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxQT29jclBnR2RVTUxldWpYam1zZlFJbnllc1FDQlNNRkhfbXhPbl9WdUJHWWR6SG43MkphZ080UE9mbk9UWUhCbmRXdnBCTE9xRFBBTUR1OXJxUS1UajU1dFAyLWsxbmNxLU1PeVlJNERxT0pfQWU2QUxFRE9IemZIVkgzZjVRd2JHZ1F4T3NnQVp4NHFldGlYSWlMOF8zNzMwNG5ySGJTNkxkRkFOUnhFMGh4LXFqWVYwbkt4OWtLUWpZTDhHRTdXbQ?oc=5",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "004-4",
            "t": "韩国人权委认定兵役加分造成女性晋升歧视",
            "d": "韩国国家人权委员会裁定，将军队服役经历作为晋升优势的做法对女性构成间接歧视，要求相关部门加以改善。",
            "body": [
              "韩国国家人权委员会近日表示，将男性兵役经历自动等同于工作经历并给予晋升优待，构成对女性的间接歧视。该委员会要求相关机构修改规定，消除性别差异影响，保障女性在职场中获得平等的晋升机会。",
              "在韩国，所有男性需服兵役，女性通常不服役。长期以来，很多企业将服役年限计入工龄或作为晋升评定时加分，认为这是对男性服役的补偿。然而，这一做法使女性在职业发展中处于系统性的不利位置。",
              "这一裁定引发对职场性别平等的讨论。支持者认为必须消除系统性偏差，反对者则认为服役是男性承担的特殊义务。如何平衡服役补偿与性别平等仍存争议，相关机构的后续措施将受到密切关注。"
            ],
            "why": "韩国以兵役为名给予男性晋升优待，实质将女性排除在同等职业发展之外。",
            "en": {
              "t": "South Korea Rights Body Says Military Service Bonus Discriminates Against Women in Promotions",
              "d": "South Korea's human rights commission ruled that granting promotion advantages based on military service constitutes indirect discrimination against women.",
              "body": [
                "The commission found that counting military service as work experience or promotion credits disadvantages women, who are generally exempt from conscription. It urged institutions to revise related rules.",
                "Supporters see the ruling as a step toward removing systemic bias, while critics argue it overlooks men's compulsory service obligations."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "한국NGO신문",
            "url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFAzWnNUWTFQbm1ieG1RZmhtSW5SeU44MzNISUVqQ0I3YnlNWjN2T3NjelNlTGQxUjVfbG5MSldzekJyZ1JvUGowZDhLb3F2UDVnWUZKQnNGSDZrRmlWdlhYLVZlc1czcVNI?oc=5",
            "region": "东亚"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "004-5",
            "t": "国际特赦组织：伊朗鞭刑侵犯女性权利等同酷刑",
            "d": "国际特赦组织指出，伊朗对女性施以鞭刑的做法违反国际人权法，构成酷刑或残忍待遇，应被禁止。",
            "body": [
              "国际特赦组织发表声明，谴责伊朗法院对女性判处鞭刑。该组织认为，此类刑罚专门针对女性的行为进行惩罚，严重侵犯其身体完整权与人格尊严，构成国际法所禁止的酷刑或残忍待遇，必须立即停止。",
              "伊朗法律受伊斯兰刑法影响，对某些行为处以鞭刑，女性常因着装、社交或道德指控受罚。国际人权机构多次呼吁停止体罚，但伊朗当局仍维持相关判罚，甚至公开执行以儆效尤。",
              "将鞭刑与酷刑相提并论，凸显了性别化的暴力如何以法律形式被制度化。该问题不仅关乎伊朗，也提醒国际社会关注身体自主权与司法惩罚的边界，以及法律对女性身体的控制。"
            ],
            "why": "国际特赦组织将伊朗鞭刑定性为酷刑，罕见地聚焦性别化体罚。",
            "en": {
              "t": "Amnesty International: Iran's Flogging Violates Women's Rights, Amounts to Torture",
              "d": "Amnesty International says flogging sentences against women in Iran violate international human rights law and constitute torture.",
              "body": [
                "The rights group condemned Iranian courts for sentencing women to flogging, often for moral or dress-related charges.",
                "Such punishments institutionalize gender-based violence and highlight the need to defend bodily autonomy worldwide."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "رؤيا الإخباري",
            "url": "https://news.google.com/rss/articles/CBMiRkFVX3lxTE43TGxWbDJsYXlDZ1BRSWpyTkZPaTdYNUdtb1lNYy01QUlCZTNWQ3RfSkQ3VG9DcExuLXowdmYzbzBqVjFqVHc?oc=5",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "004-6",
            "t": "印度性暴力事件频发，女性安全感持续下降",
            "d": "德国之声报道，印度多地性暴力案件高发，女性对公共安全和司法救济的信心低落，生存处境令人担忧。",
            "body": [
              "德国之声报道指出，印度持续发生的性暴力案件让许多女性不再感到安全。从城市街头到乡村，性骚扰和性侵事件频发，部分案件引发大规模抗议。女性在公共场所和交通工具上常常面临骚扰风险。",
              "尽管印度在2012年巴士轮奸案后加强了性犯罪法律，但执行不力、警察态度消极和审判拖延等问题依然突出。社会对受害者的污名化也令许多人不敢报案，导致实际案件数量远高于官方统计。",
              "女性安全感的下降不仅影响个人生活，也限制其教育、就业和公共参与。该报道呼吁关注制度性失效与文化偏见，而不仅是孤立案件。安全环境的缺失正在侵蚀社会整体的性别平等进程。"
            ],
            "why": "法律改革后性暴力仍高发，说明立法进步未自动转化为安全保障。",
            "en": {
              "t": "Sexual Violence in India: Why Women No Longer Feel Safe",
              "d": "DW reports that rising sexual violence in India has eroded women's sense of safety, with weak enforcement and stigma compounding the problem.",
              "body": [
                "Despite stricter laws after the 2012 Delhi gang rape, police inaction, delayed trials, and victim-blaming persist.",
                "Fear of violence restricts women's mobility and participation in education and work, deepening gender inequality."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "DW.com",
            "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxQRmxRekk1SklZR1VDTnlsOVlkMzNad2p6UElxdU10eHRLUGZmakNqWEtKQ1JoenIwbEp0TU1NRUwxeGtRT1Q1VmtpN1NlV253aENKbmJaWUV0MnA4V09VbHVoRC1WWkFxZ1BwSkcwaDR2am1obnpHaGt6UlBlaGgtQ3Y1NWRuZWxqUTRiT2JPM1VRTGtGWkV5X9IBmAFBVV95cUxQSnNlck1FdGtYaFlNbi1RdExMTTlwNTJGSmJwa3YzTjRQbTdGd3I2LV9zeUswZVl1N2dCYnZydXNPRmdhYUNya1oyaEdOcmFSa1RyX1FST1B3Ykx2b0NnMWo1bF85ajl0SGZYUURlcmw2WkVUeE5jRThyQk5XYzIxdFNOdUdlQXVLRzlldE1WamtBZnFVQmNvOA?oc=5",
            "region": "南亚"
          },
          {
            "id": "004-7",
            "t": "迪亚米拉·里贝罗撰文：何时轮到女性？",
            "d": "巴西哲学家迪亚米拉·里贝罗在专栏中追问女性在政治与社会中的位置，指出性别不平等仍被长期忽视。",
            "body": [
              "巴西作家、哲学家迪亚米拉·里贝罗在《圣保罗页报》发表评论，以“何时轮到女性？”为题，讨论女性在巴西政治与社会决策中的边缘化处境。她指出，性别议题常被置于议程末端，男性主导的权力结构长期未有实质改变。",
              "里贝罗长期以黑人女性主义视角分析巴西的种族与性别问题，其著作和演讲推动公众正视结构性歧视。她指出，女性尤其黑人女性在权力结构中仍然代表性不足，机会与资源分配存在明显失衡。",
              "这篇专栏不只是情绪宣泄，而是提出女性必须关注政治参与和制度变革。其观点在巴西及拉美地区引发广泛共鸣，促使人们重新审视性别平等的优先次序，以及谁有权定义公共议题。"
            ],
            "why": "里贝罗作为黑人女性知识分子，在主流报纸直接质疑女性的政治缺席。",
            "en": {
              "t": "Djamila Ribeiro Asks: When Will It Be Women's Turn?",
              "d": "Brazilian philosopher Djamila Ribeiro writes in a column that women remain marginalized in politics and decision-making.",
              "body": [
                "Ribeiro, a leading Black feminist voice in Brazil, argues that structural inequality keeps women, especially Black women, underrepresented in power.",
                "Her piece calls for renewed attention to women's political participation across Latin America."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "Folha de S.Paulo",
            "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQVWliSG9TeUhwN283cVo5clJuX0ZyeTBwb3pCbHpLYjNYakxUYzZFa2pPVmJPN3c2c2pBVkRIVUoybHFia0ZlVENLNjZYd1hOUHBkbGd6NThxQTRxTXlwNjlSZWRuOWNpSmJHM3pzdXR0d2F6MmhtcF9Fa21meHB2VHdFTEJLakFZaFVxX0xkS2kzV2wwaklyTkJlMTMzWFE?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "生育权利",
        "en_cat": "Reproductive Rights",
        "items": [
          {
            "id": "004-8",
            "t": "墨西哥莫雷纳党将在保守州推动女性堕胎权立法",
            "d": "墨西哥执政党计划在保守派主导的州游说，确保女性拥有自主决定生育的权利，相关立法进程备受关注。",
            "body": [
              "墨西哥执政党莫雷纳的议员瓜达卢佩·查维拉表示，将在保守派主导的州推动立法，保障女性决定自己身体的权利。她认为生育自主不应因地域而受限，所有女性都应平等获得生殖健康服务。",
              "墨西哥近年来在堕胎权方面取得进展，但部分保守州仍维持严格限制。联邦与地方之间的法律差异导致女性获得服务的机会不平等，许多女性被迫前往其他地区或寻求不安全途径。",
              "推动地方立法是扩大女性生殖权利的重要步骤，也面临宗教团体和保守政治势力的反对。这一博弈反映了拉美地区生育自主权斗争的典型张力，对其他国家也具有参照意义。"
            ],
            "why": "执政党主动在反对声较大的州推动堕胎权，打破通常的回避态度。",
            "en": {
              "t": "Mexico's Morena Party to Push Abortion Rights in Conservative States",
              "d": "Lawmakers from Mexico's ruling Morena party plan to lobby conservative states to guarantee women's right to decide over their bodies.",
              "body": [
                "Senator Guadalupe Chavira says reproductive autonomy should not depend on geography. Mexico has advanced abortion rights federally, but some states still restrict access.",
                "The push faces opposition from conservative and religious groups, highlighting regional divides over bodily autonomy in Latin America."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "senado.gob",
            "url": "https://news.google.com/rss/articles/CBMi2wFBVV95cUxNTm9BSDNqNnlSenJucXlLNXh5N0pjSUNRQWFXZVlpa256ZThkRXRHcnR1VEI0c0F1QVVxT0F5X3Fzd2Z4UG83cTRQczVWYUd0dXJlV1VvcTRoRTNSd2FBRUktSlFDdTRjNjRlTFVWcXRldlQ4OVRhVlhqNjFsbDItbFM0bjEyYkN5MS1XeTJzLUQ0b0xHSkt5dGtTbWdaUlRJODdnMmF3djdOM0oxUzdRc1ZWMGhyVEJlZFkyLVM3d3Y2Y25jNEk1RTMzaXhsckl5T3BSQ0tJbWlsVms?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "004-9",
            "t": "瑞典人权奖表彰AI研究者与女性权利活动家",
            "d": "瑞典一项人权奖项颁发给人工智能研究者与女性权利活动人士，肯定其推动科技公平与性别平等的贡献。",
            "body": [
              "瑞典一知名人权奖项近日公布获奖者，表彰在人工智能研究和女性权利领域作出贡献的人士。奖项旨在鼓励利用科技和行动推动社会公正，特别是在性别平等和数字权利交叉的议题上。",
              "获奖者中包括关注算法偏见与公平的AI研究者，以及长期从事女性权利倡导的基层活动家。奖项跨越不同地区，强调人权议题的全球关联性，以及技术在保护或侵害权利中的双重作用。",
              "将科技研究者与女性活动家并列表彰，显示性别平等与数字权利正在成为国际人权议程的重要交叉点。这也启发更多创新者将伦理与平等纳入技术实践，避免技术进步加剧既有不平等。"
            ],
            "why": "奖项将AI研究者与女性活动家并列，体现性别与科技的议题交叉。",
            "en": {
              "t": "Swedish Rights Prize Honours AI Researcher and Women's Rights Campaigners",
              "d": "A Swedish human rights prize has recognised an AI researcher and women's rights advocates for their work on technology fairness and gender equality.",
              "body": [
                "The award highlights the intersection of digital rights and gender justice, honouring those who tackle algorithmic bias and grassroots activism.",
                "International recognition helps amplify work on issues that affect women's access to opportunities worldwide."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "ECR",
            "url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxOOF9FVzNxRGdWTk9GNWRXZTUtXzdCNEZXUlg2UGcwOUltMzlldnZhNmJ3RHFHdjFDSGx6RUNaa2x2eGFlNm9GZUhYajNmZDY5dGVzcV9jSlI5QTlxSWhlYkZ2bnZzb2dwTWN0dkp1b3R5emM3eEttU1VnRjJ3dUp4RA?oc=5",
            "region": "欧洲"
          }
        ]
      },
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "004-10",
            "t": "希腊裔澳大利亚女性先锋入选维多利亚州女性荣誉榜",
            "d": "多位希腊裔澳大利亚女性入选维多利亚州女性荣誉榜，表彰她们在社区、文化或专业领域的开创性贡献。",
            "body": [
              "澳大利亚维多利亚州公布年度女性荣誉榜，多位希腊裔澳大利亚女性入选。该榜旨在表彰为社区和多元文化社会作出突出贡献的女性，肯定她们在文化传承、公共服务等领域的长期付出。",
              "入选者来自不同领域，包括社区服务、文化传承和专业工作。荣誉榜是维多利亚州认可女性成就的长期项目，强调移民背景女性的独特贡献，以及她们在融合社会中的桥梁作用。",
              "将少数族裔女性纳入主流荣誉体系，不仅是对个人努力的肯定，也有助于提升多元文化社会中女性榜样的可见度，激励更多年轻移民女性参与公共事务，改变对女性角色的传统期待。"
            ],
            "why": "移民背景女性往往在主流荣誉体系中容易被忽略。",
            "en": {
              "t": "Greek Australian Trailblazers Join Victorian Honour Roll of Women",
              "d": "Several Greek Australian women have been inducted into the Victorian Honour Roll of Women for their contributions to community and multicultural society.",
              "body": [
                "The Honour Roll recognises women across fields, highlighting the role of immigrant women in shaping Victoria's social fabric.",
                "Inclusion boosts visibility for minority women and encourages broader participation in public life."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "The Greek Herald",
            "url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxNX0ZfR01TMWhrNFhvZzBzSXZ2b3QzcGFUWTVVMDFEV3dNQjkzQnB5OWxEbDdJWE44SzdudTR3WlR0eUl0eU5CcXdhZlFhcV80X3hxMElfRGF1Zm1NREswX01UZFF4Y3B3NTZZLUZwdVo0UEhCSFdiQzFwU1hvMHdodG16TU1Rbi1Cal9PREFPMUgzYXE1cTQ1ZlVrYXgxQlBtMXltQkN3?oc=5",
            "region": "大洋洲"
          }
        ]
      }
    ]
  },
  {
    "id": "003",
    "date": "2026-09-25",
    "period": "2026.09.21 – 2026.09.27",
    "title": "全球女性权益周报：从天皇继承到土地所有权，平等仍是进行时",
    "summary": "本期聚焦日本皇位继承性别壁垒、尼泊尔女性土地权利、厄瓜多尔杀害女性、加纳宪法改革争议、联合国性别平等报告等12条新闻，覆盖东亚、南亚、拉美、非洲、北美、欧洲、中东、全球与东南亚，呈现政策进步与制度惯性并存的复杂图景。",
    "en": {
      "title": "Global Women's Rights Weekly: From Imperial Succession to Land Rights, Equality Is Still in Progress",
      "summary": "This edition covers Japan's imperial gender gap, Nepali women's land rights, femicide in Ecuador, Ghana's constitutional reform dispute, and a UN gender equality report, among 12 stories across East Asia, South Asia, Latin America, Africa, North America, Europe, the Middle East, and Southeast Asia."
    },
    "img": "assets/img/womens-rights.png",
    "watch": {
      "name": "Nágila Brito",
      "name_en": "Nágila Brito",
      "role": "女性权利倡导者",
      "role_en": "Women's rights advocate",
      "region": "巴西",
      "why": "因在维护妇女权益领域的长期行动获得“不朽者”称号，代表巴西基层女性权利倡导力量。她的工作让地方层面的援助与抗争被看到，是社区正义的具体推动者。",
      "why_en": "Honored with the title of “Immortal” for her long-standing work defending women's rights in Brazil, she represents grassroots advocacy that brings local struggles into view.",
      "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxOLVlzc3YtemxicUVRR3BpZ3N6bl9lc0hDZ2ZHVGtCWmJOVXZnUDdPRTdaTkNIQzhQRjhSeF85V2dOd2VFbV9wWHd1anpCM3FRTzRnY1owMm1HTEhUZU9wQnZSRkNTTFNQbzFLNktZNU01NDJRNEdqOTJxR2pfQ0ZSRnRZNExuVHdFbU9ZbzJGd2wwcFRTbkJVcGdJT3YtX01LMjBIUkdvNFdYUnV5UXB4SWJJQXpVTWlNQ0E?oc=5",
      "img": ""
    },
    "picks": {
      "film": "坠落的审判",
      "book": "厌女",
      "art": "弗里达·卡罗"
    },
    "sections": [
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "003-1",
            "t": "联合国报告：全球性别平等严重偏离轨道",
            "d": "联合国最新报告显示全球性别平等进展严重滞后，若按当前速度，实现性别平等目标遥遥无期，需采取更有力行动。",
            "body": [
              "联合国发布报告指出，全球性别平等进程严重偏离轨道，现有努力不足以按时实现可持续发展目标中的性别平等。报告措辞直接，罕见地使用“严重偏离轨道”来描述现状，透露出国际社会对进展缓慢的担忧。",
              "报告提到多项目标进展缓慢，受疫情、冲突和经济下行影响，女性在就业、教育、安全等领域差距回潮。此前有报道称按现有速度，实现性别平等可能要等到2197年，远晚于2030年的承诺。",
              "国际社会的承诺与投入之间存在巨大差距。若性别平等被持续推迟，社会整体发展潜力也将受损。报告提醒，危机往往首先压缩女性在教育、就业和安全上的资源，而不仅仅是统计数字的回落。"
            ],
            "why": "报告用了“严重偏离轨道”这样少见的措辞，说明国际目标的实际进展比想象中更差。",
            "en": {
              "t": "UN report says gender equality is woefully off track",
              "d": "A new UN report finds global progress toward gender equality is far behind schedule.",
              "body": [
                "The UN reports that gender equality is woefully off track, with multiple targets lagging. Crises have worsened women's situations in employment, education, and safety.",
                "Without accelerated action, equality remains a distant goal. The report calls for stronger commitment and notes that current efforts are insufficient for the 2030 agenda."
              ]
            },
            "img": "assets/img/podium.png",
            "src": "news.un.org",
            "url": "https://news.google.com/rss/articles/CBMiV0FVX3lxTE9CRWFIZzY1S1RaczVwZnF5d3g2Y2NzN0dEcXZ0VXAzRjNPVTFfc3JIVkhlSXVYdUhJcVhNRkp0SldLbExydXNQS1JMWXJxYl9XT3FKOV91MA?oc=5",
            "region": "全球"
          }
        ]
      },
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "003-2",
            "t": "女性可当首相却难承天皇位：日本皇位继承的性别壁垒",
            "d": "日本评论家岛田裕巳指出，即便女性可任首相，现行皇室典范仍将爱子公主排除在天皇继承序列之外。围绕女性天皇的讨论被政治因素长期搁置，折射法律与习俗的性别歧视。",
            "body": [
              "日本政坛已有女性出任首相的现实，但皇室继承仍受限于只允许男性天皇的《皇室典范》。评论家岛田裕巳指出，爱子公主被排除在继承序列之外，这种反差暴露出制度深处的不平等。",
              "日本《皇室典范》规定皇位由男性皇族继承，女性婚后需脱离皇籍。近年来皇族人数减少，民众对女性天皇接受度较高，但保守政治力量仍以传统为由拒绝修法，将问题长期搁置。",
              "将女性排除在最高象征职位之外，显示法律性别平等的局限。即使女性可担任行政首脑，象征性权力仍保留给男性，反映制度惯性对性别进步的制约。"
            ],
            "why": "女性已能出任首相，但爱子仍被排除在天皇继承序列之外，这种反差很少被放在一起比较。",
            "en": {
              "t": "Women can be prime minister but Princess Aiko cannot be emperor: Japan's imperial gender gap",
              "d": "A commentator highlights the contradiction between women reaching political leadership and the male-only imperial succession law.",
              "body": [
                "Japan has seen women assume the prime ministership, yet Princess Aiko remains excluded from the imperial line under current law. The male-only succession rule persists, setting the symbolic head of state apart from political progress.",
                "The debate over female emperors faces resistance from conservative forces, even as public support is high. The gap reveals how legal inequality can survive in symbolic institutions."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Yahoo!ニュース",
            "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxPaWszblEwTmxBbDV2VThjMmhrVHJRNVFSWUJha3lCaHRMbUxjeExfdWU3SW1TWWVoaG4wdTFQeGxPcjJQd3ZIZzRHWjd2d2ZZU1VKRTBoM0xWQW85azJNTXFKY244NjNCdTV2TnNkQ3Y2cFRHZDRJeWNhVlAzOG96WTljdUlrNWJN?oc=5",
            "region": "东亚"
          },
          {
            "id": "003-3",
            "t": "加纳妇女团体拒绝宪法审查中的性别平等改革方案",
            "d": "加纳妇女团体对宪法审查中涉及性别平等的改革条款表达拒绝，认为现有方案未能回应女性实际诉求，甚至可能弱化已有保障。",
            "body": [
              "加纳进行宪法审查期间，妇女团体公开反对某些性别平等改革建议，担心条文表述损害女性权益。她们认为改革方向与女性实际需求相悖，因此选择拒绝而非默认接受。",
              "加纳宪法已确认性别平等原则，但习惯法在婚姻、继承等领域与成文法并存，妇女团体长期呼吁统一法律标准。改革草案若未能消除这种并行，反而可能让习惯法获得更大空间。",
              "法律改革若缺乏女性群体实质参与，容易出现形式上平等、实践中倒退的结果。妇女团体的反对是一种监督，提醒决策者不能只看条文辞令，还要看女性在日常生活中的真实处境。"
            ],
            "why": "宪法审查本应是扩大平等的机会，妇女团体却站出来拒绝改革方向，这种反向动作值得追问。",
            "en": {
              "t": "Ghanaian women's groups reject gender equality reforms in constitutional review",
              "d": "Women's groups are pushing back against proposed constitutional reforms they say fail to protect women's rights.",
              "body": [
                "During Ghana's constitutional review, women's groups have rejected certain gender equality proposals, warning they may weaken protections.",
                "Statutory and customary law coexist, and women have long demanded alignment. The groups see the draft as insufficient or harmful."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Ghana News Agency",
            "url": "https://news.google.com/rss/articles/CBMingFBVV95cUxObS1PMzlUSzh2RFh4MzVwU1p1SGRQVVFMZTNVNjRCajZtQS1wREtzOVM5Y1J5bEN0aVkya1RFRHZoSGZHZHJ0cFNFSjVCdi1YemJBaHdyN2Mzbmg2MG1ILXd0Vk1vZmprcHhnRm5MaEVCLWRvQ3RjR29nckNpWW8xM1l6bHZqa2VqQ2o2VkFEVEpLbS1ZTnV4ZkNEM0FkUQ?oc=5",
            "region": "非洲"
          },
          {
            "id": "003-4",
            "t": "英自由民主党在女性权利议题上被批懦弱",
            "d": "英国自由民主党在跨性别与女性权利等议题上的立场遭批评，被指回避明确原则，在核心性别议题上表现软弱。",
            "body": [
              "有评论批评英国自由民主党在女性权利相关问题上态度含糊，尤其是在跨性别政策与单性别空间争论中缺乏决断。该党被指不敢明确表态，以免失去部分选民。",
              "英国围绕性别承认法、体育与监狱中的性别分类长期争议，政党常因担心疏远部分选民而回避立场。这种政治计算使女性权利与跨性别权益之间的公共讨论更加极化。",
              "政党若在女性权利与跨性别权益之间选择模糊，可能两头不讨好，也让基层女性感到被忽视。清晰立场不只是政治责任，也关系到公共政策的可预期性。"
            ],
            "why": "一个自称自由主义的政党在女性权利上不敢表态，这种反差暴露出政治计算优先于原则。",
            "en": {
              "t": "UK Lib Dems accused of cowardice on women's rights",
              "d": "Critics say the Liberal Democrats have avoided clear positions on contested gender and women's rights issues.",
              "body": [
                "The UK Liberal Democrats face criticism for vague stances on women's rights, especially around transgender policy and single-sex spaces.",
                "Party caution on contested issues may alienate both sides. Observers argue clarity is needed for trust."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "telegraph.co.uk",
            "url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxPYll3RVdQMGZNdERqTElPd01peEd1ZGtVOXc1RGpZYm1MSjVvNUhMUGJ4dzIwTEg2U1VQOVQwd0lXWm9sMldxSFVnaGNoZkJjcjUtdDRQX25nb0F4REZQV3NxZkpWU2NOZTRhNWszTVFJZk1zaVhmZWI1Ml8xRGIxQ3VhZGZzekE1S2c?oc=5",
            "region": "欧洲"
          },
          {
            "id": "003-5",
            "t": "埃及全国妇女委员会称妇女权利立法取得重要进展",
            "d": "埃及全国妇女委员会表示，在保护妇女权益相关法律文件中取得重要立法突破，涉及针对性暴力与家庭关系等领域的保障强化。",
            "body": [
              "埃及全国妇女委员会宣布在维护妇女权益的法律领域出现重要进展，称多项相关文件得到推进。官方机构主动强调立法成绩，试图展现国家在妇女权利方面的努力。",
              "埃及近年修订部分法律，对性骚扰、女性割礼等作出更严厉规定，但执法与社会污名仍是挑战。许多女性仍不敢报案，法律条文与日常保护之间存在落差。",
              "官方机构主动强调立法成绩，既可能是真实进步，也可能服务于国际形象。需要观察法律能否转化为日常保护，而非只停留在纸面上的进步叙事。"
            ],
            "why": "妇女委员会把多项法律修改称为“重要立法突破”，但具体细节和落实成效仍待检验。",
            "en": {
              "t": "Egypt's National Council for Women reports legislative progress",
              "d": "The state women's body highlights advances in laws protecting women's rights.",
              "body": [
                "Egypt's National Council for Women says important legislative progress has been made in files related to women's protection.",
                "Past reforms targeted harassment and FGM, but enforcement and stigma remain. The announcement may signal both reform and image-building."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "صدى البلد",
            "url": "https://news.google.com/rss/articles/CBMiR0FVX3lxTE9kNE5ia1c3a0Izd0ZDUG5nbDVneHplQzZXenJvUkdCU3hYSFhkX0EyWnRCSWpOeXNOSy1sYzA1cF9TWEJxMVJZ?oc=5",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "003-6",
            "t": "尼泊尔女性争取所耕种土地的所有权",
            "d": "尼泊尔许多女性长期从事农业生产，却因法律与社会惯例无法拥有土地。她们正推动土地所有权改革，以保障生计、借贷和家庭决策地位。",
            "body": [
              "尼泊尔农村女性承担主要农作劳动，但土地登记多在男性名下。报道指出，女性希望获得她们实际耕种土地的所有权，以改变依附状态，而不是继续只出力不落名。",
              "尼泊尔法律近年虽有赋予女性财产权的条款，但执行受父权习俗、文件缺失与意识不足阻碍。土地是获得贷款、参与村务的基础资源，没有地契，女性往往被排除在公共事务之外。",
              "土地所有权不只关乎财产，还直接影响女性在家庭与社区中的议价能力，是打破贫困循环和性别从属的关键。当女性拥有土地，她们更可能投资子女教育并参与决策。"
            ],
            "why": "她们每天都在土地上劳作，却不能以自己名义登记产权，这种反差常被发展议题忽略。",
            "en": {
              "t": "Nepali women seek ownership of the land they farm",
              "d": "Women who till the land are demanding legal recognition as owners to secure livelihoods and standing.",
              "body": [
                "Women in Nepal do much of the agricultural work yet rarely hold land titles. They are pressing for ownership rights over the fields they cultivate.",
                "Though laws grant women property rights, patriarchal customs and weak implementation keep land in men's names. Ownership is key to credit, autonomy, and local influence."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "news - Mongabay",
            "url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxNMkZ1QmRINzczRXdiUVBhTDlESUo0Q1dXbGlHcVpFZGNuVG9vWVBRbVd6MHFUVl9WSFpFdjM4d1dUdDM1MUNjdjZWeDJEaDY3UWtiN2VnSXJRc1JTdEpXdThJREFQSVZGNXpzeE14Q0QwRmtINEFGLVZ2SXFIUEV3bDQzbWJkSlVvbXVWMlJwck1KWXJMaUN1S2l30gGfAUFVX3lxTE5Jblp2M0NCTkJXVHhaVGVTZTlaWHZjcFZVZGRwLUZsSEhaNktVdGh2SThxRnVwdHdPRl9nR242M2tuNFBVd0owTVpTVV80WDR2TldiU3lfcTNqNTlwUkhMcFJMaC1yaHpGX1ZKZG1oX1RMVTRDd3YtaXpoQmc1TTlkd2N1NzJpdVF6cWxrZ3dZQzVXUUVFeDV2dTRZTDdxSQ?oc=5",
            "region": "南亚"
          },
          {
            "id": "003-7",
            "t": "厄瓜多尔为何难以遏制杀害女性案件",
            "d": "厄瓜多尔杀害女性案件频发，尽管法律已设立相关罪名，执法与预防仍存在断层。报道探讨暴力高发背后的制度失效与性别偏见。",
            "body": [
              "厄瓜多尔近年将杀害女性列为特定犯罪，但案件数量仍令人担忧。报道追问，为何法律明确后女性仍不安全，问题显然不止于立法层面。",
              "拉美地区长期存在高谋杀率与性别暴力文化，警方与司法系统常轻视家庭暴力报案，预防措施和庇护资源不足。许多女性在遇害前已多次求助，却未被认真对待。",
              "仅将行为入罪不够，若报案不被认真对待、施害者鲜少受罚，法律威慑力有限。杀害女性是性别不平等的极端表现，需要从执法与预防同时着手。"
            ],
            "why": "法律已经将杀害女性单独立罪，但女性被杀的数量仍然没有降下来，说明问题不止于立法。",
            "en": {
              "t": "Why Ecuador struggles to stop femicide",
              "d": "Despite criminalizing femicide, Ecuador continues to see high rates of deadly violence against women.",
              "body": [
                "Ecuador has made femicide a distinct crime, yet killings of women remain alarming. Gaps in enforcement and prevention are under scrutiny.",
                "Gender-based violence is widespread, and authorities often downplay domestic violence reports. Without protection and accountability, the law's impact is limited."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "DW.com",
            "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFA5Q2pSMWN5UGZjYUpKRTNDRXBCMURPbVZjRVdqV3dscS1wWTMtU09DZXZ2OTE1YmQyQUhTUWVZMHlPSWFzRDJWTTRLb3NSSFNISGpyNnpPUzlTdnMyd2VsdWRIcFZNRGpZdUJIYkhHOVNuaVVINlE?oc=5",
            "region": "拉美"
          },
          {
            "id": "003-8",
            "t": "加拿大原住民妇女宣言：保护女性与土地免受大型项目暴力",
            "d": "加拿大原住民妇女发布宣言，将大型开发项目带来的环境破坏与针对原住民妇女的暴力联系起来，要求停止掠夺性开发。",
            "body": [
              "UBCIC发布妇女宣言，指出大型项目在破坏土地的同时，也加剧针对原住民妇女的暴力风险。她们把土地权利与人身安全视为一体，认为不能只保护土地而不保护土地上的人。",
              "加拿大原住民妇女长期面临高暴力风险，资源开采项目常带来外来工人、治安恶化和社区失序，已有调查关注失踪与被谋杀原住民妇女。宣言将环境正义与性别正义相结合。",
              "将环境正义与性别正义结合，挑战了将经济发展置于社区安全之上的逻辑，也提醒主流女权运动不应忽视原住民女性。破坏土地和伤害妇女常常来自同一套掠夺逻辑。"
            ],
            "why": "宣言把土地破坏和妇女暴力放在同一个框架里，这在大型项目争议中并不常见。",
            "en": {
              "t": "Indigenous women's declaration in Canada links land protection to ending violence",
              "d": "UBCIC women connect major project violence to harms against Indigenous women and demand land protections.",
              "body": [
                "The UBCIC Women's Declaration says large projects on Indigenous lands worsen violence against women. It ties environmental destruction to community safety.",
                "The declaration challenges both resource extraction and the neglect of missing and murdered Indigenous women, joining gender and land justice."
              ]
            },
            "img": "assets/img/women-power.png",
            "src": "ubcic.bc.ca",
            "url": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxNV1RlQmpSVXV3MkpWMVEzd21HRmJJUTVFUGVVNTJZQ054NGduTE1KSFNtTFVNZjhjVmtBYmk4cEpiVFlfZVJFUWc3SnJEUWNDWVBpSEFFTjlleVFuRGZzZXhpYjVaU2pOdVVqeUlTei1NZU1kOGpJZVBTcVZYNWRpSUNaMU1xOFdTSzl3?oc=5",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "003-9",
            "t": "墨西哥瓜纳华托州寻求强化产妇权利保护",
            "d": "墨西哥瓜纳华托州拟加强女性在孕产期间的权利保障，涉及医疗与劳动保护，旨在减少孕期歧视和健康风险。",
            "body": [
              "墨西哥瓜纳华托州提出或讨论加强女性在生育期间的权益保护，重点是孕产期女性的医疗和劳动保障。保护怀孕和生育期间的权利，听起来基础，却仍需要地方立法来强调。",
              "墨西哥女性在怀孕期间常面临职场歧视、解雇风险与医疗条件不足，孕产妇健康不平等问题突出。许多女性因担心失去工作而不敢怀孕或不敢休产假。",
              "将保护从纸面落实到医疗与劳动实践，是保障女性生育自主与身体权利的基础。如果孕期被解雇、产检资源不足等问题持续存在，那么法律上的平等就是空话。"
            ],
            "why": "保护女性在怀孕和生育期间的权利，听起来基础，却仍需要地方立法来强调，说明执行很薄弱。",
            "en": {
              "t": "Guanajuato seeks stronger protections for women during maternity",
              "d": "Mexican state moves to reinforce rights for women during pregnancy and maternity.",
              "body": [
                "Guanajuato is working to strengthen protections for women's rights during maternity, including healthcare and labor safeguards.",
                "Pregnancy-related discrimination and unequal maternal care remain challenges. The effort aims to turn legal rights into practice."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "MILENIO",
            "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxQTm5hZXR4S1BOei1sUWtsSHZ3TWpWYk54R2JJVlRBWk1NeXBjQzJ0SFg5bjBuRnRUNFBsdkVfNjV3WUVPYlFVdnEtVHk4LTdIVFZiOGM3TThfZWRMWUh3a29mb1BrQS1qZ3NYaG9RN1FXVmpXUk5VQWhUQXlYeDM5Q2VyYTVxXzUyUnEwSHA0TTXSAZABQVVfeXFMT2Q3d1ZnTFpCbTBQWFhqT1FTMXJzbjNaVGl1ckhaSUxDa3gyNWYzaWpNZ3pHUG9WcXJ5WngtRnZjblV3SlgzOGRFeldYUzlUd3YyNFNmWGEwMm1pWFNxRDR6ZlpVdHdScE9QMnhwWkhYeUQ4RkMtMU9GcmtDS0NjSDg5emg2UDJBZ3lOby1IeGZG?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "003-10",
            "t": "巴西女性权利倡导者Nágila Brito获“不朽”称号",
            "d": "巴西女性权利捍卫者Nágila Brito因其在维护妇女权益方面的行动获得荣誉称号，表彰她在相关领域的长期投入。",
            "body": [
              "Nágila Brito 因在维护女性权利方面的突出行动获得“不朽者”称号。这一荣誉来自巴西相关机构，用以表彰她在女性权益领域的持续努力。",
              "巴西女性面临高暴力率与政治代表不足，许多地方行动者在基层提供法律援助与庇护。Nágila Brito 的工作属于这种社区层面的日常抗争，未必出现在全国性头条中。",
              "对基层女性权利倡导者的认可，有助于将关注引向日常实践而非仅法律条文。当一位并非全国知名的人物获得称号，地方层面的努力就被看见了。"
            ],
            "why": "一位并非全国知名的女性权利行动者获得“不朽”称号，说明地方层面的努力被看见。",
            "en": {
              "t": "Brazilian women's rights advocate Nágila Brito receives title",
              "d": "Nágila Brito is honored for her work defending women's rights in Brazil.",
              "body": [
                "Nágila Brito received an \"Immortal\" title for her advocacy for women's rights. The honor recognizes grassroots commitment.",
                "Her work highlights the role of local defenders in a country with high gender violence and underrepresentation."
              ]
            },
            "img": "assets/img/womens-rights.png",
            "src": "Taktá No AR",
            "url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxOLVlzc3YtemxicUVRR3BpZ3N6bl9lc0hDZ2ZHVGtCWmJOVXZnUDdPRTdaTkNIQzhQRjhSeF85V2dOd2VFbV9wWHd1anpCM3FRTzRnY1owMm1HTEhUZU9wQnZSRkNTTFNQbzFLNktZNU01NDJRNEdqOTJxR2pfQ0ZSRnRZNExuVHdFbU9ZbzJGd2wwcFRTbkJVcGdJT3YtX01LMjBIUkdvNFdYUnV5UXB4SWJJQXpVTWlNQ0E?oc=5",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "生育权利",
        "en_cat": "Reproductive Rights",
        "items": [
          {
            "id": "003-11",
            "t": "生育权利倒退之际，美国邮政发行纪念作家朱厄特邮票",
            "d": "美国邮政在生育权利受挫背景下发行纪念作家萨拉·奥恩·朱厄特的邮票，她曾描绘女性在婚姻之外的生活可能。",
            "body": [
              "美国生育权利面临倒退，此时美国邮政发行纪念作家 Sarah Orne Jewett 的邮票。她以描写女性独立生活而知名，作品展现女性不依附婚姻的可能性。",
              "美国多州限制堕胎后，女性自主选择空间缩小。朱厄特的作品提醒人们，女性可以拥有生育之外的人生道路，这种文学想象在当下具有现实意义。",
              "一枚邮票在此时出现，既是对女性文学传统的肯定，也提醒公众生育自主与女性生活道路选择密切相关。当法律收紧时，文化表达成为另一种抵抗。"
            ],
            "why": "在生育权利被压缩的时候发行纪念一位书写女性不婚生活的作家邮票，时机本身就像一种表态。",
            "en": {
              "t": "Amid reproductive rollbacks, USPS honors author Sarah Orne Jewett",
              "d": "A new stamp honors a writer who imagined women's lives beyond marriage as reproductive rights are curtailed.",
              "body": [
                "The USPS has issued a stamp for Sarah Orne Jewett, known for depicting women's independent lives. It comes amid reproductive rights rollbacks.",
                "The stamp highlights literary visions of female autonomy at a time when bodily self-determination is under legal attack."
              ]
            },
            "img": "assets/img/body-choice.png",
            "src": "Ms. Magazine",
            "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxOZjhiVWMwZU1ISnIyWmcxTUpEcHhPX0VJQTNZdThjQXZUdmFEdEVWRFNDUmxJRmVwcmFlRHJJY254WGkyTGlQZEVfZjRPQ0lsYnFjRXJTTDUzMUdtd3lhaU00MDk0MGJ0V3o1UGtncGtBVkFaTmVLTWZVYzBid0tmdlZtdy0?oc=5",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "003-12",
            "t": "提高女性在军队中的工作效能以推动性别平等",
            "d": "东南亚地区讨论提高女性在军队环境中的工作效能，以促进军队内部性别平等与女性职业发展。",
            "body": [
              "有报道关注如何提高女性在军队中的工作效能，以推动军事环境中的性别平等和女性进步。军队作为权力最集中的机构之一，其性别平等进展可影响更广的社会规范。",
              "军队长期以男性为主导，女性常面临晋升受限、性骚扰与制度排斥。提升效能需结构性改革，而不只是增加女性人数，还要改变评价体系和日常文化。",
              "如果连最保守的军队都开始谈性别平等，说明其他行业的借口更站不住脚。军队中的变化可能产生示范效应，让更多机构重新审视自己的性别盲区。"
            ],
            "why": "在强调纪律和服从的军队里讨论女性晋升和效能，本身就是对旧结构的挑战。",
            "en": {
              "t": "Improving women's effectiveness in the military to advance gender equality",
              "d": "Calls to enhance women's roles and effectiveness in military settings aim to promote gender equality.",
              "body": [
                "A report highlights efforts to improve women's effectiveness and equality in the military. It discusses structural barriers to advancement.",
                "As a male-dominated institution, the military requires targeted reforms to address discrimination and promote women's progress."
              ]
            },
            "img": "assets/img/workplace.png",
            "src": "Vietnam.vn",
            "url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxQWGd0ODMxOVdLTmwzQVJaQzJpZFNNeG1uQWFLbGZmSEhMWDRRTmhhM2ZFVng3aVVkLWdvRUVQM1NrNW9yVWt4NHhZRnUzR1dUZk1MSDZ1R0EyYWpDMVNRVjExTW4xSHQ2ME15eXlPRFZYb1M1RnF2bWdGUnhJN0FTUkVzcjJOZ2p0NXVTaktGMmZNLWlUTG8wcnFlZTVDRHBsV3RxVzBsS3JHTU1YaG1Z?oc=5",
            "region": "东南亚"
          }
        ]
      }
    ]
  },
  {
    "id": "002",
    "date": "2026-09-18",
    "period": "2026.09.14 – 2026.09.20",
    "title": "性别平等倒计时与女性行动",
    "summary": "联合国警告性别平等仍需171年，韩国拟批准堕胎药，美国得州与南非案件凸显女性健康与安全危机；埃及、法国、巴西等地从职场、世俗性与地方治理推进权利讨论。",
    "en": {
      "title": "Gender Equality Countdown and Women's Actions",
      "summary": "UN warns gender parity is still 171 years away, South Korea plans to approve abortion pills, cases in Texas and South Africa expose health and safety crises; Egypt, France and Brazil advance rights debates."
    },
    "img": "assets/img/womens-rights.png?v=3",
    "watch": {
      "name": "Michèle Vianès",
      "name_en": "Michèle Vianès",
      "role": "女性权利与世俗主义评论者",
      "role_en": "Commentator on women's rights and secularism",
      "region": "欧洲",
      "why": "她在里昂媒体访谈中提出，世俗性是女性自主的必要条件而非充分条件，将宗教约束与制度支持放在同一分析框架里，为法国争论提供更平衡的视角。",
      "why_en": "She argued that secularism is necessary but not sufficient for women's autonomy, linking religious constraints with institutional support.",
      "url": "https://news.google.com/rss/articles/CBMi5AFBVV95cUxQQlhGbWs4S3VZWC15WmF2YXQ2a0l0eGh0YTVCT2VwMjUzZmRwOVNvRjkxTjAwYVFycmFXdFRDQjNuOXlwZkFrbHBmQXVqaS12Tm1EY090Nl9ETWR6TVlqRDQwS0ZkTFh6STJtcGpzRXhwRVd4ZVVKSmEzdEg0TDVBcFdnWkVyMFUwVWtob2YzRWs3bzZYeGxtOEozb3BuS3h3bTRRYm9pakxnRUIxWWh2NzRlbnBZSU5GaDdxSlBBSDNBclBkWmF2Y3Q3b0VZTWZHallBc2dLdWJjZVdVai12ZE9ITWw?oc=5",
      "img": ""
    },
    "picks": {
      "film": "出走的决心",
      "book": "第二性",
      "art": "弗里达·卡罗"
    },
    "sections": [
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "002-1",
            "t": "联合国警告：性别平等仍须171年",
            "d": "联合国新报告警告，女性权力正被削减，按当前速度实现全面性别平等还需171年，多个领域出现倒退。",
            "body": [
              "联合国最新报告警示，女性在领导职位与公共领域的权力正在被削减，按当前速度实现全面性别平等还需171年。报告指出多个国家女性政治和经济参与度下降，制度性承诺出现倒退。",
              "报告将倒退归因于部分国家削弱妇女权利机构、反性别议程抬头以及气候与冲突危机中对女性的忽视。过去几年女性在议会、企业高管和司法系统的比例增长缓慢，某些地区甚至回落。",
              "这一倒计时并非抽象数字；它意味着出生在今天的女孩在其有生之年仍可能面对法律、薪资与安全的不平等。报告呼吁把女性权利纳入财政与社会政策核心，而非作为边缘议题。"
            ],
            "why": "171年的推算把遥远的不平等变成一个可感知的时间长度，暴露承诺与行动的巨大落差。",
            "en": {
              "t": "UN: Gender Equality Still 171 Years Away",
              "d": "A new UN report warns women's power is being cut back, and at current pace full gender parity will take 171 years.",
              "body": [
                "The UN says women's power in leadership and public life is being cut back, with full gender equality 171 years away at the current pace. Several countries saw declines in women's political and economic participation.",
                "The report blames weakened women's rights institutions, rising anti-gender agendas, and the neglect of women in climate and conflict crises. It calls for women's rights to be central to fiscal and social policy."
              ]
            },
            "img": "assets/img/podium.png?v=3",
            "src": "Devdiscourse",
            "url": "https://news.google.com/rss/articles/CBMiyAFBVV95cUxOM3JCYklQUm53TWd3VDFHYkR5aldBVlA1WGdxWE5iYklzd21oT3p4U25wQ2hQV09DWTBjd0ZwN3k1MHF0T0F1eEpUYzVRYmtvdThTWEI5ZGtPcUxpWF9HRVppTEVRUGxCTG04SWhSTEl4b3R1NGZ1MW80YmtmZDVKMUNvUzFHZG4xSTlvRDZyeUtVZWRqTVUxUDJGdEVoUXNlTGdRUDFpWTh4SlVSbDRwUVdkNS1FcWZ3US01cmt4aTVZS1ZnSERKd9IBzgFBVV95cUxObVAxTjNCeG43WW9qb0NjYVJVc0JOV29qdThWWS0zdFZlNUZMNGh4RGE3QWJJSG9sY1B4YWxDaWJ5Wk5jdXdUS1hWd3o4dVNXbmpXWFpFNkFQVVowcmtiTGJYTnZrdnBSbUlhTVE3MGtidHVIMENVY0FfWDZFdmV5WVRYY3lvQVBDaDdkZDJvdTJVOEx5UWJ4VWQ2di1OaXd2eG8xV3dRem1Dd3Q0SV9pSERBUUIzaGRJZm50QS1CYTdXZ1lZdkxCa0ZYbmE1QQ?oc=5",
            "region": "全球"
          }
        ]
      },
      {
        "cat": "生育权利",
        "en_cat": "Reproductive Rights",
        "items": [
          {
            "id": "002-2",
            "t": "韩国拟明年批准堕胎药",
            "d": "韩国计划明年批准药物堕胎，结束多年仅允许手术堕胎的限制，改善女性终止妊娠的可及性与隐私。",
            "body": [
              "韩国政府计划在明年批准堕胎药的使用。此前药物堕胎在韩国长期未获正式许可，有需要的女性多依赖手术或其他路径，在时间与费用上承受额外负担。",
              "韩国宪法法院此前已裁定将堕胎全面入罪违宪，但配套立法与药品审批推进缓慢。医学上，药物终止妊娠常用于孕早期，侵入性较低且隐私性更高，但其合法化需要配套的处方与随访制度。",
              "若获批，韩国女性将多一种不必进入手术室的选择，这在医疗资源集中在都市的地区尤其重要。争议在于药品上市后的费用是否纳入医保，以及偏远地区能否获得规范用药指导。"
            ],
            "why": "韩国堕胎早已非罪，药物堕胎却拖到明年才可能获批，法律与医疗选项长期脱节。",
            "en": {
              "t": "South Korea Expected to Approve Abortion Pills Next Year",
              "d": "Seoul plans to approve medication abortion, expanding options beyond surgery after years of delay.",
              "body": [
                "South Korea plans to approve abortion pills next year, giving women a non-surgical option after long delays. The move follows a court ruling that criminalizing abortion was unconstitutional.",
                "Medication abortion is used for early pregnancy and offers more privacy, but approval requires prescription and follow-up systems. Cost coverage and access outside major cities remain contentious."
              ]
            },
            "img": "assets/img/body-choice.png?v=3",
            "src": "yahoo.com",
            "url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxPbmw2cVFack9UMnBpcXFwaU9jMzYyTkttZV9ya3MxR3VEdHlGcmJsYVdyUmN6OElqLUpUckdYM0tCNUpKLURvd1hnN2ZSMFJKUTNZMW9yX1ByRWtqRFkyRWxid2xlR0I0aE9rYm5lQVJNNXhyNGdnQ0o2bVlYY0ZZRGNSSHFSODZ6OG8xVnhIWFpTaFE?oc=5",
            "region": "东亚"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "002-3",
            "t": "诉讼：得州堕胎禁令导致孕妇死亡",
            "d": "美国得州一名孕妇据称因堕胎禁令延误救治而死亡，其家属提起诉讼，再度引发对孕产健康与限制性法律冲突的关注。",
            "body": [
              "一项在美国得州提起的诉讼称，该州堕胎禁令导致一名孕妇死亡。原告主张医疗人员因法律风险未能及时提供终止妊娠处理，延误了必要治疗，最终造成悲剧。",
              "得州实施严格的堕胎限制，许多医生在高额罚则与刑事风险下，即使面对健康受威胁的孕妇也趋于保守，孕产急救面临不确定性。",
              "这类案件将抽象的堕胎法律转化为可验证的医疗后果，可能影响后续司法审查与立法辩论。它也促使公众关注：在限制堕胎的州，妊娠并发症和产科急症是否得到同等保护。"
            ],
            "why": "死亡诉讼把堕胎争论从道德立场拉回到医疗现实，法律可能正在产生直接伤害。",
            "en": {
              "t": "Lawsuit: Texas Abortion Ban Caused Pregnant Woman's Death",
              "d": "A lawsuit in Texas claims the state's abortion ban led to a pregnant woman's death by delaying necessary care.",
              "body": [
                "The suit says medical providers feared legal consequences and failed to provide timely termination, leading to the woman's death. Texas has strict abortion limits with high penalties.",
                "The case turns abstract abortion law into measurable health outcomes and may influence judicial review. It raises questions about equal protection for pregnancy complications in restrictive states."
              ]
            },
            "img": "assets/img/body-choice.png?v=3",
            "src": "NBC News",
            "url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxQUTYxZUUxVi1hZmFZQVRKYllTNGdyOXMwNmJfa3VyRTlkNTVGTHhxS2dpNGJBa0dhcmpJQkZ2dVlYZ0FJRE9QLUFQV0Z1d05BR1J1Tlh3OExQZXRnd01MSmR4Yms3Q2YwdzlCc1hSOXFkQTlaMFg2WDhkUTZXR3E2RUZLcWxpLThrSFgtckdNdXdXNHRESTFRMWxLYUFsQ3hDeGpETlNORklsdEtOd0FyekVvSndDZw?oc=5",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "002-4",
            "t": "南非系列杀害女性案发现第九具遗体",
            "d": "南非调查针对女性的连环杀害案时，发现第九具女性遗体，性别暴力问题再度成为全国焦点。",
            "body": [
              "南非警方在调查一系列以女性为目标的杀害案件时，发现第九具女性遗体。尸体被发现地点与先前案件存在关联，警方尚未确认是否同一凶手，但已成立专案组。",
              "南非长期面临高发的基于性别的暴力与杀害。犯罪率高企、执法资源不足和贫困使女性处于风险之中，家暴与陌生人暴力交织，许多案件未能及时侦破。",
              "连续发现遗体暴露出女性人身安全的系统性危机，民间组织呼吁将性别暴力视为国家紧急状态。案件也促使公众质疑警方在早期是否忽视失踪报案与社区线索。"
            ],
            "why": "九具遗体并非孤立凶案，而是同一地区女性不断遇害的连续信号。",
            "en": {
              "t": "Ninth Body Found in South Africa Serial Killings of Women",
              "d": "South African police found a ninth body while probing a series of killings targeting women, intensifying focus on gender-based violence.",
              "body": [
                "The body was found in an area linked to previous cases, and police have formed a task team. South Africa faces high rates of gender-based violence, with many cases unsolved.",
                "The deaths expose a systemic crisis in women's safety, and activists demand that gender violence be treated as a national emergency. Questions are raised about early police response to missing women."
              ]
            },
            "img": "assets/img/women-power.png?v=3",
            "src": "Al Jazeera",
            "url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxPbkpjbG9sSFdwSDJyRDdQX1FVX3JHbWtTbUR4bWZSN2xxWWFlbXdHTG56SzZXM2VOaFUxRHdPLVdxZ3lMNGhyRjQwLVkxNndISU9BTFJ1VHhydUVqMXNabFoxTGNVcG5nbldjRU4yNUpRZGNBdWgzY3gxdnBuc1BVem1zWDJEVmNSR2piQ0tQdUkxcUF1dklXRlRZTHBzdzVyOHZybjdDajNCQdIBrwFBVV95cUxNb2Z5MDNtYk5SUzVyRjRsV2RZSDZWbUd0U3pwU1lweFpnb1dmelduRkNDbjJkcW11b1V1blkzbU9McHpfcURWWk0zN25jM0Z5RDhMOVBMX0RxV203SFVqcTNpWHZEeGVUM0kzS0hNSFRBVjNuUm1IaTRvSHAtemRuZkFnMmlxOU8za2F5NnNhUzQzdS1aMFdvdFZzM3FjQjhqODhRMzVScVBsQ0xrUWw4?oc=5",
            "region": "非洲"
          },
          {
            "id": "002-5",
            "t": "法国评论：世俗性是女性自主的必要条件而非充分条件",
            "d": "里昂媒体刊出Michèle Vianès访谈，认为世俗性保护女性免受宗教约束，但不是女性自主的充分条件，还需制度与教育支持。",
            "body": [
              "法国评论者Michèle Vianès在里昂媒体访谈中表示，世俗性本身不足以让女性成为自主个体，但它是不可或缺的条件。她认为剥离宗教对公共生活的控制，为女性独立选择创造了空间。",
              "在法国，围绕穆斯林头巾、性别平等与共和价值观的争论持续多年。世俗主义常被不同阵营用作工具，或强调个体自由，或强调公共秩序，女性权益处于交叉地带。",
              "该观点提出一个平衡点：反对宗教对女性的强制，但也要警惕用世俗主义压制文化身份或忽视经济结构。女性自主需要教育、就业和反歧视法律的共同支撑。"
            ],
            "why": "把世俗性定位为条件而非答案，跳出了宗教自由与女性权利非此即彼的简单对立。",
            "en": {
              "t": "French Commentator: Secularism Is Necessary but Not Sufficient for Women's Autonomy",
              "d": "Michèle Vianès argues in Lyon Capitale that secularism is an indispensable condition but not a complete answer for women's autonomy.",
              "body": [
                "She says removing religion from public life creates space for women's independent choices. In France, debates over headscarves and republican values often use secularism as a political tool.",
                "Her position balances opposition to religious coercion with concern about using secularism to suppress cultural identity. Autonomy requires education, employment and anti-discrimination law."
              ]
            },
            "img": "assets/img/women-power.png?v=3",
            "src": "Lyon Capitale",
            "url": "https://news.google.com/rss/articles/CBMi5AFBVV95cUxQQlhGbWs4S3VZWC15WmF2YXQ2a0l0eGh0YTVCT2VwMjUzZmRwOVNvRjkxTjAwYVFycmFXdFRDQjNuOXlwZkFrbHBmQXVqaS12Tm1EY090Nl9ETWR6TVlqRDQwS0ZkTFh6STJtcGpzRXhwRVd4ZVVKSmEzdEg0TDVBcFdnWkVyMFUwVWtob2YzRWs3bzZYeGxtOEozb3BuS3h3bTRRYm9pakxnRUIxWWh2NzRlbnBZSU5GaDdxSlBBSDNBclBkWmF2Y3Q3b0VZTWZHallBc2dLdWJjZVdVai12ZE9ITWw?oc=5",
            "region": "欧洲"
          },
          {
            "id": "002-6",
            "t": "澳大利亚性别平等排名创史上最高",
            "d": "澳大利亚在最新性别平等排名中取得有史以来最好成绩，男女在教育、就业与政治领域的差距缩小，但仍未完全消除。",
            "body": [
              "澳大利亚在最新发布的性别平等排名中，男女平等程度创下有记录以来最高。报道显示，该国在教育程度、劳动参与和政治代表性上的性别差距有所缩小。",
              "澳大利亚在女性教育水平上长期领先，但职场隔离、无偿照料负担和薪资差距仍存在。排名提升更多反映部分领域改善，而非结构性障碍的全面消除。",
              "排名可作为政策参考，但也可能掩盖边缘群体中差距扩大的现实。移民、原住民和低收入女性的处境未必与平均值同步改善，需要更细化的数据评估。"
            ],
            "why": "排名提升容易制造乐观，但平均值会掩盖特定女性群体的停滞甚至倒退。",
            "en": {
              "t": "Australia Records Best-Ever Gender Equality Ranking",
              "d": "Australia achieved its highest gender equality ranking, but structural gaps in work and care remain hidden by averages.",
              "body": [
                "Improvements in education, participation and political representation drove the ranking, but job segregation and pay gaps persist.",
                "The average may mask widening inequality for migrants, Indigenous and low-income women, requiring more granular data."
              ]
            },
            "img": "assets/img/women-power.png?v=3",
            "src": "Yahoo News Australia",
            "url": "https://news.google.com/rss/articles/CBMiekFVX3lxTE5sRnp6UHV3R2FISnRQbklMWTVOOG9RZTZJeDlkaFA0UEQxdWhocFVwUGVscGhRWDZ2Q3VmNkhjbWhoelJoTkwyS0FNYThnV2xteXBQWDBVUnJ6RkwzUm45Z0RobHFKUldyWjhuOEthQmo4OWlQUmdIWU93?oc=5",
            "region": "大洋洲"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "002-7",
            "t": "埃及媒体讨论女性薪酬权与决策参与",
            "d": "埃及官方媒体刊文讨论女性获得同等报酬与参与决策的权利，呼吁在经济与治理中推动性别平等。",
            "body": [
              "埃及国家媒体发表文章，讨论女性在职场获得同等报酬和参与决策的权利。文章指出，女性经济参与虽有进展，但薪资差距和决策层中的缺席仍限制其影响力。",
              "中东多国女性劳动参与率低于全球水平，文化规范和育儿责任常将女性挤出正式就业。决策结构中的男性主导使涉及女性利益的政策难以被优先考虑。",
              "文章将薪酬与决策权联系起来，强调经济赋权不仅关乎个人收入，也改变家庭和社会中的权力分配。实现这些权利需要法律执行与企业治理的持续压力。"
            ],
            "why": "官方媒体主动讨论薪酬与决策权，说明该议题已进入体制话语，但仍停留在呼吁层面。",
            "en": {
              "t": "Egyptian Media Discuss Women's Right to Equal Pay and Decision-Making",
              "d": "Egypt's state media published an article on women's equal pay and participation in decision-making, urging progress in the economy and governance.",
              "body": [
                "The article notes that despite women's economic advancement, wage gaps and absence from decision-making limit their influence. Cultural norms and care responsibilities push women out of formal employment.",
                "Linking pay with decision-making shows economic empowerment changes power in family and society. Progress requires legal enforcement and corporate governance pressure."
              ]
            },
            "img": "assets/img/workplace.png?v=3",
            "src": "الهيئة الوطنية للإعلام",
            "url": "https://news.google.com/rss/articles/CBMi4AJBVV95cUxORzdlZXR0eXh4SkQ2aEc3U1ZQRW9DUU8zdTVxRy1yRi03NmUtNTNqWXlqYkxkV0NGVVlWXzhYbTJqa2dmTjFVZU1NSEJPOVlocjhYTlFvR3Z2aUstS2ZwbUpyZi1sakVUdnBmVkN4Ump4cHEtY0laWDRlWTBteGlqRkYzSjBZWGZRRXd4QUgwYXAzSjJXV2ZGQWNwUlFHTmwya0UydDhIQThuQTltWjMwQXhPa0Y5WmZ6OExpcGdQVHU4d29WRXVlWkQ0RjRxbFhSbTBTT0Q1ZnNjeVRObkxDWWNBclJjS2pHbmo2YzBKUkJUbDNaOXRkeVRVYjZqQUhvTDZVbzlvQXVjTU5CZGdVSDZfazdud3dELVVMNWVoaGZvUWRhSHc3Ql9EcVhNY1VNOE9BTVRMS1FzWEtKb25LZnVRaFB4enhFRnNvQWNTV1lReUdUT1kya1lWdGdKeVow?oc=5",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "002-8",
            "t": "巴西马利利亚扩大妇女权利委员会社会参与",
            "d": "巴西马利利亚市扩大妇女权利委员会的社会参与，加强民间组织在政策制定中的角色，提升性别议题地方治理代表性。",
            "body": [
              "巴西马利利亚市政府宣布扩大妇女权利委员会的社会参与，吸纳更多民间组织与女性代表进入咨询与决策过程。该举措旨在让地方性别政策更贴近实际需求。",
              "巴西在妇女权利和反家暴领域有较高法律标准，但政策执行常受地方财政与保守势力影响。市政委员会是连接法律与社区的重要机制，此前常因代表性不足而功能有限。",
              "扩大参与有利于将分散的妇女服务与诉求纳入制度化渠道，但真正的挑战在于委员会建议能否转化为预算与行动。地方治理的透明度与执行承诺决定其成效。"
            ],
            "why": "妇女委员会扩权看似程序性调整，实则改变谁能在地方政策中发声的权力分布。",
            "en": {
              "t": "Marília Expands Social Participation in Women's Rights Council",
              "d": "The Brazilian city of Marília expanded social participation in its Municipal Council for Women's Rights, strengthening civil society's role in policy.",
              "body": [
                "The move brings more civil organizations and women representatives into consultation and decision-making, aiming to align local gender policy with needs.",
                "The challenge is translating council recommendations into budget and action. Local transparency and enforcement will determine whether participation leads to real change."
              ]
            },
            "img": "assets/img/womens-rights.png?v=3",
            "src": "conexaomarilia.com.br",
            "url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxNTEpIdU9hRFkyeTlITkczWXIzNEFwbXo0eWsxZ0taUEJNSV83cmZ6ekxWQ2Z5TElOZnNlTGFoWWgzMUJSbm85UWJqOFBDS1lLLV9CUFNydjZQWHd5aTBvcEREMHp3ZTJWbjd0dnZlc0NGaEI5d0FXd3lnWjl1LTc3ZnI1U2hDUVpHSGthRWUxOV9ldTNkWWcybXMtNWZ0WHhSdnRBdGkxYVZobUlUdHdwSHZSVEhuaTRROXd3aVQyckcwd2Z4?oc=5",
            "region": "拉美"
          },
          {
            "id": "002-9",
            "t": "斯里兰卡评论：女性权利关乎实质平等",
            "d": "斯里兰卡媒体刊文指出，女性权利的核心是实质平等而非仅形式平等，需消除结果上的差距和结构性障碍。",
            "body": [
              "斯里兰卡媒体评论指出，女性权利不能停留在法律条文的形式平等，而应追求实质平等。作者强调，即使法律禁止歧视，资源和机会分配上的差距仍使女性处于不利地位。",
              "南亚多国在宪法与劳动法中都有平等条款，但土地继承、非正式就业和家庭照料的不平等使女性难以实现经济独立。性别配额等政策往往面临实施软化和地方阻力。",
              "实质平等的概念要求正视历史累积的不利，并在就业、教育、社会保障等方面采取积极措施。这对政策制定者提出更高标准，也引发关于特殊措施是否造成反向歧视的争论。"
            ],
            "why": "把焦点从权利义务拉向结果差距，暴露了纸面平等与实际生活之间的脱节。",
            "en": {
              "t": "Sri Lankan Commentary: Women's Rights Are About Substantive Equality",
              "d": "A Sri Lankan article argues that women's rights require substantive equality, not just formal legal provisions, to close outcome gaps.",
              "body": [
                "Even where discrimination is banned, gaps in resources and opportunity keep women disadvantaged. South Asian legal equality often fails against unequal land, informal work and care burdens.",
                "Substantive equality demands positive measures in employment, education and social protection, but also raises debate about reverse discrimination."
              ]
            },
            "img": "assets/img/womens-rights.png?v=3",
            "src": "themorning.lk",
            "url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE1xRk12UURFUzFyVW1PTHJLanlRQ0FNWXhjcVJQaXFQcDZLa3BKN1B5UHVtXzNTc0pZV3JNN2U4aUZhTWd4MFNOaWk3ZGV5dERyZkdTem9pY2g1cTRfMzVremxHdjVMZw?oc=5",
            "region": "南亚"
          }
        ]
      },
      {
        "cat": "体育",
        "en_cat": "Sports",
        "items": [
          {
            "id": "002-10",
            "t": "菲律宾女篮亚运会首战力克哈萨克斯坦",
            "d": "菲律宾Gilas女篮在亚运会首场比赛中大胜哈萨克斯坦，为赛事取得开门红，团队表现亮眼。",
            "body": [
              "菲律宾Gilas女篮在亚运会首场比赛中击败哈萨克斯坦队，以强势表现开启赛事征程。球队在攻防两端占据主动，为晋级目标奠定基础。",
              "东南亚女子篮球长期缺乏曝光与资源，菲律宾近年通过海外训练和联赛改革提升竞争力。国家队成绩被视为推动女性参与体育和争取职业机会的重要窗口。",
              "女子比赛的成绩能吸引更多年轻女性投身运动，但奖牌之外，薪酬、转播和赞助的不平等仍是区域女篮面临的共同困境。赛事曝光带来的关注度能否转化为长期投入仍需观察。"
            ],
            "why": "女篮国家队大胜不易，但这类消息通常只在综合运动会期间得到短暂关注。",
            "en": {
              "t": "Philippines' Gilas Women Dominate Kazakhstan in Asian Games Opener",
              "d": "The Philippine women's basketball team beat Kazakhstan in its first Asian Games match, starting the campaign strongly.",
              "body": [
                "The team controlled both ends and set a foundation for advancing. Southeast Asian women's basketball has lacked exposure and resources, with recent reforms boosting competitiveness.",
                "Sustained funding and media visibility remain challenges beyond medals. The performance may inspire young women but needs institutional support to translate into long-term change."
              ]
            },
            "img": "assets/img/women-power.png?v=3",
            "src": "ABS-CBN",
            "url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxNb1NuTFpPN2NwaWVpTWZKaXhHcjJ0aFdKbFc0enpmMk13T0hvUXN3aEhfMlBMSk9mNV96Z2lvU2VYTzJsVk00R0tvOVM0Q2RQUHVOOHB6NzFVM3JyWWtrWkllQ3ZZaHlYUkltN2RWQThSSGU0bHhCSHlHOGVFRlpaakdqYk5ERmFub0x4LVQ2eXlPdkNoYTNhR1IxN0M2WXRUVF9kbkp0VGxCY2wwVE9hVFJCTFd1dTJ6aDlWVjB2clNfYzQ?oc=5",
            "region": "东南亚"
          }
        ]
      }
    ]
  },
  {
    "id": "001",
    "img": "assets/img/womens-rights.png?v=3",
    "date": "2026-09-17",
    "period": "2026.09.14 – 2026.09.20",
    "title": "她照亮历史：金狮、法案与“120年”之问",
    "en": {
      "title": "She Lights Up History: A Golden Lion, a New Law, and the 120-Year Question",
      "summary": "This week's global roundup: May el-Toukhy wins Venice's Golden Lion, France moves to tighten sexual-violence laws, the WEF warns gender parity is still 120 years away, and Mexico's abortion win inspires the US."
    },
    "summary": "本期覆盖全球、欧洲、北美、拉美、中东、非洲、东亚、南亚、大洋洲与中国：梅尔·图琪摘金狮，法国推进打击性暴力法案，世经论坛警告全球性别平等还需120年，墨西哥堕胎权胜利启示美国，日本性别平等排名继续G7垫底。",
    "sections": [
      {
        "cat": "国际",
        "en_cat": "International",
        "items": [
          {
            "id": "001-1",
            "img": "assets/img/vote.png?v=3",
            "t": "世界经济论坛：全球性别平等还需120年",
            "d": "世界经济论坛最新报告警告：按当前速度，全球性别平等仍需要约120年才能实现，呼吁各国加快缩小差距。",
            "en": {
              "t": "WEF: Global Gender Parity Is Still 120 Years Away",
              "d": "The World Economic Forum's latest report warns that at the current pace, full global gender parity will take about 120 years — and urges governments and business to accelerate.",
              "body": [
                "\"Gender parity is still 120 years away.\" That is the sobering headline of the World Economic Forum's latest Global Gender Gap Report, which tracks gaps in economic participation, education, health and political empowerment.",
                "The widest gap remains in economic participation: unequal pay, the leadership ceiling and the unequal distribution of unpaid care work continue to slow women's advancement. Education gaps have largely closed — yet that progress has not automatically translated into equality at work and in decision-making.",
                "The report urges governments and companies to treat gender equality as a core agenda, not a side topic: expanding paid parental leave, raising women's representation on boards and in parliaments, and investing in women's health and digital skills."
              ]
            },
            "body": [
              "“全球性别平等还需120年。”这是世界经济论坛最新一期全球性别差距报告给出的判断。报告追踪经济参与、教育、健康与政治赋权四大维度，指出全球性别差距虽在缓慢收窄，但速度远不足以让这一代人看到终点。",
              "报告特别指出，经济参与与机会是差距最大的领域之一：同工不同酬、职业天花板与照护劳动的不平等分配，仍在系统性拖慢女性进入关键岗位的速度。教育维度的差距已基本弥合，但并未自动转化为职场与决策层的平等。",
              "报告呼吁各国政府与企业将性别平等纳入核心议程，而不仅是“附加议题”：扩大带薪育儿假、提高女性在董事会与政坛的比例、投资女性健康与数字技能，都被列为加速路径。"
            ],
            "src": "TRT中文",
            "url": "https://www.trtzhongwen.com/article/1e667f50d109",
            "region": "全球"
          },
          {
            "id": "001-2",
            "img": "assets/img/podium.png?v=3",
            "t": "联合国妇女署出席第81届联合国大会",
            "d": "联合国妇女署在联大期间发声：性别平等议程“从未如此相关”，呼吁以国家领导力与持续伙伴关系推进妇女议题。",
            "en": {
              "t": "UN Women at the 81st UN General Assembly",
              "d": "At this year's General Assembly, UN Women declares that the gender-equality mandate has \"never been more relevant\", calling for national leadership and sustained partnership.",
              "body": [
                "As the 81st session of the UN General Assembly convenes, UN Women has issued a clear message: the gender-equality mandate is more urgent than ever. From women and girls in conflict zones to women workers hit hardest by economic crises, the cost of inequality is increasingly visible.",
                "\"You gave us a mandate that has never been more relevant,\" UN Women said, urging member states to back commitments with national leadership, institutions and sustained funding — especially as progress on Sustainable Development Goal 5 lags.",
                "During the Assembly, UN Women will hold side events and high-level dialogues on women's economic empowerment, ending violence against women, and women's participation in peace and security."
              ]
            },
            "body": [
              "在第81届联合国大会召开之际，联合国妇女署发布媒体公告与讲话，重申性别平等在全球议程中的优先地位。妇女署指出，从冲突地区的妇女与女童，到经济危机中首当其冲的女性劳动者，性别不平等的代价正在被越来越清晰地看见。",
              "妇女署强调，“你们赋予我们的使命从未如此相关”。在实现2030可持续发展目标（尤其是目标5：性别平等）的进程明显滞后的背景下，妇女署呼吁成员国拿出国家层面的领导力，并以制度与资金的双重投入兑现承诺。",
              "本届联大期间，妇女署将围绕妇女经济赋权、结束针对妇女的暴力、以及妇女在和平与安全中的参与等议题开展系列边会与高级别对话。"
            ],
            "src": "UN Women",
            "url": "https://www.unwomen.org/en/news-stories/media-advisory/2026/09/un-women-at-the-81st-session-of-the-un-general-assembly-unga-81",
            "region": "全球"
          },
          {
            "id": "001-3",
            "img": "assets/img/workplace.png?v=3",
            "t": "利比里亚：300万美元倡议推动女性领导力与和平建设",
            "d": "联合国妇女署与合作伙伴启动300万美元倡议，支持利比里亚女性在领导力、司法与和平建设中的参与。",
            "en": {
              "t": "Liberia: US$3 Million Initiative to Advance Women's Leadership and Peacebuilding",
              "d": "UN Women and partners roll out a US$3 million initiative to strengthen Liberian women's participation in leadership, justice and peacebuilding.",
              "body": [
                "UN Women and partners have launched a US$3 million initiative in Liberia focused on three pillars: women's leadership, justice and peacebuilding. Liberia made history in 2006 by electing Africa's first female head of state, yet women's share of decision-making has not kept growing in the post-war years.",
                "The initiative will build the capacity of grassroots women's organisations, support women candidates in local governance, and improve the justice system's response to gender-based violence. In peacebuilding, women's voices will be woven into community mediation and national dialogue mechanisms.",
                "As UN Women's regional office puts it, in post-conflict countries every additional seat for women in peace processes makes agreements more durable — so this investment is aimed squarely at sustainable peace."
              ]
            },
            "body": [
              "联合国妇女署与合作伙伴宣布，在利比里亚启动一项总额300万美元的新倡议，聚焦三个方向：女性领导力、司法正义与和平建设。利比里亚曾在2006年选出非洲首位民选女总统，但战后的重建进程并未让女性在决策层的占比持续扩大。",
              "倡议将支持基层女性组织的能力建设，帮助女性候选人参与地方治理，并推动司法系统对性别暴力案件的回应。和平建设部分则将女性的声音纳入社区冲突调解与国家对话机制。",
              "妇女署非洲区域办公室表示，在冲突后国家，女性参与和平进程每增加一分，和平协议的可持续性就提高一分——这笔投资因此被看作对“可持续和平”的直接投入。"
            ],
            "src": "UN Women Africa",
            "url": "https://africa.unwomen.org/en/stories/news/2026/09/un-women-and-partners-roll-out-us3-million-initiative-to-advance-womens-leadership-justice-and-peacebuilding-in-liberia",
            "region": "非洲"
          }
        ]
      },
      {
        "cat": "政策与法律",
        "en_cat": "Policy & Law",
        "items": [
          {
            "id": "001-4",
            "img": "assets/img/women-power.png?v=3",
            "t": "法国：受“莉安娜案”推动，打击性暴力法案10月审议",
            "d": "在社会舆论推动下，法国打击性暴力法案将于10月进入审议，强化对性暴力犯罪的追诉与受害者保护。",
            "en": {
              "t": "France: Sexual-Violence Bill to Be Reviewed in October, Driven by the 'Liana Case'",
              "d": "Spurred by a high-profile case and public pressure, a French bill strengthening prosecution of sexual violence and victim protection heads to parliamentary review in October.",
              "body": [
                "According to Oushinet (European Times), a French bill toughening the fight against sexual violence will enter parliamentary review in October. Its acceleration is widely linked to the nationwide outcry over the \"Liana case\", which cast doubt on how the justice system handles sexual-violence complaints.",
                "The bill aims to lower evidentiary and prosecution thresholds, extend limitation periods for certain offences, and strengthen procedural protection and support for victims. Advocates argue France's current consent standards and procedures place an unreasonable burden on survivors.",
                "After years of back-and-forth over consent age and the legal definition of sexual violence, this bill — if passed — would rank among the most significant French legislative steps of the post-#MeToo era."
              ]
            },
            "body": [
              "据欧洲时报报道，法国一项旨在加强打击性暴力的法案将于10月进入议会审议。舆论普遍认为，该法案的加速推进与近期引发全国关注的“莉安娜案”直接相关——这起案件让公众对司法系统处理性暴力案件的方式提出强烈质疑。",
              "法案的核心方向包括：降低性暴力案件的举证与追诉门槛、延长部分罪行的追诉时效，以及强化对受害者的程序保护与援助。支持者认为，法国现行的“同意”认定标准与办案流程对受害者过于苛刻。",
              "过去几年，法国围绕“同意年龄”与性暴力定义的立法讨论反复拉锯。此次法案若获通过，将成为该国#MeToo时代以来最重要的性暴力立法进展之一。"
            ],
            "src": "欧洲时报",
            "url": "https://www.oushinet.com/static/content/france/2026-09-02/1544740884166357230.html",
            "region": "欧洲"
          },
          {
            "id": "001-5",
            "img": "assets/img/womens-rights.png?v=3",
            "t": "《浙江省妇女权益保障条例》正式落地",
            "d": "条例施行后，浙江多地启动普法基层行活动，推动妇女权益保障从纸面走向实践。",
            "en": {
              "t": "Zhejiang's Regulation on Women's Rights Protection Takes Effect",
              "d": "With the new regulation in force, Zhejiang launches grassroots legal-awareness campaigns to turn women's rights protection from paper into practice.",
              "body": [
                "Zhejiang Province's Regulation on the Protection of Women's Rights and Interests took effect this month, adding local detail to the national law — covering employment, marriage and family, personal safety and property rights, and spelling out the responsibilities of employers, grassroots organisations and government departments.",
                "To support implementation, Zhejiang has launched community-level legal-awareness campaigns — talks, case exhibitions and free legal clinics that translate legal language into everyday terms. A second round is already underway in districts such as Xiaoshan in Hangzhou.",
                "The rollout is seen as part of a chain from national legislation through local regulation to grassroots enforcement — because the life of a law, ultimately, lies in its implementation."
              ]
            },
            "body": [
              "《浙江省妇女权益保障条例》本月正式施行，成为继国家上位法修订后，地方层面配套落地的又一重要法规。条例细化了妇女在就业、婚姻家庭、人身安全与财产权益等方面的保护条款，并明确了用人单位、基层组织与政府部门的责任分工。",
              "为配合条例落地，浙江多地启动“普法基层行”活动，通过社区宣讲、案例展板与法律咨询，把条款翻译成普通家庭听得懂的语言。活动第二期已在杭州萧山等区县展开。",
              "地方条例的密集出台，被视为中国妇女权益保障“国家立法—地方配套—基层执行”链条补全的信号：法律的生命，正在于落地。"
            ],
            "src": "澎湃新闻",
            "url": "https://www.thepaper.cn/newsDetail_forward_34031959",
            "region": "中国"
          },
          {
            "id": "001-6",
            "img": "assets/img/body-choice.png?v=3",
            "t": "美国：联邦上诉法院再次审理米非司酮案",
            "d": "针对堕胎药物米非司酮的诉讼再度进入联邦上诉法院，ACLU呼吁驳回“毫无根据”的挑战。",
            "en": {
              "t": "US: Federal Appeals Court Hears Mifepristone Challenge — Again",
              "d": "The long-running lawsuit against the abortion pill mifepristone returns to a federal appeals court, with the ACLU urging judges to reject a \"baseless\" challenge.",
              "body": [
                "The legal battle over mifepristone has returned to a federal appeals court. Since the Supreme Court dismissed standing in 2024, anti-abortion groups have mounted a fresh challenge targeting the FDA's decades-old approval and regulation of the drug.",
                "The ACLU calls the case \"baseless\", citing decades of research on the drug's safety, and warns that restricting mifepristone would deal a heavy blow to medication abortion nationwide — especially in states where clinic access has already collapsed.",
                "Medication abortion now accounts for more than 60% of abortions in the United States. The case is being watched as a key test of reproductive rights in the post-Roe era."
              ]
            },
            "body": [
              "围绕堕胎药物米非司酮的诉讼再次来到联邦上诉法院。这是自美国最高法院2024年驳回原告资格以来，反对堕胎团体对米非司酮发起的又一轮法律挑战，目标直指FDA对该药物二十余年的批准与使用规则。",
              "美国公民自由联盟（ACLU）在声明中称这场挑战“毫无根据”，指出米非司酮的安全性已被数十项研究证实，并警告：若限制令成立，全美药物流产的可及性将受到严重冲击，尤其是在堕胎服务已大幅收缩的州。",
              "药物流产如今占美国人工终止妊娠总数的六成以上。此案的走向，被视为罗诉韦德案被推翻后，美国生育权利博弈的又一个关键观察点。"
            ],
            "src": "ACLU",
            "url": "https://www.aclu.org/press-releases/federal-appeals-court-hears-baseless-challenge-to-the-abortion-pill-mifepristone-again",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "健康与权益",
        "en_cat": "Health & Rights",
        "items": [
          {
            "id": "001-7",
            "img": "assets/img/womens-rights.png?v=3",
            "t": "美国：宫外孕死亡人数近翻倍，得州尤甚",
            "d": "研究显示美国宫外孕死亡人数几乎翻倍，限制堕胎的州情况更为严峻，引发对孕产妇健康的广泛担忧。",
            "en": {
              "t": "US: Ectopic Pregnancy Deaths Have Nearly Doubled — and It's Worse in Texas",
              "d": "New research shows ectopic-pregnancy deaths in the US have nearly doubled, with the sharpest toll in abortion-restrictive states like Texas.",
              "body": [
                "New research cited by the National Partnership for Women & Families shows that ectopic-pregnancy deaths in the United States have nearly doubled in recent years — with the worst outcomes in states with the strictest abortion bans, such as Texas. An ectopic pregnancy is never viable and can be fatal without prompt treatment.",
                "Researchers point to delays in care: in states with bans, doctors fearing legal liability may postpone treatment of emergencies like ectopic pregnancy until a patient's life is visibly at risk — turning preventable tragedies into reality.",
                "The report calls on states to enact clear emergency exceptions and liability shields so clinicians can save lives without fear of prosecution. Maternal health has become the heaviest footnote in America's abortion debate."
              ]
            },
            "body": [
              "美国国家妇女与家庭伙伴关系组织援引的最新研究显示，美国宫外孕死亡人数在近年几乎翻倍，而在堕胎限制最严格的得克萨斯州，情况更为严峻。宫外孕无法继续妊娠且若不及时处理可危及生命，医疗处置的延误是关键风险因素。",
              "研究者指出，在堕胎禁令生效的州，医生出于对法律风险的顾虑，可能推迟对宫外孕等急症的处理，直到患者出现生命危险。这种“延误医疗”正在把本可避免的悲剧变成现实。",
              "报告呼吁各州立法明确急诊例外条款，并建立医疗机构的免责机制，让医生能够“依法救人而不必惧怕诉讼”。孕产妇健康正在成为美国生育权利争论中最沉重的注脚。"
            ],
            "src": "National Partnership for Women & Families",
            "url": "https://nationalpartnership.org/news-ectopic-pregnancy-deaths-have-nearly-doubled-and-its-worse-in-texas/",
            "region": "北美"
          }
        ]
      },
      {
        "cat": "职场平等",
        "en_cat": "Workplace Equality",
        "items": [
          {
            "id": "001-8",
            "img": "assets/img/workplace.png?v=3",
            "t": "日本：性别平等排名全球第117位，继续G7垫底",
            "d": "最新排名显示日本男女平等指数仅列全球第117位，在七国集团中持续垫底，职场与政界的性别差距仍是焦点。",
            "en": {
              "t": "Japan Ranks 117th in Global Gender Equality — Still Last in the G7",
              "d": "The latest index places Japan 117th worldwide for gender equality, again the worst among G7 nations, with workplace and political gaps in the spotlight.",
              "body": [
                "According to Japan's Overseas Chinese News, Japan ranks 117th in the latest Global Gender Gap Index — once again last among the G7. The World Economic Forum index shows Japan scoring persistently low on political empowerment and women in management.",
                "Women's share of parliamentary seats and of corporate boards remains far below major Western economies. Although the government targets 30% of leadership roles for women by 2030, critics say the goal lacks enforcement and adequate childcare support.",
                "Ageing and labour shortages should have made women's participation an economic necessity — but the high share of women in non-regular work and stubborn pay gaps keep the promise of \"womenomics\" unfulfilled."
              ]
            },
            "body": [
              "据日本华侨报报道，在最新一期全球性别差距指数中，日本位列第117位，继续在七国集团中垫底。这份由世界经济论坛编制的指数显示，日本在政治赋权与企业管理层女性比例上的得分长期徘徊在低位。",
              "日本国会中女性议员的占比、上市公司女性董事的比例，均远低于欧美主要经济体。尽管政府提出“到2030年将女性管理层比例提升至30%”的目标，但批评者指出，缺乏强制力与配套育儿支持的目标更像口号。",
              "人口老龄化与劳动力短缺本应成为推动女性就业的契机，但非正规雇佣中女性占比偏高、同工不同酬等问题，让“女性经济学”始终未能兑现其承诺。"
            ],
            "src": "日本华侨报",
            "url": "http://www.jnocnews.co.jp/n161407.html",
            "region": "东亚"
          },
          {
            "id": "001-9",
            "img": "assets/img/workplace.png?v=3",
            "t": "澳大利亚：男女平等排名创历史新高",
            "d": "最新数据显示澳大利亚男女平等程度达到有记录以来的最高水平。",
            "en": {
              "t": "Australia: Gender Equality Ranking Hits Record High",
              "d": "New data shows Australian men and women are more equal than ever on record.",
              "body": [
                "New data shows gender equality in Australia has reached its highest level on record, driven by steady gains in women's employment, leadership representation and educational attainment.",
                "Analysts credit a mix of policies: mandatory publication of gender pay gaps, childcare subsidy reform, and the spread of corporate diversity targets. Yet occupational segregation in sectors such as mining and construction remains visible.",
                "At a time when progress is stalling in many developed economies, Australia's upward curve is being studied as evidence that a well-designed policy mix can work."
              ]
            },
            "body": [
              "澳大利亚最新数据显示，该国男女平等程度达到有记录以来的最高水平。这一进展体现在女性就业率、管理层比例与教育获得的持续改善上。",
              "分析人士指出，强制性的性别薪酬差距公示制度、育儿补贴改革与企业多元目标的普及，是推动排名的关键政策组合。不过，矿业与建筑等传统行业的性别隔离依然明显。",
              "在多数发达国家性别平等进展趋缓的背景下，澳大利亚的上升曲线被研究者视为“政策组合拳”可以奏效的例证。"
            ],
            "src": "AAP",
            "url": "https://www.dailymail.com/wires/aap/article-16135631/Aussie-men-women-ranking-equal-ever.html",
            "region": "大洋洲"
          }
        ]
      },
      {
        "cat": "生育权利",
        "en_cat": "Reproductive Rights",
        "items": [
          {
            "id": "001-10",
            "img": "assets/img/women-power.png?v=3",
            "t": "墨西哥的堕胎权胜利：拉美经验或为美国提供借鉴",
            "d": "拉美女性权利组织指出，墨西哥在堕胎去罪化上的胜利，或为正在激烈博弈的美国提供经验与路径。",
            "en": {
              "t": "Mexico's Abortion Victory: Latin America's Lessons for the US",
              "d": "Latin American women's rights groups say Mexico's decriminalisation win may hold the key to the US struggle.",
              "body": [
                "Latin American women's rights groups argue that Mexico's abortion decriminalisation could offer lessons for the United States. After Mexico's Supreme Court ruled criminalisation unconstitutional, state after state followed — part of the movement known as the \"Green Wave\".",
                "The Green Wave's playbook: reframe abortion from a moral dispute to a question of public health and freedom, advance through both courts and streets, and build cross-class solidarity around simple symbols such as the green scarf. With Argentina and Colombia following suit, Latin America has become one of the world's most dynamic fronts for reproductive rights.",
                "Activists caution that transplanting the playbook to America's federal system and polarised politics is hard — and that the region's own lesson applies equally: decriminalisation is not the same as access, and getting services to women in remote areas is the second half of the fight."
              ]
            },
            "body": [
              "拉美女性权利组织近期表示，墨西哥在堕胎去罪化上取得的胜利，或能为正在激烈博弈的美国提供经验与路径。过去数年，墨西哥最高法院裁定堕胎入刑违宪，各州相继跟进，形成被称为“绿色浪潮”的运动。",
              "“绿色浪潮”的核心经验在于：把堕胎权从道德争议重构为公共卫生与自由议题，通过司法途径与街头运动双线推进，并以围巾等符号建立跨阶层认同。阿根廷、哥伦比亚的相继去罪化，让拉美成为全球生育权利运动最活跃的地区之一。",
              "活动人士坦言，美国的联邦体制与两党极化使经验移植并不简单，但“去罪化不等于医疗可及”的教训同样深刻：法律胜利之后，如何让偏远地区的女性真正获得服务，是拉美与美国共同的下半场。"
            ],
            "src": "KRGV",
            "url": "https://www.krgv.com/news/latin-america-women-s-rights-groups-say-their-abortion-win-in-mexico-may-hold-the-key-to-us-struggle",
            "region": "拉美"
          }
        ]
      },
      {
        "cat": "社会",
        "en_cat": "Society",
        "items": [
          {
            "id": "001-11",
            "img": "assets/img/womens-rights.png?v=3",
            "t": "穆斯林世界联盟：针对女性的暴力没有伊斯兰合法性",
            "d": "穆斯林世界联盟负责人公开表示，暴力侵害女性没有任何伊斯兰教法依据，呼吁穆斯林社会共同反对基于性别的暴力。",
            "en": {
              "t": "Muslim World League: Violence Against Women Has No Islamic Legitimacy",
              "d": "The head of the Muslim World League publicly states that violence against women has no basis in Islamic law, urging Muslim societies to reject gender-based violence.",
              "body": [
                "The Secretary-General of the Muslim World League has issued a public statement declaring that \"violence against women has no Islamic legitimacy\" — a line widely read as a formal boundary drawn by one of the Islamic world's most authoritative bodies.",
                "The statement stresses that violence against women violates the foundational principles of Islamic law and contradicts a long tradition of honouring women's dignity and rights. It urges Muslim scholars, religious institutions and civil society to stand together against domestic violence and all forms of gender-based violence.",
                "Globally, religious leaders hold unique power to shift community norms. Women's rights groups welcomed the statement — while noting that its real test is whether it translates into action in local communities and courtrooms."
              ]
            },
            "body": [
              "穆斯林世界联盟负责人公开发表声明，明确表示“针对女性的暴力没有任何伊斯兰合法性”。这一表态被外界解读为伊斯兰世界权威机构对基于性别暴力的正式划界。",
              "声明指出，对妇女的暴力行为既违背伊斯兰教法的基本原则，也背离伊斯兰文明对女性尊严与权利的长期传统。联盟呼吁各国穆斯林学者、宗教机构与社会组织共同反对家庭暴力与一切形式的性别暴力。",
              "在全球范围内，宗教领袖的立场对改变社群观念具有独特影响力。妇女权利组织对此表示欢迎，同时强调：声明的真正检验，在于它能否转化为各地社区层面的行动与司法实践。"
            ],
            "src": "Africa Intelligence",
            "url": "https://www.afintl.com/en/202609111386",
            "region": "中东"
          }
        ]
      },
      {
        "cat": "文化",
        "en_cat": "Culture",
        "items": [
          {
            "id": "001-12",
            "img": "assets/img/womens-rights.png?v=3",
            "t": "第83届威尼斯电影节：梅尔·图琪凭《女人，未知》摘金狮",
            "d": "丹麦导演梅尔·图琪成为史上第八位获金狮奖的女性电影人，主演玛蒂尔德·阿塞尔·F.获最佳女演员奖。授奖辞中她呼吁：照亮共同历史中那些不为人知的女性。",
            "en": {
              "t": "Venice 83: May el-Toukhy Wins the Golden Lion for 'The Woman, Unknown'",
              "d": "Danish director May el-Toukhy becomes only the eighth woman to win the Golden Lion; star Mathilde Assef F. takes Best Actress.",
              "body": [
                "On the evening of 12 September, the 83rd Venice Film Festival came to a close on the Lido. The main jury, led by American filmmaker Maggie Gyllenhaal, awarded the Golden Lion to Danish director May el-Toukhy's \"The Woman, Unknown\", with Lee Chang-dong's \"Possible Love\" taking the Grand Jury Prize.",
                "\"The Woman, Unknown\" is the third feature from the Danish-born, Egyptian-descended director. Set around World War II, it follows Marie, a young housekeeper carrying a secret, who is about to marry her wealthy employer — until Denmark's post-war reckoning with \"collaborators\" brings her secret to the surface. Star Mathilde Assef F. also won Best Actress.",
                "Among the 21 films in main competition, \"The Woman, Unknown\" was the only one solely directed by a woman. El-Toukhy becomes only the eighth female filmmaker to win the Golden Lion, after Margarethe von Trotta, Agnès Varda, Sofia Coppola, Chloé Zhao and others. In her speech she was blunt about the industry's unequal treatment of women directors, saying she was driven by \"an urgent need — to illuminate the unknown women of our shared history\"."
              ]
            },
            "body": [
              "当地时间9月12日晚，第83届威尼斯电影节落下帷幕。由美国电影人玛吉·吉伦哈尔领衔的主竞赛评审团，将最高荣誉金狮奖授予丹麦导演梅尔·图琪（May el-Toukhy）的《女人，未知》（The Woman, Unknown），韩国导演李沧东凭《可能的爱情》获评审团大奖。",
              "《女人，未知》是这位丹麦出生的埃及裔导演的第三部剧情长片，故事设定在“二战”前后的丹麦：怀有秘密的年轻女管家玛丽准备嫁给富有雇主，而战后对“通敌者”的清算让她的秘密逐渐浮出水面。影片主演玛蒂尔德·阿塞尔·F.同时摘得最佳女演员奖。",
              "本届主竞赛21部入围影片中，《女人，未知》是唯一完全出自女性导演之手的作品。梅尔·图琪由此成为继玛格丽特·冯·特罗塔、阿涅斯·瓦尔达、索菲亚·科波拉、赵婷等人之后，第八位获金狮奖的女性电影人。授奖辞中她直言行业对女性电影人机会的不公，并说自己坚持的动力是“一种迫切的需要——去照亮我们共同历史中那些不为人知的女性”。"
            ],
            "src": "澎湃新闻",
            "url": "https://m.thepaper.cn/detail/34060150",
            "region": "欧洲"
          },
          {
            "id": "001-13",
            "t": "木心美术馆年度特展“回望张爱玲”",
            "d": "以手稿、影像与装置，回望这位影响几代读者的女作家。",
            "en": {
              "t": "Muxin Art Museum's Annual Exhibition Looks Back at Eileen Chang",
              "d": "Manuscripts, films and installations revisit the woman writer who shaped generations of readers.",
              "body": [
                "The Muxin Art Museum's 2026 annual exhibition, \"Looking Back at Eileen Chang\", has opened. Through manuscripts, photographs, film clips and installations, it revisits the writer who shaped generations of readers — from the literary world of \"Love in a Fallen City\" and \"The Golden Cangue\" to her dual bonds with Shanghai and Hong Kong.",
                "The curators aim to show a three-dimensional Chang: not only the cool, bleak novelist, but a sharp essayist, translator and screenwriter. The exhibition highlights her 1940s film scripts, restoring a dimension long overshadowed by her identity as a novelist.",
                "In an era when women's writing is being rediscovered and revalued, the exhibition is both a tribute to one writer and a reaffirmation of a female tradition in Chinese-language literature."
              ]
            },
            "body": [
              "木心美术馆2026年度特展“回望张爱玲”近日开展。展览以手稿、照片、影像与装置等多种媒介，回望这位影响了几代读者的女作家——从《倾城之恋》《金锁记》的文学世界，到其与上海、香港两座城市的双重羁绊。",
              "策展方试图呈现一个“立体”的张爱玲：不只是冷峻苍凉的小说家，也是敏锐的散文家、译者与电影编剧。展览特别梳理了她1940年代的电影剧本创作，还原一个长期被“小说家”身份遮蔽的张爱玲。",
              "在一个女性书写被重新发现与重估的时代，“回望张爱玲”既是对一位作家的纪念，也是一次对华语文学女性传统的重新确认。"
            ],
            "src": "展讯",
            "url": "https://www.sohu.com/a/1074271399_100152450",
            "region": "中国"
          }
        ]
      },
      {
        "cat": "科技与公益",
        "en_cat": "Tech & Philanthropy",
        "items": [
          {
            "id": "001-14",
            "t": "中国妇基会启动“木兰AI健康计划”",
            "d": "中国妇女发展基金会发起“木兰AI健康计划”，并参与发布“我们WOMEN·AI”倡议，推动AI技术惠及女性健康。",
            "en": {
              "t": "China Women's Development Foundation Launches 'Mulan AI Health Programme'",
              "d": "The foundation launches an AI-driven women's health programme and joins the 'We WOMEN·AI' initiative.",
              "body": [
                "The China Women's Development Foundation has announced the \"Mulan AI Health Programme\" and joined the launch of the \"We WOMEN·AI\" initiative. The programme aims to use artificial intelligence to make health services more accessible for women, especially in grassroots and remote areas — from screening and health literacy to navigation of care.",
                "The initiative also pushes in a second direction: bringing more women into the AI industry itself. Organisers argue that technology built without women's participation can hardly be expected to answer women's needs.",
                "As AI adoption accelerates in 2026, pairing \"tech for good\" with \"tech for women\" is emerging as a new direction in Chinese philanthropy."
              ]
            },
            "body": [
              "中国妇女发展基金会宣布启动“木兰AI健康计划”，并参与发布“我们WOMEN·AI”倡议。计划旨在利用人工智能技术，提升女性尤其是基层与偏远地区女性的健康服务可及性：从健康筛查、疾病科普到就医导引，AI被设计为“最后一公里”的助手。",
              "倡议同时关注两个面向：一是让AI成为女性健康的工具，二是让更多女性进入AI行业、参与技术的定义。主办方认为，缺乏女性参与的技术，天然难以回应女性需求。",
              "在AI应用加速落地的2026年，“技术向善”与“技术向女”的结合，正在成为中国公益领域的新方向之一。"
            ],
            "src": "澎湃新闻",
            "url": "https://m.thepaper.cn/newsDetail_forward_34084972",
            "region": "中国"
          }
        ]
      },
      {
        "cat": "体育",
        "en_cat": "Sports",
        "items": [
          {
            "id": "001-15",
            "t": "女子板球亚洲杯上演印巴对决",
            "d": "2026女子板球亚洲杯印度对阵巴基斯坦的焦点战引发广泛关注，女选手表现持续点亮赛场。",
            "en": {
              "t": "Women's Asia Cup: India–Pakistan Clash Lights Up the Tournament",
              "d": "The India–Pakistan showdown at the 2026 Women's Asia Cup drew wide attention as women cricketers continue to shine.",
              "body": [
                "The 2026 Women's Asia Cup staged its most-watched fixture: India versus Pakistan. Beyond the rivalry, the match extended the rapid rise of women's cricket across the region.",
                "The star power of players such as Indian captain Harmanpreet Kaur has pushed ticket sales and broadcast numbers to new highs, while the professionalisation of women's teams across Asia is taking the game to wider audiences.",
                "From stands to screens, the commercial value of women's sport is being repriced — and behind it all, countless girls now have the option of becoming professional athletes."
              ]
            },
            "body": [
              "2026女子板球亚洲杯迎来最受关注的一场较量：印度对阵巴基斯坦。这场焦点战不仅是两队实力的直接对话，更延续了女子板球近年快速升温的热度。",
              "印度队队长哈曼普丽特·考尔等明星球员的号召力，让女子板球的票房与转播数据连创新高。亚洲多国女队的职业化进程，正在把这项运动带向更广阔的观众。",
              "从看台到屏幕，女子体育的商业价值正在被重新定价——而这背后，是无数女孩第一次拥有了“成为职业运动员”的选项。"
            ],
            "src": "Sandesh",
            "url": "https://sandesh.com/cricket/news/india-vs-pakistan-womens-asia-cup-harmanpreet-kaur",
            "region": "南亚"
          }
        ]
      }
    ]
  }
];

