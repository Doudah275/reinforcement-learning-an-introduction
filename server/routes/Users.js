const express = require("express");
const router = express.Router();
// إنشاء راوتر جديد باستخدام Express لإدارة مسارات المستخدمين

const { Users } = require("../models");
// استدعاء موديل Users من مجلد models (يمثل جدول المستخدمين في قاعدة البيانات)

const bcrypt = require("bcrypt");
// مكتبة bcrypt لتشفير ومقارنة كلمات المرور

const { validateToken } = require("../middlewares/AuthMiddieware");
// ميدل وير للتحقق من صلاحية التوكن (JWT)

const { sign } = require("jsonwebtoken");
// دالة sign من مكتبة jsonwebtoken لإنشاء توكن JWT

// 📌 مسار تسجيل مستخدم جديد
router.post("/", async (req, res) => {
  const { username, password } = req.body; // استخراج البيانات من الطلب
  bcrypt.hash(password, 10).then((hash) => {
    // تشفير كلمة المرور
    Users.create({
      username: username,
      password: hash,
    });
    res.json("SUCCESS"); // إرسال رد نجاح
  });
});

// 📌 مسار تسجيل الدخول
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  // البحث عن المستخدم في قاعدة البيانات حسب اسم المستخدم
  const user = await Users.findOne({ where: { username: username } });

  if (!user) res.json({ error: "User Doesn't Exist" }); // إذا لم يوجد المستخدم

  // مقارنة كلمة المرور المدخلة مع كلمة المرور المشفرة في قاعدة البيانات
  bcrypt.compare(password, user.password).then(async (match) => {
    if (!match) res.json({ error: "Wrong Username And Password Combination" });

    // إنشاء توكن JWT يحتوي على بيانات المستخدم (id و username)
    const accessToken = sign(
      { username: user.username, id: user.id },
      "importantsecret" // المفتاح السري لإنشاء التوكن
    );

    // إرسال التوكن وبيانات المستخدم كـ JSON
    res.json({ token: accessToken, username: username, id: user.id });
  });
});

// 📌 مسار التحقق من صلاحية التوكن (JWT)
router.get("/auth", validateToken, (req, res) => {
  // إذا كان التوكن صالح → إرجاع بيانات المستخدم المخزنة في req.user
  res.json(req.user);
});

// 📌 مسار جلب معلومات أساسية عن مستخدم معين
router.get("/basicinfo/:id", async (req, res) => {
  const id = req.params.id; // استخراج الـ id من الرابط

  // البحث عن المستخدم حسب الـ id مع استثناء كلمة المرور من النتائج
  const basicInfo = await Users.findByPk(id, {
    attributes: { exclude: ["password"] },
  });

  res.json(basicInfo); // إرسال بيانات المستخدم كـ JSON
});

// 📌 مسار تغيير كلمة المرور
router.put("/changepassword", validateToken, async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  // البحث عن المستخدم الحالي باستخدام اسم المستخدم من التوكن
  const user = await Users.findOne({ where: { username: req.user.username } });

  // مقارنة كلمة المرور القديمة مع كلمة المرور المخزنة
  bcrypt.compare(oldPassword, user.password).then(async (match) => {
    if (!match) res.json({ error: "Wrong Password Entered!" });

    // تشفير كلمة المرور الجديدة
    bcrypt.hash(newPassword, 10).then((hash) => {
      // تحديث كلمة المرور في قاعدة البيانات
      Users.update(
        { password: hash },
        { where: { username: req.user.username } }
      );
      res.json("SUCCESS"); // إرسال رد نجاح
    });
  });
});

module.exports = router;
// تصدير الراوتر لاستخدامه في ملف السيرفر الرئيسي
