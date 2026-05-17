# WOSOL Concierge — Knowledge Hub
## مكتبة WOSOL المعرفية

> مركز تعلّم خاص لفهم عالم الكونسيرج الفاخر، عملاء الثروات العالية، الضيافة الراقية، الشراكات، التفاوض، وتجربة العميل.

---

## ما تم بناؤه

مكتبة معرفية تفاعلية كاملة ثنائية اللغة (عربي/إنجليزي) تضم:

| القسم | المحتوى |
|-------|---------|
| 🎙️ **مكتبة البودكاست** | 22 بودكاست منتقى مع تقييم، لماذا يهم، ماذا تتعلم، من أين تبدأ |
| 🎬 **الأفلام والمسلسلات** | 14 عملاً درامياً مع تحليل ما تلاحظه وكيف يطبق في WOSOL |
| 📄 **المقالات والمراجع** | 12 مرجعاً استراتيجياً في الفخامة والتفاوض |
| 📅 **خطة 30 يوم** | خارطة طريق مدروسة مع تتبع التقدم وملاحظات يومية |
| 📝 **ملاحظاتي** | منطقة ملاحظات شخصية مع محفزات تفكير |
| 🎯 **خطة العمل** | لوحة 4 أعمدة: أفكار، شراكات، سكريبتات، SOPs |

### الميزات التفاعلية
- 🔍 بحث فوري في جميع المحتوى
- 🔖 فلاتر: الكل / المفضلة / المكتملة
- ❤️ نظام مفضلة للبودكاست + قائمة مشاهدة للأفلام
- ✅ تحديد البودكاست كمكتمل + تحديد الأفلام كمشاهدة
- 📊 شريط إحصائيات ديناميكي
- 📅 تتبع التقدم في خطة 30 يوم مع progress bar
- 💾 حفظ تلقائي في localStorage
- 🌐 تبديل كامل AR/EN مع RTL/LTR
- 📱 تصميم متجاوب للجوال

---

## هيكل الملفات

```
wosol-knowledge-hub/
├── index.html      ← الصفحة الرئيسية
├── styles.css      ← التصميم الكامل
├── app.js          ← البيانات والمنطق
└── README.md       ← هذا الملف
```

---

## تشغيل محلياً

```bash
# الطريقة الأسرع — افتح مباشرة
open index.html

# أو عبر Live Server في VS Code
# اضغط كليك يمين على index.html → Open with Live Server

# أو عبر Python
python3 -m http.server 3000
# ثم افتح: http://localhost:3000
```

---

## النشر على GitHub Pages

### الطريقة السريعة

```bash
# 1. أنشئ repository جديد على GitHub
# 2. ارفع الملفات الأربعة
# 3. Settings → Pages → Deploy from branch → main / root

# سيكون الرابط:
# https://USERNAME.github.io/REPO-NAME/
```

### عبر Git

```bash
git init
git add .
git commit -m "Add WOSOL Knowledge Hub"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO-NAME.git
git push -u origin main
```

ثم في GitHub:
- **Settings** → **Pages** → Branch: `main` → Folder: `/ (root)` → **Save**

---

## النشر على Vercel

### الطريقة الأسرع

1. اذهب إلى [vercel.com](https://vercel.com)
2. **Add New Project**
3. اختر GitHub repository
4. Framework Preset: **Other**
5. **Deploy** — يعمل فوراً

### عبر Vercel CLI

```bash
npm i -g vercel
vercel --prod
```

---

## تخصيص المحتوى

### إضافة بودكاست جديد

في `app.js`، أضف كائناً في مصفوفة `PODCASTS`:

```javascript
{
  id: 'p23',
  priority: false,
  rating: 8,
  name: 'اسم البودكاست',
  category_ar: 'الفئة بالعربية',
  category_en: 'Category in English',
  why_ar: 'لماذا يهم WOSOL...',
  why_en: 'Why it matters for WOSOL...',
  learn_ar: 'ما ستتعلمه...',
  learn_en: 'What you will learn...',
  start_ar: 'من أين تبدأ...',
  start_en: 'Where to start...',
  url: 'https://podcasts.apple.com/search?term=...'
}
```

### إضافة فيلم/مسلسل جديد

في مصفوفة `MOVIES`:

```javascript
{
  id: 'm15',
  type: 'movie', // 'movie' or 'series'
  title: 'Title',
  type_ar: 'فيلم',
  type_en: 'Movie',
  category_ar: 'الفئة',
  category_en: 'Category',
  why_ar: 'لماذا يهم...',
  why_en: 'Why it matters...',
  observe_ar: 'ما تلاحظه...',
  observe_en: 'What to observe...',
  imdb: 'https://www.imdb.com/find/?q=Title',
  google: 'https://www.google.com/search?q=Title+where+to+watch'
}
```

### إضافة يوم في خطة 30 يوم

في مصفوفة `PLAN`، أضف يوماً في المصفوفة `days` للأسبوع المناسب.

### تغيير الألوان

في `styles.css`، عدّل متغيرات `:root`:

```css
:root {
  --gold: #D6B46A;      /* لون الذهب الرئيسي */
  --gold2: #F3DFA2;     /* ذهب فاتح */
  --bg: #070B13;        /* خلفية رئيسية */
  --bg2: #101827;       /* خلفية ثانوية */
}
```

---

## التقنيات المستخدمة

- **HTML5** — هيكل الصفحة
- **CSS3** — التصميم + animations + RTL/LTR
- **Vanilla JavaScript** — كل المنطق والتفاعل
- **LocalStorage** — حفظ التقدم والمفضلة والملاحظات
- **Google Fonts** — IBM Plex Sans Arabic + Inter

**لا يوجد:** React · Vue · Node.js · Backend · Database

---

*WOSOL Concierge Knowledge Hub · Private Learning System*
