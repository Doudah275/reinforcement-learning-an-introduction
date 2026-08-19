import React, { useEffect, useState, useContext } from "react";
// استدعاء مكتبة React مع الـ hooks:
// useEffect → لتنفيذ كود عند تحميل المكون أو عند تغيير حالة معينة
// useState → لإنشاء حالة (state) داخل المكون
// useContext → للوصول إلى بيانات من الـ Context

import { useParams, useHistory } from "react-router-dom";
// useParams → للحصول على القيم من الرابط (مثلاً /post/:id)
// useHistory → لإعادة التوجيه (navigation) برمجيًا

import axios from "axios";
// مكتبة axios لإرسال طلبات HTTP للسيرفر

import { AuthContext } from "../helpers/AuthContext";
// استدعاء الـ Context الذي يحتوي على حالة المستخدم (مسجل الدخول أو لا)

function Post() {
  let { id } = useParams(); 
  // استخراج قيمة id من الرابط (مثلاً /post/5 → id = 5)

  const [postObject, setPostObject] = useState({});
  // حالة لتخزين بيانات البوست (العنوان، النص، اسم المستخدم...)

  const [comments, setComments] = useState([]);
  // حالة لتخزين قائمة التعليقات الخاصة بالبوست

  const [newComment, setNewComment] = useState("");
  // حالة لتخزين نص التعليق الجديد قبل الإرسال

  const { authState } = useContext(AuthContext);
  // الوصول لحالة المستخدم الحالي من الـ Context (اسم المستخدم، id، حالة تسجيل الدخول)

  let history = useHistory();
  // إنشاء كائن history لإعادة التوجيه داخل التطبيق

  useEffect(() => {
    // عند تحميل المكون → جلب بيانات البوست من السيرفر
    axios.get(`http://localhost:3001/posts/byId/${id}`).then((response) => {
      setPostObject(response.data); // تخزين بيانات البوست
    });

    // جلب جميع التعليقات الخاصة بالبوست
    axios.get(`http://localhost:3001/comments/${id}`).then((response) => {
      setComments(response.data); // تخزين التعليقات
    });
  });
  // ⚠️ ملاحظة: لم يتم وضع [] كـ dependency → يعني هذا الكود سيعمل عند كل إعادة رندر

  const addComment = () => {
    // إرسال تعليق جديد للسيرفر
    axios
      .post(
        "http://localhost:3001/comments",
        {
          commentBody: newComment, // نص التعليق
          PostId: id,              // ربط التعليق بالبوست الحالي
        },
        {
          headers: {
            accessToken: localStorage.getItem("accessToken"), // إرسال التوكن للتحقق
          },
        }
      )
      .then((response) => {
        if (response.data.error) {
          console.log(response.data.error); // إذا كان هناك خطأ → عرضه في الكونسول
        } else {
          // إضافة التعليق الجديد إلى القائمة بدون إعادة تحميل الصفحة
          const commentToAdd = {
            commentBody: newComment,
            username: response.data.username,
          };
          setComments([...comments, commentToAdd]);
          setNewComment(""); // إعادة تعيين الحقل
        }
      });
  };

  const deleteComment = (id) => {
    // حذف تعليق معين
    axios
      .delete(`http://localhost:3001/comments/${id}`, {
        headers: { accessToken: localStorage.getItem("accessToken") },
      })
      .then(() => {
        // تحديث القائمة بعد الحذف
        setComments(
          comments.filter((val) => {
            return val.id !== id;
          })
        );
      });
  };

  const deletePost = (id) => {
    // حذف البوست نفسه
    axios
      .delete(`http://localhost:3001/posts/${id}`, {
        headers: { accessToken: localStorage.getItem("accessToken") },
      })
      .then(() => {
        history.push("/"); // إعادة التوجيه للصفحة الرئيسية بعد الحذف
      });
  };

  const editPost = (option) => {
    // تعديل البوست (العنوان أو النص)
    if (option === "title") {
      let newTitle = prompt("Enter New Title:"); // طلب إدخال عنوان جديد
      axios.put(
        "http://localhost:3001/posts/title",
        {
          newTitle: newTitle,
          id: id,
        },
        {
          headers: { accessToken: localStorage.getItem("accessToken") },
        }
      );
      setPostObject({ ...postObject, title: newTitle }); // تحديث الحالة محليًا
    } else {
      let newPostText = prompt("Enter New Text:"); // طلب إدخال نص جديد
      axios.put(
        "http://localhost:3001/posts/postText",
        {
          newText: newPostText,
          id: id,
        },
        {
          headers: { accessToken: localStorage.getItem("accessToken") },
        }
      );
      setPostObject({ ...postObject, postText: newPostText }); // تحديث الحالة محليًا
    }
  };

  return (
    <div className="postPage">
      <div className="leftSide">
        <div className="post" id="individual">
          {/* عرض العنوان مع إمكانية التعديل إذا كان المستخدم هو صاحب البوست */}
          <div
            className="title"
            onClick={() => {
              if (authState.username === postObject.username) {
                editPost("title");
              }
            }}
          >
            {postObject.title}
          </div>

          {/* عرض النص مع إمكانية التعديل إذا كان المستخدم هو صاحب البوست */}
          <div
            className="body"
            onClick={() => {
              if (authState.username === postObject.username) {
                editPost("body");
              }
            }}
          >
            {postObject.postText}
          </div>

          {/* عرض اسم المستخدم وزر الحذف إذا كان هو صاحب البوست */}
          <div className="footer">
            {postObject.username}
            {authState.username === postObject.username && (
              <button
                onClick={() => {
                  deletePost(postObject.id);
                }}
              >
                Delete Post
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="rightSide">
        {/* إضافة تعليق جديد */}
        <div className="addCommentContainer">
          <input
            type="text"
            placeholder="Comment..."
            autoComplete="off"
            value={newComment}
            onChange={(event) => {
              setNewComment(event.target.value); // تحديث النص أثناء الكتابة
            }}
          />
          <button onClick={addComment}> Add Comment</button>
        </div>

        {/* عرض قائمة التعليقات */}
        <div className="listOfComments">
          {comments.map((comment, key) => {
            return (
              <div key={key} className="comment">
                {comment.commentBody}
                <label> Username: {comment.username}</label>
                {/* إذا كان المستخدم هو صاحب التعليق → عرض زر الحذف */}
                {authState.username === comment.username && (
                  <button
                    onClick={() => {
                      deleteComment(comment.id);
                    }}
                  >
                    X
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Post;
// تصدير المكون لاستخدامه في باقي المشروع
