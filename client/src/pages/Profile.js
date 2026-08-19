import React, { useEffect, useState, useContext } from "react";
// استدعاء مكتبة React مع الـ hooks:
// useEffect → لتنفيذ كود عند تحميل المكون أو عند تغيير حالة معينة
// useState → لإنشاء حالة (state) داخل المكون
// useContext → للوصول إلى بيانات من الـ Context

import { useParams, useHistory } from "react-router-dom";
// useParams → للحصول على القيم من الرابط (مثلاً /profile/:id)
// useHistory → لإعادة التوجيه (navigation) برمجيًا

import axios from "axios";
// مكتبة axios لإرسال طلبات HTTP للسيرفر

import { AuthContext } from "../helpers/AuthContext";
// استدعاء الـ Context الذي يحتوي على حالة المستخدم (مسجل الدخول أو لا)

function Profile() {
  let { id } = useParams(); 
  // استخراج قيمة id من الرابط (مثلاً /profile/5 → id = 5)

  let history = useHistory(); 
  // إنشاء كائن history لإعادة التوجيه داخل التطبيق

  const [username, setUsername] = useState(""); 
  // حالة لتخزين اسم المستخدم الذي نزوره في البروفايل

  const [listOfPosts, setListOfPosts] = useState([]); 
  // حالة لتخزين قائمة البوستات الخاصة بالمستخدم

  const { authState } = useContext(AuthContext); 
  // الوصول لحالة المستخدم الحالي من الـ Context (اسم المستخدم، id، حالة تسجيل الدخول)

  useEffect(() => {
    // عند تحميل المكون → إرسال طلب لجلب معلومات المستخدم
    axios.get(`http://localhost:3001/auth/basicinfo/${id}`).then((response) => {
      setUsername(response.data.username); // تخزين اسم المستخدم في الحالة
    });

    // إرسال طلب آخر لجلب جميع البوستات الخاصة بالمستخدم
    axios.get(`http://localhost:3001/posts/byuserId/${id}`).then((response) => {
      setListOfPosts(response.data); // تخزين البوستات في الحالة
    });
  });
  // ⚠️ ملاحظة: لم يتم وضع [] كـ dependency → يعني هذا الكود سيعمل عند كل إعادة رندر

  return (
    <div className="profilePageContainer">
      <div className="basicInfo">
        <h1> Username: {username} </h1>
        {/* إذا كان المستخدم الحالي هو صاحب الحساب → عرض زر تغيير كلمة المرور */}
        {authState.username === username && (
          <button
            onClick={() => {
              history.push("/changepassword"); // إعادة التوجيه لصفحة تغيير كلمة المرور
            }}
          >
            Change My Password
          </button>
        )}
      </div>

      {/* عرض جميع البوستات الخاصة بالمستخدم */}
      <div className="listOfPosts">
        {listOfPosts.map((value, key) => {
          return (
            <div key={key} className="post">
              <div className="title"> {value.title} </div>
              <div
                className="body"
                onClick={() => {
                  history.push(`/post/${value.id}`); // عند الضغط → الانتقال لصفحة البوست
                }}
              >
                {value.postText}
              </div>
              <div className="footer">
                <div className="username">{value.username}</div>
                <div className="buttons">
                  {/* عرض عدد اللايكات الخاصة بالبوست */}
                  <label> {value.Likes.length}</label>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Profile;
// تصدير المكون لاستخدامه في باقي المشروع
