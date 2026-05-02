// ==================== البيانات الرئيسية ====================

const storiesData = {
    elephant: { title: "الفيل الصغير", image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", content: "في غابة بعيدة، كان هناك فيل صغير اسمه سمسم. كان سمسم يحب مساعدة أصدقائه في الغابة. ذات يوم، رأى طائراً صغيراً لا يستطيع الطيران لأن جناحه مكسور. قال سمسم: 'لا تقلق يا صديقي، سأساعدك'. حمل سمسم الطائر الصغير على ظهره وأخذه إلى بيت الطيور حيث عالجه الطبيب. بعد أسبوعين، شُفي الطائر وعاد يطير بفرح. شكر الطائر سمسم وقال: 'أنت صديق رائع!'. تعلم سمسم أن مساعدة الآخرين تجعلنا سعداء." },
    fish: { title: "السمكة الذهبية", image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", content: "في أعماق المحيط، عاشت سمكة ذهبية جميلة اسمها ذهبية. كانت ذهبية تبحث عن بيت جديد لأن بيئتها أصبحت ملوثة. سبحت ذهبية بعيداً ووصلت إلى شعاب مرجانية جميلة. هناك قابلت أسماكاً صغيرة طيبة عرضوا عليها البقاء معهم. قالت ذهبية: 'شكراً لكم، هذا مكان جميل!'. تعلمت ذهبية أن الأصدقاء الجديد يجعلون كل مكان يبدو وكأنه بيت." },
    bird: { title: "العصفور الشجاع", image: "https://images.unsplash.com/photo-1551085254-e96b210db58a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", content: "في غابة خضراء جميلة، عاش عصفور صغير اسمه زوزو. كان زوزو يراقب إخوته الكبار يطيرون في السماء ويتمنى أن يطير مثلهم. لكنه كان خائفاً من الارتفاع. قالت له أمه: 'لا تخف يا زوزو، ابدأ بخطوات صغيرة'. حاول زوزو أن يطير من على غصن صغير، لكنه وقع على العشب الناعم. حاول مرة ثانية وثالثة ورابعة، وفي كل مرة كان يصبح أفضل. في المحاولة الخامسة، استطاع زوزو أن يطير عالياً في السماء. فرح زوزو وقال: 'أستطيع الطيران! أنا عصفور شجاع!'. تعلم زوزو أن المحاولة والاستمرار هما سر النجاح." },
    rabbit: { title: "الأرنب الصغير", image: "https://images.unsplash.com/photo-1518796745738-41048802f99a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", content: "في حقل أخضر، عاش أرنب صغير اسمه بسبس. كان بسبس يملك الكثير من الألعاب ولكنه لا يشاركها مع أحد. ذات يوم، رأى أرنباً صغيراً يبكي لأنه لا يملك ألعاباً. تذكر بسبس كيف يشعر عندما يكون حزيناً. قرر أن يعطي صديقه الجديد إحدى ألعابه. فرح الأرنب الصغير كثيراً وصارا يلعبان معاً. اكتشف بسبس أن المشاركة تجلب السعادة والأصدقاء." }
};

const visualGuides = {
    school: { title: "كيف أتصرف في المدرسة", content: `<div class="guide-step"><div class="step-title"><i class="fas fa-bell"></i> الاستماع للمعلم</div><div class="step-content">أنصت جيداً عندما يتحدث المعلم وأتبع التعليمات.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-hand-paper"></i> رفع اليد</div><div class="step-content">ارفع يدك عندما تريد التحدث أو طرح سؤال.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-users"></i> التعاون مع الزملاء</div><div class="step-content">شارك في الأنشطة الجماعية وساعد زملاءك عند الحاجة.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-clock"></i> الانتظام في المواعيد</div><div class="step-content">احرص على الحضور مبكراً وإنهاء الواجبات في وقتها.</div></div>` },
    crowd: { title: "كيف أتصرف في الازدحام", content: `<div class="guide-step"><div class="step-title"><i class="fas fa-hand-holding"></i> الإمساك بيد ولي الأمر</div><div class="step-content">أمسك بيد ولي الأمر دائماً ولا تتركه.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-user"></i> البقاء قريباً</div><div class="step-content">ابقَ بالقرب من أهلك ولا تبتعد عنهم.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-volume-up"></i> استخدام الصوت الهادئ</div><div class="step-content">تحدث بصوت هادئ ولا تصرخ.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-walking"></i> المشي بهدوء</div><div class="step-content">امشِ ببطء وهدوء ولا تركض.</div></div>` },
    friends: { title: "كيف أتعامل مع الأصدقاء", content: `<div class="guide-step"><div class="step-title"><i class="fas fa-smile"></i> الابتسامة</div><div class="step-content">ابتسم عندما تقابل صديقك.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-comment"></i> التحية اللطيفة</div><div class="step-content">قل 'مرحباً' أو 'كيف حالك؟'.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-share-alt"></i> المشاركة</div><div class="step-content">شارك ألعابك مع أصدقائك.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-heart"></i> اللعب بلطف</div><div class="step-content">العب برفق ولا تؤذِ مشاعر الآخرين.</div></div>` },
    emotions: { title: "كيف أعبر عن مشاعري", content: `<div class="guide-step"><div class="step-title"><i class="fas fa-laugh-beam"></i> عندما أكون سعيداً</div><div class="step-content">أقول 'أنا سعيد' وأبتسم.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-sad-tear"></i> عندما أكون حزيناً</div><div class="step-content">أقول 'أنا حزين' وأطلب المساعدة.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-angry"></i> عندما أكون غاضباً</div><div class="step-content">آخذ نفساً عميقاً وأقول 'أحتاج وقتاً هادئاً'.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-tired"></i> عندما أكون متعباً</div><div class="step-content">أقول 'أحتاج للراحة' وأطلب المساعدة.</div></div>` },
    sharing: { title: "كيف أشارك مع الآخرين", content: `<div class="guide-step"><div class="step-title"><i class="fas fa-exchange-alt"></i> أخذ الدور</div><div class="step-content">انتظر دورك ولا تأخذ شيئاً من الآخرين.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-gift"></i> تقديم المساعدة</div><div class="step-content">اسأل 'هل تريد المساعدة؟' قبل المساعدة.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-comments"></i> التواصل اللطيف</div><div class="step-content">قل 'من فضلك' و'شكراً' عندما تشارك.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-handshake"></i> الاحترام المتبادل</div><div class="step-content">احترم ممتلكات الآخرين كما تحب أن يحترموا ممتلكاتك.</div></div>` },
    waiting: { title: "كيف أنتظر دوري", content: `<div class="guide-step"><div class="step-title"><i class="fas fa-user-clock"></i> الوقوف في الطابور</div><div class="step-content">قف في مكانك ولا تدفع الآخرين.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-book"></i> شغل الوقت</div><div class="step-content">اقرأ كتاباً أو العب لعبة صغيرة أثناء الانتظار.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-hourglass-half"></i> الصبر</div><div class="step-content">قل لنفسك 'سأصبر حتى يأتي دوري'.</div></div><div class="guide-step"><div class="step-title"><i class="fas fa-eye"></i> مراقبة الدور</div><div class="step-content">راقب من أمامك لتعرف متى يأتي دورك.</div></div>` }
};

const visualImages = [
    { id: "school", title: "كيف أتصرف في المدرسة", icon: "fas fa-school", color: "#5DADE2" },
    { id: "crowd", title: "كيف أتصرف في الازدحام", icon: "fas fa-users", color: "#48C9B0" },
    { id: "friends", title: "كيف أتعامل مع الأصدقاء", icon: "fas fa-user-friends", color: "#F4D03F" },
    { id: "emotions", title: "كيف أعبر عن مشاعري", icon: "fas fa-smile", color: "#BB8FCE" },
    { id: "sharing", title: "كيف أشارك مع الآخرين", icon: "fas fa-hands-helping", color: "#52BE80" },
    { id: "waiting", title: "كيف أنتظر دوري", icon: "fas fa-clock", color: "#F5B041" }
];

const needsImages = [
    { id: "water", title: "أريد ماء", icon: "fas fa-tint", color: "#5DADE2" },
    { id: "bathroom", title: "أريد الحمام", icon: "fas fa-toilet", color: "#48C9B0" },
    { id: "sleep", title: "أريد النوم", icon: "fas fa-bed", color: "#F4D03F" },
    { id: "food", title: "أريد طعام", icon: "fas fa-utensils", color: "#BB8FCE" },
    { id: "help", title: "أريد مساعدة", icon: "fas fa-hands-helping", color: "#52BE80" },
    { id: "play", title: "أريد اللعب", icon: "fas fa-gamepad", color: "#F5B041" },
    { id: "hurt", title: "أنا متألم", icon: "fas fa-first-aid", color: "#EC7063" },
    { id: "happy", title: "أنا سعيد", icon: "fas fa-smile", color: "#AF7AC5" }
];

const rewardsList = [
    { points: 50, name: "نجمة ذهبية", icon: "fas fa-star" },
    { points: 100, name: "تاج البطل", icon: "fas fa-crown" },
    { points: 200, name: "كأس النجاح", icon: "fas fa-trophy" },
    { points: 300, name: "ميدالية التفوق", icon: "fas fa-medal" }
];

const voiceWordsList = ["ماء", "طعام", "نوم", "أمي", "أبي", "أحبك", "شكراً", "من فضلك"];

const arabicLetters = [
    { letter: "أ", example: "أرنب" }, { letter: "ب", example: "باب" }, { letter: "ت", example: "تفاحة" },
    { letter: "ث", example: "ثعبان" }, { letter: "ج", example: "جمل" }, { letter: "ح", example: "حجر" },
    { letter: "خ", example: "خروف" }, { letter: "د", example: "دولاب" }, { letter: "ذ", example: "ذئب" },
    { letter: "ر", example: "ريشة" }, { letter: "ز", example: "زرافة" }, { letter: "س", example: "سيارة" },
    { letter: "ش", example: "شمس" }, { letter: "ص", example: "صقر" }, { letter: "ض", example: "ضفدع" },
    { letter: "ط", example: "طائرة" }, { letter: "ظ", example: "ظبي" }, { letter: "ع", example: "عصفور" },
    { letter: "غ", example: "غيمة" }, { letter: "ف", example: "فيل" }, { letter: "ق", example: "قمر" },
    { letter: "ك", example: "كتاب" }, { letter: "ل", example: "ليمون" }, { letter: "م", example: "مدرسة" },
    { letter: "ن", example: "نافذة" }, { letter: "هـ", example: "هدهد" }, { letter: "و", example: "وردة" },
    { letter: "ي", example: "يمامة" }
];

const englishLetters = [
    { letter: "A", example: "Apple" }, { letter: "B", example: "Ball" }, { letter: "C", example: "Cat" },
    { letter: "D", example: "Dog" }, { letter: "E", example: "Elephant" }, { letter: "F", example: "Fish" },
    { letter: "G", example: "Giraffe" }, { letter: "H", example: "House" }, { letter: "I", example: "Ice Cream" },
    { letter: "J", example: "Jellyfish" }, { letter: "K", example: "Kangaroo" }, { letter: "L", example: "Lion" },
    { letter: "M", example: "Monkey" }, { letter: "N", example: "Nest" }, { letter: "O", example: "Orange" },
    { letter: "P", example: "Penguin" }, { letter: "Q", example: "Queen" }, { letter: "R", example: "Rabbit" },
    { letter: "S", example: "Sun" }, { letter: "T", example: "Tiger" }, { letter: "U", example: "Umbrella" },
    { letter: "V", example: "Violin" }, { letter: "W", example: "Whale" }, { letter: "X", example: "Xylophone" },
    { letter: "Y", example: "Yacht" }, { letter: "Z", example: "Zebra" }
];

const numbersList = [
    { number: 1, name: "واحد" }, { number: 2, name: "اثنان" }, { number: 3, name: "ثلاثة" },
    { number: 4, name: "أربعة" }, { number: 5, name: "خمسة" }, { number: 6, name: "ستة" },
    { number: 7, name: "سبعة" }, { number: 8, name: "ثمانية" }, { number: 9, name: "تسعة" },
    { number: 10, name: "عشرة" }, { number: 11, name: "أحد عشر" }, { number: 12, name: "اثنا عشر" },
    { number: 13, name: "ثلاثة عشر" }, { number: 14, name: "أربعة عشر" }, { number: 15, name: "خمسة عشر" },
    { number: 16, name: "ستة عشر" }, { number: 17, name: "سبعة عشر" }, { number: 18, name: "ثمانية عشر" },
    { number: 19, name: "تسعة عشر" }, { number: 20, name: "عشرون" }
];

const colorsList = [
    { name: "أحمر", color: "#FF0000" }, { name: "أخضر", color: "#00FF00" }, { name: "أزرق", color: "#0000FF" },
    { name: "أصفر", color: "#FFFF00" }, { name: "وردي", color: "#FF00FF" }, { name: "بنفسجي", color: "#800080" },
    { name: "برتقالي", color: "#FFA500" }, { name: "بني", color: "#964B00" }, { name: "أبيض", color: "#FFFFFF" },
    { name: "أسود", color: "#000000" }, { name: "رمادي", color: "#808080" }, { name: "فيروزي", color: "#00FFFF" }
];

const prayerSteps = [
    "الوضوء: أغسل يدي ووجهي وذراعي ورجلي",
    "النية: أنوي الصلاة في قلبي",
    "التكبير: أرفع يدي وأقول 'الله أكبر'",
    "القراءة: أقرأ سورة الفاتحة وآية قصيرة",
    "الركوع: أنحني وأقول 'سبحان ربي العظيم'",
    "السجود: أضع جبهتي على الأرض وأقول 'سبحان ربي الأعلى'",
    "التشهد: أجلس وأقرأ التحيات",
    "السلام: ألتفت يميناً ويساراً وأقول 'السلام عليكم'"
];

// ==================== حالة التطبيق ====================

let appState = {
    currentUser: null,
    currentUserName: "ولي الأمر",
    currentPage: 'childDashboard',
    userType: 'child',
    userPoints: 150,
    completedTasks: [],
    routineChoices: {},
    specialistName: "الأخصائية سارة",
    shapesPlaced: {},
    evaluations: [
        { id: 1, childCode: "ط-١", month: "يناير 2026", skills: 85, communication: 80, social: 75, sensory: 70, notes: "تحسن ملحوظ في المهارات اللغوية" },
        { id: 2, childCode: "ط-٢", month: "يناير 2026", skills: 72, communication: 70, social: 65, sensory: 68, notes: "يحتاج مزيداً من التدريب على التواصل البصري" },
        { id: 3, childCode: "ط-٣", month: "يناير 2026", skills: 91, communication: 88, social: 85, sensory: 90, notes: "أداء ممتاز في جميع المجالات" }
    ],
    treatmentPlans: [
        { id: 1, childCode: "ط-١", planType: "لغوية", startDate: "2026-01-01", endDate: "2026-03-31", status: "نشط", goals: "- تحسين النطق واللفظ\n- زيادة المفردات اللغوية\n- تطوير الجمل البسيطة", activities: "- قراءة القصص التفاعلية يومياً\n- تمارين نطق الحروف والأصوات\n- ألعاب الذاكرة السمعية" },
        { id: 2, childCode: "ط-٢", planType: "اجتماعية", startDate: "2026-01-01", endDate: "2026-04-30", status: "نشط", goals: "- تحسين التفاعل الاجتماعي\n- تنمية مهارات التواصل\n- تعزيز المشاركة", activities: "- ألعاب جماعية\n- تمارين التواصل البصري\n- أنشطة المشاركة" },
        { id: 3, childCode: "ط-٣", planType: "حركية", startDate: "2025-12-01", endDate: "2026-01-31", status: "مكتمل", goals: "- تطوير المهارات الحركية الدقيقة\n- تحسين التنسيق بين اليد والعين", activities: "- ألعاب التركيب\n- تمارين التلوين\n- أنشطة القص واللصق" }
    ],
    childReports: {
        "ط-١": { name: "أحمد", age: "٦ سنوات", progress: 85, lastEvaluation: "15 يناير 2026", status: "ممتاز", skills: "مهارات لغوية جيدة، يحتاج تحسين في التواصل الاجتماعي", recommendations: "الاستمرار في تمارين النطق، زيادة الأنشطة الجماعية" },
        "ط-٢": { name: "سارة", age: "٧ سنوات", progress: 72, lastEvaluation: "10 يناير 2026", status: "جيد", skills: "تحسن في التواصل البصري، يحتاج مزيد من التدريب على المهارات الحركية", recommendations: "تمارين تحسين المهارات الحركية الدقيقة، أنشطة التركيز" },
        "ط-٣": { name: "يوسف", age: "٥ سنوات", progress: 91, lastEvaluation: "18 يناير 2026", status: "ممتاز", skills: "أداء ممتاز في جميع المجالات، مهارات اجتماعية متقدمة", recommendations: "تطوير المهارات الإبداعية، أنشطة التفكير النقدي" },
        "ط-٤": { name: "نور", age: "٨ سنوات", progress: 68, lastEvaluation: "12 يناير 2026", status: "يحتاج تحسين", skills: "صعوبة في التواصل اللفظي، مهارات حركية جيدة", recommendations: "تمارين النطق المكثفة، أنشطة التواصل الجماعي" }
    }
};

// ==================== دوال مساعدة ====================

function speakText(text) {
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.8;
        utterance.pitch = 1;
        const speakerIndicator = document.getElementById('speakerIndicator');
        if (speakerIndicator && !document.getElementById('englishLettersPage').classList.contains('hidden')) {
            speakerIndicator.style.display = 'flex';
        }
        utterance.onend = () => { if (speakerIndicator) speakerIndicator.style.display = 'none'; };
        utterance.onerror = () => { if (speakerIndicator) speakerIndicator.style.display = 'none'; };
        speechSynthesis.speak(utterance);
    }
}

function showNotification(message) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `<i class="fas fa-check-circle"></i><span>${message}</span>`;
    document.body.appendChild(notification);
    setTimeout(() => { if (notification.parentNode) notification.remove(); }, 3000);
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function updateProgress() {
    const points = appState.userPoints;
    const totalPointsDisplay = document.getElementById('totalPointsDisplay');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    if (totalPointsDisplay) totalPointsDisplay.textContent = points;
    let progressPercentage = 0, nextReward = 0;
    if (points < 50) { progressPercentage = (points / 50) * 100; nextReward = 50; }
    else if (points < 100) { progressPercentage = ((points - 50) / 50) * 100; nextReward = 100; }
    else if (points < 200) { progressPercentage = ((points - 100) / 100) * 100; nextReward = 200; }
    else if (points < 300) { progressPercentage = ((points - 200) / 100) * 100; nextReward = 300; }
    else { progressPercentage = 100; nextReward = 0; }
    if (progressFill) progressFill.style.width = `${progressPercentage}%`;
    if (progressText) progressText.textContent = nextReward > 0 ? `تحتاج ${nextReward - points} نقطة للحصول على الجائزة التالية!` : 'مبروك! لقد حصلت على جميع الجوائز!';
}

function updateUserInterface() {
    document.getElementById('childDashboard').classList.add('hidden');
    document.getElementById('parentDashboard').classList.add('hidden');
    document.getElementById('specialistDashboard').classList.add('hidden');
    document.querySelectorAll('[id$="Page"]').forEach(page => page.classList.add('hidden'));
    const userName = document.getElementById('userName');
    const userType = document.getElementById('userType');
    const userAvatar = document.getElementById('userAvatar');
    if (appState.userType === 'parent') {
        document.getElementById('parentDashboard').classList.remove('hidden');
        if (userName) userName.textContent = appState.currentUserName;
        if (userType) userType.textContent = 'ولي أمر الطفل';
        if (userAvatar) userAvatar.textContent = appState.currentUserName.charAt(0);
        document.getElementById('parentUserName').textContent = appState.currentUserName;
        document.getElementById('parentUserAvatar').textContent = appState.currentUserName.charAt(0);
        appState.currentPage = 'parentDashboard';
    } else if (appState.userType === 'specialist') {
        document.getElementById('specialistDashboard').classList.remove('hidden');
        if (userName) userName.textContent = appState.specialistName;
        if (userType) userType.textContent = 'أخصائي التوحد';
        if (userAvatar) userAvatar.textContent = 'أ';
        document.getElementById('specialistUserName').textContent = appState.specialistName;
        appState.currentPage = 'specialistDashboard';
    } else {
        document.getElementById('childDashboard').classList.remove('hidden');
        if (userName) userName.textContent = 'البطل الصغير';
        if (userType) userType.textContent = 'طفل مبدع';
        if (userAvatar) userAvatar.textContent = 'ط';
        appState.currentPage = 'childDashboard';
    }
    document.getElementById('userPoints').textContent = appState.userPoints;
    updateProgress();
    updateRoutineChoices();
}

function updateRoutineChoices() {
    document.querySelectorAll('.routine-toggle').forEach(btn => {
        const task = btn.getAttribute('data-task');
        if (appState.routineChoices[task]) btn.classList.add('active');
        else btn.classList.remove('active');
        btn.innerHTML = '<i class="fas fa-check"></i>';
    });
}

function navigateToPage(pageId) {
    document.getElementById('childDashboard').classList.add('hidden');
    document.getElementById('parentDashboard').classList.add('hidden');
    document.getElementById('specialistDashboard').classList.add('hidden');
    document.querySelectorAll('[id$="Page"]').forEach(page => {
        if (page.id !== pageId) page.classList.add('hidden');
    });
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
        targetPage.classList.add('fade-in');
    }
}

