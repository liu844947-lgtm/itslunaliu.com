(function () {
  'use strict';

  window.OceanContent = {
    profile: {
      name: '刘颖',
      school: '安徽建筑大学',
      target: 'AI 产品岗位',
      intro: '我叫刘颖，本科就读于安徽建筑大学，正在应聘 AI 产品岗位。我在两段 AI 产品实习中做过物流数据看板和 B 端 Agent，也独立做出可演示的 AI 工具，关注从用户问题、产品方案到上线验证的完整闭环。',
      strengths: [
        'AI 应用：使用 Codex、Cursor 等工具辅助完成 7 套原型，并独立用 Vibe Coding 完成多个 AI 工具的开发与部署。',
        '产品能力：参与 B 端定制化项目的用户调研、需求拆解、竞品分析、原型设计、Prompt 工程和效果测试。',
        '设计能力：具备素描、写生和基础 UI 设计训练，能够使用 Figma 制作高保真原型；曾在 Fiverr 为 Twitch 游戏主播定制表情包。',
        '技术与方法：熟练使用 Figma，掌握 SQL、Python，熟悉 RAG、Agent 和 Prompt 工程。',
        '在校项目：作为负责人完成省级大创项目，搭建 GIS + AHP 选址评估模型，积累数据分析与多维度建模经验。'
      ],
      interests: ['素描与写生', '游戏主播定制表情包', '小红书文创设计', '无属性设计接单'],
      photo: 'assets/profile-photo.jpg'
    },
    internships: [
      {
        id: '01',
        company: '深圳唛壳科技',
        role: 'AI 数据产品实习生',
        period: '2026.10 – 至今',
        summary: '针对单季度约 700 万元运费、1,000 余票运单靠人工报表复盘、难以定位成本波动的问题，主导 5 次业务调研，完成物流看板的需求、原型与评审。看板覆盖项目、时效、运费和异常，费用桥把单件运费拆到渠道、区域和物流商单价；梳理 8 家物流商 193 条轨迹映射并设计 5 类异常规则，5,000 条历史轨迹回放后识别率由 12.8% 提升至 84.6%。同时跟进运单、发货单和询价单迭代，提交 33 条 UI 问题并完成验收。',
        contributions: [
          '主导 5 次业务调研，明确物流看板需求，并完成原型设计与业务评审。',
          '设计 5 类异常判定规则；5,000 条历史轨迹回放后，异常识别率由 12.8% 提升至 84.6%。',
          '跟进运单、发货单和询价单迭代，走查补货至财务等页面，提交 33 条 UI 问题并验收。'
        ]
      },
      {
        id: '02',
        company: '北京数解科技',
        role: 'AI 产品实习生',
        period: '2026.06 – 2026.09',
        summary: '参与校园数字化、销售电商、智慧养老和采购等 B 端 Agent 产品线的需求拆解与原型。博创园侧重构赛事工单八大节点，从 0 到 1 设计专家端 PC 与移动端，以及参考打分、风险识别和追问；优化后初审时长从 28.8 分钟降到 16.3 分钟，评分偏差从 9 分降到 5 分。来华留学销售 Agent 侧梳理角色权限，沉淀 Mr.Su 的表达风格，完成 1.6 万+ 客户、68 万+ 消息迁移，并整理 400 条 FAQ；上线后线索首响缩短 62%，人工咨询负载下降 45%。',
        contributions: [
          '重构博创园赛事工单八大节点，从 0 到 1 设计专家端 PC 与移动端及 AI 辅助评审。',
          'AI 评审优化后，初审时长从 28.8 分钟降到 16.3 分钟，评分平均偏差从 9 分降到 5 分。',
          '参与来华留学销售 Agent 的权限、风格约束与历史数据迁移，上线后线索首响缩短 62%。'
        ]
      }
    ],
    projects: [
      {
        id: '01',
        slug: 'bochuangyuan',
        title: '博创园',
        shortTitle: '博创园',
        englishTitle: 'BOCHUANGYUAN',
        navLabel: '博创园创业陪伴系统',
        kind: 'internship',
        pill: '',
        highlight: '面向研究生与博士生创业青年，覆盖报名、专家评审与后台维护的创业陪伴系统',
        tags: ['创业者端', '专家端', '后台端', 'AI 辅助评审', '赛事工单'],
        summary: '面向研究生与博士生创业青年，覆盖报名、专家评审与后台维护的创业陪伴系统。',
        cover: '',
        coverLabel: '专家评审端 · PC / 移动双端样机',
        heroBg: 'assets/projects/bochuangyuan/hero-waterfall-bg.png',
        hidePill: true,
        hideEnglish: true,
        hideFooter: true,
        galleryTextOnly: true,
        entryMinimal: true,
        entryPeriod: '2026.06',
        devices: {
          laptop: 'assets/projects/bochuangyuan/device-laptop-cutout.png',
          laptopAlt: '评审端工作台 · 桌面端',
          phone: 'assets/projects/bochuangyuan/device-phone-cutout.png',
          phoneAlt: '评审端项目详情 · 移动端'
        },
        sections: [
          {
            title: '项目概述',
            paragraphs: [
              '博创园是面向研究生与博士生创业青年的创业陪伴系统，覆盖赛事报名、专家评审与后台维护。系统分为创业者端、专家端与后台端，将商业计划书填报、评审打分与赛事节点管理纳入同一流程。'
            ]
          },
          {
            title: '建设背景',
            paragraphs: [
              '研究生与博士生在原有平台填写商业计划书时，填报耗时长、步骤繁琐，且不支持导入外部材料。专家评审缺少统一的评分尺度，亦无 AI 辅助，过程难以管理。赛事节点分散于后台多个模块，上线后出现无人认领、状态不一致的情况。上述三类问题，分别构成创业者端、专家端与后台端的建设范围。'
            ]
          },
          {
            title: '系统构成',
            paragraphs: [
              '创业者端负责商业计划书的填写与编辑，以及赛事报名。专家端负责查看待审项目、阅读申报材料，并按评分维度完成打分与批注，同时提供 AI 辅助。后台端负责赛事与专家库的维护，以及从报名到公示的节点管理。',
              '材料由创业者端提交，经后台按节点放行后进入专家端评审。专家提交评审结果后，由后台完成审核，再进入公示。'
            ],
            figureHint: true,
            figures: [
              {
                src: 'assets/projects/bochuangyuan/mockup-cy-workspace.png',
                alt: '创业者端工作台样机',
                caption: '创业者端 · 工作台',
                href: 'https://bcycy.sudoxai.com'
              },
              {
                src: 'assets/projects/bochuangyuan/mockup-ps-review.png',
                alt: '专家端项目评审样机',
                caption: '专家端 · 项目评审',
                href: 'https://bcyps.sudoxai.com'
              },
              {
                src: 'assets/projects/bochuangyuan/mockup-ht-workorders.png',
                alt: '后台赛事工单样机',
                caption: '后台端 · 赛事工单',
                href: 'https://bcyht.sudoxai.com'
              }
            ]
          },
          {
            title: '职责范围',
            paragraphs: [
              '专家端的原型与前端由我负责，核心模块为工作台与 AI 辅助评审。创业者端由导师负责，我承担该端的测试与缺陷修复。后台端由技术同事负责。初版完成后，赛事节点管理仍然分散，我在此基础上将其整理为赛事工单。'
            ]
          },
          {
            title: '关键设计',
            paragraphs: [
              '下表是整个项目的亮点。'
            ],
            table: {
              columns: ['亮点', '原来的问题', '做法'],
              rows: [
                ['申报辅助', '填报耗时长、步骤繁琐，且不能导入外部材料', '材料识别预填、字段检查与申报问答。不自动提交，不编造事实'],
                ['自评参考', '创业者不知道材料还差什么', '按赛道规则给出参考分，帮助优化材料。不代表专家评分，不影响审核状态'],
                ['赛事工单', '节点散落，无人认领，状态可以对不上', '节点可配置，每场赛事一名主负责人。报名、初审、复审、终审、公示等节点按门槛推进，不能跳步'],
                ['评审工作台', '专家面对散材料，过程留痕弱', '从工作台进入待审，阅读材料后打分批注并提交。PC 与移动端走同一条路径'],
                ['AI 直评', '评分尺度不统一，缺少可核查的参考', '维度、权重和分值上限与后台评分模板一致。输出分项说明、参考分、置信度和风险提示，并标明 AI 可能犯错'],
                ['风控与追问', '材料里的矛盾难以定位', '风险项带原文，可跳到材料位置。盲审只用脱敏材料。追问只写入输入框，不自动发送'],
                ['结果可追溯', '创赛结果关系资金、落户和政策，过程需要说得清', '参考分不写入正式打分，也不同步给运营。正式分由专家提交，运营审核后才进入公示']
              ]
            }
          },
          {
            title: '阶段进展',
            paragraphs: [
              '截至 2026 年 9 月，创业者端已完成内部上线，并通过客户内测。专家端与后台端当时仍处于缺陷修复阶段。预计下月进行赛事试运行。'
            ]
          }
        ],
        story: '博创园是面向研究生与博士生创业青年的创业陪伴系统，覆盖赛事报名、专家评审与后台维护。',
        links: [
          { label: '后台管理端', href: 'https://bcyht.sudoxai.com' },
          { label: '创业端', href: 'https://bcycy.sudoxai.com' },
          { label: '评审端', href: 'https://bcyps.sudoxai.com' }
        ],
        experienceAuth: {
          phone: '13912345678',
          code: '123456'
        },
        gallery: [
          { title: '评审专家门户', caption: 'PC 工作台覆盖待审任务、WPS 批注、风控报告查阅与评审报告导出；移动端支持申报书阅读、明审打分批注。' },
          { title: 'AI 辅助评审', caption: '基于大赛评分细则生成建议提问清单与客观维度参考分，保留专家终裁、质疑批注与人工兜底。' },
          { title: '赛事工单 8 节点', caption: '统一创业者报名、预审、专家分配、多轮评审到入选公示的全生命周期状态流转与角色权限。' },
          { title: '创业者与后台协同', caption: '参与创业者端一键报名与 BP 流程测试；协助后台专家库、表单引擎与赛事漏斗看板模块梳理。' }
        ],
        result: '评审端完成 PC + 移动端产品设计并跟进至上线；AI 评审机制保留专家终裁。赛事工单与三端测试形成可运营闭环，创业者一键报名与 BP 预填路径可验收。',
        iteration: '后续可补评审质量评测集与 Badcase 回归；创业者端五维可行性雷达、资源匹配与 WORM 档案等模块仍在迭代。',
        owned: ['负责评审端 PC + 移动端产品设计，覆盖工作台、评审列表、消息、个人中心与组员管理。', '负责 AI 辅助评审机制及提示词设计，保留专家判断、追问与人工兜底。'],
        assisted: ['参与创业者端一键报名与 BP 流程测试闭环。', '协助梳理后台专家库、赛事工单与表单配置模块。'],
        background: '赛事报名碎片化、材料重复填报；评审缺少量化尺度与 AI 辅助；BP 撰写、验证与节点跟进分散在多端。',
        action: ['以赛事工单串联 8 大节点，统一四端角色权限与状态流转。', '完成评审专家端双端原型与 AI 辅助评审机制，并参与创业者/后台侧测试。']
      },
      {
        id: '02',
        slug: 'travel-agent',
        caseStudyUrl: 'projects/travel-agent/index.html',
        title: '小迹 · AI 旅行 Agent',
        shortTitle: '旅游 Agent',
        englishTitle: 'TRAVEL AGENT',
        navLabel: '旅游 Agent',
        kind: 'personal',
        pill: '个人项目',
        highlight: '把模糊的旅行意愿澄清成可调整的个性化路线，并用地图验证可行性。',
        tags: ['个人项目', '旅行 Agent', '需求澄清', 'Vibe Coding'],
        summary: '帮助用户明确旅行需求、生成个性化路线，并通过地图验证与持续调整形成行程。',
        entryPeriod: '2025.08',
        cover: 'assets/case-studies/travel-route-detail.webp',
        entryHero: 'assets/case-studies/travel-route-detail.webp',
        entryPhotoCutout: true,
        entryTitleCorner: true,
        coverLabel: '小迹 · 地图行程页',
        story: '用户常常说不清旅行偏好，路线生成后又难验证是否可走。小迹旅行 Agent 从需求澄清开始，生成个性化行程，并提供地图与细节页帮助用户调整。该项目为暑假个人研究作品，已有一段时间未维护，作品集以界面截图与录屏展示为主。',
        links: [],
        gallery: [
          { title: '行程路线详情', caption: '在地图与卡片中查看生成后的路线结构。', src: 'assets/projects/shared/travel-route-detail.jpg' },
          { title: '产品首页', caption: '从首页进入需求澄清与行程生成。', src: 'assets/projects/shared/travel-home.jpg' }
        ],
        result: '完成可演示的旅行 Agent Demo，覆盖需求澄清、路线生成与详情查看。',
        iteration: '久未维护；后续若重启，优先修复数据源与地图链路，并补录最新演示视频。',
        owned: ['产品定义、交互与 Demo 实现。'],
        assisted: [],
        background: '旅行需求模糊，生成结果难验证。',
        action: ['搭建需求澄清到路线详情的 Agent 流程 Demo。']
      },
      {
        id: '03',
        slug: 'scoutai',
        caseStudyUrl: 'projects/scout-ai/index.html',
        title: 'ScoutAI 用户自调研系统',
        shortTitle: 'ScoutAI',
        englishTitle: 'SCOUTAI',
        navLabel: '用户自调研系统',
        kind: 'personal',
        pill: '个人项目',
        highlight: '把散落在多平台的用户声音，收成带原话证据、经得起追问的研究报告。',
        tags: ['个人项目', '舆情调研', '证据链', 'Agent', '可体验'],
        summary: '输入研究问题，跨平台抓取用户反馈，输出带原话证据的结构化报告。',
        entryPeriod: '2025.08',
        cover: 'assets/case-studies/scoutai-macbook-base.webp',
        entryHero: 'assets/case-studies/scoutai-macbook-base.webp',
        entryPhotoCutout: true,
        entryTitleCorner: true,
        coverLabel: 'ScoutAI 网页端 Demo',
        story: '用户反馈分散在 Twitter、Reddit、B 站、YouTube 等平台，手工抓取清洗常耗数天，报告又常缺少可追溯原话。ScoutAI 从研究问题出发，自动生成中英关键词、跨平台采集与清洗，并输出带样本引用的结构化报告；支持基于证据继续追问。暑假作品，部分平台爬取可能已失效，建议以录屏与现存页面为准。',
        links: [
          { label: '在线体验', href: 'https://www.scoutai.sudoxai.com/' }
        ],
        gallery: [
          { title: '新建调研', caption: '从研究问题启动一次完整调研任务。', src: 'assets/projects/scoutai/scoutai-new-research.png' },
          { title: '关键词生成', caption: '提取短词、补充人群并扩展同义词，覆盖中英检索。', src: 'assets/projects/scoutai/scoutai-keywords.png' },
          { title: '报告详情', caption: '核心结论挂接跨平台原话，便于汇报时追问证据。', src: 'assets/projects/scoutai/scoutai-report-detail.png' },
          { title: '报告结构', caption: '概况、结论、情绪、画像、机会建议与样本附录。', src: 'assets/projects/scoutai/scoutai-report-structure.png' }
        ],
        result: '完成网页端 Demo：关键词生成、跨平台抓取、清洗与结构化报告输出；具备可溯源引用与追问能力。',
        iteration: '抓取稳定性（监控、降级与备用关键词）优先；再增强基于证据的 RAG 追问。部分平台可能暂时抓不到，展示以录屏补充。',
        owned: ['产品定义、AI 交互、界面设计与 Demo 落地。'],
        assisted: [],
        background: '调研碎片化、手工成本高、结论不可追溯。',
        action: ['搭建从问题到带证据报告的自调研 Agent Demo。']
      },
      {
        id: '04',
        slug: 'zhiye',
        caseStudyUrl: 'projects/zhiye/index.html',
        title: '织页',
        shortTitle: '织页',
        englishTitle: 'ZHIYE',
        navLabel: '跨境套图制作台',
        kind: 'personal',
        pill: '个人项目',
        highlight: '把跨境套图从整页重做，收成按模块生成、单屏可返工、能锁住商品身份的制作台。',
        tags: ['个人项目', 'AIGC', '跨境套图', '模块化出图', '商品身份约束'],
        summary: '按模块生成跨境商品主图与详情长图，单屏可重绘，并约束商品身份以避免串款。',
        entryPeriod: '2026.07',
        cover: 'assets/case-studies/zhiye-bottle.webp',
        entryHero: 'assets/case-studies/zhiye-bottle.webp',
        entryPhotoCutout: true,
        entryTitleCorner: true,
        coverLabel: '织页 · 详情模块长图',
        story: '跨境卖家要按平台拆屏再拼长图，卖点、场景和规格靠人工反复排；改一屏往往整套重来，出图还容易串款。织页把制作收成三步：商品与平台设置、勾选主图/详情模块、确认中文提示词后再出图。竞品图只提炼风格文案，不送进出图模型；提示词写死只能出现用户这件货。',
        links: [],
        gallery: [
          { title: '探索页', caption: '需求入口与长图模板，点选后进入制作台。', src: 'assets/case-studies/zhiye-explore.webp' },
          { title: '制作台', caption: '画布加分步设置：商品图、平台、类目与语言。', src: 'assets/case-studies/zhiye-create.webp' },
          { title: '套用模板', caption: '高还原模板跳过竞品步骤，可导出长图或 ZIP。', src: 'assets/case-studies/zhiye-template-create.webp' }
        ],
        result: '完成可演示的制作台：平台与语言预设、模块化出图、单屏重绘、长图与 ZIP 导出，以及商品身份约束。',
        iteration: '首轮工时与可用率将按冻住版本重测，不把未对齐口径的试跑数字写入站点。',
        owned: ['产品流程、模块库、风格锁定与身份约束、提示词审阅链路。'],
        assisted: ['上线部署由同事协助。'],
        background: '按平台拆屏拼长图成本高，改一屏要整套重来，参考竞品时容易串款。',
        action: ['用模块生产和身份硬规则，把套图做成可返工的工作流。']
      }
    ]
  };
}());
