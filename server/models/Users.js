module.exports = (sequelize, DataTypes) => {
  // تعريف موديل "Users" الذي يمثل جدول المستخدمين في قاعدة البيانات
  const Users = sequelize.define("Users", {
    // عمود اسم المستخدم
    username: {
      type: DataTypes.STRING,   // نوع البيانات: نص
      allowNull: false,         // لا يمكن أن يكون فارغًا
    },
    // عمود كلمة المرور
    password: {
      type: DataTypes.STRING,   // نوع البيانات: نص (سيتم تخزين كلمة المرور مشفرة)
      allowNull: false,         // لا يمكن أن يكون فارغًا
    },
  });

  // 📌 تعريف العلاقات بين جدول المستخدمين والجداول الأخرى
  Users.associate = (models) => {
    // علاقة: المستخدم يمكن أن يكون لديه عدة لايكات
    Users.hasMany(models.Likes, {
      onDelete: "cascade", // إذا تم حذف المستخدم → تُحذف كل اللايكات المرتبطة به
    });

    // علاقة: المستخدم يمكن أن يكون لديه عدة بوستات
    Users.hasMany(models.Posts, {
      onDelete: "cascade", // إذا تم حذف المستخدم → تُحذف كل البوستات المرتبطة به
    });
  };

  // إرجاع الموديل حتى يمكن استخدامه في باقي المشروع
  return Users;
};