function showStory(storyId) {
    const story = storiesData[storyId];
    if (story) {
        document.getElementById('storyDisplayTitle').textContent = story.title;
        document.getElementById('storyTitle').textContent = story.title;
        document.getElementById('storyContent').textContent = story.content;
        document.getElementById('storyDisplayImage').style.backgroundImage = `url('${story.image}')`;
        document.getElementById('storyParagraphs').style.display = 'none';
        document.getElementById('storyContent').style.display = 'block';
        navigateToPage('storyDisplayPage');
    }
}

function showVisualGuide(visualId) {
    const guide = visualGuides[visualId];
    if (guide) {
        document.getElementById('visualGuideTitle').textContent = guide.title;
        document.getElementById('visualGuideContent').innerHTML = guide.content;
        navigateToPage('visualGuidePage');
    }
}

// ==================== تهيئة الصفحات ====================

function initStoriesPage() {
    const grid = document.getElementById('storiesGrid');
    if (!grid) return;
    grid.innerHTML = '';
    Object.keys(storiesData).forEach(key => {
        const story = storiesData[key];
        const card = document.createElement('div');
        card.className = 'story-card';
        card.setAttribute('data-story', key);
        card.innerHTML = `<div class="story-image" style="background-image: url('${story.image}');"><div class="story-image-overlay"><i class="fas fa-book-open"></i></div></div><div class="story-content"><h3 class="story-title">${story.title}</h3><p class="story-desc">قصة ممتعة ومفيدة</p><button class="read-btn" data-story="${key}"><i class="fas fa-book-open"></i> اقرأ القصة</button></div>`;
        grid.appendChild(card);
    });
    document.querySelectorAll('.story-card, .read-btn[data-story]').forEach(el => {
        el.addEventListener('click', (e) => { e.stopPropagation(); const sid = el.getAttribute('data-story') || el.closest('.story-card')?.getAttribute('data-story'); if (sid) showStory(sid); });
    });
}

