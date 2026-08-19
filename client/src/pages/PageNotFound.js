import React from "react";
// استدعاء مكتبة React لإنشاء المكونات

import { Link } from "react-router-dom";
// استدعاء مكون Link من React Router لإنشاء روابط تنقل بين الصفحات بدون إعادة تحميل الصفحة

function PageNotFound() {
  // تعريف المكون الرئيسي PageNotFound
  return (
    <div>
      {/* عنوان رئيسي يظهر عند الدخول لمسار غير موجود */}
      <h1>Page Not Found :/</h1>

      {/* رسالة توجيهية للمستخدم للعودة إلى الصفحة الرئيسية */}
      <h3>
        Go to the Home Page: 
        {/* رابط ينقل المستخدم مباشرة إلى الصفحة الرئيسية */}
        <Link to="/"> Home Page</Link>
      </h3>
    </div>
  );
}

export default PageNotFound;
// تصدير المكون لاستخدامه في باقي المشروع
