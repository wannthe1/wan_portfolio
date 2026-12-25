import type { L } from "./config";

/**
 * Translations of the home-page content in src/data/portfolio.ts (English stays there and is the
 * source of truth). Lookups fall back to English, so new content shows up untranslated rather than missing.
 * Tech names, project names and the university name are left in English on purpose.
 */
type Tr = Omit<L, "en">;

/** Builds a full `L` from the English source and its translations (missing ones fall back to English). */
export function lx(en: string, t?: Partial<Tr>): L {
  return { en, my: t?.my ?? en, zh: t?.zh ?? en, th: t?.th ?? en };
}

export const profileTr = {
  availability: {
    my: "Software Engineering နှင့် Product ရာထူးများအတွက် အလုပ်ရှာနေပါသည်",
    zh: "寻找软件工程与产品类工作机会",
    th: "พร้อมรับงานด้านวิศวกรรมซอฟต์แวร์และโปรดักต์",
  },
  bio: {
    my: "ဘန်ကောက်ရှိ နောက်ဆုံးနှစ် Information Technology ကျောင်းသားတစ်ဦးဖြစ်ပြီး software ရဲ့ မျက်စိမကျတတ်တဲ့ အပိုင်းတွေ — schema design၊ cache invalidation နဲ့ \"Order ready\" ခလုတ်နောက်ကွယ်က state machine — ကို နှစ်သက်ပါတယ်။ အခုတလော အဲဒီ စနစ်ကျမှုကို applied AI/ML ဘက်ကို ယူဆောင်နေပါတယ်။",
    zh: "曼谷一名信息技术专业的大四学生，喜欢软件中那些不起眼的部分：数据库模式设计、缓存失效，以及“出餐完成”按钮背后的状态机。最近正把这份严谨带入应用 AI/机器学习。",
    th: "นักศึกษาปีสุดท้ายสาขาเทคโนโลยีสารสนเทศในกรุงเทพฯ ที่ชอบงานเบื้องหลังของซอฟต์แวร์ เช่น การออกแบบ schema, cache invalidation และ state machine เบื้องหลังปุ่ม \"Order ready\" ช่วงนี้กำลังนำความละเอียดรอบคอบนั้นมาใช้กับงาน AI/ML ประยุกต์",
  },
  location: { my: "ဘန်ကောက်၊ ထိုင်း", zh: "泰国曼谷", th: "กรุงเทพฯ ประเทศไทย" },
} satisfies Record<string, Tr>;