function initExercisesPage() {
    const grid = document.getElementById('exercisesGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const exercises = [
        { type: 'arabic', icon: 'fas fa-font', title: 'الحروف العربية', desc: 'تعلم الحروف العربية مع أمثلة', color: '#5DADE2' },
        { type: 'english', icon: 'fas fa-language', title: 'الحروف الإنجليزية', desc: 'تعلم الحروف الإنجليزية من A إلى Z مع الصوت', color: '#48C9B0' },
        { type: 'numbers', icon: 'fas fa-sort-numeric-up', title: 'تعلم الأرقام', desc: 'تعرف على الأرقام من 1 إلى 20', color: '#F4D03F' },
        { type: 'colors', icon: 'fas fa-palette', title: 'تعلم الألوان', desc: 'تعرف على الألوان المختلفة', color: '#BB8FCE' }
    ];
    exercises.forEach(ex => {
        const card = document.createElement('div');
        card.className = 'exercise-card';
        card.setAttribute('data-exercise', ex.type);
        card.innerHTML = `<div class="exercise-icon" style="color: ${ex.color};"><i class="${ex.icon}"></i></div><h3 class="exercise-title">${ex.title}</h3><p>${ex.desc}</p><button class="exercise-btn" data-exercise="${ex.type}"><i class="fas fa-play"></i> ابدأ التعلم</button>`;
        grid.appendChild(card);
    });
    document.querySelectorAll('.exercise-card, .exercise-btn[data-exercise]').forEach(el => {
        el.addEventListener('click', (e) => { e.stopPropagation(); const ex = el.getAttribute('data-exercise') || el.closest('.exercise-card')?.getAttribute('data-exercise'); if (ex === 'arabic') { initArabicLettersPage(); navigateToPage('arabicLettersPage'); } else if (ex === 'english') { initEnglishLettersPage(); navigateToPage('englishLettersPage'); } else if (ex === 'numbers') { initNumbersPage(); navigateToPage('numbersPage'); } else if (ex === 'colors') { initColorsPage(); navigateToPage('colorsPage'); } });
    });
}

function initArabicLettersPage() {
    const grid = document.getElementById('arabicLettersGrid');
    if (!grid) return;
    grid.innerHTML = '';
    arabicLetters.forEach(l => {
        const card = document.createElement('div');
        card.className = 'letter-card';
        card.innerHTML = `<div style="font-size:2.5rem;font-weight:bold;">${l.letter}</div><div class="letter-example">${l.example}</div>`;
        card.addEventListener('click', () => speakText(`${l.letter} ${l.example}`));
        grid.appendChild(card);
    });
}

function initEnglishLettersPage() {
    const grid = document.getElementById('englishLettersGrid');
    if (!grid) return;
    grid.innerHTML = '';
    englishLetters.forEach(l => {
        const card = document.createElement('div');
        card.className = 'english-letter-card';
        card.innerHTML = `<div style="font-size:2.5rem;font-weight:bold;">${l.letter}</div><div class="letter-example">${l.example}</div><button class="speaker-btn"><i class="fas fa-volume-up"></i></button>`;
        card.addEventListener('click', (e) => { if (!e.target.closest('.speaker-btn')) speakText(`${l.letter} for ${l.example}`); });
        card.querySelector('.speaker-btn').addEventListener('click', (e) => { e.stopPropagation(); speakText(`${l.letter} for ${l.example}`); });
        grid.appendChild(card);
    });
}

function initNumbersPage() {
    const grid = document.getElementById('numbersGrid');
    if (!grid) return;
    grid.innerHTML = '';
    numbersList.forEach(n => {
        const card = document.createElement('div');
        card.className = 'number-card';
        card.innerHTML = `<div class="number">${n.number}</div><div class="number-name">${n.name}</div>`;
        card.addEventListener('click', () => speakText(n.name));
        grid.appendChild(card);
    });
}

function initColorsPage() {
    const grid = document.getElementById('colorsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    colorsList.forEach(c => {
        const card = document.createElement('div');
        card.className = 'color-card';
        card.style.backgroundColor = c.color;
        card.style.color = c.name === 'أبيض' ? '#333' : 'white';
        card.innerHTML = `<div class="color-name">${c.name}</div>`;
        card.addEventListener('click', () => speakText(c.name));
        grid.appendChild(card);
    });
}

function initGamesPage() {
    const grid = document.getElementById('gamesGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const games = [
        { type: 'puzzle', icon: 'fas fa-puzzle-piece', title: 'لعبة تركيب الصور', desc: 'قم بتركيب قطع الصورة معاً', points: '+15 نقطة عند الإكمال', color: '#5DADE2' },
        { type: 'memory', icon: 'fas fa-memory', title: 'لعبة الذاكرة', desc: 'ابحث عن الصور المتشابهة', points: '+10 نقطة لكل زوج', color: '#48C9B0' },
        { type: 'shapes', icon: 'fas fa-shapes', title: 'لعبة الأشكال', desc: 'ضع كل شكل في مكانه الصحيح', points: '+5 نقطة لكل شكل', color: '#F4D03F' }
    ];
    games.forEach(g => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.setAttribute('data-game', g.type);
        card.innerHTML = `<div class="game-header" style="background-color: ${g.color};"><i class="${g.icon}"></i></div><div class="game-content"><h3 class="game-title">${g.title}</h3><p class="game-desc">${g.desc}</p><div class="game-points"><i class="fas fa-star"></i><span>${g.points}</span></div><button class="play-btn" data-game="${g.type}"><i class="fas fa-play"></i> العب الآن</button></div>`;
        grid.appendChild(card);
    });
    document.querySelectorAll('.game-card, .play-btn[data-game]').forEach(el => {
        el.addEventListener('click', (e) => { e.stopPropagation(); const game = el.getAttribute('data-game') || el.closest('.game-card')?.getAttribute('data-game'); if (game === 'puzzle') { navigateToPage('puzzleGamePage'); initPuzzleGame(); } else if (game === 'memory') { navigateToPage('memoryGamePage'); initMemoryGame(); } else if (game === 'shapes') { navigateToPage('shapesGamePage'); initShapesGame(); } });
    });
}

