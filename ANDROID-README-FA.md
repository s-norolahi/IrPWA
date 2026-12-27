# آماده‌سازی نسخه Android پروژه ایران رادیاتور

این بسته شامل فرانت‌اند اصلی Angular به‌همراه تنظیمات اولیه Capacitor است.
کد صفحات، سرویس‌ها، مسیرها، Interceptor و آدرس API موجود عمداً بازنویسی نشده‌اند.
Backend و دیتابیس نیز در این بسته تغییر داده نشده‌اند.

## پیش‌نیازها در ویندوز
- Node.js سازگار با Angular 19 (نسخه 20 یا 22)
- Android Studio به‌همراه Android SDK
- JDK 21
- اتصال اینترنت برای دریافت پکیج‌های npm و اجزای Android SDK

## ایجاد پروژه Android
در PowerShell وارد پوشه Frontend شوید و دستورات زیر را اجرا کنید:

```powershell
npm install
npm install @capacitor/android@^7.4.3
npx cap add android
npm run build
npx cap sync android
npx cap open android
```

در Android Studio:
1. منتظر بمانید Gradle Sync کامل شود.
2. برای تست، گوشی را با USB debugging وصل و Run را اجرا کنید.
3. برای ساخت APK قابل نصب، از Build > Generate Signed Bundle / APK > APK استفاده کنید.
4. یک keystore اختصاصی بسازید و فایل APK نوع release را تولید کنید.

## تنظیمات فعلی
- Application ID: `ir.iranradiatorcs.aftersale`
- نام اپلیکیشن: `ایران رادیاتور`
- خروجی Angular: `dist/after-sale-service/browser`
- API فعلی: `https://techapi.iranradiatorcs.ir/api`

## نکات مهم
- فایل `package-lock.json` از پروژه اصلی حفظ شده است؛ با اجرای `npm install` قفل وابستگی‌ها با Capacitor به‌روزرسانی می‌شود.
- هنوز پوشه native اندروید تولید نشده است؛ دستور `npx cap add android` آن را پس از نصب پکیج‌ها ایجاد می‌کند.
- این محیط اجرای فعلی Android SDK و Gradle نصب‌شده ندارد؛ بنابراین APK باینری در این مرحله تولید نشده است.
- Backend و SQL Server نیازی به بازطراحی ندارند. CORS فعلی Backend اجازه Originهای عمومی را می‌دهد؛ درخواست‌های Capacitor باید با API HTTPS فعلی آزمایش شوند.
