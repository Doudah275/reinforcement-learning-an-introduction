const express = require("express");
// استدعاء مكتبة Express لإنشاء السيرفر
const app = express();
// إنشاء تطبيق Express

const cors = require("cors");
// استدعاء مكتبة CORS للسماح بالاتصال من دومينات مختلفة

const port = 3001;
// تحديد المنفذ الذي سيعمل عليه السيرفر

app.use(express.json());
// تفعيل خاصية قراءة البيانات بصيغة JSON من الطلبات

app.use(cors());
// تفعيل خاصية CORS للسماح بالاتصال من واجهات مختلفة (Front-End)

const db = require("./models");
// استدعاء الموديلات (الجداول) من مجلد models للتعامل مع قاعدة البيانات

// 📌 تعريف الراوترات (Routes) الخاصة بكل جزء من التطبيق
const postRouter = require("./routes/Posts");
app.use("/posts", postRouter);
// ربط الراوتر الخاص بالبوستات بالمسار /posts

const commentsRouter = require("./routes/Comments");
app.use("/comments", commentsRouter);
// ربط الراوتر الخاص بالتعليقات بالمسار /comments

const usersRouter = require("./routes/Users");
app.use("/auth", usersRouter);
// ربط الراوتر الخاص بالمستخدمين (تسجيل/تسجيل دخول) بالمسار /auth

const likesRouter = require("./routes/Likes");
app.use("/likes", likesRouter);
// ربط الراوتر الخاص باللايكات بالمسار /likes

// 📌 مزامنة قاعدة البيانات مع الموديلات ثم تشغيل السيرفر
db.sequelize.sync().then(() => {
  app.listen(port, () => {
    // تشغيل السيرفر على المنفذ المحدد
    console.log(`http://localhost:${port}`);
    // ✅ ملاحظة: الأفضل استخدام http بدل https لأن السيرفر محلي
  });
});