function initVisualLearningPage() {
    const grid = document.getElementById('visualLearningGrid');
    if (!grid) return;
    grid.innerHTML = '';
    visualImages.forEach(img => {
        const card = document.createElement('div');
        card.className = 'image-card';
        card.innerHTML = `<div class="image-content" style="background-color: ${img.color};"><i class="${img.icon}"></i></div><div class="image-label">${img.title}</div>`;
        card.addEventListener('click', () => showVisualGuide(img.id));
        grid.appendChild(card);
    });
}

function initImagesLibraryPage() {
    const grid = document.getElementById('imagesLibraryGrid');
    if (!grid) return;
    grid.innerHTML = '';
    needsImages.forEach(img => {
        const card = document.createElement('div');
        card.className = 'image-card';
        card.innerHTML = `<div class="image-content" style="background-color: ${img.color};"><i class="${img.icon}"></i></div><div class="image-label">${img.title}</div>`;
        card.addEventListener('click', () => speakText(img.title));
        grid.appendChild(card);
    });
}

function initPrayerPage() {
    const container = document.getElementById('prayerContent');
    if (!container) return;
    container.innerHTML = `<div class="prayer-icon"><i class="fas fa-hands-praying"></i></div><h3 class="prayer-title">خطوات الصلاة</h3><div class="prayer-steps">${prayerSteps.map((step, i) => `<div class="prayer-step"><div class="step-number">${i + 1}</div><div class="step-text">${step}</div></div>`).join('')}</div>`;
}

function initVoiceRecordingPage() {
    const container = document.getElementById('voiceWordsContainer');
    if (!container) return;
    container.innerHTML = voiceWordsList.map(word => `<div class="voice-word" data-word="${word}">${word}</div>`).join('');
    document.querySelectorAll('.voice-word').forEach(word => {
        word.addEventListener('click', function() { speakText(this.getAttribute('data-word')); this.style.backgroundColor = '#5DADE2'; this.style.color = 'white'; setTimeout(() => { this.style.backgroundColor = ''; this.style.color = ''; }, 500); });
    });
}

function initRewardsPage() {
    const grid = document.getElementById('rewardsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    rewardsList.forEach(reward => {
        const item = document.createElement('div');
        item.className = 'reward-item';
        item.setAttribute('data-reward', reward.points);
        item.innerHTML = `<div class="reward-icon"><i class="${reward.icon}"></i></div><div class="reward-name">${reward.name}</div><div class="reward-points">${reward.points} نقطة</div>`;
        item.addEventListener('click', () => { if (appState.userPoints >= reward.points) { speakText('مبروك! لقد حصلت على الجائزة!'); showNotification('مبروك! لقد حصلت على الجائزة!'); } else { const needed = reward.points - appState.userPoints; speakText(`تحتاج ${needed} نقطة للحصول على هذه الجائزة`); showNotification(`تحتاج ${needed} نقطة للحصول على هذه الجائزة`); } });
        grid.appendChild(item);
    });
}

function initParentDashboard() {
    const grid = document.getElementById('parentDashboardGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const parentCards = [
        { page: 'childProgressReport', icon: 'fas fa-chart-line', title: 'تقرير تقدم الطفل', desc: 'متابعة تطور مهارات الطفل وتقارير مفصلة عن أدائه' },
        { page: 'behaviorTracking', icon: 'fas fa-chart-bar', title: 'تتبع السلوك', desc: 'مراقبة وتحليل سلوك الطفل' },
        { page: 'activitySuggestions', icon: 'fas fa-tasks', title: 'تقديم الأنشطة', desc: 'اقتراح أنشطة تعليمية للطفل' }
    ];
    parentCards.forEach(card => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'parent-card';
        cardDiv.setAttribute('data-page', card.page);
        cardDiv.innerHTML = `<div><div class="parent-card-icon"><i class="${card.icon}"></i></div><h3 class="parent-card-title">${card.title}</h3><p class="parent-card-desc">${card.desc}</p></div>`;
        cardDiv.addEventListener('click', () => navigateToPage(`${card.page}Page`));
        grid.appendChild(cardDiv);
    });
}

function initSpecialistDashboard() {
    const grid = document.getElementById('specialistDashboardGrid');
    if (!grid) return;
    grid.innerHTML = '';
    const specialistCards = [
        { page: 'monthlyEvaluations', icon: 'fas fa-clipboard-check', title: 'التقييمات الشهرية', desc: 'تقييم مهارات الأطفال بشكل شهري', stats: [{ value: '٨', label: 'تقييم هذا الشهر' }, { value: '٨٥٪', label: 'معدل التقدم' }] },
        { page: 'treatmentPlans', icon: 'fas fa-file-medical', title: 'الخطط العلاجية', desc: 'إدارة وتعديل الخطط العلاجية', stats: [{ value: '١٢', label: 'خطة نشطة' }, { value: '٣', label: 'تحديثات جديدة' }] },
        { page: 'progressReports', icon: 'fas fa-chart-bar', title: 'تقارير التقدم', desc: 'تحليل إحصائي لتقدم الأطفال', stats: [{ value: '٨٥٪', label: 'مهارات لغوية' }, { value: '٩٢٪', label: 'مهارات اجتماعية' }] }
    ];
    specialistCards.forEach(card => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'specialist-card';
        cardDiv.setAttribute('data-page', card.page);
        cardDiv.innerHTML = `<div><div class="specialist-card-icon"><i class="${card.icon}"></i></div><h3 class="specialist-card-title">${card.title}</h3><p class="specialist-card-desc">${card.desc}</p><div class="specialist-stats">${card.stats.map(stat => `<div class="specialist-stat"><div class="specialist-stat-value">${stat.value}</div><div class="specialist-stat-label">${stat.label}</div></div>`).join('')}</div></div>`;
        cardDiv.addEventListener('click', () => navigateToPage(`${card.page}Page`));
        grid.appendChild(cardDiv);
    });
}

// ==================== الألعاب ====================

function initPuzzleGame() {
    const container = document.getElementById('puzzleContainer');
    if (!container) return;
    container.innerHTML = '';
    let pieces = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    pieces = shuffleArray(pieces);
    pieces.forEach((piece, index) => {
        const pieceDiv = document.createElement('div');
        pieceDiv.className = 'puzzle-piece';
        pieceDiv.textContent = piece !== 0 ? piece : '';
        pieceDiv.dataset.value = piece;
        pieceDiv.dataset.index = index;
        if (piece === 0) { pieceDiv.style.backgroundColor = 'transparent'; pieceDiv.style.border = '2px dashed var(--primary)'; }
        pieceDiv.addEventListener('click', () => {
            const piecesArr = Array.from(document.querySelectorAll('.puzzle-piece'));
            const emptyIndex = piecesArr.findIndex(p => p.dataset.value === '0');
            const pieceIndex = parseInt(pieceDiv.dataset.index);
            const adjacent = [emptyIndex - 1, emptyIndex + 1, emptyIndex - 3, emptyIndex + 3];
            if (adjacent.includes(pieceIndex)) {
                const tempValue = pieceDiv.dataset.value;
                const tempContent = pieceDiv.textContent;
                pieceDiv.dataset.value = '0';
                pieceDiv.textContent = '';
                pieceDiv.style.backgroundColor = 'transparent';
                pieceDiv.style.border = '2px dashed var(--primary)';
                const emptyPiece = piecesArr[emptyIndex];
                emptyPiece.dataset.value = tempValue;
                emptyPiece.textContent = tempContent;
                emptyPiece.style.backgroundColor = 'var(--light)';
                emptyPiece.style.border = '2px solid var(--primary)';
                pieceDiv.dataset.index = emptyIndex;
                emptyPiece.dataset.index = pieceIndex;
            }
        });
        container.appendChild(pieceDiv);
    });
    document.getElementById('shufflePuzzleBtn').onclick = () => { initPuzzleGame(); document.getElementById('puzzleMessage').textContent = ''; };
    document.getElementById('checkPuzzleBtn').onclick = () => {
        const piecesArr = Array.from(document.querySelectorAll('.puzzle-piece'));
        const values = piecesArr.map(p => parseInt(p.dataset.value));
        const correct = [1, 2, 3, 4, 5, 6, 7, 8, 0];
        const isCorrect = values.every((v, i) => v === correct[i]);
        const msg = document.getElementById('puzzleMessage');
        if (isCorrect) {
            msg.textContent = 'أحسنت! لقد رتبت الصورة بشكل صحيح!';
            msg.style.color = 'var(--success)';
            speakText('أحسنت! لقد رتبت الصورة بشكل صحيح');
            appState.userPoints += 15;
            document.getElementById('userPoints').textContent = appState.userPoints;
            updateProgress();
            showNotification('ممتاز! لقد حصلت على 15 نقطة لإكمال اللغز');
        } else {
            msg.textContent = 'حاول مرة أخرى! الصورة ليست مرتبة بشكل صحيح.';
            msg.style.color = 'var(--danger)';
            speakText('حاول مرة أخرى');
        }
    };
}

function initMemoryGame() {
    const container = document.getElementById('memoryContainer');
    if (!container) return;
    container.innerHTML = '';
    const symbols = ['🍎', '🍌', '🍒', '🍇', '🍉', '🍊'];
    let cards = [...symbols, ...symbols];
    cards = shuffleArray(cards);
    let flipped = [], matchedPairs = 0;
    cards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.symbol = symbol;
        card.addEventListener('click', function() {
            if (flipped.length < 2 && !this.classList.contains('flipped') && !this.classList.contains('matched')) {
                this.classList.add('flipped');
                this.textContent = symbol;
                flipped.push(this);
                if (flipped.length === 2) {
                    setTimeout(() => {
                        if (flipped[0].dataset.symbol === flipped[1].dataset.symbol) {
                            flipped.forEach(c => { c.classList.add('matched'); });
                            matchedPairs++;
                            document.getElementById('pairsLeft').textContent = symbols.length - matchedPairs;
                            if (matchedPairs === symbols.length) {
                                setTimeout(() => { speakText('مبروك! لقد أكملت لعبة الذاكرة'); showNotification('مبروك! لقد أكملت لعبة الذاكرة!'); appState.userPoints += 30; document.getElementById('userPoints').textContent = appState.userPoints; updateProgress(); }, 500);
                            } else { speakText('جيد'); appState.userPoints += 10; document.getElementById('userPoints').textContent = appState.userPoints; updateProgress(); }
                        } else { flipped.forEach(c => { c.classList.remove('flipped'); c.textContent = ''; }); }
                        flipped = [];
                    }, 1000);
                }
            }
        });
        container.appendChild(card);
    });
    document.getElementById('pairsLeft').textContent = symbols.length;
    document.getElementById('restartMemoryBtn').onclick = () => initMemoryGame();
}

