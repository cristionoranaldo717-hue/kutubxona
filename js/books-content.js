// Kitoblar uchun to'liq kontent bazasi
const booksContent = {
    "O'tkan kunlar": {
        author: "Abdulla Qodiriy",
        category: "fiction",
        description: "O'zbek adabiyotining eng yaxshi asarlaridan biri. XIX asr oxiri va XX asr boshidagi Toshkent hayotini tasvirlaydi.",
        content: `
            <h2>Birinchi bob</h2>
            <p>Toshkentning eski shahar qismida, tor ko'chalardan birida, kichkina hovlili uyda Otabek isimli yigit yashar edi. U o'n sakkiz yoshda, o'qimishli va aqlli yigit edi.</p>
            
            <p>Otabek har kuni ertalab uyidan chiqib, medresaga borardi. U ilm olishni juda yaxshi ko'rardi. Uning eng yaqin do'sti Mirzakarim edi. Ular birga o'qir, birga sayr qilar edilar.</p>
            
            <h2>Ikkinchi bob</h2>
            <p>Bir kuni Otabek bozordan o'tayotib, go'zal bir qizni ko'rdi. Qizning ismi Kumush edi. U boy oilaning qizi edi. Otabekning ko'ngli Kumushga tushdi.</p>
            
            <p>Lekin o'sha davr urf-odatlari bo'yicha, yigit va qiz erkin uchrasha olmas edi. Otabek o'z his-tuyg'ularini yashirishga majbur bo'ldi.</p>
            
            <h2>Uchinchi bob</h2>
            <p>Vaqt o'tib, Otabek Kumushga o'z muhabbatini bildirdi. Kumush ham Otabekni yaxshi ko'rardi. Lekin Kumushning ota-onasi boshqa odam bilan uni turmushga bermoqchi edilar.</p>
            
            <p>Bu voqea Otabekning hayotini butunlay o'zgartirdi. U o'z sevgisi uchun kurashishga qaror qildi.</p>
        `
    },
    
    "Mehrobdan chayon": {
        author: "Abdulla Qahhor",
        category: "fiction",
        description: "Hayotiy voqealar asosida yozilgan hikoya. Oddiy odamlarning hayoti va ularning muammolari haqida.",
        content: `
            <h2>Birinchi qism</h2>
            <p>Anvar kichkina qishloqda yashar edi. U oddiy dehqon oilasining o'g'li edi. Har kuni dalada ishlardi.</p>
            
            <p>Anvarning orzusi shaharga borib, o'qish edi. Lekin oilasining ahvoli yaxshi emas edi. U ota-onasiga yordam berishi kerak edi.</p>
            
            <h2>Ikkinchi qism</h2>
            <p>Bir kuni qishloqqa yangi o'qituvchi keldi. U Anvarning iqtidorini ko'rdi va unga yordam berishga qaror qildi.</p>
            
            <p>O'qituvchining yordami bilan Anvar maktabga qayta kirdi. U kechqurun dalada ishlardi, kunduzlari esa o'qirdi.</p>
        `
    },
    
    "Ikki eshik orasi": {
        author: "O'tkir Hoshimov",
        category: "fiction",
        description: "Zamonaviy o'zbek adabiyotining durdonasi. Oila munosabatlari va hayotiy qadriyatlar haqida.",
        content: `
            <h2>Kirish</h2>
            <p>Hayot - bu ikki eshik orasi. Biz tug'ilamiz va o'lamiz. Bu ikki eshik orasida nima qilamiz? Qanday yashaymiz?</p>
            
            <p>Bu savollarga javob topish uchun biz o'z hayotimizni to'g'ri yo'lga qo'yishimiz kerak.</p>
            
            <h2>Birinchi bob</h2>
            <p>Rustam o'rta yoshli, oilali odam edi. U har kuni ishga borar, oilasini boqar edi. Lekin u o'z hayotidan mamnun emas edi.</p>
        `
    },
    
    "Python dasturlash": {
        author: "John Smith",
        category: "tech",
        description: "Python dasturlash tilini o'rganish uchun to'liq qo'llanma. Boshlanuvchilar uchun ideal.",
        content: `
            <h2>1-dars: Python nima?</h2>
            <p>Python - bu zamonaviy, o'rganish oson dasturlash tili. U 1991-yilda Guido van Rossum tomonidan yaratilgan.</p>
            
            <p>Python'ning afzalliklari:</p>
            <ul>
                <li>O'rganish oson</li>
                <li>Kuchli kutubxonalar</li>
                <li>Keng qo'llaniladi</li>
            </ul>
            
            <h2>2-dars: Birinchi dastur</h2>
            <p>Keling, birinchi Python dasturimizni yozamiz:</p>
            <pre>print("Salom, dunyo!")</pre>
            
            <p>Bu dastur ekranga "Salom, dunyo!" deb chiqaradi.</p>
        `
    }
};

