import type { L } from "./config";

/**
 * Interface text for the home page, in every language. Keep each entry's four strings together
 * so a reviewer can compare them side by side. `{name}`, `{n}`, `{title}`, `{email}` are filled in by `fill`.
 * Burmese and Thai avoid gendered first-person pronouns on purpose.
 */
export const ui = {
  // Navigation
  navAbout: { en: "About", my: "ကိုယ်ရေးအကျဉ်း", zh: "关于", th: "เกี่ยวกับ" },
  navProjects: { en: "Projects", my: "ပရောဂျက်များ", zh: "项目", th: "ผลงาน" },
  navSkills: { en: "Skills", my: "ကျွမ်းကျင်မှုများ", zh: "技能", th: "ทักษะ" },
  navContact: { en: "Contact", my: "ဆက်သွယ်ရန်", zh: "联系", th: "ติดต่อ" },
  changeLanguage: { en: "Change language", my: "ဘာသာစကား ပြောင်းရန်", zh: "切换语言", th: "เปลี่ยนภาษา" },
  toLight: { en: "Switch to light theme", my: "အလင်း theme သို့ ပြောင်းရန်", zh: "切换到浅色模式", th: "เปลี่ยนเป็นโหมดสว่าง" },
  toDark: { en: "Switch to dark theme", my: "အမှောင် theme သို့ ပြောင်းရန်", zh: "切换到深色模式", th: "เปลี่ยนเป็นโหมดมืด" },

  // About intro
  aboutMe: { en: "About Me", my: "ကိုယ်ရေးအကျဉ်း", zh: "关于我", th: "เกี่ยวกับฉัน" },
  hiTitle: { en: "Hi, I'm {name}", my: "မင်္ဂလာပါ၊ {name} ပါ", zh: "你好，我是 {name}", th: "สวัสดี นี่คือ {name}" },
  scroll: {
    en: "Scroll to see more of me",
    my: "ကျွန်ုပ်အကြောင်း ပိုသိရန် အောက်သို့ ဆွဲပါ",
    zh: "向下滚动，认识更多的我",
    th: "เลื่อนลงเพื่อทำความรู้จักกันมากขึ้น",
  },
  hiIm: { en: "Hi, I'm", my: "မင်္ဂလာပါ", zh: "你好，我是", th: "สวัสดี นี่คือ" },
  aka: { en: "a.k.a.", my: "အခေါ်", zh: "又名", th: "หรือ" },
  downloadResume: { en: "Download Resume", my: "ကိုယ်ရေးရာဇဝင် ဒေါင်းလုဒ်", zh: "下载简历", th: "ดาวน์โหลดเรซูเม่" },
  viewProjects: { en: "View Projects", my: "ပရောဂျက်များ ကြည့်ရန်", zh: "查看项目", th: "ดูผลงาน" },
  grabCard: {
    en: "← grab the card · click it to flip",
    my: "← ကတ်ကို ဆွဲကြည့်ပါ · နှိပ်ပြီး လှန်ကြည့်ပါ",
    zh: "← 拖动卡片 · 点击翻面",
    th: "← ลากการ์ดได้ · คลิกเพื่อพลิก",
  },
  education: { en: "Education", my: "ပညာရေး", zh: "教育背景", th: "การศึกษา" },
  experience: { en: "Experience & Leadership", my: "အတွေ့အကြုံ", zh: "经历", th: "ประสบการณ์" },

  // Folders + project orbit
  folderProjects: { en: "Projects", my: "ပရောဂျက်များ", zh: "项目", th: "ผลงาน" },
  folderSkills: { en: "Skills", my: "ကျွမ်းကျင်မှုများ", zh: "技能", th: "ทักษะ" },
  folderCourses: { en: "Core Courses", my: "အဓိက ဘာသာရပ်များ", zh: "核心课程", th: "วิชาหลัก" },
  coursework: { en: "Coursework", my: "ဘာသာရပ်", zh: "课程", th: "รายวิชา" },
  openOrbit: { en: "open the project orbit", my: "ပရောဂျက်များ ဖွင့်ရန်", zh: "展开项目", th: "เปิดดูผลงาน" },
  closeOrbit: { en: "close the project orbit", my: "ပရောဂျက်များ ပိတ်ရန်", zh: "收起项目", th: "ปิดผลงาน" },
  jumpToSection: { en: "jump to section", my: "အပိုင်းသို့ သွားရန်", zh: "跳转到该部分", th: "ไปยังส่วนนี้" },
  orbitHint: {
    en: "Drag to spin · click a project to bring it forward",
    my: "ဆွဲပြီး လှည့်ပါ · ပရောဂျက်ကို နှိပ်ပြီး ရှေ့သို့ ယူပါ",
    zh: "拖动旋转 · 点击项目将其移到前面",
    th: "ลากเพื่อหมุน · คลิกผลงานเพื่อดูใกล้ๆ",
  },
  closeProjects: { en: "Close projects", my: "ပရောဂျက်များ ပိတ်ရန်", zh: "关闭项目", th: "ปิดผลงาน" },
  projectsCount: { en: "{n} projects", my: "ပရောဂျက် {n} ခု", zh: "{n} 个项目", th: "{n} ผลงาน" },
  techStackLabel: { en: "Tech stack", my: "အသုံးပြုထားသော နည်းပညာ", zh: "技术栈", th: "เทคโนโลยีที่ใช้" },
  details: { en: "Details", my: "အသေးစိတ်", zh: "详情", th: "รายละเอียด" },
  playOnRoblox: { en: "Play on Roblox", my: "Roblox တွင် ကစားရန်", zh: "在 Roblox 上玩", th: "เล่นบน Roblox" },
  onGitHub: { en: "{title} on GitHub", my: "GitHub ပေါ်ရှိ {title}", zh: "{title} 的 GitHub", th: "{title} บน GitHub" },
  visit: { en: "Visit {title}", my: "{title} သို့ သွားရန်", zh: "访问 {title}", th: "เยี่ยมชม {title}" },

  // Skills
  techStack: { en: "Tech Stack", my: "နည်းပညာများ", zh: "技术栈", th: "เทคโนโลยีที่ใช้" },
  techStackDesc: {
    en: "Languages, frameworks and infrastructure I've used in production projects and coursework.",
    my: "လက်တွေ့ ပရောဂျက်များနှင့် ဘာသာရပ်များတွင် အသုံးပြုခဲ့သော programming ဘာသာစကား၊ framework နှင့် infrastructure များ။",
    zh: "我在实际项目和课程中用过的语言、框架和基础设施。",
    th: "ภาษา เฟรมเวิร์ก และโครงสร้างพื้นฐานที่ใช้ในโปรเจกต์จริงและในรายวิชา",
  },
  technologiesLabel: { en: "Technologies I use", my: "အသုံးပြုသော နည်းပညာများ", zh: "使用的技术", th: "เทคโนโลยีที่ใช้" },

  // Contact
  letsTalk: { en: "LET’S TALK", my: "စကားပြောရအောင်", zh: "聊聊吧", th: "คุยกันเถอะ" },
  getInTouch: { en: "Get in Touch", my: "ဆက်သွယ်ရန်", zh: "联系我", th: "ติดต่อ" },
  getInTouchDesc: {
    en: "I'm looking for full-time software engineering and product roles starting after graduation. The fastest way to reach me is email.",
    my: "ဘွဲ့ရပြီးနောက် software engineering နှင့် product ရာထူးများတွင် အချိန်ပြည့် အလုပ်ရှာနေပါသည်။ အမြန်ဆုံး ဆက်သွယ်နိုင်သည့်နည်းမှာ email ဖြစ်ပါသည်။",
    zh: "我正在寻找毕业后开始的全职软件工程和产品岗位。联系我最快的方式是发邮件。",
    th: "กำลังมองหางานประจำด้านวิศวกรรมซอฟต์แวร์และโปรดักต์หลังสำเร็จการศึกษา ติดต่อได้เร็วที่สุดทางอีเมล",
  },
  findMeEverywhere: { en: "Find me everywhere", my: "ဒီနေရာတွေမှာ ရှာပါ", zh: "在这些地方找到我", th: "ติดตามได้ที่" },
  findMe: { en: "Find Me", my: "ဆက်သွယ်ရန် နေရာများ", zh: "找到我", th: "ช่องทางติดต่อ" },
  findMeDesc: {
    en: "Recruiting, collaborating, or just want to talk systems? Reach out.",
    my: "အလုပ်ခေါ်ချင်တာ၊ အတူလုပ်ချင်တာ ဒါမှမဟုတ် system တွေအကြောင်း ပြောချင်တာ — ဆက်သွယ်လိုက်ပါ။",
    zh: "招聘、合作，或者只是想聊聊系统设计？欢迎联系。",
    th: "สนใจรับเข้าทำงาน ร่วมงาน หรืออยากคุยเรื่องระบบ? ติดต่อมาได้เลย",
  },
  email: { en: "Email", my: "အီးမေးလ်", zh: "邮箱", th: "อีเมล" },
  copy: { en: "Copy", my: "ကူးရန်", zh: "复制", th: "คัดลอก" },
  copied: { en: "Copied", my: "ကူးပြီး", zh: "已复制", th: "คัดลอกแล้ว" },
  sendAMessage: { en: "Send a message", my: "မက်ဆေ့ချ် ပို့ရန်", zh: "给我留言", th: "ส่งข้อความ" },
  sendAMessageDesc: {
    en: "Got a role or project in mind? I usually reply within 48 hours.",
    my: "ရာထူး သို့မဟုတ် ပရောဂျက်တစ်ခု ရှိပါသလား? ပုံမှန်အားဖြင့် ၄၈ နာရီအတွင်း ပြန်ကြားပါသည်။",
    zh: "有合适的职位或项目吗？我通常会在 48 小时内回复。",
    th: "มีตำแหน่งงานหรือโปรเจกต์ในใจไหม? ปกติจะตอบกลับภายใน 48 ชั่วโมง",
  },
  name: { en: "Name", my: "အမည်", zh: "姓名", th: "ชื่อ" },
  namePlaceholder: { en: "Jane Doe", my: "သင့်အမည်", zh: "你的名字", th: "ชื่อของคุณ" },
  message: { en: "Message", my: "မက်ဆေ့ချ်", zh: "留言", th: "ข้อความ" },
  messagePlaceholder: {
    en: "Tell me about the role or project…",
    my: "ရာထူး သို့မဟုတ် ပရောဂျက်အကြောင်း ပြောပြပါ…",
    zh: "介绍一下职位或项目…",
    th: "เล่าเกี่ยวกับตำแหน่งงานหรือโปรเจกต์ให้ฟังหน่อย…",
  },
  send: { en: "Send message", my: "ပို့မည်", zh: "发送", th: "ส่งข้อความ" },
  sending: { en: "Sending…", my: "ပို့နေသည်…", zh: "发送中…", th: "กำลังส่ง…" },
  backToTop: { en: "Back to top", my: "အပေါ်သို့", zh: "返回顶部", th: "กลับขึ้นด้านบน" },

  // Contact form results (returned by the server action)
  sent: {
    en: "Thanks! Your message has been sent. I'll get back to you soon.",
    my: "ကျေးဇူးတင်ပါတယ်! မက်ဆေ့ချ် ပို့ပြီးပါပြီ။ မကြာမီ ပြန်ဆက်သွယ်ပါမယ်။",
    zh: "谢谢！你的留言已发送，我会尽快回复。",
    th: "ขอบคุณ! ส่งข้อความเรียบร้อยแล้ว จะติดต่อกลับโดยเร็ว",
  },
  nameError: {
    en: "Please enter your name (2–100 characters).",
    my: "အမည် ထည့်ပါ (စာလုံး ၂–၁၀၀)။",
    zh: "请输入你的姓名（2–100 个字符）。",
    th: "กรุณากรอกชื่อ (2–100 ตัวอักษร)",
  },
  emailError: {
    en: "Please enter a valid email address.",
    my: "မှန်ကန်သော email လိပ်စာ ထည့်ပါ။",
    zh: "请输入有效的邮箱地址。",
    th: "กรุณากรอกอีเมลที่ถูกต้อง",
  },
  messageError: {
    en: "Message should be between 10 and 5,000 characters.",
    my: "မက်ဆေ့ချ်သည် စာလုံး ၁၀ မှ ၅,၀၀၀ အတွင်း ဖြစ်ရပါမည်။",
    zh: "留言长度应在 10 到 5,000 个字符之间。",
    th: "ข้อความต้องมีความยาว 10–5,000 ตัวอักษร",
  },
  fixFields: {
    en: "Please fix the highlighted fields.",
    my: "အမှတ်အသားပြထားသော အကွက်များကို ပြင်ပေးပါ။",
    zh: "请修改标出的字段。",
    th: "กรุณาแก้ไขช่องที่ไฮไลต์ไว้",
  },
  notConnected: {
    en: "The contact form isn't connected yet. Please email me directly at {email} — I'll reply within a day or two.",
    my: "ဆက်သွယ်ရန်ပုံစံကို မချိတ်ဆက်ရသေးပါ။ {email} သို့ တိုက်ရိုက် email ပို့ပေးပါ — တစ်ရက်နှစ်ရက်အတွင်း ပြန်ကြားပါမယ်။",
    zh: "联系表单尚未接通。请直接发邮件至 {email}，我会在一两天内回复。",
    th: "แบบฟอร์มติดต่อยังไม่ได้เชื่อมต่อ กรุณาส่งอีเมลโดยตรงที่ {email} จะตอบกลับภายในหนึ่งถึงสองวัน",
  },
  sendFailed: {
    en: "Something went wrong sending your message. Please email {email} directly.",
    my: "မက်ဆေ့ချ် ပို့ရာတွင် အမှားတစ်ခု ဖြစ်သွားပါသည်။ {email} သို့ တိုက်ရိုက် email ပို့ပေးပါ။",
    zh: "发送留言时出错了。请直接发邮件至 {email}。",
    th: "เกิดข้อผิดพลาดในการส่งข้อความ กรุณาส่งอีเมลถึง {email} โดยตรง",
  },
} satisfies Record<string, L>;

/** Replaces `{key}` placeholders in every language. */
export function fill(v: L, vars: Record<string, string | number>): L {
  const out = { ...v };
  for (const k of Object.keys(out) as (keyof L)[]) {
    out[k] = out[k].replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? String(vars[key]) : m));
  }
  return out;
}