function initShapesGame() {
    const container = document.getElementById('shapePieces');
    if (!container) return;
    container.innerHTML = '';
    const shapes = [
        { type: 'circle', name: 'دائرة', class: 'circle' },
        { type: 'triangle', name: 'مثلث', class: 'triangle' },
        { type: 'square', name: 'مربع', class: 'square' },
        { type: 'rectangle', name: 'مستطيل', class: 'rectangle' }
    ];
    let placedShapes = Object.values(appState.shapesPlaced).filter(v => v).length;
    document.getElementById('shapesLeft').textContent = shapes.length - placedShapes;
    shapes.forEach(shape => {
        if (appState.shapesPlaced[shape.type]) return;
        const piece = document.createElement('div');
        piece.className = `shape-piece ${shape.class}`;
        piece.dataset.shape = shape.type;
        piece.setAttribute('draggable', 'true');
        piece.textContent = shape.name;
        piece.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', shape.type));
        container.appendChild(piece);
    });
    document.querySelectorAll('.shape-slot').forEach(slot => {
        const shapeType = slot.dataset.shape;
        if (appState.shapesPlaced[shapeType]) {
            slot.innerHTML = '';
            const shape = shapes.find(s => s.type === shapeType);
            const placed = document.createElement('div');
            placed.className = `shape-piece ${shape.class}`;
            placed.style.cursor = 'default';
            placed.textContent = shape.name;
            slot.appendChild(placed);
            slot.style.border = '3px solid var(--success)';
            slot.style.backgroundColor = 'rgba(82, 190, 128, 0.2)';
        }
        slot.addEventListener('dragover', e => e.preventDefault());
        slot.addEventListener('drop', e => {
            e.preventDefault();
            const shapeType = e.dataTransfer.getData('text/plain');
            if (shapeType === slot.dataset.shape && !slot.querySelector('.shape-piece')) {
                const dragged = document.querySelector(`.shape-piece[data-shape="${shapeType}"]`);
                if (dragged) {
                    slot.innerHTML = '';
                    const newPiece = dragged.cloneNode(true);
                    newPiece.style.cursor = 'default';
                    slot.appendChild(newPiece);
                    slot.style.border = '3px solid var(--success)';
                    slot.style.backgroundColor = 'rgba(82, 190, 128, 0.2)';
                    dragged.style.display = 'none';
                    appState.shapesPlaced[shapeType] = true;
                    const shapesLeft = shapes.length - Object.values(appState.shapesPlaced).filter(v => v).length;
                    document.getElementById('shapesLeft').textContent = shapesLeft;
                    speakText(`جيد، وضعت ال${dragged.textContent}`);
                    if (shapesLeft === 0) {
                        document.getElementById('shapesMessage').textContent = 'أحسنت! لقد وضعت جميع الأشكال في أماكنها!';
                        document.getElementById('shapesMessage').style.color = 'var(--success)';
                        speakText('أحسنت! لقد وضعت جميع الأشكال في أماكنها');
                        showNotification('ممتاز! لقد أكملت لعبة الأشكال!');
                        appState.userPoints += 20;
                        document.getElementById('userPoints').textContent = appState.userPoints;
                        updateProgress();
                    } else {
                        appState.userPoints += 5;
                        document.getElementById('userPoints').textContent = appState.userPoints;
                        updateProgress();
                    }
                }
            } else { speakText('هذا ليس مكانه الصحيح'); }
        });
    });
    document.getElementById('resetShapesBtn').onclick = () => { appState.shapesPlaced = {}; initShapesGame(); document.getElementById('shapesMessage').textContent = ''; };
    document.getElementById('replayShapesGameBtn').onclick = () => { appState.shapesPlaced = {}; initShapesGame(); showNotification('تم إعادة تشغيل لعبة الأشكال'); };
}

// ==================== واجهة ولي الأمر ====================

function renderChildProgressReport() {
    const container = document.getElementById('progressReportContent');
    if (!container) return;
    container.innerHTML = `<div class="parent-report"><h3 style="margin-bottom:20px;">مهارات الطفل خلال الأسبوع</h3><div class="progress-chart"><div class="chart-bar"><div class="chart-bar-fill" style="height:85%;background-color:#5DADE2;"></div><div class="chart-label">لغوية</div></div><div class="chart-bar"><div class="chart-bar-fill" style="height:72%;background-color:#48C9B0;"></div><div class="chart-label">اجتماعية</div></div><div class="chart-bar"><div class="chart-bar-fill" style="height:91%;background-color:#F4D03F;"></div><div class="chart-label">حركية</div></div><div class="chart-bar"><div class="chart-bar-fill" style="height:68%;background-color:#BB8FCE;"></div><div class="chart-label">إدراكية</div></div></div><div style="margin-top:30px;"><h4 style="margin-bottom:15px;">ملاحظات الأسبوع:</h4><div style="background-color:var(--light);padding:15px;border-radius:10px;"><ul><li>تحسن ملحوظ في نطق الحروف الجديدة</li><li>زيادة في التفاعل مع القصص التفاعلية</li><li>تحسن في انتظار الدور أثناء اللعب</li><li>يحتاج مزيد من التدريب على الأشكال الهندسية</li></ul></div></div></div><div class="parent-report"><h3 style="margin-bottom:20px;">التوصيات</h3><div class="content-grid"><div class="exercise-card"><div class="exercise-icon"><i class="fas fa-book"></i></div><h3>المزيد من القصص</h3><p>اقرأ مع الطفل قصة جديدة كل يوم</p></div><div class="exercise-card"><div class="exercise-icon"><i class="fas fa-gamepad"></i></div><h3>ألعاب الذاكرة</h3><p>شجع الطفل على لعب ألعاب الذاكرة يومياً</p></div><div class="exercise-card"><div class="exercise-icon"><i class="fas fa-puzzle-piece"></i></div><h3>ألغاز الأشكال</h3><p>تدرب على الأشكال الهندسية مرتين أسبوعياً</p></div></div></div>`;
}

function renderBehaviorTracking() {
    const container = document.getElementById('behaviorTrackingContent');
    if (!container) return;
    container.innerHTML = `<div class="parent-report"><h3 style="margin-bottom:20px;">تقييم السلوك اليومي</h3><div class="behavior-day"><div class="day-name">الأحد</div><div class="day-rating"><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot"></div><div class="rating-dot"></div></div><div>تفاعل جيد مع الأنشطة</div></div><div class="behavior-day"><div class="day-name">الاثنين</div><div class="day-rating"><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot"></div></div><div>أكمل جميع المهام اليومية</div></div><div class="behavior-day"><div class="day-name">الثلاثاء</div><div class="day-rating"><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot"></div><div class="rating-dot"></div><div class="rating-dot"></div></div><div>صعوبة في الانتظار</div></div><div class="behavior-day"><div class="day-name">الأربعاء</div><div class="day-rating"><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot active"></div></div><div>يوم ممتاز - تفاعل رائع</div></div><div class="behavior-day"><div class="day-name">الخميس</div><div class="day-rating"><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot active"></div><div class="rating-dot"></div><div class="rating-dot"></div></div><div>نوم غير منتظم</div></div></div><div class="parent-report"><h3 style="margin-bottom:20px;">أنماط السلوك الملاحظة</h3><div style="background-color:var(--light);padding:20px;border-radius:10px;"><div><strong>سلوكيات إيجابية:</strong><ul><li>زيادة التواصل البصري</li><li>استخدام أكثر للكلمات الجديدة</li><li>تحسن في المشاركة مع الآخرين</li></ul></div><div><strong>سلوكيات تحتاج تحسين:</strong><ul><li>صعوبة في الانتظار للدور</li><li>ردود فعل مفرطة للأصوات العالية</li><li>مقاومة التغيير في الروتين</li></ul></div></div></div>`;
}

