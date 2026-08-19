const express = require("express");
const router = express.Router();
// إنشاء راوتر جديد باستخدام Express لإدارة مسارات البوستات

const { Posts, Likes } = require("../models");
// استدعاء موديل Posts و Likes من مجلد models (يمثل جداول البوستات واللايكات)

const { validateToken } = require("../middlewares/AuthMiddieware");
// ميدل وير للتحقق من صلاحية التوكن (JWT)

// 📌 جلب جميع البوستات مع اللايكات الخاصة بها + البوستات التي أعجب بها المستخدم الحالي
router.get("/", validateToken, async (req, res) => {
  // جلب جميع البوستات مع تضمين جدول اللايكات
  const listOfPosts = await Posts.findAll({ include: [Likes] });

  // جلب جميع اللايكات التي قام بها المستخدم الحالي (حسب الـ UserId من التوكن)
  const likedPosts = await Likes.findAll({ where: { UserId: req.user.id } });

  // إرجاع البوستات + اللايكات الخاصة بالمستخدم
  res.json({ listOfPosts: listOfPosts, likedPosts: likedPosts });
});

// 📌 جلب بوست واحد حسب الـ id
router.get("/byId/:id", async (req, res) => {
  const id = req.params.id; // استخراج الـ id من الرابط
  const post = await Posts.findByPk(id); // البحث عن البوست حسب الـ id
  res.json(post); // إرجاع البوست كـ JSON
});

// 📌 جلب جميع البوستات الخاصة بمستخدم معيّن (حسب الـ UserId)
router.get("/byuserId/:id", async (req, res) => {
  const id = req.params.id;
  const listOfPosts = await Posts.findAll({
    where: { UserId: id }, // شرط أن تكون البوستات خاصة بالمستخدم المحدد
    include: [Likes],      // تضمين جدول اللايكات
  });
  res.json(listOfPosts);
});

// 📌 إنشاء بوست جديد
router.post("/", validateToken, async (req, res) => {
  const post = req.body;
  // إضافة اسم المستخدم و الـ UserId من التوكن
  post.username = req.user.username;
  post.UserId = req.user.id;

  // إنشاء البوست في قاعدة البيانات
  await Posts.create(post);

  res.json(post); // إرجاع البوست الجديد كـ JSON
});

// 📌 تعديل عنوان البوست
router.put("/title", validateToken, async (req, res) => {
  const { newTitle, id } = req.body;
  await Posts.update({ title: newTitle }, { where: { id: id } });
  res.json(newTitle); // إرجاع العنوان الجديد
});

// 📌 تعديل نص البوست
router.put("/postText", validateToken, async (req, res) => {
  const { newText, id } = req.body;
  await Posts.update({ postText: newText }, { where: { id: id } });
  res.json(newText); // إرجاع النص الجديد
});

// 📌 حذف بوست معيّن
router.delete("/:postId", validateToken, async (req, res) => {
  const postId = req.params.postId;

  // حذف البوست من قاعدة البيانات
  await Posts.destroy({
    where: {
      id: postId,
    },
  });

  res.json("DELETED SUCCESSFULLY"); // إرجاع رسالة نجاح
});

module.exports = router;
// تصدير الراوتر لاستخدامه في ملف السيرفر الرئيسي
