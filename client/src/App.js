import "./App.css";
import { BrowserRouter as Router, Route, Switch, Link } from "react-router-dom";
// استدعاء React Router لإدارة التنقل بين الصفحات
// Router: يلف التطبيق ويتيح التنقل
// Route: يعرّف المسارات (URLs) والصفحات المرتبطة بها
// Switch: يضمن عرض أول مسار مطابق فقط
// Link: لإنشاء روابط تنقل بين الصفحات

import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import Post from "./pages/Post";
import Registration from "./pages/Registration";
import Login from "./pages/Login";
import PageNotFound from "./pages/PageNotFound";
import Profile from "./pages/Profile";
import ChangePassword from "./pages/ChangePassword";
// استدعاء الصفحات المختلفة من مجلد pages

import { AuthContext } from "./helpers/AuthContext";
// استدعاء الـ Context الذي يخزن حالة المستخدم (مسجل الدخول أو لا)

import { useState, useEffect } from "react";
import axios from "axios";
// useState: لإدارة الحالة داخل المكون
// useEffect: لتنفيذ كود عند تحميل المكون أو عند تغيير حالة معينة
// axios: لإرسال طلبات HTTP للسيرفر

function App() {
  // حالة المستخدم (اسم المستخدم، الـ id، حالة تسجيل الدخول)
  const [authState, setAuthState] = useState({
    username: "",
    id: 0,
    status: false,
  });

  // عند تحميل التطبيق → التحقق من صلاحية التوكن
  useEffect(() => {
    axios
      .get("http://localhost:3001/auth/auth", {
        headers: {
          accessToken: localStorage.getItem("accessToken"), // إرسال التوكن من التخزين المحلي
        },
      })
      .then((response) => {
        if (response.data.error) {
          // إذا التوكن غير صالح → المستخدم غير مسجل الدخول
          setAuthState({ ...authState, status: false });
        } else {
          // إذا التوكن صالح → تحديث حالة المستخدم
          setAuthState({
            username: response.data.username,
            id: response.data.id,
            status: true,
          });
        }
      });
  });

  // دالة تسجيل الخروج
  const logout = () => {
    localStorage.removeItem("accessToken"); // حذف التوكن من التخزين المحلي
    setAuthState({ username: "", id: 0, status: false }); // إعادة تعيين الحالة
  };

  return (
    <div className="App">
      {/* توفير الـ Context لجميع المكونات */}
      <AuthContext.Provider value={{ authState, setAuthState }}>
        <Router>
          {/* شريط التنقل */}
          <div className="navbar">
            <div className="links">
              {/* إذا لم يكن المستخدم مسجل الدخول → عرض روابط تسجيل الدخول والتسجيل */}
              {!authState.status ? (
                <>
                  <Link to="/login"> Login</Link>
                  <Link to="/registration"> Registration</Link>
                </>
              ) : (
                // إذا كان المستخدم مسجل الدخول → عرض روابط الصفحة الرئيسية وإنشاء بوست
                <>
                  <Link to="/"> Home Page</Link>
                  <Link to="/createpost"> Create A Post</Link>
                </>
              )}
            </div>
            {/* عرض اسم المستخدم وزر تسجيل الخروج إذا كان مسجل الدخول */}
            <div className="loggedInContainer">
              <h1>{authState.username} </h1>
              {authState.status && <button onClick={logout}> Logout</button>}
            </div>
          </div>

          {/* تعريف المسارات والصفحات */}
          <Switch>
            <Route path="/" exact component={Home} />
            <Route path="/createpost" exact component={CreatePost} />
            <Route path="/post/:id" exact component={Post} />
            <Route path="/registration" exact component={Registration} />
            <Route path="/login" exact component={Login} />
            <Route path="/profile/:id" exact component={Profile} />
            <Route path="/changepassword" exact component={ChangePassword} />
            <Route path="*" exact component={PageNotFound} />
          </Switch>
        </Router>
      </AuthContext.Provider>
    </div>
  );
}

export default App;
// تصدير المكون لاستخدامه في باقي المشروع
