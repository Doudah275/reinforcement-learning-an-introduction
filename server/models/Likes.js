module.exports = (sequelize, DataTypes) => {
  // تعريف موديل "Likes" الذي يمثل جدول الإعجابات في قاعدة البيانات
  // هنا لم يتم تحديد أي أعمدة (attributes) بشكل صريح
  // Sequelize سيقوم بإنشاء جدول باسم "Likes" مع أعمدة افتراضية مثل id, createdAt, updatedAt
  const Likes = sequelize.define("Likes");

  // إرجاع الموديل حتى يمكن استخدامه في باقي المشروع
  return Likes;
};
