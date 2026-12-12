import type { MethodGuides } from "./types";

export const layoutPatterns: MethodGuides = {
  // Places and reservations
  "property-map-list": {
    standalone: true,
    terms: ["地图找房", "租房地图", "房源列表", "地图列表", "地图加列表", "map and list", "map list", "housing search", "real estate listings", "rental map", "property search"],
    zh: "地区与房源数通栏，下方地图占 55%，其余空间排可独立滚动的房源列表。地图标记与房源共用编号；手机把地图压到 35svh，列表接在下方随页面滚动。",
    en: "Span the area and result count above a 55% map and a separately scrolling list. Match pin numbers to listings. On phones cap the map at 35svh and return the list below it to page flow.",
  },
  "floor-plan-key": {
    standalone: true,
    terms: ["户型图", "平面图布局", "展位图", "房间索引", "floor plan", "room directory", "exhibition map", "booth map"],
    zh: "平面图按原比例占 3 份，房间名称与面积索引占 1 份，编号按图上相对坐标定位。窄屏图内只留编号，索引移至图下，按楼层分组。",
    en: "Give the plan and room key a 3:1 split. Preserve the plan ratio and position numbers by percentage coordinates. On narrow screens keep only numbers on the plan and group names and areas by floor below it.",
  },
  "flight-itineraries": {
    standalone: true,
    terms: ["机票预订", "航班列表", "航班比价", "机票搜索", "flight booking", "flight results", "flight search", "airfare list"],
    zh: "每个航段一行，起降时间分居两端，中间标时长与经停点，票价跨去返两行。手机把票价放到整组末尾，机场代码和跨日标记紧跟当地时间。",
    en: "Bookend each leg with departure and arrival times, with duration and stops between. Span the fare across both legs. On phones put it below the pair and keep airport codes and day offsets with local times.",
  },
  "appointment-slots": {
    standalone: true,
    terms: ["预约排期", "时段预约", "预约页面", "预约日历", "预约挂号", "appointment booking", "time slots", "booking calendar", "booking page", "meeting scheduler"],
    zh: "把服务时长与时区放在日期区上方，旁边按上午、下午分组排 3 列可约时间。手机将日期区缩成一周一行，下方标明完整日期，时段改为 2 列。",
    en: "Place duration and time zone above a date picker beside three columns of slots grouped by morning and afternoon. On phones use a one-week strip, then the full selected date and two columns of times.",
  },
  "venue-seating": {
    standalone: true,
    terms: ["演出选座", "影院选座", "座位图", "座位布局", "seat map", "seating chart", "seat selection", "ticket booking"],
    zh: "舞台居中，座区按真实过道分块，两端标排号，票档图例置于座区上方。手机先排分区总图，再放选区座位；仅该区允许横滚，排号保留在起始侧。",
    en: "Center the stage over seat blocks separated by real aisles. Label both row ends and put the fare key above. On phones follow a section overview with one seat block; scroll only that block and pin its leading row labels.",
  },
  "hotel-availability": {
    standalone: true,
    terms: ["酒店预订", "酒店预定", "客房预订", "房型报价", "hotel booking", "room rates", "hotel reservation", "room availability"],
    zh: "入住日期和人数通栏，每个房型的照片与床型跨多个报价行，行内对齐退改条件、含税总价和余量。窄屏先列房型，再逐条排报价，晚数随总价显示。",
    en: "Span stay dates and guest count above the rates. Let one room photo and bed description span rows of cancellation terms, totals and stock. On narrow screens list rates beneath each room, pairing nights with each tax-inclusive total.",
  },
  "journey-planner": {
    standalone: true,
    terms: ["公交换乘", "通勤路线", "路线规划", "地铁换乘", "route planner", "transit directions", "commute options", "trip planner"],
    zh: "每条路线先列总耗时，再按各段时长分配横条宽度，换乘站名排在分界线下。窄屏取消比例宽度，逐段列出线路、上下车站和用时，换乘信息单独占行。",
    en: "Lead each route with total time. Size segments by duration and align transfer names beneath their boundaries. On narrow screens replace proportional bars with rows for line, stops and minutes, giving transfers their own lines.",
  },

  // Schedules and planning
  "month-calendar": {
    standalone: true,
    terms: ["日历", "月历", "月视图", "日程日历", "calendar", "monthly calendar", "month view", "event calendar"],
    zh: "按周排 7 个等宽日期格，跨日事件在周末断行，下周续排。手机保留七列日期与事件数，将事件全名和时间移到月历下方的当日清单。",
    en: "Use seven equal day cells per week. Break multi-day spans at week boundaries and resume on the next row. On phones retain dates and counts in the grid and put full event names and times in a daily agenda below.",
  },
  "week-planner": {
    standalone: true,
    terms: ["周视图", "课程表", "周日历", "周计划", "周课表", "weekly schedule", "week view", "weekly calendar", "class timetable", "time blocking"],
    zh: "顶部单列全天事项，下方各日共用一条小时刻度，每半小时一行，同日冲突事项平分列宽。手机仅展开一天，顶部保留七天日期和当天的全天事项。",
    en: "Reserve a band for all-day items above day columns sharing half-hour rows. Divide each day’s width among overlapping events. On phones expand one day under a seven-date strip and keep its all-day band above the hour scale.",
  },
  "shift-roster": {
    standalone: true,
    terms: ["排班表", "值班表", "人员排班", "排班管理", "shift schedule", "staff rota", "employee roster", "staff scheduling"],
    zh: "按班次分行、日期分列，每格列出值班人，列底对照实到与所需人数。窄屏改为每天一组，人数汇总紧跟日期，班次名占 6rem，名单在右侧换行。",
    en: "Use shifts as rows and dates as columns. List assigned names in each cell and total coverage against demand per day. On narrow screens group by date, lead with coverage and wrap names beside 6rem shift labels.",
  },
  "conference-program": {
    standalone: true,
    terms: ["大会议程", "会议日程", "多会场日程", "音乐节排期", "conference schedule", "event agenda", "festival lineup", "multi track agenda"],
    zh: "每个时段独占一组，各会场并排，同场全体会议和休息横跨所有会场。手机在每个时间标题下依次列出会场、主题和讲者，全体活动只排一次。",
    en: "Group sessions by starting time with one column per room. Span plenaries and breaks across all rooms. On phones list room, title and speaker under each time heading, rendering shared events just once.",
  },
  "kanban-board": {
    standalone: true,
    terms: ["任务看板", "项目看板", "看板布局", "看板视图", "敏捷看板", "kanban", "task board", "scrum board", "project board", "trello board"],
    zh: "按流程阶段各设一列，列首并排放状态、数量与上限，任务按优先级向下排，空列也留标题。手机把各阶段改为纵向分组，顶部用一行汇总各阶段数量。",
    en: "Give each stage a column headed by status, count and limit. Order tasks by priority and retain empty headings. On phones put stage counts in a summary row and stack the stages as labeled sections below.",
  },
  "gantt-chart": {
    standalone: true,
    terms: ["甘特图", "项目排期", "项目路线图", "工期图", "gantt", "project roadmap", "project schedule", "project planner"],
    zh: "任务树占 16rem，右侧按周设列，让工期条按起止日期跨列，父任务与子任务各占一行。手机改按阶段分组，每项下方用同一项目时间尺度画短条，并写明起止日。",
    en: "Align a 16rem task tree with weekly tracks. Span bars from start to finish, one row per parent or child. On phones group by phase and put dates and a miniature bar beneath each task using the same project time scale.",
  },
  "tournament-bracket": {
    standalone: true,
    terms: ["对阵图", "淘汰赛", "晋级图", "赛事对阵", "playoff bracket", "knockout bracket", "tournament tree", "bracket layout"],
    zh: "每轮一列，比赛双方及比分上下对齐，晋级场次居中对准两场来源比赛。手机按轮次纵排，取消跨列连线，用场次编号注明胜者进入哪一场。",
    en: "Use one column per round. Stack opponents with aligned scores and center each next match between its two feeders. On phones stack rounds, replacing connectors with the destination match number for each winner.",
  },

  // Reports and data relationships
  "grouped-report": {
    standalone: true,
    terms: ["报表", "数据表格", "明细表", "分组汇总", "reporting table", "report table", "data table", "tabular report", "grouped table"],
    zh: "每组用独立 tbody，首行标组名，金额列右对齐，组末小计，全表合计放 tfoot。手机保留记录名和金额两列，其余字段带标签排在记录名下，保留各级合计。",
    en: "Give each group a tbody with a heading, end-aligned amounts and a subtotal. Put the grand total in tfoot. On phones keep name and amount columns, nesting labeled secondary fields under the name without losing totals.",
  },
  "pivot-report": {
    standalone: true,
    terms: ["透视表", "交叉报表", "多级表头", "交叉表", "pivot table", "cross tab", "crosstab", "matrix report"],
    zh: "地区作行标题，季度表头跨收入、成本、利润三列，分别关联组表头和指标表头。窄屏按季度拆成小表，每张重复地区与指标名，年度合计另列在末尾。",
    en: "Use region row headers and span each quarter over revenue, cost and profit. Associate values with both header levels. On narrow screens split by quarter, repeating regions and metric labels, with annual totals in a final table.",
  },
  "cohort-retention": {
    standalone: true,
    terms: ["留存表", "留存矩阵", "同期群分析", "留存热力图", "cohort analysis", "retention table", "retention heatmap", "cohort matrix"],
    zh: "按首访月份排各行，人数后从第 0 周起按相对周数设列，未到期的格子标为未观测。手机将月份与人数合成行标题，周数每四列分成一段，重复行标题。",
    en: "Start each cohort row with acquisition month and size, then align retention by weeks since signup from week zero. Mark future cells unobserved. On phones group weeks in blocks of four, repeating month and size as a single row header.",
  },
  "account-ledger": {
    standalone: true,
    terms: ["收支明细", "银行流水", "交易记录", "账本布局", "transaction history", "bank statement", "transaction list", "financial ledger"],
    zh: "期初与期末余额夹住流水表，每笔按日期、对方、支出、收入、余额对齐。手机按日分组，把收支并为带正负号的金额列，交易后余额紧跟在金额下方。",
    en: "Frame transactions with opening and closing balances. Align date, payee, debit, credit and running balance. On phones group by day, merge debits and credits into signed amounts and place the resulting balance beneath each amount.",
  },
  "small-multiples": {
    standalone: true,
    terms: ["小多图", "分面图", "多图对比", "分面图表", "trellis chart", "faceted charts", "panel charts", "chart grid"],
    zh: "每个地区一幅等高趋势图，三列共用刻度范围，图例通栏，每行首图标纵轴。窄屏改为单列，每图补齐两轴和地区名，减少刻度标签而不改变取值范围。",
    en: "Arrange equal-height regional trends in three columns with shared scales, one legend and y labels at each row start. On narrow screens stack plots and repeat both axes and region names. Thin ticks, not the data range.",
  },
  "ranked-bars": {
    standalone: true,
    terms: ["排行榜", "排名表", "横向条形图", "排名条形图", "leaderboard", "ranking list", "horizontal bar chart", "top performers"],
    zh: "每行依次排位次、名称、共用零点的长度条和数值，所有条形共用一列。手机把位次与名称放在左上，数值靠右，下方整行留给长度条，长名称可换行。",
    en: "Align rank, name, bar and value in four tracks so all bars start at the same zero. On phones share the first line between rank plus wrapping name and the end-aligned value, then give the bar the full row below.",
  },
  "organization-tree": {
    standalone: true,
    terms: ["组织架构图", "组织结构图", "汇报关系", "层级树", "org chart", "organization chart", "team hierarchy", "organizational chart"],
    zh: "负责人居中占首行，下属部门各占一列，组员排在直属主管下方。窄屏改用嵌套名单，最多缩进两级，更深层级在组名前标明直属上级。",
    en: "Center the lead over one column per department with members below their direct manager. On narrow screens switch to nested lists, cap indentation at two levels and prefix deeper groups with the parent’s name.",
  },

  // Workspaces
  "code-workbench": {
    standalone: true,
    terms: ["编程工作台", "代码编辑器", "开发工作区", "在线编程", "code editor", "coding workspace", "web ide", "developer workspace", "code playground"],
    zh: "文件树占 14rem，编辑区与预览平分余宽，终端横跨两者下方。小屏把文件路径提到顶部，编辑与预览共用一个区域，输出在下方单独限高滚动。",
    en: "Reserve 14rem for the file tree, split the rest between editor and preview and span the terminal beneath both. On small screens show the file path above a shared editor/preview pane and limit output to a scrollable block below.",
  },
  "diff-review": {
    standalone: true,
    terms: ["代码审查", "代码对比", "版本差异", "并排差异", "code review", "side by side diff", "file comparison", "diff viewer"],
    zh: "新旧版本各半宽，各留行号槽，用空行对齐未改内容，评论跨两栏紧跟对应行。窄屏合成单列差异，先删后增，保留双行号和增删标记。",
    en: "Split old and new versions evenly, with line gutters and spacers aligning unchanged lines. Span comments beneath their targets. On narrow screens use a unified diff, deletions before additions, retaining both line numbers and change markers.",
  },
  "canvas-workspace": {
    standalone: true,
    terms: ["白板布局", "无限画布", "设计工作台", "画布编辑器", "infinite canvas", "whiteboard", "design workspace", "canvas editor", "design tool"],
    zh: "画布占剩余宽高，左侧留 3rem 工具条，右侧留 18rem 属性区，缩略导航放在画布角落。手机把工具条移到底部，属性区改为工具条上方的限高面板，缩短画布避免遮挡。",
    en: "Fill the space between a 3rem tool strip and an 18rem inspector with the canvas. Inset a minimap in one corner. On phones put tools at the bottom and a capped inspector above them, shrinking the canvas to clear both.",
  },
  "notebook-cells": {
    standalone: true,
    terms: ["交互笔记本", "计算笔记本", "代码单元格", "数据分析笔记本", "computational notebook", "jupyter notebook", "data notebook", "notebook layout"],
    zh: "按执行单元纵排，左侧 5ch 标执行序号，代码与输出上下共用起始线，说明文字可跨列。手机把序号移到单元标题，代码和宽表各自横滚，图表随单元缩放。",
    en: "Stack cells with a 5ch execution gutter and align each output directly under its code. Span prose across both tracks. On phones move numbers into cell headings, scale plots to fit and scroll code and wide tables separately.",
  },
  "document-review": {
    standalone: true,
    terms: ["批注文档", "文档审阅", "协作批注", "文档协作", "document comments", "collaborative editor", "annotation panel", "review workspace"],
    zh: "文稿居中，右侧预留 18rem 评论区，每串讨论从引用段落的高度开始，冲突时依次向下排。窄屏移除定位，把讨论连同引用片段排在对应段落之后。",
    en: "Center the draft and reserve 18rem for review threads. Start each thread level with its anchor paragraph, pushing later threads down to avoid collisions. On narrow screens place each discussion and quoted excerpt in flow after its paragraph.",
  },
  "workflow-builder": {
    standalone: true,
    terms: ["流程编排", "节点编辑器", "流程图布局", "工作流编辑器", "node editor", "flow builder", "workflow editor", "flowchart layout"],
    zh: "按依赖深度从左到右排节点，同级分支上下分道，汇合节点单独占下一列。手机改为从上到下的步骤组，分支内标明条件和下一步编号，共用步骤只列一次。",
    en: "Place nodes left to right by dependency depth, giving parallel branches separate lanes and merges the next column. On phones use vertical step groups with conditions and destination numbers on branches. List each shared step once.",
  },
  "settings-sections": {
    standalone: true,
    terms: ["设置页", "账户设置", "偏好设置", "配置表单", "settings page", "account settings", "preferences page", "settings form"],
    zh: "每组设置用 1:2 分栏，左侧组名与用途，右侧按行对齐字段、说明和控件，保存区只跨本组字段。手机先组名后字段，长输入框移到标签下，短开关仍与标签同行。",
    en: "Split each section 1:2 between purpose and field rows. Align controls and keep save actions within that field column. On phones lead with the section name, move long inputs under labels and keep short switches inline.",
  },

  // Conversation and media
  "ai-conversation": {
    standalone: true,
    terms: ["AI 对话", "AI 聊天", "智能助手", "聊天界面", "聊天布局", "对话页面", "ai chat", "chatbot", "chat interface", "chat layout", "chat app", "chatgpt layout", "ai assistant"],
    zh: "用 auto minmax(0,1fr) auto 三行安放会话标题、可滚动消息和输入区，消息与输入框共用 72ch 中线。手机把角色名放到消息上方，附件另起一行，输入区预留底部安全距离。",
    en: "Use auto minmax(0,1fr) auto rows for title, scrolling thread and composer. Center turns and input on the same 72ch track. On phones place roles above turns, wrap attachments to a separate row and pad the composer for the bottom safe area.",
  },
  "ai-artifact": {
    standalone: true,
    terms: ["对话预览", "生成结果预览", "AI 工作台", "聊天画布", "chat with preview", "artifact panel", "ai workspace", "chat canvas", "chat and preview"],
    zh: "左侧 38% 保留提示与修订记录，右侧作品区从版本标题延伸到窗口底部，输入框不跨入作品区。手机把每版预览放在生成它的回复下方，长作品另占整屏。",
    en: "Keep prompts, revisions and input in the leading 38%. Let the artifact run from its version header to the bottom of the remaining pane. On phones embed each preview below the reply that produced it and give long artifacts a full-screen view.",
  },
  "answer-sources": {
    standalone: true,
    terms: ["AI 搜索", "引用来源", "带引用回答", "问答搜索", "ai search", "answer engine", "answer with citations", "source citations"],
    zh: "问题通栏，下面先横排 3 个编号来源摘要，再用 68ch 正文逐段标注来源，追问区放在文末。手机只在段内保留引用号，来源摘要移到回答与追问之间，按首次引用排序。",
    en: "Span the question above three numbered source summaries, a 68ch answer with inline references and follow-ups. On phones keep reference numbers in the text and move summaries between answer and follow-ups in first-citation order.",
  },
  "video-watch": {
    standalone: true,
    terms: ["视频播放页", "视频详情页", "视频播放器", "追剧页", "watch page", "video player", "video page", "youtube layout", "video streaming"],
    zh: "16:9 播放器下依次排标题、简介和评论，右侧 20rem 从播放器顶端排待播队列。手机将下一条视频放在简介后，评论随后，其余队列置于评论之后。",
    en: "Stack title, description and comments below a 16:9 player. Start a 20rem queue level with the player top. On phones place the next item after the description, followed by comments and the rest of the queue.",
  },
  "audio-player": {
    standalone: true,
    terms: ["音乐播放器", "播放列表", "播客播放器", "音乐播放页", "music player", "playlist layout", "podcast player", "now playing", "music streaming"],
    zh: "方形封面与曲目队列并排，底栏通宽排列当前曲名、播放控件和进度。手机把封面缩成曲名旁的缩略图，进度与控件各占一行，队列从控件下方开始。",
    en: "Pair square artwork with a track queue. Span the current title, transport and progress across a bottom strip. On phones shrink the cover beside the title, give progress and controls one row each and start the queue below them.",
  },
  "meeting-stage": {
    standalone: true,
    terms: ["视频会议", "会议画面", "线上会议", "屏幕共享布局", "video conference", "video call", "meeting room layout", "webinar room"],
    zh: "共享内容按原比例完整放入主区域，参会者画面在右侧排两列，会议控件另占底行。手机将参会者收成共享区下方的一排，保留发言者、自己和其余人数。",
    en: "Fit shared content uncropped in the main stage with two columns of participant feeds beside it and a separate control row. On phones reduce feeds to one row below the share with speaker, self and remaining count.",
  },
  "multitrack-editor": {
    standalone: true,
    terms: ["视频剪辑", "多轨编辑", "剪辑工作台", "音频编辑器", "video editor", "audio editor", "editing suite", "multitrack layout"],
    zh: "上半区用 1:2 放素材库与监看窗，下半区轨道横跨两栏，音视频片段共用时间尺。手机将素材库收成一行，监看窗下只让轨道区横滚，轨名固定在起始端。",
    en: "Divide the upper area 1:2 between media bin and monitor. Span both with tracks sharing a time ruler below. On phones reduce the bin to one row and confine horizontal scrolling to the tracks below the monitor, pinning track names.",
  },

  // Marketplaces and shopping
  "gig-marketplace": {
    standalone: true,
    terms: ["接单平台", "零工平台", "自由职业平台", "服务市场", "外包平台", "gig marketplace layout", "gig listings", "freelance marketplace", "service marketplace", "fiverr layout", "gig economy"],
    zh: "每条服务左放作品样张，中间排卖家、服务范围和评价，右侧对齐起价与交期。手机先排卖家行，样张与服务标题并排，底行并列起价和交期。",
    en: "Build offer rows with a work sample, a middle block for seller, scope and reviews, and an end column for starting price and turnaround. On phones lead with the seller, pair sample with title and share the last row between price and delivery.",
  },
  "fashion-lookbook": {
    standalone: true,
    terms: ["时尚购物", "穿搭购物", "服装商城", "穿搭画册", "整套搭配", "fashion shopping", "fashion store", "lookbook", "shop the look", "outfit builder"],
    zh: "每套搭配用 3:2 分栏，左侧全身照按衣物位置编号，右侧按编号逐行放单品、可选尺码和价格。手机照片下方按编号排双列单品，整套合计独占末行。",
    en: "Give each outfit a 3:2 spread. Number garments on the full-length photo and align item, sizes and price in corresponding rows. On phones put a two-column item key beneath the photo and span the outfit total across the last row.",
  },
  "product-detail": {
    standalone: true,
    terms: ["商品详情", "产品详情页", "商品购买页", "电商详情", "product page", "product details", "product detail page", "pdp layout"],
    zh: "主图与竖排缩略图占 7 栏，商品名、价格、规格和购买区占 5 栏，参数通栏置后。手机先列名称与价格，再排主图和一行缩略图，规格紧贴购买区置于参数前。",
    en: "Give seven tracks to a main image and thumbnail column, five to name, price, variants and purchase, then span specifications below. On phones lead with name and price, follow with image and thumbnail row, then variants, purchase and specs.",
  },
  "bundle-builder": {
    standalone: true,
    terms: ["组合购", "自选套餐", "产品配置器", "礼盒搭配", "product configurator", "build a box", "bundle selector", "customize product"],
    zh: "顶部按套餐容量排等宽槽位，每槽对应一件已选商品或空位，下方按品类分行列出可选项。手机把槽位改为两列紧凑清单，已选数、上限和总价共用一行。",
    en: "Represent bundle capacity as equal slots across the top, one per selection or vacancy. Arrange candidates in category rows below. On phones use a compact two-column slot list with count, capacity and running price on a single summary line.",
  },
  "shopping-cart": {
    standalone: true,
    terms: ["购物车", "购物袋", "购物篮", "多店铺购物", "shopping bag", "basket page", "cart page", "cart layout"],
    zh: "按店铺分组，每行对齐缩略图、规格、单价、数量和小计，配送信息跨本店各列。手机让图片跨两行，右上放规格与单价，右下并排数量和小计，配送仍跟随店铺。",
    en: "Group items by seller. Align thumbnail, variant, unit price, quantity and subtotal, then span shipping across that seller’s rows. On phones let the thumbnail span two lines: variant and price above quantity and subtotal.",
  },
  "restaurant-menu": {
    standalone: true,
    terms: ["点餐页", "餐厅菜单", "外卖菜单", "菜品列表", "food ordering", "food menu", "menu layout", "delivery menu"],
    zh: "各菜类标题跨两列，菜名与价格同一行，配料排在菜名下，份量选项不拆到下一道菜。手机每类改为单列，长菜名换行时价格仍对齐第一行，份量另起一行。",
    en: "Span category headings over two columns of dishes. Pair each name with its price and keep ingredients and portions beneath it. On phones use one column, align the price to the first line of a wrapping name and give portions a separate row.",
  },
  "auction-lot": {
    standalone: true,
    terms: ["拍卖详情", "竞拍页面", "竞价记录", "拍品详情", "auction page", "bidding page", "auction listing", "live bidding"],
    zh: "拍品编号和截止时间通栏，下方以主图、当前出价区、出价记录按 5:4:3 分栏。手机把当前价与截止时间并列在图上方，图下依次排出价区、最近三笔记录和拍品说明。",
    en: "Span lot number and closing time above a 5:4:3 split for photo, bidding panel and bid history. On phones pair high bid with deadline above the photo, then stack the bid form, latest three bids and lot description.",
  },

  // Portfolios and editorial
  "project-index": {
    standalone: true,
    terms: ["作品集", "项目索引", "个人作品展示", "设计师主页", "portfolio", "selected work", "project archive", "portfolio website"],
    zh: "简介下用统一列线排项目编号、缩略图、项目名、职责和年份，每个项目独占一行。手机让缩略图通栏，编号与项目名排在图下首行，职责和年份并列在次行。",
    en: "Below the bio give each project one row with aligned number, thumbnail, title, role and year. On phones expand the thumbnail to full width, pair number with title beneath it and put role and year on the next line.",
  },
  "case-study": {
    standalone: true,
    terms: ["案例研究", "项目复盘", "作品详情", "案例详情", "project showcase", "project detail", "portfolio case study", "design process page"],
    zh: "先用一行列出目标、职责和成果。每个设计决策先写问题，再并排放改版前后两图，下方通栏总结证据。手机先列成果，图对改为上下排，每图自带阶段标签。",
    en: "Open with goal, role and outcome in one row. For each decision state the problem above paired before/after figures and span the evidence below. On phones lead with the outcome and stack each pair with individual stage labels.",
  },
  "justified-gallery": {
    standalone: true,
    terms: ["等高图库", "两端对齐画廊", "摄影作品集", "等高图片墙", "photo portfolio", "photography portfolio", "justified grid", "photo contact sheet", "justified image gallery"],
    zh: "按拍摄顺序逐行分组，用行宽减去间距后除以本行宽高比之和得到统一行高。手机每行最多两张，超宽图独占一行，末行不足时靠起始端排，不强行放大。",
    en: "Group photos in shooting order. Divide usable row width minus gaps by the sum of aspect ratios for a common height. On phones allow two per row at most, give panoramas a row and leave an incomplete last row start-aligned.",
  },
  "margin-notes": {
    standalone: true,
    terms: ["旁注排版", "边注布局", "脚注排版", "学术文章", "sidenotes", "marginalia", "academic paper", "annotated essay"],
    zh: "每节正文占中间 62ch，内侧窄栏放段落编号，外侧 16rem 放出处与术语解释。窄屏将编号并入段首，注释改为按引用顺序排列的节末注，不集中到全文末尾。",
    en: "Set each section on a 62ch text track with paragraph numbers in the inner margin and 16rem for citations and definitions outside. On narrow screens run numbers into paragraphs and collect notes in reference order at each section end.",
  },
  "parallel-text": {
    standalone: true,
    terms: ["双语对照", "中英对照", "原文译文", "双语阅读", "bilingual layout", "parallel translation", "side by side translation", "dual language"],
    zh: "每对原文与译文共用一行，两列等宽，行高取较长段落，标题和插图跨列。手机逐段先原文后译文，重复语言标识，不把两种语言分成两篇。",
    en: "Use equal language columns and one row per passage pair, sized by the longer text. Span headings and figures. On phones alternate source and translation for each passage, repeating language labels rather than separating whole documents.",
  },
  "interview-transcript": {
    standalone: true,
    terms: ["访谈排版", "采访实录", "播客逐字稿", "访谈文章", "interview layout", "podcast transcript", "speaker transcript", "q and a article"],
    zh: "逐轮对话按时间码、说话人、发言内容排成 7ch、10rem、弹性列，连续发言只标一次人名。手机将人名与时间码并到发言上方，长回答按段落自然撑高。",
    en: "Set each turn on 7ch, 10rem and flexible tracks for timestamp, speaker and speech. Label consecutive remarks once. On phones place speaker and time together above the turn and let long replies grow by paragraph.",
  },
  "recipe-page": {
    standalone: true,
    terms: ["食谱排版", "菜谱详情", "烹饪步骤", "食谱页面", "recipe layout", "recipe detail", "cooking instructions", "cookbook layout"],
    zh: "份量与耗时置顶，左侧用量和原料分两列，右侧排编号步骤，步骤图紧跟说明。手机将每阶段所需原料移到该阶段步骤之前，分次使用的原料注明本次用量。",
    en: "Lead with yield and timing. Align amounts and ingredients on the left, numbered steps and their photos on the right. On phones group ingredients before each phase, stating the portion used there for ingredients split across phases.",
  },

  // Landing pages and responsive composition techniques
  "launch-landing": {
    standalone: true,
    terms: ["落地页", "产品官网", "产品发布页", "营销首页", "landing page", "product launch", "saas homepage", "marketing homepage"],
    zh: "首段居中依次排价值主张、简述和主操作，下方产品预览比文案宽一倍，预览底边对齐三项成果说明。手机预览改用单个关键画面，成果逐条纵排，主操作仍在预览前。",
    en: "Center the promise, short pitch and main action above a product preview twice the copy width. Align three outcomes beneath its lower edge. On phones use one key screen for the preview and stack outcomes, keeping the action above the preview.",
  },
  "waitlist-signup": {
    standalone: true,
    terms: ["候补名单", "内测预约", "订阅落地页", "即将上线", "waitlist", "coming soon page", "early access page", "newsletter signup"],
    zh: "把上线时间、简短承诺和报名表收在 32rem 内，邮箱占剩余宽度，提交按钮按内容定宽，说明跨整行。手机让输入框和按钮各占一行，错误提示紧跟输入框。",
    en: "Keep launch date, promise and signup within 32rem. Let email fill the space beside a content-sized button and span the privacy note below. On phones give input and button separate full rows, with errors directly after the field.",
  },
  "event-landing": {
    standalone: true,
    terms: ["活动落地页", "大会官网", "活动报名页", "会议官网", "event landing page", "conference website", "event registration page", "event homepage"],
    zh: "活动名下用一条通栏票券区并排放日期、地点、票价和报名入口，后接四列嘉宾与场地说明。手机保留日期地点在首组，票价与报名同行，嘉宾两列，路线说明接在场地名下。",
    en: "Under the event name span a ticket strip with date, venue, price and registration. Follow with four speakers per row and venue details. On phones group date with venue, pair price with registration, halve speaker columns and put directions under the venue name.",
  },
  "card-subgrid": {
    standalone: true,
    terms: ["子网格", "卡片内容对齐", "卡片底部对齐", "子网格布局", "subgrid", "css subgrid", "aligned card footers", "equal height cards"],
    zh: "父网格每行排三张卡，每卡跨三个行轨道，用 grid-template-rows: subgrid 对齐标题、正文与页脚。窄屏改单列，取消跨行和子网格，让每张卡按内容独立撑高。",
    en: "Place three cards across the parent grid. Span three rows per card and use grid-template-rows: subgrid to align headings, copy and footers. On narrow screens use one column, reset row spans and size each card’s rows independently.",
  },
  "container-query-card": {
    standalone: true,
    terms: ["容器查询", "容器自适应", "组件响应式", "容器断点", "container query", "container queries", "responsive component", "container based layout"],
    zh: "在卡片外层设 container-type: inline-size。卡片默认按图、标题、摘要、操作纵排；用 @container (min-width: 30rem) 将图放入 10rem 首列跨三行，文字与操作留在次列。",
    en: "Set container-type: inline-size on the wrapper. Stack image, title, summary and action inside the card. At @container (min-width: 30rem) let the image span three rows in a 10rem first column, leaving text and action in the second.",
  },
  "named-grid-areas": {
    standalone: true,
    terms: ["网格区域", "命名网格", "区域模板", "CSS 网格布局", "css grid", "grid template areas", "grid areas", "area based grid"],
    zh: "给资料页的头像、姓名、简介和统计命名，用 grid-template-areas 让头像跨左侧两行，姓名和简介居右，统计通栏。窄屏仅头像与姓名同行，简介和统计各自通栏，保持源码顺序。",
    en: "Name portrait, name, bio and stats in grid-template-areas. Span the portrait beside name and bio, with stats across the next row. On narrow screens pair only portrait and name, then span bio and stats on separate rows in source order.",
  },
  "mobile-first-shell": {
    standalone: true,
    terms: ["移动优先", "手机优先", "移动端布局", "底部导航布局", "mobile first", "mobile app layout", "bottom navigation layout", "mobile web app"],
    zh: "手机先用单列排页头、内容和底部主导航，导航给底部安全区留白，正文不被覆盖。达到 48rem 后将导航并入页头，内容限宽居中，移除底部占位与额外留白。",
    en: "Start with a single column of header, content and bottom navigation. Reserve the bottom safe area inside the navigation without covering content. At 48rem move navigation into the header, center a capped content track and remove the bottom reservation.",
  },
};