function renderActivitySuggestions() {
    const container = document.getElementById('activitySuggestionsContent');
    if (!container) return;
    container.innerHTML = `<div class="parent-report"><h3 style="margin-bottom:20px;">الأنشطة المقترحة للطفل</h3><div class="activity-item"><div class="activity-info"><h4>لعبة تركيب الأشكال</h4><p>تعزيز المهارات الحركية الدقيقة والتمييز البصري</p></div><div class="activity-status status-done">مكتمل</div></div><div class="activity-item"><div class="activity-info"><h4>قراءة قصة تفاعلية</h4><p>تحسين المهارات اللغوية والاستماع</p></div><div class="activity-status status-pending">مقترح</div></div><div class="activity-item"><div class="activity-info"><h4>تمرين نطق الحروف</h4><p>تحسين النطق والتمييز السمعي</p></div><div class="activity-status status-pending">مقترح</div></div><div class="activity-item"><div class="activity-info"><h4>لعبة الذاكرة البصرية</h4><p>تنمية الذاكرة والتركيز</p></div><div class="activity-status status-done">مكتمل</div></div><div class="activity-item"><div class="activity-info"><h4>تمرين التعرف على المشاعر</h4><p>تحسين الذكاء العاطفي والتعبير</p></div><div class="activity-status status-pending">مقترح</div></div></div><div class="parent-report"><h3 style="margin-bottom:20px;">اقتراح نشاط جديد</h3><div class="specialist-form"><div class="form-group"><label class="form-label">اسم النشاط</label><input type="text" class="form-input" id="activityName" placeholder="أدخل اسم النشاط"></div><div class="form-group"><label class="form-label">وصف النشاط</label><textarea class="form-input" id="activityDesc" placeholder="وصف النشاط" rows="3"></textarea></div><div class="form-group"><label class="form-label">المهارة المستهدفة</label><select class="form-input" id="activitySkill"><option value="">اختر المهارة</option><option value="language">لغوية</option><option value="social">اجتماعية</option><option value="motor">حركية</option><option value="cognitive">إدراكية</option></select></div><button class="exercise-btn" id="addActivityBtn" style="margin-top:15px;width:100%;"><i class="fas fa-plus"></i> إضافة نشاط مقترح</button></div></div>`;
    document.getElementById('addActivityBtn').onclick = () => {
        const name = document.getElementById('activityName').value;
        const desc = document.getElementById('activityDesc').value;
        if (!name || !desc) { showNotification('الرجاء ملء جميع الحقول'); return; }
        const activitiesList = document.querySelector('#activitySuggestionsContent .parent-report');
        const newActivity = document.createElement('div');
        newActivity.className = 'activity-item';
        newActivity.innerHTML = `<div class="activity-info"><h4>${name}</h4><p>${desc}</p></div><div class="activity-status status-pending">مقترح</div>`;
        activitiesList.insertBefore(newActivity, activitiesList.children[1]);
        document.getElementById('activityName').value = '';
        document.getElementById('activityDesc').value = '';
        showNotification('تم إضافة النشاط المقترح بنجاح!');
    };
}

// ==================== واجهة الأخصائي ====================

let editingEvaluationId = null;

function renderEvaluationsTable() {
    const container = document.getElementById('monthlyEvaluationsContent');
    if (!container) return;
    container.innerHTML = `<div class="specialist-stats" style="margin-bottom:20px;"><div class="specialist-stat"><div class="specialist-stat-value">٨</div><div class="specialist-stat-label">تقييم هذا الشهر</div></div><div class="specialist-stat"><div class="specialist-stat-value">٨٥٪</div><div class="specialist-stat-label">متوسط التقدم</div></div><div class="specialist-stat"><div class="specialist-stat-value">٣</div><div class="specialist-stat-label">جدد هذا الأسبوع</div></div></div><div class="specialist-form"><h3 style="margin-bottom:15px;" id="evalFormTitle">إضافة تقييم جديد</h3><div class="form-row"><div class="form-group"><label class="form-label">رمز الطفل</label><select class="form-input" id="evalChildCode"><option value="">اختر رمز الطفل</option><option value="ط-١">ط-١ - عمر ٦ سنوات</option><option value="ط-٢">ط-٢ - عمر ٧ سنوات</option><option value="ط-٣">ط-٣ - عمر ٥ سنوات</option><option value="ط-٤">ط-٤ - عمر ٨ سنوات</option></select></div><div class="form-group"><label class="form-label">الشهر</label><select class="form-input" id="evalMonth"><option value="يناير 2026">يناير 2026</option><option value="فبراير 2026">فبراير 2026</option><option value="مارس 2026">مارس 2026</option><option value="أبريل 2026">أبريل 2026</option><option value="مايو 2026">مايو 2026</option><option value="يونيو 2026">يونيو 2026</option></select></div></div><div class="form-row"><div class="form-group"><label class="form-label">المهارات (%)</label><input type="range" class="form-input" id="evalSkills" min="0" max="100" value="70"><span id="skillsValue">70%</span></div><div class="form-group"><label class="form-label">التواصل (%)</label><input type="range" class="form-input" id="evalCommunication" min="0" max="100" value="65"><span id="communicationValue">65%</span></div></div><div class="form-row"><div class="form-group"><label class="form-label">الاجتماعي (%)</label><input type="range" class="form-input" id="evalSocial" min="0" max="100" value="75"><span id="socialValue">75%</span></div><div class="form-group"><label class="form-label">الحسي (%)</label><input type="range" class="form-input" id="evalSensory" min="0" max="100" value="80"><span id="sensoryValue">80%</span></div></div><div class="form-group"><label class="form-label">الملاحظات</label><textarea class="form-input" id="evalNotes" rows="3" placeholder="أدخل ملاحظات التقييم"></textarea></div><button class="exercise-btn" id="saveEvaluationBtn" style="margin-top:15px;width:100%;"><i class="fas fa-save"></i> حفظ التقييم</button></div><div class="specialist-form"><h3 style="margin-bottom:15px;">التقييمات السابقة</h3><div style="overflow-x:auto;"><table class="specialist-table"><thead><tr><th>رمز الطفل</th><th>الشهر</th><th>المهارات</th><th>التواصل</th><th>اجتماعي</th><th>الحسي</th><th>الملاحظات</th><th>التعديل</th></tr></thead><tbody id="evaluationsTableBody"></tbody></table></div></div>`;
    const tableBody = document.getElementById('evaluationsTableBody');
    appState.evaluations.forEach(eval => {
        const row = document.createElement('tr');
        row.innerHTML = `<td>${eval.childCode}</td><td>${eval.month}</td><td>${eval.skills}%</td><td>${eval.communication}%</td><td>${eval.social}%</td><td>${eval.sensory}%</td><td style="max-width:200px;">${eval.notes}</td><td><button class="letter-sound-btn edit-eval-btn" data-id="${eval.id}"><i class="fas fa-edit"></i> تعديل</button></td>`;
        tableBody.appendChild(row);
    });
    const skillsSlider = document.getElementById('evalSkills');
    const commSlider = document.getElementById('evalCommunication');
    const socialSlider = document.getElementById('evalSocial');
    const sensorySlider = document.getElementById('evalSensory');
    if (skillsSlider) skillsSlider.oninput = () => document.getElementById('skillsValue').textContent = skillsSlider.value + '%';
    if (commSlider) commSlider.oninput = () => document.getElementById('communicationValue').textContent = commSlider.value + '%';
    if (socialSlider) socialSlider.oninput = () => document.getElementById('socialValue').textContent = socialSlider.value + '%';
    if (sensorySlider) sensorySlider.oninput = () => document.getElementById('sensoryValue').textContent = sensorySlider.value + '%';
    document.querySelectorAll('.edit-eval-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const evalData = appState.evaluations.find(e => e.id === id);
            if (evalData) {
                editingEvaluationId = id;
                document.getElementById('evalFormTitle').textContent = 'تعديل التقييم';
                document.getElementById('evalChildCode').value = evalData.childCode;
                document.getElementById('evalMonth').value = evalData.month;
                skillsSlider.value = evalData.skills;
                commSlider.value = evalData.communication;
                socialSlider.value = evalData.social;
                sensorySlider.value = evalData.sensory;
                document.getElementById('evalNotes').value = evalData.notes;
                document.getElementById('skillsValue').textContent = evalData.skills + '%';
                document.getElementById('communicationValue').textContent = evalData.communication + '%';
                document.getElementById('socialValue').textContent = evalData.social + '%';
                document.getElementById('sensoryValue').textContent = evalData.sensory + '%';
                document.getElementById('saveEvaluationBtn').innerHTML = '<i class="fas fa-save"></i> حفظ التعديلات';
                showNotification('تم تحميل بيانات التقييم للتعديل');
            }
        });
    });
    document.getElementById('saveEvaluationBtn').onclick = () => {
        const childCode = document.getElementById('evalChildCode').value;
        const month = document.getElementById('evalMonth').value;
        if (!childCode || !month) { showNotification('الرجاء اختيار رمز الطفل والشهر'); return; }
        if (editingEvaluationId) {
            const index = appState.evaluations.findIndex(e => e.id === editingEvaluationId);
            if (index !== -1) {
                appState.evaluations[index] = { ...appState.evaluations[index], childCode, month, skills: parseInt(skillsSlider.value), communication: parseInt(commSlider.value), social: parseInt(socialSlider.value), sensory: parseInt(sensorySlider.value), notes: document.getElementById('evalNotes').value };
                showNotification('تم تعديل التقييم بنجاح!');
                editingEvaluationId = null;
                document.getElementById('evalFormTitle').textContent = 'إضافة تقييم جديد';
                document.getElementById('saveEvaluationBtn').innerHTML = '<i class="fas fa-save"></i> حفظ التقييم';
            }
        } else {
            const newId = appState.evaluations.length + 1;
            appState.evaluations.push({ id: newId, childCode, month, skills: parseInt(skillsSlider.value), communication: parseInt(commSlider.value), social: parseInt(socialSlider.value), sensory: parseInt(sensorySlider.value), notes: document.getElementById('evalNotes').value });
            showNotification('تم حفظ التقييم الجديد بنجاح!');
        }
        document.getElementById('evalChildCode').value = '';
        document.getElementById('evalMonth').value = 'يناير 2026';
        skillsSlider.value = 70;
        commSlider.value = 65;
        socialSlider.value = 75;
        sensorySlider.value = 80;
        document.getElementById('evalNotes').value = '';
        document.getElementById('skillsValue').textContent = '70%';
        document.getElementById('communicationValue').textContent = '65%';
        document.getElementById('socialValue').textContent = '75%';
        document.getElementById('sensoryValue').textContent = '80%';
        renderEvaluationsTable();
    };
}

