# 🎤 O'zbek Tili Ovozini Qo'shish

## ❗ Muhim Ma'lumot

Afsuski, Windows va brauzerlarning o'rnatilgan Text-to-Speech (TTS) tizimida **o'zbek tili ovozi yo'q**. 

## 🔍 Nima uchun?

Brauzerlar faqat operatsion tizimda o'rnatilgan ovozlardan foydalanadi:
- Windows: Ingliz, Rus, Fransuz, Nemis, Ispan, va boshqalar
- O'zbek tili: ❌ Yo'q

## ✅ Yechimlar

### 1. Rus Tilidan Foydalanish (Hozirgi holat)
- ✅ Bepul
- ✅ Offline ishlaydi
- ✅ O'zbek tiliga eng yaqin til
- ⚠️ Aksent bor

**Joriy saytda shu ishlatilmoqda!**

### 2. Google Cloud Text-to-Speech API
- ✅ O'zbek tili mavjud (uz-UZ)
- ✅ Yuqori sifat
- ✅ Tabiiy ovoz
- ❌ Pullik (bepul limit: 1 million belgi/oy)
- ❌ Internet kerak
- ❌ API key kerak

**Qanday sozlash:**

1. Google Cloud Console'ga kiring: https://console.cloud.google.com
2. Text-to-Speech API'ni yoqing
3. API key yarating
4. Saytda "Ovoz sozlamalari" → "Google TTS" tanlang
5. API key'ni kiriting

**Narxi:**
- Birinchi 1 million belgi: BEPUL
- Keyingi: $4 / 1 million belgi
- O'rtacha kitob: ~500,000 belgi

### 3. Microsoft Azure Speech Service
- ✅ O'zbek tili mavjud
- ✅ Yuqori sifat
- ❌ Pullik
- ❌ Internet kerak

### 4. Offline O'zbek TTS O'rnatish

Windows uchun qo'shimcha til paketlarini o'rnatish mumkin emas, chunki Microsoft o'zbek tili uchun TTS yaratmagan.

## 🎯 Tavsiya

**Hozircha:** Rus tilidan foydalaning (saytda allaqachon sozlangan)

**Kelajakda:** Agar professional loyiha bo'lsa, Google Cloud TTS API'dan foydalaning

## 💡 Saytdagi Joriy Sozlamalar

Sayt avtomatik ravishda:
1. Rus tilini tanlaydi (o'zbek tiliga eng yaqin)
2. Ayol ovozini afzal ko'radi (chiroyliroq)
3. Optimal tezlik va balandlikni sozlaydi
4. Ravon va tushunarli o'qiydi

## 🔧 Qo'shimcha Sozlamalar

Saytda quyidagilarni sozlashingiz mumkin:
- ⚡ Tezlik (0.5x - 2x)
- 🎵 Ovoz balandligi
- 🔊 Ovoz hajmi
- 👤 Boshqa ovozlarni tanlash

## 📞 Yordam

Agar Google TTS API'ni sozlashda yordam kerak bo'lsa, menga ayting!

---

**Xulosa:** O'zbek tili ovozi uchun Google Cloud TTS API eng yaxshi variant, lekin pullik. Hozircha Rus tili yaxshi ishlaydi va bepul! 🎧
