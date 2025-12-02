const chatBox = document.getElementById("chatBox");

function sendMessage() {
    let userMsg = document.getElementById("userInput").value.toLowerCase().trim();
    if (userMsg === "") return;

    appendUserMsg(userMsg);
    botReply(userMsg);

    document.getElementById("userInput").value = "";
}

function appendUserMsg(msg) {
    chatBox.innerHTML += `<div class="user-message">${msg}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
}

function appendBotMsg(msg) {
    chatBox.innerHTML += `<div class="bot-message">${msg}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
}

function botReply(msg) {
    let reply = "";

    // -----------------------------------------
    // WHENEVER 'dua' is included:
    // -----------------------------------------
    if (msg.includes("dua") || msg.includes("prayer")) {

        if (msg.includes("neend") || msg.includes("sleep")) {
            reply =
            "😴 <b>Neend ki Dua:</b><br>" +
            "اللّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا<br>" +
            "<b>Allahumma bismika amūtu wa aḥyā</b>";
        }

        else if (msg.includes("safar") || msg.includes("travel")) {
            reply =
            "🚗 <b>Safar ki Dua:</b><br>" +
            "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ<br>" +
            "وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ";
        }
               else if (msg.includes("bukhaar ki dua")) {
        reply = "بِسْمِ اللَّهِ الْكَبِيرِ، أَعُوذُ بِاللَّهِ الْعَظِيمِ مِنْ شَرِّ كُلِّ عِرْقٍ نَعَّارٍ وَمِنْ شَرِّ حَرِّ النَّارِ.";
    }

        else if (msg.includes("protection") || msg.includes("hifazat")) {
            reply =
            "🛡️ <b>Hifazat ki Dua:</b><br>" +
            "بِسْمِ اللهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ...";
        }

        else if (msg.includes("sohbat") || msg.includes("company")) {
            reply =
            "🤝 <b>Achi Sohbat ki Dua:</b><br>" +
            "اللَّهُمَّ ارْزُقْنِي صُحْبَةَ الصَّالِحِينَ";
        }

        else {
            reply =
            "📖 *Kaunsi dua chahiye?*<br>Neend, Safar, Hifazat, Sohbat, Maghfirat, Rizq, Ilm, Dil ki sakoon ki dua.";
        }

        return appendBotMsg(reply);
    }

    // -----------------------------------------
    // NAMAZ FARZ / SHARAT
    // -----------------------------------------

    if (msg.includes("namaz ke faraiz") || msg.includes("faraiz namaz")) {
        reply =
        "🕌 <b>Namaz ke 7 Faraiz:</b><br>" +
        "1️⃣ تكبيرة الإحرام – Takbeer-e-Tahreema<br>" +
        "2️⃣ القيام – Qiyam<br>" +
        "3️⃣ القراءة – Qiraat<br>" +
        "4️⃣ الركوع – Ruku<br>" +
        "5️⃣ السجود – Sajda<br>" +
        "6️⃣ القومة – Qauma<br>" +
        "7️⃣ الجلسة – Jalsa";
        return appendBotMsg(reply);
    }

    if (msg.includes("namaz ke sharait") || msg.includes("sharait namaz")) {
        reply =
        "🕌 <b>Namaz ke 6 Sharait:</b><br>" +
        "1️⃣ الطهارة – Taharat<br>" +
        "2️⃣ مكان ولباس ki paakizgi<br>" +
        "3️⃣ ستر العورة – Awrah dhakna<br>" +
        "4️⃣ استقبال القبلة – Qibla ki taraf rukh<br>" +
        "5️⃣ دخول الوقت – Waqt ka dakhil hona<br>" +
        "6️⃣ النية – Niyyat";
        return appendBotMsg(reply);
    }

    // -----------------------------------------
    // GENERAL QUESTIONS
    // -----------------------------------------

    if (msg.includes("kitni namaz farz hai")) {
        reply = "Namaz Islam ka doosra rukun hai. 5 waqt ki namaz farz hai: Fajr, Zuhr, Asr, Maghrib, Isha.";
    }



   else if (msg.includes("namaz ka tariqa")) {
    reply = `
🕌 نماز کا طریقہ (سادہ طریقہ)

1️⃣ نیت:
دل میں ارادہ کریں کہ میں (فجر/ظہر/عصر/مغرب/عشاء) کی نماز اللہ کے لیے پڑھ رہا/رہی ہوں۔

2️⃣ تکبیر:
ہاتھ کانوں تک اٹھائیں اور کہیں: "اللہ اکبر"

3️⃣ ثناء:
سُبْحَانَكَ اللّٰهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالٰى جَدُّكَ، وَلَا اِلٰهَ غَيْرُكَ

4️⃣ سورہ فاتحہ پڑھیں

5️⃣ کوئی چھوٹی سورہ یا کچھ آیات پڑھیں

6️⃣ رکوع:
"سُبْحَانَ رَبِّیَ العَظِیْم" (3 بار)

7️⃣ قومہ:
"سَمِعَ اللّٰهُ لِمَنْ حَمِدَه"  
"رَبَّنَا لَكَ الْحَمْد"

8️⃣ سجدہ:
"سُبْحَانَ رَبِّیَ الاَعْلٰی" (3 بار)

9️⃣ دو سجدوں کے درمیان بیٹھ کر:
"رَبِّ اغْفِرْ لِي"

🔟 دوسری رکعت ویسے ہی پڑھیں

1️⃣1️⃣ التحیات پڑھیں

1️⃣2️⃣ آخر میں درودِ ابراہیمی اور دعا

1️⃣3️⃣ سلام پھیریں:
السلام علیکم ورحمۃ اللہ (دائیں)
السلام علیکم ورحمۃ اللہ (بائیں)
    `;
}






    

    else if (msg.includes("roza") || msg.includes("fasting")) {
        reply = "Ramzan ke rozay farz hain. Nafli roza: Ayyam-e-Beedh, Monday, Thursday, Ashura.";
    }
            else if (msg.includes("zakat")|| msg.includes("fasting")) {
    reply =
    "🕌 <b>Zakat ki Maloomat:</b><br>" +
    "📌 <b>Zakat Farz Kab Hoti Hai?</b><br>" +
    "Jis Muslim ke paas poora saal Nisab ke barabar maal rahe, us par Zakat farz hoti hai.<br><br>" +

    "📌 <b>Nisab Kitna Hai?</b><br>" +
    "Sona: 7.5 tola (87.48 gram approx)<br>" +
    "Chandi: 52.5 tola (612 gram approx)<br><br>" +

    "📌 <b>Zakat Ki Miqdar:</b><br>" +
    "2.5% (40 mein 1 hissa).<br><br>" +

    "📌 <b>Kin Par Zakat Nahi?</b><br>" +
    "Ghar, kapray, gaadi, istemali samaan — jab tak tijarat ka irada na ho.<br><br>" +

    "📌 <b>Kin Ko Zakat Di Ja Sakti Hai?</b><br>" +
    "Faqeer, miskeen, qarzdaar, musafir wa ghareeb rishte-dar (maa baap, aulaad,, biwi ko nahi).<br><br>" +

    "Agar aap ko kisi khaas tareeqe se Zakat ka hisaab chahiye ho to pooch sakte hain.";
}


   else if (msg.includes("arkaane islaam") || msg.includes("pillars of islam")) {
    reply = "Islam ke 5 Arkaan (Pillars) hain:\n" +
            "1️⃣ Shahada (Imaan lana ke Allah ke siwa koi maabood nahi aur Muhammad ﷺ Allah ke Rasool hain)\n" +
            "2️⃣ Namaz / Salah (Din ke 5 waqt ki namaz)\n" +
            "3️⃣ Zakat (Mal-o-daulat me se mustahiqeen ko dena)\n" +
            "4️⃣ Roza / Sawm (Ramzan ke mahine me roza rakhna)\n" +
            "5️⃣ Hajj (Zindagi me ek martaba Makkah ka safar agar mumkin ho)";
}

    else if (msg.includes("wuzu ka tariqa")) {
        reply = "Wuzu ke 4 farz hain: Chehra dhona, Baazu dhona, Sir ka Masah karna, Paer dhona.";
    }




    else if (msg.includes("durood shareef")) {
    reply = "Durood Shareef ki fazeelat: Allah aur Farishte Nabi ﷺ par Durood bhejte hain. Jo shakhs ek martaba Durood padhta hai, Allah us par 10 rahmaten nazil farmata hai. Mashhoor Durood: Allahumma salli ala Muhammad wa ala Aale Muhammad.";
}






else if (msg.includes("tayamum ka tariqa")) {
    reply = " Tayammum ka Tariqa: 1) Niyyat karein ke main paaki haazil karne ke liye tayamum kar raha hoon. 2) Dono haath paak mitti par marain. 3) Dono haathon se poora chehra masah karein. 4) Phir haath dobara mitti par marain. 5) Dono baazoon ko kohni tak masah karein. Tayammum mukammal ho jata hai.";
}




    // Hadiths
else if (msg.includes("hadith")) {
    reply = 
    "📖 **5 Hadiths:**<br><br>" +
    
    "1️⃣ **عَنْ أَبِي هُرَيْرَةَ رضي الله عنه قال : قَالَ رَسُولُ اللَّهِ ﷺ**<br>" +
    "<b>Jo koi Allah ke liye khushi, gham, ya dua karta hai, Allah uske liye ajar deta hai.</b><br><br>" +

    "2️⃣ **قَالَ رَسُولُ اللَّهِ ﷺ : إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ**<br>" +
    "<b>Amal niyyat par mabni hain, har shakhs ko uski niyyat ke mutabiq ajar milega.</b><br><br>" +

    "3️⃣ **عَنْ أَنَسِ بْنِ مَالِكٍ رضي الله عنه قال : قَالَ رَسُولُ اللَّهِ ﷺ**<br>" +
    "<b>Muslim bhaiyon se mohabbat karna iman ka hissa hai.</b><br><br>" +

    "4️⃣ **عَنْ أَبِي هُرَيْرَةَ رضي الله عنه قَالَ : قَالَ رَسُولُ اللَّهِ ﷺ**<br>" +
    "<b>Sach bolna imaan ka hissa hai, jhoot bolna kufr ki taraf le jata hai.</b><br><br>" +

    "5️⃣ **عَنْ أَبِي هُرَيْرَةَ رضي الله عنه قَالَ : قَالَ رَسُولُ اللَّهِ ﷺ**<br>" +
    "<b>Har musalman ko doosre musalman ki bhalaayi chahiye jaise apni bhalaayi chahte hain.</b><br><br>" +

    "👉 *Aur agar aap chahen, mai aur bhi Hadiths add kar sakta hoon.*";
}


    // -----------------------------------------
    // FALLBACK (ALWAYS GIVES AN ISLAMIC ANSWER)
    // -----------------------------------------

    else {
        reply =
        "📚 *Aapka sawal Islamic maloomaat se related hai.*<br>" +
        "Islam hamein har masle ka behtareen rasta batata hai. " +
        "Ager aap kisi khaas topic par sawal karein (Namaz, Roza, Hadith, Sunnat, Dua, Wuzu), " +
        "to main tafseeli jawab dene ke liye hazir hoon inshaAllah.";
    }

    appendBotMsg(reply);
}