/** Timeline entries, keyed by their English `title`. */
export const timelineTr: Record<string, { title?: Partial<Tr>; org?: Tr; period?: Tr; badge?: Tr; description: Tr }> = {
  "B.S. in Information Technology": {
    title: { my: "သိပ္ပံဘွဲ့ (သတင်းအချက်အလက်နည်းပညာ)", zh: "信息技术理学学士", th: "วิทยาศาสตรบัณฑิต สาขาเทคโนโลยีสารสนเทศ" },
    period: { my: "2024 — 2027 (ခန့်မှန်း)", zh: "2024 — 2027（预计）", th: "2024 — 2027 (คาดว่าจะจบ)" },
    badge: { my: "ဘွဲ့ကြို", zh: "本科", th: "ปริญญาตรี" },
    description: {
      my: "Data Science အဓိက။ ဘန်ကောက်ရှိ နောက်ဆုံးနှစ်ကျောင်းသားဖြစ်ပြီး software engineering၊ data systems နှင့် လုံခြုံရေးကို အဓိကထား လေ့လာသည်။ သက်ဆိုင်ရာ ဘာသာရပ်များ အောက်တွင်။",
      zh: "主修数据科学。曼谷大四学生，专注于软件工程、数据系统与信息安全。相关课程见下方。",
      th: "วิชาเอกวิทยาการข้อมูล นักศึกษาปีสุดท้ายในกรุงเทพฯ ที่เน้นวิศวกรรมซอฟต์แวร์ ระบบข้อมูล และความปลอดภัย รายวิชาที่เกี่ยวข้องอยู่ด้านล่าง",
    },
  },
  "Machine Learning Developer — Game Chat Moderation": {
    title: { zh: "机器学习开发者 — Game Chat Moderation" },
    org: { my: "ကိုယ်ပိုင် ပရောဂျက်", zh: "独立项目", th: "โปรเจกต์ส่วนตัว" },
    description: {
      my: "ဂိမ်း chat ထဲရှိ ရိုင်းစိုင်းသော စာများနှင့် လိမ်လည်စာများကို ရှာဖွေရန် DistilBERT model ကို fine-tune လုပ်ပြီး API နှင့် moderator dashboard ကို တည်ဆောက်ခဲ့သည်။ ပထမဗားရှင်းတွင် တွေ့ရသော ဘက်လိုက်မှုကို ရှာဖွေ လျှော့ချခဲ့သည်။",
      zh: "微调 DistilBERT 模型，用于识别游戏聊天中的恶意言论和诈骗信息，并围绕它开发了 API 和审核员仪表盘。发现并减轻了首版模型中的偏见。",
      th: "ปรับแต่งโมเดล DistilBERT เพื่อตรวจจับข้อความหยาบคายและข้อความหลอกลวงในแชตเกม พร้อมสร้าง API และแดชบอร์ดสำหรับผู้ดูแล รวมถึงค้นหาและลดอคติที่พบในเวอร์ชันแรก",
    },
  },
  "Full-Stack Engineer — Nocturnal Tech Dashboard": {
    title: { zh: "全栈工程师 — Nocturnal Tech Dashboard" },
    org: { my: "ကိုယ်ပိုင် ပရောဂျက်", zh: "独立项目", th: "โปรเจกต์ส่วนตัว" },
    badge: { my: "အသုံးပြုနေဆဲ", zh: "已上线", th: "ใช้งานจริง" },
    description: {
      my: "ဆိုင်ခွဲများစွာရှိ စားသောက်ဆိုင်များအတွက် analytics dashboard ကို တည်ဆောက်ပြီး ထုတ်ပေးခဲ့သည် — statistical forecasting၊ undo ပါသော CSV import နှင့် Postgres Row Level Security ဖြင့် ဝန်ထမ်းအခန်းကဏ္ဍ ငါးမျိုး။",
      zh: "开发并上线了多门店餐厅分析仪表盘：统计预测、可撤销的 CSV 导入，以及通过 Postgres 行级安全实现的五种员工角色。",
      th: "สร้างและเปิดใช้แดชบอร์ดวิเคราะห์ร้านอาหารหลายสาขา มีการพยากรณ์เชิงสถิติ นำเข้า CSV แบบย้อนกลับได้ และสิทธิ์พนักงาน 5 ระดับด้วย Postgres Row Level Security",
    },
  },
  "Developer — TableOrder MM": {
    title: { zh: "开发者 — TableOrder MM" },
    org: { my: "အဖွဲ့ ပရောဂျက်", zh: "团队项目", th: "โปรเจกต์ทีม" },
    badge: { my: "အသုံးပြုနေဆဲ", zh: "已上线", th: "ใช้งานจริง" },
    description: {
      my: "အဖွဲ့ဖော်တစ်ဦးနှင့်အတူ QR ဖြင့် စားပွဲမှ မှာယူနိုင်သော စနစ်ကို တည်ဆောက်ခဲ့သည် — စားပွဲမှ မီးဖိုချောင်နှင့် ငွေကိုင်ထံ real-time အော်ဒါများ၊ ပြင်ဆင်၍မရသော ငွေတောင်းခံလွှာ၊ ဝန်ထမ်းအခန်းကဏ္ဍများနှင့် အရောင်း dashboard ကို အင်္ဂလိပ်နှင့် မြန်မာဘာသာဖြင့်။",
      zh: "与队友合作开发了二维码点餐系统：订单从餐桌实时传到厨房和收银台，账单防篡改，支持员工角色和销售仪表盘，提供英文和缅甸文。",
      th: "พัฒนาระบบสั่งอาหารผ่าน QR ร่วมกับเพื่อนร่วมทีม ออร์เดอร์ส่งจากโต๊ะไปครัวและแคชเชียร์แบบเรียลไทม์ บิลแก้ไขไม่ได้ มีสิทธิ์พนักงานและแดชบอร์ดยอดขาย รองรับภาษาอังกฤษและพม่า",
    },
  },
  "Game Designer & Developer — Rob a Nest": {
    title: { zh: "游戏设计与开发 — Rob a Nest" },
    badge: { my: "ဂိမ်း", zh: "游戏", th: "เกม" },
    description: {
      my: "Multiplayer ဂိမ်းတစ်ခုအတွက် progression loop တစ်ခုလုံး၊ server မှ ထိန်းချုပ်သော economy နှင့် data သိမ်းဆည်းမှုကို ဒီဇိုင်းဆွဲ တည်ဆောက်ခဲ့သည်။",
      zh: "为一款多人游戏设计并实现了完整的成长循环、由服务器把控的经济系统和存档层。",
      th: "ออกแบบและสร้างลูปความก้าวหน้าทั้งหมด ระบบเศรษฐกิจที่ควบคุมโดยเซิร์ฟเวอร์ และระบบบันทึกข้อมูลสำหรับเกมผู้เล่นหลายคน",
    },
  },
};

