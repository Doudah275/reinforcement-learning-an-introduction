import React, { useState, useContext } from "react";
// استدعاء مكتبة React مع الـ hooks:
// useState → لإنشاء حالة (state) داخل المكون
// useContext → للوصول إلى بيانات من الـ Context

import axios from "axios";
// مكتبة axios لإرسال طلبات HTTP للسيرفر

import { useHistory } from "react-router-dom";
// useHistory → لإعادة التوجيه (navigation) برمجيًا

import { AuthContext } from "../helpers/AuthContext";
// استدعاء الـ Context الذي يحتوي على حالة المستخدم (مسجل الدخول أو لا)

function Login() {
  // حالة لتخزين اسم المستخدم المدخل
  const [username, setUsername] = useState("");

  // حالة لتخزين كلمة المرور المدخلة
  const [password, setPassword] = useState("");

  // الحصول على دالة setAuthState من الـ Context لتحديث حالة المستخدم بعد تسجيل الدخول
  const { setAuthState } = useContext(AuthContext);

  let history = useHistory(); 
  // كائن history لإعادة التوجيه داخل التطبيق

  // 📌 دالة تسجيل الدخول
  const login = () => {
    const data = { username: username, password: password }; // إنشاء كائن يحتوي على بيانات الدخول
    axios.post("http://localhost:3001/auth/login", data).then((response) => {
      if (response.data.error) {
        // إذا كان هناك خطأ (مثلاً كلمة مرور خاطئة) → عرض رسالة تنبيه
        alert(response.data.error);
      } else {
        // إذا كان الدخول ناجحًا → حفظ التوكن في localStorage
        localStorage.setItem("accessToken", response.data.token);

        // تحديث حالة المستخدم في الـ Context
        setAuthState({
          username: response.data.username,
          id: response.data.id,
          status: true,
        });

        // إعادة توجيه المستخدم إلى الصفحة الرئيسية
        history.push("/");
      }
    });
  };

  return (
    <div className="loginContainer">
      {/* حقل إدخال اسم المستخدم */}
      <label>Username:</label>
      <input
        type="text"
        onChange={(event) => {
          setUsername(event.target.value); // تحديث الحالة عند الكتابة
        }}
      />

      {/* حقل إدخال كلمة المرور */}
      <label>Password:</label>
      <input
        type="password"
        onChange={(event) => {
          setPassword(event.target.value); // تحديث الحالة عند الكتابة
        }}
      />

      {/* زر تسجيل الدخول ينفذ دالة login */}
      <button onClick={login}> Login </button>
    </div>
  );
}

export default Login;
// تصدير المكون لاستخدامه في باقي المشروع