// Kitob kontentini olish
function getBookContent(title) {
    return booksContent[title] || {
        author: "Noma'lum",
        category: "fiction",
        description: "Kitob haqida ma'lumot yo'q",
        content: `
            <h2>Kitob matni</h2>
            <p>Bu kitobning to'liq matni hali yuklanmagan. Tez orada qo'shiladi.</p>
        `
    };
}

// Kitob nomiga qarab tavsif olish
function getBookDescription(title) {
    const book = booksContent[title];
    return book ? book.description : "Kitob haqida qisqacha ma'lumot";
}

// Kitob nomiga qarab muallif olish
function getBookAuthor(title) {
    const book = booksContent[title];
    return book ? book.author : "Noma'lum muallif";
}

// Kitob nomiga qarab kategoriya olish
function getBookCategory(title) {
    const book = booksContent[title];
    return book ? book.category : "fiction";
}


// Qo'shimcha kitoblar
booksContent["O'zbekiston tarixi"] = {
    author: "Hamid Ziyoyev",
    category: "history",
    description: "O'zbekiston tarixining qiziqarli sahifalari. Qadimgi davrlardan hozirgi kungacha.",
    content: `
        <h2>Qadimgi O'zbekiston</h2>
        <p>O'zbekiston tarixi ming yillar chuqurligiga borib taqaladi. Bu yerda qadimgi sivilizatsiyalar rivojlangan.</p>
        
        <p>Samarqand, Buxoro, Xiva - bu shaharlar Buyuk Ipak yo'lining muhim markazlari bo'lgan.</p>
        
        <h2>Amir Temur davri</h2>
        <p>XIV asrda Amir Temur ulkan imperiya barpo etdi. Uning davlati Hindistondan Turkiyagacha cho'zilgan.</p>
        
        <p>Temur davri ilm-fan va madaniyatning gullash davri edi. Samarqand dunyoning eng go'zal shahriga aylandi.</p>
        
        <h2>Mustaqillik</h2>
        <p>1991-yil 1-sentabrda O'zbekiston mustaqillikka erishdi. Bu tarixiy kun xalqimiz uchun yangi davr boshlanishini bildirdi.</p>
    `
};

booksContent["Biznes asoslari"] = {
    author: "Robert Kiyosaki",
    category: "business",
    description: "Muvaffaqiyatli biznes qurish yo'llari. Moliyaviy erkinlikka erishish sirlari.",
    content: `
        <h2>1-bob: Moliyaviy savodxonlik</h2>
        <p>Moliyaviy savodxonlik - bu boylik sari birinchi qadam. Siz pulni qanday ishlashini tushunishingiz kerak.</p>
        
        <p>Aktivlar va passivlar o'rtasidagi farqni bilish juda muhim. Aktivlar sizga pul keltiradi, passivlar esa pulni olib ketadi.</p>
        
        <h2>2-bob: Biznes g'oyasi</h2>
        <p>Yaxshi biznes g'oyasi - bu muvaffaqiyatning kaliti. Siz bozordagi muammolarni topib, ularga yechim taklif qilishingiz kerak.</p>
        
        <p>Mijozlaringizni tushunish va ularning ehtiyojlarini qondirish - bu biznesning asosi.</p>
        
        <h2>3-bob: Moliyaviy rejalashtirish</h2>
        <p>Har qanday biznes moliyaviy reja bilan boshlanishi kerak. Siz qancha pul kerakligini va uni qayerdan topishni bilishingiz kerak.</p>
    `
};

