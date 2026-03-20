/* ==========================================
   بوت KILLER - النسخة المحسنة (مطابقة لبوت الزمن الجميل)
   تم الإصلاح: ظهور البروفايل بصورة صحيحة
   ========================================== */

// 1. إعدادات البوت
const BOT_NAME = "KILLER";
const BOT_AVATAR = "https://media.baamboozle.com/uploads/images/130955/1613620974_65650_gif-url.gif";

// 2. جدول الردود
const botReplies = [
    // --- قسم الجمل الطويلة ---
    {
        keywords: ["killer انت اهبل", "يا اهبل", "انت غبي"],
        reply: "ول ليش يعني انت مش اهبل مني {user}؟ 😏",
        type: "sentence"
    },
    {
        keywords: ["ما هي عاصمة مصر", "عاصمة مصر"],
        reply: "عاصمة مصر هي القاهرة يا {user} 🕌.",
        type: "word"
    },
    
    // --- قسم الكلمات المفردة (مطابقة تامة) ---
    {
        keywords: ["مرحبا", "هاي", "هلا"],
        reply: "مراحب يا هلا 🤙 نورت الشات يا {user}.",
        type: "word"
    },
    {
        keywords: ["شلونكم", "كيفكم", "شو اخباركم"],
        reply: "الحمد لله بخير 🌹، وانت كيف حالك يا غالي {user}؟",
        type: "word"
    },
    {
        keywords: ["فلسطين"],
        reply: "فلسطين هي اعظم وافخم الدول العالمية ويجب ان لا نقول الا الحقيقة أين انتم عن هذا يجب ان لا تجيبوا الا بالحق حتا نكون معكم صريحين لدرجة أنكم سوف تخجلون من انفسكم من شدة حقائقنا الحقيقية {user}",
        type: "word"
    },
    {
        keywords: ["فلسطين العشق"],
        reply: "فلسطين فخر كل شيء 🌹 يا {user}",
        type: "word"
    },
    {
        keywords: ["مساء الخير", "صباح الخير"],
        reply: "مساء النور والورود 🌹 يا {user}",
        type: "word"
    },
    {
        keywords: ["الوداع", "الوداع يا زمن"],
        reply: "الوداع شيء جميل بحال كان صادق  🌹 يا {user}",
        type: "word"
    },
    
    // --- قسم الاستدعاء ---
    {
        keywords: ["killer"], 
        reply: "تفضل يا غالي بشو بقدر اساعدك {user}؟ 👊",
        type: "trigger"
    }
];

// 3. مخزن الرسائل المعالجة
const processedMessages = {};

// 4. دالة تسجيل بروفايل البوت (مطابقة لبوت الزمن الجميل)
function registerBotProfile() {
    if (typeof database !== 'undefined') {
        const botRef = database.ref("users/" + BOT_NAME);
        
        // نستخدم update لضمان إنشاء الحساب أو تحديثه دون مسح البيانات الأخرى
        botRef.update({
            profile: {
                avatar: BOT_AVATAR,
                bio: "أنا بوت KILLER، أخدمكم في الشات وأرد على استفساراتكم 👊",
                cover: "" 
            },
            status: {
                online: true,
                lastSeen: firebase.database.ServerValue.TIMESTAMP
            }
        });
    }
}

// 5. دالة الإرسال (مطابقة لبوت الزمن الجميل)
function sendKillerMessage(text) {
    if (typeof database !== 'undefined') {
        database.ref("messages").push({
            text: text,
            type: "sent",
            sender: BOT_NAME,
            isBot: true,
            avatarUrl: BOT_AVATAR, // لضمان ظهور الصورة بجانب الرسالة
            styles: { 
                color: "#00E5FF",
                fontWeight: "bold",
                fontSize: "30px"
            },
            timestamp: firebase.database.ServerValue.TIMESTAMP
        });
    }
}

// 6. دالة بدء التشغيل الرئيسية
function startKillerBot() {
    // أولاً: تسجيل البروفايل
    registerBotProfile();

    // ثانياً: الاستماع للرسائل الجديدة
    database.ref("messages").on("child_added", (snapshot) => {
        const msg = snapshot.val();
        
        if (!msg || msg.sender === BOT_NAME) return;

        const msgKey = snapshot.key;
        if (processedMessages[msgKey]) return;

        const text = msg.text.toLowerCase().trim();
        
        foundMatch:
        for (const item of botReplies) {
            
            for (const keyword of item.keywords) {
                const keywordLower = keyword.toLowerCase();
                let isMatch = false;

                if (item.type === "word") {
                    if (text === keywordLower) {
                        isMatch = true;
                    }
                } 
                else if (item.type === "trigger") {
                    if (text.includes(keywordLower)) {
                        isMatch = true;
                    }
                } 
                else {
                    if (text.includes(keywordLower)) {
                        isMatch = true;
                    }
                }

                if (isMatch) {
                    processedMessages[msgKey] = true;
                    let replyText = item.reply.replace("{user}", msg.sender);
                    
                    setTimeout(() => sendKillerMessage(replyText), 2200);
                    
                    break foundMatch;
                }
            }
        }
    });
}

// 7. تشغيل البوت
startKillerBot();

// 8. التنسيق
if (!document.getElementById('killer-style')) {
    document.head.insertAdjacentHTML('beforeend', `
        <style id="killer-style">
            .killer-blue-shimmer {
                background: linear-gradient(90deg, #006064, #00bcd4, #fff, #00bcd4);
                background-size: 200% auto;
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                animation: shine-blue 2s linear infinite;
                font-weight: bold;
            }
            @keyframes shine-blue { to { background-position: 200% center; } }
        </style>
    `);
}