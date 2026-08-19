'use strict';

const fs = require('fs');              // مكتبة للتعامل مع الملفات
const path = require('path');          // مكتبة للتعامل مع المسارات
const Sequelize = require('sequelize'); // استدعاء مكتبة Sequelize
const basename = path.basename(__filename); // اسم الملف الحالي (index.js)
const env = process.env.NODE_ENV || 'development'; // تحديد البيئة (development أو production)
const config = require(__dirname + '/../config/config.json')[env]; // تحميل إعدادات قاعدة البيانات من ملف config.json
const db = {}; // كائن فارغ سيحتوي على جميع الموديلات

let sequelize;
// إذا كان هناك متغير بيئة محدد في config → استخدامه للاتصال بقاعدة البيانات
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  // إذا لم يوجد متغير بيئة → استخدام البيانات من config.json (database, username, password)
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

// 📌 قراءة جميع الملفات داخل مجلد models
fs
  .readdirSync(__dirname) // قراءة الملفات داخل المجلد الحالي
  .filter(file => {
    // استبعاد الملفات التي تبدأ بنقطة (مثل .gitignore)
    // استبعاد الملف الحالي index.js
    // اختيار فقط الملفات التي تنتهي بـ .js
    return (file.indexOf('.') !== 0) && (file !== basename) && (file.slice(-3) === '.js');
  })
  .forEach(file => {
    // استدعاء كل موديل وتمرير sequelize و DataTypes له
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    // تخزين الموديل داخل الكائن db باسم الموديل
    db[model.name] = model;
  });

// 📌 إذا كان الموديل يحتوي على علاقات (associate) → استدعاؤها
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

// إضافة كائن الاتصال sequelize ومكتبة Sequelize نفسها داخل db
db.sequelize = sequelize;
db.Sequelize = Sequelize;

// 📌 تصدير الكائن db ليكون متاحًا في باقي المشروع
module.exports = db;
