import React, { useState } from "react";
// استدعاء مكتبة React مع hook useState لإدارة الحالة داخل المكون

import axios from "axios";
// مكتبة axios لإرسال طلبات HTTP للسيرفر

function ChangePassword() {
  // حالة لتخزين كلمة المرور القديمة
  const [oldPassword, setOldPassword] = useState("");

  // حالة لتخزين كلمة المرور الجديدة
  const [newPassword, setNewPassword] = useState("");

  // 📌 دالة تغيير كلمة المرور
  const changePassword = () => {
    axios
      .put(
        "http://localhost:3001/auth/changepassword", // المسار الخاص بتغيير كلمة المرور
        {
          oldPassword: oldPassword, // كلمة المرور القديمة
          newPassword: newPassword, // كلمة المرور الجديدة
        },
        {
          headers: {
            // إرسال التوكن للتحقق من هوية المستخدم
            accessToken: localStorage.getItem("accessToken"),
          },
        }
      )
      .then((response) => {
        // إذا كان هناك خطأ (مثلاً كلمة المرور القديمة غير صحيحة)
        if (response.data.error) {
          alert(response.data.error);
        }
      });
  };

  return (
    <div>
      <h1>Change Your Password</h1>

      {/* حقل إدخال كلمة المرور القديمة */}
      <input
        type="text"
        placeholder="Old Password..."
        onChange={(event) => {
          setOldPassword(event.target.value); // تحديث الحالة عند الكتابة
        }}
      />

      {/* حقل إدخال كلمة المرور الجديدة */}
      <input
        type="text"
        placeholder="New Password..."
        onChange={(event) => {
          setNewPassword(event.target.value); // تحديث الحالة عند الكتابة
        }}
      />

      {/* زر تنفيذ عملية تغيير كلمة المرور */}
      <button onClick={changePassword}> Save Changes</button>
    </div>
  );
}

export default ChangePassword;
// تصدير المكون لاستخدامه في باقي المشروع
