const { verify } = require("jsonwebtoken");
// استدعاء دالة verify من مكتبة jsonwebtoken للتحقق من صحة التوكن (JWT)

const validateToken = (req, res, next) => {
  // استخراج التوكن من الهيدر المسمى accessToken
  const accessToken = req.header("accessToken");

  // إذا لم يوجد توكن → إرجاع خطأ أن المستخدم غير مسجل الدخول
  if (!accessToken) return res.json({ error: "User not logged in!" });

  try {
    // التحقق من صحة التوكن باستخدام المفتاح السري "importantsecret"
    const validToken = verify(accessToken, "importantsecret");

    // إذا كان التوكن صالح → تخزين بيانات المستخدم داخل req.user
    req.user = validToken;

    // استدعاء next() للانتقال إلى الراوتر التالي
    if (validToken) {
      return next();
    }
  } catch (err) {
    // إذا حدث خطأ أثناء التحقق (توكن غير صالح أو منتهي) → إرجاع الخطأ
    return res.json({ error: err });
  }
};

module.exports = { validateToken };
// تصدير الميدل وير لاستخدامه في باقي المشروع
