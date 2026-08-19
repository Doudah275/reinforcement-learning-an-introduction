const express = require("express");
const router = express.Router();
// إنشاء راوتر جديد باستخدام Express لإدارة مسارات التعليقات

const { Comments } = require("../models");
// استدعاء موديل Comments من مجلد models (يمثل جدول التعليقات)

const { validateToken } = require("../middlewares/AuthMiddieware");
// ميدل وير للتحقق من صلاحية التوكن (JWT)

// 📌 جلب جميع التعليقات الخاصة ببوست معيّن
router.get("/:postId", async (req, res) => {
  const postId = req.params.postId; // استخراج الـ postId من الرابط
  // البحث عن جميع التعليقات المرتبطة بالبوست المحدد
  const comments = await Comments.findAll({ where: { PostId: postId } });
  res.json(comments); // إرجاع التعليقات كـ JSON
});

// 📌 إضافة تعليق جديد
router.post("/", validateToken, async (req, res) => {
  const comment = req.body;           // استخراج بيانات التعليق من الطلب
  const username = req.user.username; // الحصول على اسم المستخدم من التوكن
  comment.username = username;        // ربط التعليق باسم المستخدم

  // إنشاء التعليق في قاعدة البيانات
  await Comments.create(comment);

  res.json(comment); // إرجاع التعليق الجديد كـ JSON
});

// 📌 حذف تعليق معيّن
router.delete("/:commentId", validateToken, async (req, res) => {
  const commentId = req.params.commentId; // استخراج الـ commentId من الرابط

  // حذف التعليق من قاعدة البيانات
  await Comments.destroy({
    where: {
      id: commentId,
    },
  });

  res.json("DELETED SUCCESSFULLY"); // إرجاع رسالة نجاح
});

module.exports = router;
// تصدير الراوتر لاستخدامه في ملف السيرفر الرئيسي
