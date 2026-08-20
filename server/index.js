const express = require("express");
// استدعاء مكتبة Express لإنشاء السيرفر

const app = express();
// إنشاء تطبيق Express

///////////////////////////
const path = require("path");
// مكتبة path للتعامل مع المسارات (ملفات ومجلدات)

const cors = require("cors");
// مكتبة CORS للسماح بالاتصال من دومينات مختلفة (مثلاً من الـ Front-End)
///////////////////////////

const port = process.env.PORT || 3001;
// تحديد المنفذ الذي سيعمل عليه السيرفر (من البيئة أو 3001 افتراضيًا)

app.use(express.json());
// تفعيل قراءة البيانات بصيغة JSON من الطلبات

app.use(cors());
// تفعيل خاصية CORS للسماح بالاتصال من واجهات مختلفة

const db = require("./models");
// استدعاء الموديلات (الجداول) من مجلد models للتعامل مع قاعدة البيانات عبر Sequelize

//////////////////////////////////////////////////////////
app.use(express.urlencoded({ extended: true }));
// تفعيل قراءة البيانات القادمة من النماذج (form data)

app.use(express.json());
// تفعيل قراءة البيانات بصيغة JSON مرة أخرى (مكرر لكنه لا يضر)

app.use(cors());
// تفعيل CORS مرة أخرى (مكرر لكنه لا يضر)

app.set("views", path.join(__dirname, "views"));
// تحديد مجلد views ليحتوي ملفات EJS

app.set("view engine", "ejs");
// تحديد محرك العرض ليكون EJS

app.use(express.static(path.join(__dirname, "public")));
// جعل مجلد public متاح للملفات الثابتة (CSS, JS, صور...)
///////////////////////////////////////////////////////////

app.get("/", async (req, res, next) => {
  try {
    // جلب جميع المستخدمين من قاعدة البيانات مع البوستات المرتبطة بهم
    const user = await db.Users.findAll({
      include: [db.Posts], // تضمين البوستات المرتبطة بالمستخدم
      order: [["createdAt", "DESC"]], // ترتيب حسب تاريخ الإنشاء تنازليًا
    });
    // عرض صفحة index وتمرير البيانات إليها
    res.render("index", { user, currentPage: "index" });
  } catch (error) {
    next(error); // تمرير الخطأ للـ middleware الخاص بالأخطاء
  }
});
//////////////////////////////////////////////////////////////

app.get("/post", async (req, res, next) => {
  try {
    // جلب جميع البوستات من قاعدة البيانات مع اللايكات المرتبطة بها
    const posts = await db.Posts.findAll({
      include: [db.Likes], // تضمين اللايكات المرتبطة بالبوست
      order: [["createdAt", "DESC"]], // ترتيب حسب تاريخ الإنشاء تنازليًا
    });
    // عرض صفحة post وتمرير البيانات إليها
    res.render("user/post", { posts, currentPage: "post" });
  } catch (error) {
    next(error); // تمرير الخطأ للـ middleware الخاص بالأخطاء
  }
});

//////////////////////////////////////////////////////////////
// 📌 تعريف الراوترات الخاصة بكل جزء من التطبيق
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

//////////////////////////////////////////////////////////////
db.sequelize.sync().then(() => {
  // مزامنة قاعدة البيانات مع الموديلات
  app.listen(port, () => {
    // تشغيل السيرفر على المنفذ المحدد
    console.log(`http://localhost:${port}`);
  });
});