/** Project kicker + summary, keyed by slug (case-study pages stay in English). */
export const projectTr: Record<string, { kicker: Tr; summary: Tr }> = {
  "game-chat-moderation": {
    kicker: { my: "Machine Learning နှင့် NLP", zh: "机器学习与自然语言处理", th: "แมชชีนเลิร์นนิงและ NLP" },
    summary: {
      my: "ဂိမ်း chat အတွက် ရိုင်းစိုင်းသော စာများနှင့် လိမ်လည်စာများကို ရှာဖွေသည့်စနစ် — fine-tune လုပ်ထားသော DistilBERT model က စာတိုင်းကို အမှတ်ပေးပြီး API က ခွင့်ပြု၊ ပိတ်ဆို့ သို့မဟုတ် လူထံ ပို့ပေးသည်။ မသေချာသော စာများကို moderator များက dashboard တွင် ဆုံးဖြတ်သည်။",
      zh: "面向游戏聊天的恶意言论与诈骗检测：微调后的 DistilBERT 模型为每条消息打分，API 决定放行、拦截或转交人工，拿不准的消息由审核员在仪表盘中处理。",
      th: "ระบบตรวจจับข้อความหยาบคายและข้อความหลอกลวงในแชตเกม โมเดล DistilBERT ที่ปรับแต่งแล้วให้คะแนนทุกข้อความ จากนั้น API จะอนุญาต บล็อก หรือส่งให้คนตรวจ และผู้ดูแลตัดสินข้อความที่ไม่แน่ใจในแดชบอร์ด",
    },
  },
  "tableorder-mm": {
    kicker: { my: "စားသောက်ဆိုင်များအတွက် QR မှာယူမှုစနစ်", zh: "餐厅二维码点餐系统", th: "ระบบสั่งอาหารผ่าน QR สำหรับร้านอาหาร" },
    summary: {
      my: "မြန်မာနိုင်ငံရှိ စားသောက်ဆိုင်များအတွက် QR ဖြင့် မှာယူသည့်စနစ် — ဧည့်သည်များသည် စားပွဲပေါ်ရှိ ကုဒ်ကို scan ဖတ်ပြီး ကိုယ့်ဖုန်းဖြင့် မှာယူကာ အော်ဒါသည် မီးဖိုချောင် မျက်နှာပြင်ပေါ်သို့ ချက်ချင်း ရောက်သည်။ အင်္ဂလိပ်နှင့် မြန်မာဘာသာဖြင့်၊ အင်တာနက် မတည်ငြိမ်သည့်အခါတွင်ပါ အလုပ်လုပ်နိုင်အောင် တည်ဆောက်ထားသည်။",
      zh: "为缅甸餐厅打造的二维码点餐系统：顾客扫描桌上的二维码，用自己的手机点餐，订单立即出现在厨房屏幕上。支持英文和缅甸文，网络不稳定时也能正常使用。",
      th: "ระบบสั่งอาหารผ่าน QR สำหรับร้านอาหารในเมียนมา ลูกค้าสแกนโค้ดบนโต๊ะแล้วสั่งจากมือถือของตัวเอง ออร์เดอร์จะขึ้นที่หน้าจอครัวทันที รองรับภาษาอังกฤษและพม่า และใช้งานได้แม้อินเทอร์เน็ตไม่เสถียร",
    },
  },
  "nocturnal-tech-dashboard": {
    kicker: { my: "စားသောက်ဆိုင် Analytics နှင့် ခန့်မှန်းချက်", zh: "餐厅数据分析与预测", th: "วิเคราะห์ข้อมูลและพยากรณ์สำหรับร้านอาหาร" },
    summary: {
      my: "ဆိုင်ခွဲများစွာအတွက် အရောင်း၊ စတော့၊ အသုံးစရိတ်နှင့် အမြတ်ကို ပြသသည့် dashboard — statistical forecasting၊ CSV import နှင့် အခန်းကဏ္ဍအလိုက် ဝင်ရောက်ခွင့် ပါဝင်ပြီး ဘာသာစကား လေးမျိုးဖြင့် အသုံးပြုနေဆဲ။",
      zh: "面向多门店餐厅的仪表盘，涵盖销售、库存、支出和利润，具备统计预测、CSV 导入和基于角色的团队权限——已上线，支持四种语言。",
      th: "แดชบอร์ดสำหรับร้านอาหารหลายสาขา ครอบคลุมยอดขาย สต็อก ค่าใช้จ่าย และกำไร พร้อมการพยากรณ์เชิงสถิติ การนำเข้า CSV และสิทธิ์การเข้าถึงตามบทบาท ใช้งานจริงแล้วใน 4 ภาษา",
    },
  },
  "rob-a-nest": {
    kicker: { my: "Roblox Multiplayer ဂိမ်း", zh: "Roblox 多人游戏", th: "เกมผู้เล่นหลายคนบน Roblox" },
    summary: {
      my: "အစောင့်ရှိသော ကောင်းကင်ကျွန်းများမှ ပျံသန်းနိုင်သော သတ္တဝါဥများကို ခိုးပြီး အိမ်သို့ ပြေးပြန်၊ ဥပေါက်အောင်လုပ်ကာ ပေါက်လာသော သတ္တဝါကို စီးနင်းရသည့် Roblox multiplayer ဂိမ်း။",
      zh: "一款 Roblox 多人游戏：从有守护者看守的空岛上偷走飞行生物的蛋，飞速逃回家，孵化后把孵出的生物当作坐骑骑乘。",
      th: "เกมผู้เล่นหลายคนบน Roblox ที่ต้องขโมยไข่สัตว์บินจากเกาะลอยฟ้าที่มีผู้พิทักษ์เฝ้าอยู่ รีบหนีกลับบ้าน ฟักไข่ แล้วขี่สัตว์ที่ฟักออกมาเป็นพาหนะ",
    },
  },
};

