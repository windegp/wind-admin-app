import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.windeg.admin',
  appName: 'WIND Admin',
  webDir: 'dist',
  server: {
    // 🔥 ملحوظة مهمة: شلنا "url" اللي كانت موجودة هنا قبل كده.
    // كانت بتخلي التطبيق يفتح windeg.com/admin مباشرة من أول ثانية،
    // يعني كود App.tsx (تسجيل الإشعارات الـ Native + إنشاء الـ Channel
    // بالصوت المخصص) ما كانش بيتنفذ خالص. دلوقتي التطبيق بيشغّل
    // App.tsx الأول (يجهز كل حاجة Native)، وبعدها هو نفسه بيحوّل
    // الشاشة لموقعك (window.location.href في App.tsx).
    cleartext: false,
    // ✅ لازم نسمح بالتنقل لدومين الموقع، لأننا بقينا ننتقل له
    // بـ JS navigation مش عن طريق "url" الجاهزة
    allowNavigation: ['windeg.com', '*.windeg.com'],
  },
  plugins: {
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    // 🔥 لازم: الـ FirebaseAuthentication plugin بينشئ الـ
    // GoogleAuthProviderHandler بس لو 'google.com' موجود في قائمة
    // الـ providers دي (الافتراضي [] فاضية). من غيرها signInWithGoogle()
    // بيرمي NullPointerException على handler null — وده كان خطأ
    // "Attempt to invoke virtual method ... GoogleAuthProviderHandler ...
    // on a null object reference" اللي ظهر على الموبايل.
    FirebaseAuthentication: {
      skipNativeAuth: false,
      providers: ['google.com'],
    },
  },
};

export default config;