function renderTreatmentPlans() {
    const container = document.getElementById('treatmentPlansContent');
    if (!container) return;
    container.innerHTML = `<div class="specialist-form"><h3 style="margin-bottom:15px;" id="planFormTitle">إضافة خطة علاجية جديدة</h3><div class="form-row"><div class="form-group"><label class="form-label">رمز الطفل</label><select class="form-input" id="planChildCode"><option value="">اختر رمز الطفل</option><option value="ط-١">ط-١</option><option value="ط-٢">ط-٢</option><option value="ط-٣">ط-٣</option><option value="ط-٤">ط-٤</option></select></div><div class="form-group"><label class="form-label">نوع الخطة</label><select class="form-input" id="planType"><option value="">اختر نوع الخطة</option><option value="لغوية">تطوير المهارات اللغوية</option><option value="اجتماعية">تحسين التواصل الاجتماعي</option><option value="حركية">تطوير المهارات الحركية</option><option value="إدراكية">تنمية المهارات الإدراكية</option></select></div></div><div class="form-row"><div class="form-group"><label class="form-label">تاريخ البدء</label><input type="date" class="form-input" id="planStartDate"></div><div class="form-group"><label class="form-label">تاريخ الانتهاء</label><input type="date" class="form-input" id="planEndDate"></div></div><div class="form-group"><label class="form-label">أهداف الخطة</label><textarea class="form-input" id="planGoals" rows="3" placeholder="أدخل أهداف الخطة العلاجية"></textarea></div><div class="form-group"><label class="form-label">الأنشطة المقترحة</label><textarea class="form-input" id="planActivities" rows="3" placeholder="أدخل الأنشطة المقترحة"></textarea></div><button class="exercise-btn" id="savePlanBtn" style="margin-top:15px;width:100%;"><i class="fas fa-save"></i> حفظ الخطة العلاجية</button></div><div class="specialist-form"><h3 style="margin-bottom:15px;">الخطط العلاجية النشطة</h3><div class="content-grid" id="plansGrid"></div></div>`;
    const plansGrid = document.getElementById('plansGrid');
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    appState.treatmentPlans.forEach(plan => {
        const start = new Date(plan.startDate);
        const end = new Date(plan.endDate);
        const bgColor = plan.status === 'نشط' ? '#48C9B0' : plan.status === 'مكتمل' ? '#F5B041' : '#5DADE2';
        const statusColor = plan.status === 'نشط' ? '#52BE80' : plan.status === 'مكتمل' ? '#F4D03F' : '#EC7063';
        const card = document.createElement('div');
        card.className = 'story-card';
        card.innerHTML = `<div class="story-image" style="background-color: ${bgColor};"><div class="story-image-overlay"><i class="fas fa-file-medical"></i></div></div><div class="story-content"><h3 class="story-title">${plan.childCode} - خطة ${plan.planType}</h3><p class="story-desc">${plan.goals.split('\n')[0]}</p><div style="display:flex;justify-content:space-between;margin-bottom:15px;"><span class="routine-time">${months[start.getMonth()]} ${start.getFullYear()} إلى ${months[end.getMonth()]} ${end.getFullYear()}</span><span style="background-color:${statusColor};color:white;padding:3px 10px;border-radius:20px;font-size:0.8rem;">${plan.status}</span></div><div style="display:flex;gap:10px;"><button class="read-btn view-plan-btn" data-id="${plan.id}"><i class="fas fa-eye"></i> عرض</button><button class="read-btn edit-plan-main-btn" data-id="${plan.id}" style="background-color:var(--warning);"><i class="fas fa-edit"></i> تعديل</button></div></div>`;
        plansGrid.appendChild(card);
    });
    document.querySelectorAll('.view-plan-btn').forEach(btn => {
        btn.addEventListener('click', () => { const plan = appState.treatmentPlans.find(p => p.id === parseInt(btn.dataset.id)); if (plan) showPlanDetails(plan); });
    });
    document.querySelectorAll('.edit-plan-main-btn').forEach(btn => {
        btn.addEventListener('click', () => { const planId = parseInt(btn.dataset.id); const plan = appState.treatmentPlans.find(p => p.id === planId); if (plan) { editingPlanId = planId; document.getElementById('planFormTitle').textContent = 'تعديل الخطة العلاجية'; document.getElementById('planChildCode').value = plan.childCode; document.getElementById('planType').value = plan.planType; document.getElementById('planStartDate').value = plan.startDate; document.getElementById('planEndDate').value = plan.endDate; document.getElementById('planGoals').value = plan.goals; document.getElementById('planActivities').value = plan.activities; document.getElementById('savePlanBtn').innerHTML = '<i class="fas fa-save"></i> حفظ التعديلات'; showNotification('تم تحميل بيانات الخطة للتعديل'); container.scrollIntoView({ behavior: 'smooth' }); } });
    });
    document.getElementById('savePlanBtn').onclick = () => {
        const childCode = document.getElementById('planChildCode').value;
        const planType = document.getElementById('planType').value;
        const startDate = document.getElementById('planStartDate').value;
        const endDate = document.getElementById('planEndDate').value;
        const goals = document.getElementById('planGoals').value;
        const activities = document.getElementById('planActivities').value;
        if (!childCode || !planType || !startDate || !endDate || !goals) { showNotification('الرجاء ملء جميع الحقول الإلزامية'); return; }
        if (editingPlanId) {
            const index = appState.treatmentPlans.findIndex(p => p.id === editingPlanId);
            if (index !== -1) { appState.treatmentPlans[index] = { ...appState.treatmentPlans[index], childCode, planType, startDate, endDate, goals, activities }; showNotification('تم تعديل الخطة العلاجية بنجاح!'); editingPlanId = null; document.getElementById('planFormTitle').textContent = 'إضافة خطة علاجية جديدة'; document.getElementById('savePlanBtn').innerHTML = '<i class="fas fa-save"></i> حفظ الخطة العلاجية'; }
        } else { const newId = appState.treatmentPlans.length + 1; appState.treatmentPlans.push({ id: newId, childCode, planType, startDate, endDate, status: 'نشط', goals, activities }); showNotification('تم حفظ الخطة العلاجية بنجاح!'); }
        document.getElementById('planChildCode').value = '';
        document.getElementById('planType').value = '';
        document.getElementById('planStartDate').value = '';
        document.getElementById('planEndDate').value = '';
        document.getElementById('planGoals').value = '';
        document.getElementById('planActivities').value = '';
        renderTreatmentPlans();
    };
}

let editingPlanId = null;

function showPlanDetails(plan) {
    const start = new Date(plan.startDate);
    const end = new Date(plan.endDate);
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    document.getElementById('planDetailsTitle').textContent = `تفاصيل الخطة العلاجية - ${plan.childCode}`;
    document.getElementById('planDetailsChild').textContent = plan.childCode;
    document.getElementById('planDetailsType').textContent = `خطة ${plan.planType}`;
    document.getElementById('planDetailsDuration').textContent = `${months[start.getMonth()]} ${start.getFullYear()} - ${months[end.getMonth()]} ${end.getFullYear()}`;
    document.getElementById('planDetailsStatus').textContent = plan.status;
    document.getElementById('planDetailsGoals').innerHTML = plan.goals.split('\n').map(g => `- ${g}`).join('<br>');
    document.getElementById('planDetailsActivities').innerHTML = plan.activities.split('\n').map(a => `- ${a}`).join('<br>');
    document.getElementById('editPlanModalBtn').dataset.planId = plan.id;
    document.getElementById('planDetailsModal').classList.remove('hidden');
}

function renderProgressReports() {
    const container = document.getElementById('progressReportsContent');
    if (!container) return;
    container.innerHTML = `<div class="specialist-stats" style="margin-bottom:20px;"><div class="specialist-stat"><div class="specialist-stat-value">٦</div><div class="specialist-stat-label">عدد الأطفال</div></div><div class="specialist-stat"><div class="specialist-stat-value">٨٥٪</div><div class="specialist-stat-label">متوسط التقدم</div></div><div class="specialist-stat"><div class="specialist-stat-value">٩٢٪</div><div class="specialist-stat-label">أعلى تقدم</div></div><div class="specialist-stat"><div class="specialist-stat-value">٦٥٪</div><div class="specialist-stat-label">أقل تقدم</div></div></div><div class="specialist-form"><h3 style="margin-bottom:15px;">تقدم الأطفال</h3><div style="overflow-x:auto;"><table class="specialist-table"><thead><tr><th>رمز الطفل</th><th>العمر</th><th>نسبة التقدم</th><th>آخر تقييم</th><th>الحالة</th><th>التقرير</th></tr></thead><tbody id="reportsTableBody"></tbody></table></div></div><div class="specialist-form"><h3 style="margin-bottom:15px;">إحصائيات التقدم</h3><div class="dashboard-grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));"><div class="specialist-stat"><div class="specialist-stat-value">٨٥٪</div><div class="specialist-stat-label">مهارات لغوية</div></div><div class="specialist-stat"><div class="specialist-stat-value">٩٢٪</div><div class="specialist-stat-label">مهارات اجتماعية</div></div><div class="specialist-stat"><div class="specialist-stat-value">٧٨٪</div><div class="specialist-stat-label">مهارات حركية</div></div><div class="specialist-stat"><div class="specialist-stat-value">٨١٪</div><div class="specialist-stat-label">مهارات إدراكية</div></div></div></div>`;
    const tableBody = document.getElementById('reportsTableBody');
    Object.entries(appState.childReports).forEach(([code, report]) => {
        const statusColor = report.status === 'ممتاز' ? '#52BE80' : report.status === 'جيد' ? '#F4D03F' : '#EC7063';
        const row = document.createElement('tr');
        row.innerHTML = `<td>${code}</td><td>${report.age}</td><td><div class="progress-bar" style="height:8px;margin:5px 0;"><div class="progress-fill" style="width:${report.progress}%;"></div></div>${report.progress}%</td><td>${report.lastEvaluation}</td><td><span style="background-color:${statusColor};color:white;padding:3px 10px;border-radius:20px;font-size:0.8rem;">${report.status}</span></td><td><button class="letter-sound-btn show-report-modal-btn" data-child="${code}"><i class="fas fa-file-alt"></i> عرض التقرير</button></td>`;
        tableBody.appendChild(row);
    });
    document.querySelectorAll('.show-report-modal-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const code = btn.dataset.child;
            const report = appState.childReports[code];
            if (report) {
                document.getElementById('reportTitle').textContent = `تقرير تقدم الطالب - ${code} - ${report.name}`;
                document.getElementById('reportContent').innerHTML = `<div style="margin-bottom:20px;"><p><strong>اسم الطالب:</strong> ${report.name}</p><p><strong>العمر:</strong> ${report.age}</p><p><strong>آخر تقييم:</strong> ${report.lastEvaluation}</p><p><strong>الحالة:</strong> <span style="background-color:${report.status === 'ممتاز' ? '#52BE80' : report.status === 'جيد' ? '#F4D03F' : '#EC7063'};color:white;padding:3px 10px;border-radius:20px;font-size:0.8rem;">${report.status}</span></p></div><div style="margin-bottom:20px;"><h4>نسبة التقدم</h4><div class="progress-bar" style="height:15px;margin:10px 0;"><div class="progress-fill" style="width:${report.progress}%;"></div></div><div style="text-align:center;font-weight:bold;font-size:1.2rem;">${report.progress}%</div></div><div style="margin-bottom:20px;"><h4>المهارات</h4><div style="background-color:var(--light);padding:15px;border-radius:10px;">${report.skills}</div></div><div style="margin-bottom:20px;"><h4>التوصيات</h4><div style="background-color:var(--light);padding:15px;border-radius:10px;">${report.recommendations}</div></div>`;
                document.getElementById('reportModal').classList.remove('hidden');
            }
        });
    });
}

