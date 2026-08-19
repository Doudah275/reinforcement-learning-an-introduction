import React, { useContext, useEffect } from "react";
// استدعاء مكتبة React مع الـ hooks:
// useContext → للوصول إلى بيانات من الـ Context
// useEffect → لتنفيذ كود عند تحميل المكون أو عند تغيير حالة معينة

import { Formik, Form, Field, ErrorMessage } from "formik";
// Formik: مكتبة لإدارة النماذج بسهولة
// Form: عنصر النموذج الرئيسي
// Field: عنصر إدخال مرتبط بالقيم
// ErrorMessage: عنصر لعرض رسائل الخطأ الخاصة بالتحقق

import * as Yup from "yup";
// Yup: مكتبة للتحقق من صحة البيانات (Validation)

import axios from "axios";
// axios: لإرسال طلبات HTTP للسيرفر

import { useHistory } from "react-router-dom";
// useHistory: لإعادة التوجيه (navigation) برمجيًا

import { AuthContext } from "../helpers/AuthContext";
// استدعاء الـ Context الذي يحتوي على حالة المستخدم (مسجل الدخول أو لا)

function CreatePost() {
  const { authState } = useContext(AuthContext);
  // الوصول لحالة المستخدم الحالي من الـ Context

  let history = useHistory();
  // كائن history لإعادة التوجيه داخل التطبيق

  const initialValues = {
    title: "",
    postText: "",
  };
  // القيم الابتدائية للنموذج (قبل إدخال أي بيانات)

  useEffect(() => {
    // عند تحميل الصفحة → التحقق من وجود التوكن
    if (!localStorage.getItem("accessToken")) {
      history.push("/login"); // إذا لم يوجد توكن → إعادة التوجيه لصفحة تسجيل الدخول
    }
  });

  const validationSchema = Yup.object().shape({
    // التحقق من صحة البيانات باستخدام Yup
    title: Yup.string().required("You must input a Title!"), // العنوان إلزامي
    postText: Yup.string().required(), // النص إلزامي
  });

  const onSubmit = (data) => {
    // دالة التنفيذ عند إرسال النموذج
    axios
      .post("http://localhost:3001/posts", data, {
        headers: { accessToken: localStorage.getItem("accessToken") }, // إرسال التوكن للتحقق
      })
      .then((response) => {
        history.push("/"); // بعد إنشاء البوست → العودة للصفحة الرئيسية
      });
  };

  return (
    <div className="createPostPage">
      {/* مكون Formik يلف النموذج ويعطيه القيم والتحقق والدالة */}
      <Formik
        initialValues={initialValues}       // القيم الابتدائية
        onSubmit={onSubmit}                 // دالة التنفيذ عند الإرسال
        validationSchema={validationSchema} // التحقق من صحة البيانات
      >
        {/* مكون Form: يمثل النموذج نفسه */}
        <Form className="formContainer">
          {/* حقل العنوان */}
          <label>Title: </label>
          <ErrorMessage name="title" component="span" /> {/* عرض رسالة خطأ */}
          <Field
            autocomplete="off"               // منع الإكمال التلقائي (الأفضل كتابتها autoComplete)
            id="inputCreatePost"             // معرف الحقل
            name="title"                     // اسم الحقل (مرتبط بالقيمة)
            placeholder="(Ex. Title...)"     // نص مساعد داخل الحقل
          />

          {/* حقل النص */}
          <label>Post: </label>
          <ErrorMessage name="postText" component="span" /> {/* عرض رسالة خطأ */}
          <Field
            autocomplete="off"               // منع الإكمال التلقائي
            id="inputCreatePost"             // معرف الحقل
            name="postText"                  // اسم الحقل (مرتبط بالقيمة)
            placeholder="(Ex. Post...)"      // نص مساعد داخل الحقل
          />

          {/* زر إرسال النموذج */}
          <button type="submit"> Create Post</button>
        </Form>
      </Formik>
    </div>
  );
}

export default CreatePost;
// تصدير المكون لاستخدامه في باقي المشروع
