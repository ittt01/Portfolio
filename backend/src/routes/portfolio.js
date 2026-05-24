import { Router } from "express";
import Profile from "../models/Profile.js";
import Experience from "../models/Experience.js";
import Skill from "../models/Skill.js";
import Project from "../models/Project.js";
import Contact from "../models/Contact.js";
import ContactSubmission from "../models/ContactSubmission.js";

const router = Router();

router.get("/profile", async (_req, res, next) => {
  try {
    const profile = await Profile.findOne().lean();
    if (!profile) {
      return res.status(404).json({ error: "Profile not found. Run npm run seed." });
    }
    res.json(profile);
  } catch (err) {
    next(err);
  }
});

router.get("/experience", async (_req, res, next) => {
  try {
    const items = await Experience.find().sort({ order: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.get("/skills", async (_req, res, next) => {
  try {
    const items = await Skill.find().sort({ order: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.get("/projects", async (req, res, next) => {
  try {
    const { type } = req.query;
    const filter = type && type !== "all" ? { type } : {};
    const items = await Project.find(filter).sort({ order: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.get("/contact", async (_req, res, next) => {
  try {
    const contact = await Contact.findOne().lean();
    if (!contact) {
      return res.status(404).json({ error: "Contact not found. Run npm run seed." });
    }
    res.json(contact);
  } catch (err) {
    next(err);
  }
});

router.post("/messages", async (req, res, next) => {
  try {
    const { name, email, subject, body, message: messageField } = req.body;
    const messageText = messageField ?? body;
    if (!name?.trim() || !email?.trim() || !messageText?.trim()) {
      return res.status(400).json({ error: "กรุณากรอกชื่อ อีเมล และข้อความ" });
    }
    const submission = await ContactSubmission.create({
      name: name.trim(),
      email: email.trim(),
      subject: subject?.trim() || "",
      message: messageText.trim(),
    });
    res.status(201).json({ success: true, id: submission._id });
  } catch (err) {
    next(err);
  }
});

export default router;
