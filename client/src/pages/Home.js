import React, { useEffect, useState } from "react";
// استدعاء مكتبة React مع الـ hooks:
// useEffect → لتنفيذ كود عند تحميل المكون أو عند تغيير حالة معينة
// useState → لإنشاء حالة (state) داخل المكون

import axios from "axios";
// مكتبة axios لإرسال طلبات HTTP للسيرفر

import { Link, useHistory } from "react-router-dom";
// Link → لإنشاء روابط تنقل بين الصفحات
// useHistory → لإعادة التوجيه (navigation) برمجيًا

import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
// أيقونة "إعجاب" من مكتبة MUI Icons

function Home() {
  const [listOfPosts, setListOfPosts] = useState([]);
  // حالة لتخزين قائمة البوستات القادمة من السيرفر

  const [likedPosts, setLikedPosts] = useState([]);
  // حالة لتخزين قائمة البوستات التي أعجب بها المستخدم الحالي

  let history = useHistory();
  // كائن history لإعادة التوجيه داخل التطبيق

  useEffect(() => {
    // عند تحميل الصفحة → التحقق من وجود التوكن
    if (!localStorage.getItem("accessToken")) {
      history.push("/login"); // إذا لم يوجد توكن → إعادة التوجيه لصفحة تسجيل الدخول
    } else {
      // إذا كان هناك توكن → جلب البوستات من السيرفر
      axios
        .get("http://localhost:3001/posts", {
          headers: { accessToken: localStorage.getItem("accessToken") }, // إرسال التوكن للتحقق
        })
        .then((response) => {
          // تخزين قائمة البوستات
          setListOfPosts(response.data.listOfPosts);

          // تخزين قائمة البوستات التي أعجب بها المستخدم
          setLikedPosts(response.data.likedPosts.map((like) => like.PostId));
        });
    }
  }, [history]); 
  // ⚠️ ملاحظة: وضع history كـ dependency يعني أن الكود سيعمل عند تغيّر history

  const likeAPost = (postId) => {
    // دالة لإضافة أو إزالة إعجاب على بوست
    axios
      .post(
        "http://localhost:3001/likes",
        { PostId: postId }, // إرسال معرف البوست
        { headers: { accessToken: localStorage.getItem("accessToken") } } // إرسال التوكن
      )
      .then((response) => {
        // تحديث قائمة البوستات بعد الإعجاب أو إلغاء الإعجاب
        setListOfPosts(
          listOfPosts.map((post) => {
            if (post.id === postId) {
              if (response.data.liked) {
                // إذا تمت إضافة إعجاب → زيادة عدد اللايكات
                return { ...post, Likes: [...post.Likes, 0] };
              } else {
                // إذا تمت إزالة إعجاب → إنقاص عدد اللايكات
                const likesArray = [...post.Likes];
                likesArray.pop();
                return { ...post, Likes: likesArray };
              }
            }
            return post;
          })
        );

        // تحديث قائمة البوستات التي أعجب بها المستخدم
        if (likedPosts.includes(postId)) {
          // إذا كان البوست موجود في قائمة الإعجابات → إزالته
          setLikedPosts(likedPosts.filter((id) => id !== postId));
        } else {
          // إذا لم يكن موجود → إضافته
          setLikedPosts([...likedPosts, postId]);
        }
      });
  };

  return (
    <div>
      {/* عرض جميع البوستات */}
      {listOfPosts.map((value, key) => (
        <div key={key} className="post">
          {/* عنوان البوست */}
          <div className="title">{value.title}</div>

          {/* نص البوست مع إمكانية الانتقال لصفحة البوست عند الضغط */}
          <div
            className="body"
            onClick={() => history.push(`/post/${value.id}`)}
          >
            {value.postText}
          </div>

          {/* الفوتر يحتوي على اسم المستخدم وعدد اللايكات */}
          <div className="footer">
            <div className="username">
              {/* رابط لصفحة البروفايل الخاصة بالمستخدم */}
              <Link to={`/profile/${value.UserId}`}>{value.username}</Link>
            </div>
            <div className="buttons">
              {/* أيقونة الإعجاب مع تغيير الشكل حسب حالة المستخدم */}
              <ThumbUpAltIcon
                onClick={() => likeAPost(value.id)}
                className={
                  likedPosts.includes(value.id) ? "unlikeBttn" : "likeBttn"
                }
              />
              {/* عرض عدد اللايكات */}
              <label>{value.Likes.length}</label>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
// تصدير المكون لاستخدامه في باقي المشروع
