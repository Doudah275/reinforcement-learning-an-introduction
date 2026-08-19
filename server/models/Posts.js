module.exports = (sequelize, DataTypes) => {
  // تعريف موديل "Posts" الذي يمثل جدول البوستات في قاعدة البيانات
  const Posts = sequelize.define("Posts", {
    // عمود العنوان
    title: {
      type: DataTypes.STRING,   // نوع البيانات: نص
      allowNull: false,         // لا يمكن أن يكون فارغًا
    },
    // عمود نص البوست
    postText: {
      type: DataTypes.STRING,   // نوع البيانات: نص
      allowNull: false,         // لا يمكن أن يكون فارغًا
    },
    // عمود اسم المستخدم (الذي أنشأ البوست)
    username: {
      type: DataTypes.STRING,   // نوع البيانات: نص
      allowNull: false,         // لا يمكن أن يكون فارغًا
    },
  });

  // 📌 تعريف العلاقات بين جدول البوستات والجداول الأخرى
  Posts.associate = (models) => {
    // علاقة: البوست يمكن أن يحتوي على عدة تعليقات
    Posts.hasMany(models.Comments, {
      onDelete: "cascade", // إذا تم حذف البوست → تُحذف كل التعليقات المرتبطة به
    });

    // علاقة: البوست يمكن أن يحتوي على عدة لايكات
    Posts.hasMany(models.Likes, {
      onDelete: "cascade", // إذا تم حذف البوست → تُحذف كل اللايكات المرتبطة به
    });
  };

  // إرجاع الموديل حتى يمكن استخدامه في باقي المشروع
  return Posts;
};