/** Coursework names (shown as timeline tags and on the "Core Courses" folder). */
export const courseTr: Record<string, Tr> = {
  "Software Architecture": { my: "Software ဗိသုကာ", zh: "软件架构", th: "สถาปัตยกรรมซอฟต์แวร์" },
  "Data Warehousing": { my: "Data Warehousing", zh: "数据仓库", th: "คลังข้อมูล" },
  "Data Mining": { my: "Data Mining", zh: "数据挖掘", th: "การทำเหมืองข้อมูล" },
  "Information Assurance & Security": { my: "သတင်းအချက်အလက် လုံခြုံရေး", zh: "信息保障与安全", th: "การประกันและความปลอดภัยของสารสนเทศ" },
};

/** Skill group titles (shown on the "Skills" folder sheets). */
export const skillGroupTr: Record<string, Tr> = {
  "Languages & Core": { my: "ဘာသာစကားများ", zh: "编程语言", th: "ภาษาโปรแกรม" },
  "Frontend & Mobile": { my: "Frontend", zh: "前端", th: "ฟรอนต์เอนด์" },
  "Backend & Data": { my: "Backend နှင့် Data", zh: "后端与数据", th: "แบ็กเอนด์และข้อมูล" },
  "Infrastructure & Tools": { my: "Infrastructure နှင့် Tools", zh: "基础设施与工具", th: "โครงสร้างพื้นฐานและเครื่องมือ" },
  "AI / ML & Data": { my: "AI / ML နှင့် Data", zh: "AI / 机器学习与数据", th: "AI / ML และข้อมูล" },
};
