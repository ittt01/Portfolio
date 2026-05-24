import "dotenv/config";
import { connectDB } from "./config/db.js";
import Profile from "./models/Profile.js";
import Experience from "./models/Experience.js";
import Skill from "./models/Skill.js";
import Project from "./models/Project.js";
import Contact from "./models/Contact.js";
import ContactSubmission from "./models/ContactSubmission.js";

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/portfolio";

async function seed() {
  await connectDB(uri);

  await Promise.all([
    Profile.deleteMany({}),
    Experience.deleteMany({}),
    Skill.deleteMany({}),
    Project.deleteMany({}),
    Contact.deleteMany({}),
    ContactSubmission.deleteMany({}),
  ]);

  await Profile.create({
    name: "ชื่อ-นามสกุล",
    title: "นักพัฒนาเว็บไซต์",
    bio: "นักพัฒนาเว็บไซต์ที่ให้ความสำคัญกับประสบการณ์ผู้ใช้ ความเร็ว และรายละเอียดของงานออกแบบ",
    avatarInitials: "PT",
    eyebrow: "Frontend Developer / UX Focused",
    statusText: "พร้อมรับงาน",
    heroPhrases: [
      "สร้างเว็บที่เร็ว ใช้ง่าย และดูน่าเชื่อถือ",
      "ออกแบบประสบการณ์ที่ผู้ใช้จำได้",
      "พัฒนาโค้ดที่ดูแลง่ายและขยายได้",
    ],
    heroText:
      "ปรับแต่งหน้าเว็บให้สื่อสารชัดเจน รองรับมือถือ และเหมาะสำหรับใช้เป็นประวัติส่วนตัวหรือพอร์ตโฟลิโอออนไลน์",
    heroTags: ["Responsive", "Accessible", "Performance"],
    techStack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB",
      "Git",
      "Figma",
    ],
    stats: [
      { label: "ปีประสบการณ์", value: 3, suffix: "+" },
      { label: "โปรเจกต์", value: 12, suffix: "" },
      { label: "Responsive", value: 100, suffix: "%" },
    ],
  });

  await Experience.insertMany([
    {
      period: "2024 – ปัจจุบัน",
      title: "Frontend Developer",
      organization: "บริษัท / องค์กรของคุณ",
      description:
        "พัฒนาเว็บแอปที่ใช้งานจริง ปรับปรุง UI ให้โหลดเร็วขึ้น และทำงานร่วมกับทีมออกแบบเพื่อส่งมอบประสบการณ์ที่สม่ำเสมอ",
      order: 0,
    },
    {
      period: "2020 – 2024",
      title: "สาขาวิชาที่เกี่ยวข้อง",
      organization: "มหาวิทยาลัย / สถาบันการศึกษา",
      description:
        "เรียนรู้พื้นฐานการพัฒนาเว็บ การออกแบบระบบ และการทำโปรเจกต์ตั้งแต่การวางแผนไปจนถึงการนำเสนอผลงาน",
      order: 1,
    },
  ]);

  await Skill.insertMany([
    {
      code: "FE",
      title: "Frontend",
      items: ["HTML, CSS, JavaScript", "React", "Responsive Layout"],
      progress: [
        { label: "HTML/CSS", percent: 90 },
        { label: "JavaScript", percent: 75 },
        { label: "React", percent: 80 },
      ],
      order: 0,
    },
    {
      code: "UX",
      title: "Design",
      items: ["UX/UI Design", "Design System", "Prototype & Wireframe"],
      progress: [
        { label: "User Research", percent: 80 },
        { label: "Wireframing", percent: 85 },
        { label: "Prototyping", percent: 70 },
      ],
      order: 1,
    },
    {
      code: "WF",
      title: "Workflow",
      items: ["Git & GitHub", "Node.js & MongoDB", "Testing & Debugging"],
      progress: [
        { label: "Git/GitHub", percent: 80 },
        { label: "Node.js", percent: 75 },
        { label: "Testing/QA", percent: 65 },
      ],
      order: 2,
    },
  ]);

  await Project.insertMany([
    {
      type: "web-app",
      typeLabel: "Web App",
      title: "Dashboard สำหรับติดตามข้อมูล",
      description:
        "ออกแบบหน้าจอสำหรับดูข้อมูลสำคัญแบบรวดเร็ว พร้อมโครงสร้างที่อ่านง่ายทั้งบนคอมพิวเตอร์และมือถือ",
      tags: ["React", "Charts", "API"],
      icon: "📊",
      thumbVariant: "teal",
      order: 0,
    },
    {
      type: "landing-page",
      typeLabel: "Landing Page",
      title: "เว็บไซต์แนะนำบริการ",
      description:
        "ปรับเนื้อหา ลำดับการเล่าเรื่อง และปุ่มเรียกให้ดำเนินการ เพื่อให้ผู้เข้าชมเข้าใจบริการได้เร็วขึ้น",
      tags: ["HTML/CSS", "SEO", "Analytics"],
      icon: "✦",
      thumbVariant: "amber",
      order: 1,
    },
    {
      type: "portfolio",
      typeLabel: "Portfolio",
      title: "หน้าโปรไฟล์ออนไลน์",
      description:
        "สร้างหน้าแนะนำตัวที่ดูสะอาด มืออาชีพ และแก้ไขข้อมูลได้ง่าย เหมาะสำหรับส่งสมัครงานหรือแสดงผลงาน",
      tags: ["React", "Node.js", "MongoDB"],
      icon: "◆",
      thumbVariant: "violet",
      order: 2,
    },
  ]);

  await Contact.create({
    email: "your.email@example.com",
    linkedin: "https://www.linkedin.com",
    github: "https://github.com",
    heading: "พร้อมคุยเรื่องโปรเจกต์ใหม่",
    subtext: "แก้ไขอีเมลและลิงก์ด้านล่างให้เป็นข้อมูลจริงของคุณได้ทันที",
  });

  console.log("Database seeded successfully");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
