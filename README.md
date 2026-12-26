# Universitet API

28 ta jadval uchun Node.js, Express, PostgreSQL, Sequelize va Joi asosidagi backend. Barcha fayllar CommonJS uslubida yozilgan. 28 ta controller, 28 ta model, 28 ta validatsiya va 28 ta route fayli bor.

## Ishga tushirish

1. ZIP’ni yangi papkaga oching. VS Code’da asosiy `package.json` turgan papkani tanlang. Node.js 22.12 yoki undan yangi versiya kerak.
2. Loyiha muallifini yozish uchun `package.json` ichida `"author": ""` qatoridagi bo‘sh joyga ism-familiyangizni kiriting. Kitob muallifi alohida, u `library_books.author` ustunida saqlanadi.
3. pgAdmin’da bazangizni tekshiring. `.env` ichida `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` ni sozlang. `DB_PASSWORD` maydoniga PostgreSQL foydalanuvchisining paroli yoziladi. Parol kiritilgan faylni boshqalarga yubormang.
4. Terminalda quyidagi buyruqlarni ketma-ket bajaring.

```bash
npm install
npm start
```

Server avval `sequelize.authenticate()` bilan PostgreSQL ulanishini tekshiradi. Ulanish muvaffaqiyatsiz bo‘lsa, server ishga tushmaydi. Jadvallar avtomatik yaratilmaydi. API ishlashi uchun bazada diagrammadagi 28 ta jadval mavjud bo‘lishi kerak. Loyiha mahalliy ishlash uchun mo‘ljallangan. Login va token tekshiruvi yoqilmagan.

[Swagger UI](http://127.0.0.1:3000/api-docs) · [API ro‘yxati](http://127.0.0.1:3000/api) · [Server holati](http://127.0.0.1:3000/health) · [OpenAPI JSON](http://127.0.0.1:3000/api-docs.json)

`npm run dev` o‘zgarishdan keyin serverni qayta ishga tushiradi. `.env` dagi `HOST` va `PORT` server manzilini belgilaydi. Frontend manzillarini `CORS_ORIGIN` ichida vergul bilan ajrating.

## Kodni qayerdan o‘qish kerak?

| Fayl | Vazifasi |
| --- | --- |
| `app.js` | Express, CORS, JSON, Swagger, PostgreSQL ulanishini tekshirish va serverni ishga tushirish |
| `config/database.js` | Sequelize orqali PostgreSQL bazasiga ulanish |
| `models/index.js` | 28 ta modelni yuklash va har bir modelning `associate` funksiyasini chaqirish |
| `models/assignment.model.js` | Topshiriq ustunlari, `belongsTo` va `hasMany` |
| `validations/assignment.validation.js` | `createSchema` va `updateSchema` uchun alohida Joi qoidalari |
| `controller/assignment.controller.js` | Oltita amal, `parseId` va `handleError` |
| `routes/index.js` | Barcha route’larni `/api` ostiga ulash |
| `routes/assignment.route.js` | Topshiriqlar manzillari va Swagger izohlari |
| `swagger/swagger.js` | Route izohlarini yig‘ish va `/api-docs` sahifasini ochish |

## Topshiriqlar bilan ishlash

| Funksiya | So‘rov | Natija |
| --- | --- | --- |
| `create` | POST `/api/assignments` | Yangi topshiriq |
| `getAll` | GET `/api/assignments?page=1&limit=10` | Topshiriqlar va har biriga tegishli `offering` |
| `search` | GET `/api/assignments/search?search=matn` | Sarlavha yoki tavsif bo‘yicha qidiruv |
| `getById` | GET `/api/assignments/1` | Bitta topshiriq, `offering` va `submissions` |
| `update` | PUT `/api/assignments/1` | Faqat yuborilgan maydonlarni yangilash |
| `remove` | DELETE `/api/assignments/1` | Topshiriqni o‘chirish |

Swagger’da POST uchun `AssignmentCreateInput`, PUT uchun `AssignmentUpdateInput` ishlatiladi. Har bir so‘rov o‘z sxemasiga `$ref` orqali bog‘langan. POST uchun `offering_id`, `title`, `deadline` va `max_score` majburiy. `offering_id` bazada mavjud bo‘lishi kerak.

PUT so‘rovida Swagger avtomatik qo‘ygan ortiqcha maydonlarni olib tashlang. Faqat sarlavhani o‘zgartirish uchun quyidagini yuboring.

```json
{
  "title": "Yangi topshiriq"
}
```

Qolgan qiymatlar saqlanadi. `{"description": null}` tavsifni tozalaydi. Joi noma’lum maydonlarni olib tashlaydi. PUT uchun kamida bitta ruxsat etilgan maydon qolishi kerak.

- Qidiruv katta-kichik harfni farqlamaydi. `search` bo‘sh qolsa, barcha yozuvlar sahifalab qaytadi. Oldingi `q` parametri ham ishlaydi.
- Standart sahifa 1, sahifa hajmi 100, eng katta hajm 500. Javobdagi `meta` ichida `total`, `page`, `limit` va `totalPages` bor.
- Tashqi kalit orqali filtrlash mumkin. Masalan, `/api/assignments?offering_id=1`.
- Telefon raqami `+998` va ketma-ket to‘qqizta raqamdan iborat bo‘ladi.
- Sana `YYYY-MM-DD`, vaqt `HH:mm:ss` shaklida yuboriladi. Sana va vaqt birga kelganda `2026-12-30T18:00:00Z` kabi ISO qiymatdan foydalaning. Vaqt mintaqasi yozilmasa, UTC deb olinadi.
- `200` muvaffaqiyatli amal, `201` yangi yozuv, `400` noto‘g‘ri ma’lumot, `404` yozuv topilmagan, `409` takroriy yoki o‘chirishga bog‘lanish to‘sqinlik qilgan, `500` server xatosi.

## Talaba profillari

`Student.hasMany(StudentProfile)` talaba uchun bir nechta profilni qo‘llaydi. Eski bazada `student_profiles.student_id` ustuniga `UNIQUE` qo‘yilgan bo‘lsa, PostgreSQL ikkinchi profilni qabul qilmaydi. Bir nechta profil kerak bo‘lganda aynan shu ustundagi `UNIQUE` cheklovini tekshiring. `FOREIGN KEY` saqlanadi. Server bazadagi cheklovlarni o‘zgartirmaydi.