booksContent["Fizika dunyosi"] = {
    author: "Albert Einstein",
    category: "science",
    description: "Fizika qonunlari va kashfiyotlar. Koinotning sirlari va tabiat qonunlari.",
    content: `
        <h2>Kirish: Fizika nima?</h2>
        <p>Fizika - bu tabiatni o'rganuvchi fan. U materiya, energiya va ularning o'zaro ta'sirini o'rganadi.</p>
        
        <p>Fizika qonunlari butun koinotda bir xil ishlaydi. Yerda ham, Marsda ham, uzoq yulduzlarda ham.</p>
        
        <h2>1-bob: Harakat qonunlari</h2>
        <p>Nyutonning harakat qonunlari fizikaning asosini tashkil qiladi. Birinchi qonun: Jism tinch holatda yoki tekis harakatda qoladi.</p>
        
        <p>Ikkinchi qonun: Kuch massaga ko'paytirilgan tezlanishga teng (F = ma).</p>
        
        <h2>2-bob: Energiya</h2>
        <p>Energiya saqlanish qonuni: Energiya yo'qolmaydi va yaratilmaydi, faqat bir turdan ikkinchisiga o'tadi.</p>
    `
};

booksContent["Bolalar uchun ertaklar"] = {
    author: "Cho'lpon",
    category: "children",
    description: "Qiziqarli va ibratli ertaklar. Bolalar uchun foydali hikoyalar.",
    content: `
        <h2>Aqlli tulki va bo'ri</h2>
        <p>Bir paytlar o'rmonda aqlli tulki yashar edi. U juda zukko va mehribon edi.</p>
        
        <p>Bir kuni och bo'ri tulkini tutmoqchi bo'ldi. Lekin tulki o'z aqli bilan bo'ridan qutuldi.</p>
        
        <p>Ibrat: Aql kuchdan ustundir!</p>
        
        <h2>Mehnatsevar chumoli</h2>
        <p>Yozda chumoli mehnat qilib, qish uchun oziq-ovqat yig'di. Chivin esa o'ynab yurdi.</p>
        
        <p>Qish kelganda, chumolining uyida ovqat bor edi, chivinniki esa bo'sh.</p>
        
        <p>Ibrat: Mehnat qilgan - topadi!</p>
        
        <h2>Do'stlik haqida</h2>
        <p>Ikki do'st - quyoncha va toshbaqa - birga yashar edilar. Ular bir-birlariga doim yordam berishardi.</p>
        
        <p>Bir kuni quyoncha xavfga tushdi. Toshbaqa uni qutqardi. Shundan keyin ular umrlik do'st bo'lib qoldilar.</p>
        
        <p>Ibrat: Haqiqiy do'st qiyinchilikda yordam beradi!</p>
    `
};

// Yangi kitoblar uchun standart kontent
booksContent["default"] = {
    author: "Turli mualliflar",
    category: "fiction",
    description: "Qiziqarli va foydali kitob",
    content: `
        <h2>Kitob haqida</h2>
        <p>Bu kitob hayot, sevgi, do'stlik va insoniy qadriyatlar haqida.</p>
        
        <p>Har bir sahifa sizga yangi bilim va tajriba beradi. Kitob o'qish - bu eng foydali mashg'ulotlardan biri.</p>
        
        <h2>Asosiy g'oya</h2>
        <p>Kitobning asosiy g'oyasi - hayotda muvaffaqiyatga erishish uchun bilim, mehnat va sabr kerak.</p>
        
        <p>Har bir inson o'z yo'lini tanlaydi. Lekin to'g'ri yo'lni tanlash uchun ko'p o'qish va o'rganish kerak.</p>
        
        <h2>Xulosa</h2>
        <p>Kitob o'qing, bilim oling va hayotingizni yaxshilang. Har bir kitob - bu yangi dunyo!</p>
    `
};

// Export functions
window.getBookContent = getBookContent;
window.getBookDescription = getBookDescription;
window.getBookAuthor = getBookAuthor;
window.getBookCategory = getBookCategory;