// ==================== الأحداث الرئيسية ====================

document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('startScreen');
    const mainApp = document.getElementById('mainApp');
    const loginForm = document.getElementById('loginForm');
    const userTypeBtns = document.querySelectorAll('.user-type-btn');
    const logoutBtn = document.getElementById('logoutBtn');
    const backBtns = document.querySelectorAll('.back-btn');
    const routineToggleBtns = document.querySelectorAll('.routine-toggle');
    const readStoryBtn = document.getElementById('readStoryBtn');
    const readFullStoryBtn = document.getElementById('readFullStoryBtn');
    const recordBtn = document.getElementById('recordBtn');
    
    initStoriesPage();
    initExercisesPage();
    initGamesPage();
    initVisualLearningPage();
    initImagesLibraryPage();
    initPrayerPage();
    initVoiceRecordingPage();
    initRewardsPage();
    initParentDashboard();
    initSpecialistDashboard();
    renderChildProgressReport();
    renderBehaviorTracking();
    renderActivitySuggestions();
    renderEvaluationsTable();
    renderTreatmentPlans();
    renderProgressReports();
    
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const activeUserBtn = document.querySelector('.user-type-btn.active');
        const userType = activeUserBtn.getAttribute('data-user');
        const userName = document.getElementById('nameInput').value;
        const email = document.getElementById('emailInput').value;
        if (!userName || !email.includes('@')) { alert('الرجاء إدخال اسم المستخدم وبريد إلكتروني صحيح'); return; }
        appState.userType = userType;
        appState.currentUser = email;
        appState.currentUserName = userName;
        if (userType === 'specialist') appState.specialistName = userName;
        updateUserInterface();
        startScreen.classList.add('hidden');
        mainApp.classList.remove('hidden');
        showNotification('تم تسجيل الدخول بنجاح! مرحباً بك في تطبيق خطوة');
    });
    
    logoutBtn.addEventListener('click', () => {
        mainApp.classList.add('hidden');
        startScreen.classList.remove('hidden');
        loginForm.reset();
        showNotification('تم تسجيل الخروج بنجاح. نراك قريباً!');
    });
    
    userTypeBtns.forEach(btn => {
        btn.addEventListener('click', function() { userTypeBtns.forEach(b => b.classList.remove('active')); this.classList.add('active'); });
    });
    
    backBtns.forEach(btn => {
        btn.addEventListener('click', function() { navigateToPage(this.getAttribute('data-back')); if (this.getAttribute('data-back') === 'childDashboard') updateRoutineChoices(); });
    });
    
    routineToggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const task = this.getAttribute('data-task');
            const taskName = this.closest('.routine-item').querySelector('.routine-title').textContent;
            const isActive = this.classList.contains('active');
            if (!isActive) {
                this.classList.add('active');
                appState.routineChoices[task] = true;
                appState.userPoints += 5;
                speakText(`ممتاز! أكملت ${taskName}`);
                showNotification('ممتاز! لقد حصلت على 5 نقاط لإكمال المهمة');
            } else {
                this.classList.remove('active');
                appState.routineChoices[task] = false;
                speakText(`لا بأس، يمكنك المحاولة لاحقاً`);
            }
            document.getElementById('userPoints').textContent = appState.userPoints;
            updateProgress();
        });
    });
    
    if (readStoryBtn) {
        readStoryBtn.addEventListener('click', () => {
            const storyContent = document.getElementById('storyContent').textContent;
            const paragraphs = storyContent.split('。').filter(p => p.trim());
            document.getElementById('storyContent').style.display = 'none';
            const container = document.getElementById('storyParagraphs');
            container.innerHTML = '';
            container.style.display = 'block';
            paragraphs.forEach((para) => {
                const p = document.createElement('div');
                p.className = 'story-paragraph';
                p.textContent = para;
                p.addEventListener('click', () => { document.querySelectorAll('.story-paragraph').forEach(pp => pp.classList.remove('reading')); p.classList.add('reading'); speakText(p.textContent); });
                container.appendChild(p);
            });
        });
    }
    
    if (readFullStoryBtn) {
        readFullStoryBtn.addEventListener('click', () => {
            const storyContent = document.getElementById('storyContent').textContent;
            document.getElementById('storyContent').style.display = 'block';
            document.getElementById('storyParagraphs').style.display = 'none';
            speakText(storyContent);
        });
    }
    
    let isRecording = false;
    if (recordBtn) {
        recordBtn.addEventListener('click', () => {
            const status = document.getElementById('recordingStatus');
            if (!isRecording) {
                isRecording = true;
                recordBtn.classList.add('recording');
                status.textContent = 'جاري التسجيل... انقر للتوقف';
                status.style.color = '#F4D03F';
            } else {
                isRecording = false;
                recordBtn.classList.remove('recording');
                status.textContent = 'تم حفظ التسجيل بنجاح!';
                status.style.color = '#52BE80';
                appState.userPoints += 10;
                document.getElementById('userPoints').textContent = appState.userPoints;
                updateProgress();
                showNotification('أحسنت! لقد حصلت على 10 نقاط للتسجيل الصوتي');
            }
        });
    }
    
    document.querySelectorAll('.dashboard-card').forEach(card => {
        card.addEventListener('click', () => {
            const page = card.getAttribute('data-page');
            if (page === 'stories') navigateToPage('storiesPage');
            else if (page === 'exercises') navigateToPage('exercisesPage');
            else if (page === 'games') navigateToPage('gamesPage');
            else if (page === 'visualLearning') navigateToPage('visualLearningPage');
            else if (page === 'prayer') navigateToPage('prayerPage');
            else if (page === 'imagesLibrary') navigateToPage('imagesLibraryPage');
            else if (page === 'voiceRecording') navigateToPage('voiceRecordingPage');
            else if (page === 'rewards') { navigateToPage('rewardsPage'); updateProgress(); }
        });
    });
    
    document.getElementById('closeReportBtn').addEventListener('click', () => { document.getElementById('reportModal').classList.add('hidden'); });
    document.getElementById('closePlanDetailsBtn').addEventListener('click', () => { document.getElementById('planDetailsModal').classList.add('hidden'); });
    document.getElementById('editPlanModalBtn').addEventListener('click', () => {
        const planId = parseInt(document.getElementById('editPlanModalBtn').dataset.planId);
        const plan = appState.treatmentPlans.find(p => p.id === planId);
        if (plan) {
            editingPlanId = planId;
            document.getElementById('planFormTitle').textContent = 'تعديل الخطة العلاجية';
            document.getElementById('planChildCode').value = plan.childCode;
            document.getElementById('planType').value = plan.planType;
            document.getElementById('planStartDate').value = plan.startDate;
            document.getElementById('planEndDate').value = plan.endDate;
            document.getElementById('planGoals').value = plan.goals;
            document.getElementById('planActivities').value = plan.activities;
            document.getElementById('savePlanBtn').innerHTML = '<i class="fas fa-save"></i> حفظ التعديلات';
            document.getElementById('planDetailsModal').classList.add('hidden');
            showNotification('تم تحميل بيانات الخطة للتعديل');
            document.getElementById('treatmentPlansContent').scrollIntoView({ behavior: 'smooth' });
        }
    });
    document.getElementById('cancelEditPlanBtn').addEventListener('click', () => { document.getElementById('editPlanModal').classList.add('hidden'); });
    document.getElementById('saveEditPlanBtn').addEventListener('click', () => {
        const planId = editingPlanId;
        const index = appState.treatmentPlans.findIndex(p => p.id === planId);
        if (index !== -1) {
            appState.treatmentPlans[index] = { ...appState.treatmentPlans[index], planType: document.getElementById('editPlanType').value, startDate: document.getElementById('editPlanStartDate').value, endDate: document.getElementById('editPlanEndDate').value, status: document.getElementById('editPlanStatus').value, goals: document.getElementById('editPlanGoals').value, activities: document.getElementById('editPlanActivities').value };
            showNotification('تم حفظ تعديلات الخطة بنجاح!');
            document.getElementById('editPlanModal').classList.add('hidden');
            renderTreatmentPlans();
        }
    });
    
    const reportModal = document.getElementById('reportModal');
    const planDetailsModal = document.getElementById('planDetailsModal');
    const editPlanModal = document.getElementById('editPlanModal');
    reportModal.addEventListener('click', (e) => { if (e.target === reportModal) reportModal.classList.add('hidden'); });
    planDetailsModal.addEventListener('click', (e) => { if (e.target === planDetailsModal) planDetailsModal.classList.add('hidden'); });
    editPlanModal.addEventListener('click', (e) => { if (e.target === editPlanModal) editPlanModal.classList.add('hidden'); });
});