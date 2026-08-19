module.exports = (sequelize, DataTypes) => {
  // تعريف موديل "Comments" الذي يمثل جدول التعليقات في قاعدة البيانات
  const Comments = sequelize.define("Comments", {
    // عمود نص التعليق
    commentBody: {
      type: DataTypes.STRING,   // نوع البيانات: نص
      allowNull: false,         // لا يمكن أن يكون فارغًا
    },
    // عمود اسم المستخدم الذي كتب التعليق
    username: {
      type: DataTypes.STRING,   // نوع البيانات: نص
      allowNull: false,         // لا يمكن أن يكون فارغًا
    }
  });

  // إرجاع الموديل حتى يمكن استخدامه في باقي المشروع
  return Comments;
};
