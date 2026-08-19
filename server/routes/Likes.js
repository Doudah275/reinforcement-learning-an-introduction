const express = require("express");
const router = express.Router();
// إنشاء راوتر جديد باستخدام Express لإدارة مسارات اللايكات

const { Likes } = require("../models");
// استدعاء موديل Likes من مجلد models (يمثل جدول الإعجابات)

const { validateToken } = require("../middlewares/AuthMiddieware");
// ميدل وير للتحقق من صلاحية التوكن (JWT)

// 📌 إضافة أو إزالة لايك على بوست (Toggle Like)
router.post("/", validateToken, async (req, res) => {
  const { PostId } = req.body;   // استخراج PostId من الطلب
  const UserId = req.user.id;    // استخراج UserId من التوكن (المستخدم الحالي)

  // البحث إذا كان المستخدم قد عمل لايك لهذا البوست من قبل
  const found = await Likes.findOne({
    where: { PostId: PostId, UserId: UserId },
  });

  if (!found) {
    // إذا لم يكن هناك لايك سابق → إنشاء لايك جديد
    await Likes.create({ PostId: PostId, UserId: UserId });
    res.json({ liked: true }); // إرجاع أن البوست تم عمل لايك له
  } else {
    // إذا كان هناك لايك سابق → حذف اللايك (إلغاء الإعجاب)
    await Likes.destroy({
      where: { PostId: PostId, UserId: UserId },
    });
    res.json({ liked: false }); // إرجاع أن البوست لم يعد معجبًا به
  }
});

module.exports = router;
// تصدير الراوتر لاستخدامه في ملف السيرفر الرئيسي
