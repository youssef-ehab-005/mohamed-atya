# Mohamed Attia Academy

منصة مجانية لكورسات اللغة العربية. الواجهة متصلة بمشروع Firebase `mohamed-atya`.

## الخدمات
- Firebase Authentication لتسجيل حساب الطالب والدخول بالبريد الإلكتروني.
- Cloud Firestore لتخزين الكورسات والدروس وصلاحيات المدير.
- YouTube لاستضافة الفيديوهات وتضمينها داخل الموقع.
- لا يوجد دفع أو Firebase Storage أو Cloud Functions.

## الإعداد
1. فعّل Authentication > Email/Password.
2. أنشئ Firestore Database.
3. انشر قواعد Firestore من ملف `firestore.rules` باستخدام Firebase Console أو Firebase CLI:
   `firebase deploy --only firestore:rules`
4. أنشئ حساب المدير من Authentication وخذ UID.
5. في Firestore أنشئ collection باسم `admins` ووثيقة ID تساوي UID المدير، وأضف `role: "admin"`.
6. افتح `admin.html` وسجّل الدخول. أضف الكورسات المجانية والدروس وروابط YouTube.
7. الطالب ينشئ حسابًا مجانيًا ليسمح له الموقع بمشاهدة الدروس.

## الوصول للفيديوهات
- معلومات الدروس العامة موجودة في `lessonsPublic`.
- روابط الفيديو محفوظة في `lessonsPrivate` ولا يستطيع قراءتها إلا المستخدم المسجل دخوله أو المدير.
- يفضّل استخدام YouTube Unlisted. لكن أي شخص يمتلك رابط الفيديو غير المدرج يمكنه مشاركته ومشاهدته خارج المنصة؛ هذا ليس DRM ولا يمنع تسجيل الشاشة.

## الأمان
لا تضع مفاتيح Service Account أو كلمات مرور في ملفات الموقع. حماية بيانات Firestore تعتمد على Authentication وSecurity Rules. اختبر بحساب مدير وحساب طالب منفصلين قبل الإنتاج.
