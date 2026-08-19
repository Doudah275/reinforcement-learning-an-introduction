import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
// Formik: مكتبة لإدارة النماذج بسهولة
// Form: عنصر النموذج الرئيسي
// Field: عنصر إدخال مرتبط بالقيم
// ErrorMessage: عنصر لعرض رسائل الخطأ الخاصة بالتحقق

import * as Yup from "yup";
// Yup: مكتبة للتحقق من صحة البيانات (Validation)

import axios from "axios";
// axios: لإرسال طلبات HTTP للسيرفر

function Registration() {
  // القيم الابتدائية للنموذج
  const initialValues = {
    username: "",
    password: "",
  };

  // مخطط التحقق من صحة البيانات باستخدام Yup
  const validationSchema = Yup.object().shape({
    username: Yup.string().min(3).max(15).required(), // اسم المستخدم بين 3 و 15 حرف
    password: Yup.string().min(4).max(20).required(), // كلمة المرور بين 4 و 20 حرف
  });

  // دالة التنفيذ عند إرسال النموذج
  const onSubmit = (data) => {
    // إرسال البيانات إلى السيرفر عبر POST
    axios.post("http://localhost:3001/auth", data).then(() => {
      console.log(data); // عرض البيانات في الكونسول للتأكد
    });
  };

  return (
    <div>
      {/* مكون Formik يلف النموذج ويعطيه القيم والتحقق والدالة */}
      <Formik
        initialValues={initialValues}       // القيم الابتدائية
        onSubmit={onSubmit}                 // دالة التنفيذ عند الإرسال
        validationSchema={validationSchema} // التحقق من صحة البيانات
      >
        {/* مكون Form: يمثل النموذج نفسه */}
        <Form className="formContainer">
          {/* حقل اسم المستخدم */}
          <label>Username: </label>
          <ErrorMessage name="username" component="span" /> {/* عرض رسالة خطأ */}
          <Field
            autocomplete="off"               // منع الإكمال التلقائي (ملاحظة: الأفضل كتابتها autoComplete)
            id="inputCreatePost"             // معرف الحقل
            name="username"                  // اسم الحقل (مرتبط بالقيمة)
            placeholder="(Ex. John123...)"   // نص مساعد داخل الحقل
          />

          {/* حقل كلمة المرور */}
          <label>Password: </label>
          <ErrorMessage name="password" component="span" /> {/* عرض رسالة خطأ */}
          <Field
            autocomplete="off"               // منع الإكمال التلقائي
            type="password"                  // نوع الإدخال كلمة مرور
            id="inputCreatePost"             // معرف الحقل
            name="password"                  // اسم الحقل (مرتبط بالقيمة)
            placeholder="Your Password..."   // نص مساعد داخل الحقل
          />

          {/* زر إرسال النموذج */}
          <button type="submit"> Register</button>
        </Form>
      </Formik>
    </div>
  );
}

export default Registration;
// تصدير المكون لاستخدامه في باقي المشروع
