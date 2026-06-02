/* ==========================================================================
   🏔️ 山域慢行 (Alpine Escapes) - 全局交互與邏輯處理 JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. 數據結構定義 (Itinerary, Weather, Packing Data)
       ========================================================================== */

    // 行程數據
    const itineraries = {
        hehuan: [
            {
                time: "03:30",
                title: "清境民宿接駁出發",
                subtitle: "搭乘星空觀日專車",
                description: "清晨搭乘專用观光小巴，自各清境民宿接載遊客出發。沿著台14甲線合歡山公路一路盤升，途中司機會為您講解高山星宿，感受逐漸稀薄的清新空氣與寧靜夜色。",
                duration: "60 分鐘",
                altitude: "1,750m → 3,000m",
                difficulty: "★☆☆☆☆",
                protip: "車內備有暖氣，但下車後氣溫極低（常在0~8度之間）。建議在車上就把防寒羽絨大衣與毛帽穿戴妥當再下車。",
                image: "assets/hehuanshan_sunrise.png"
            },
            {
                time: "04:40",
                title: "昆陽觀景台觀星",
                subtitle: "浩瀚銀河暗空體驗",
                description: "抵達海拔 3,070 公尺的昆陽觀景台。這裡視野極度開闊，是著名的「暗空公園」觀星勝地。在無光害的環境下，抬頭即可看見璀璨銀河與滿天繁星，司機將指導進行星空攝影。",
                duration: "30 分鐘",
                altitude: "3,070m",
                difficulty: "★☆☆☆☆",
                protip: "夜間風大，保暖手套與口罩在此時非常重要。建議準備保溫瓶裝熱水，此時喝一口熱水能瞬間驅寒。",
                image: "assets/hehuanshan_sunrise.png"
            },
            {
                time: "05:20",
                title: "武嶺眺望群峰日出",
                subtitle: "台灣公路最高點破曉",
                description: "登上台灣公路海拔最高標誌「武嶺」（3,275公尺）。此時天空由深紫轉為晨曦金，萬道霞光穿透奇萊山群峰，照亮壯闊的滾滾雲海。這是整段旅程中最令人屏息的黃金時刻。",
                duration: "50 分鐘",
                altitude: "3,275m",
                difficulty: "★☆☆☆☆",
                protip: "武嶺牌樓是極熱門拍照點，遊客眾多。拍照時請注意腳下結霜濕滑。紫外線強烈，即使日出微光也建議準備太陽眼鏡。",
                image: "assets/hehuanshan_sunrise.png"
            },
            {
                time: "06:30",
                title: "挑戰石門山步道",
                subtitle: "攀登最親民百岳",
                description: "石門山海拔 3,237 公尺，是台灣最平易近人的百岳。步道鋪設完善，來回僅需約 1 小時。沿途兩側盡是矮箭竹草坡，視野開闊，可360度眺望合歡主峰、東峰與奇萊主山。",
                duration: "70 分鐘",
                altitude: "3,237m",
                difficulty: "★★☆☆☆",
                protip: "高海拔含氧量僅平地之 70%，上坡路段切記慢行、調節呼吸，不要快跑。若感到微頭痛或頭暈，應立即停止攀爬並就地休息。",
                image: "assets/hehuanshan_sunrise.png"
            },
            {
                time: "08:00",
                title: "松雪樓熱飲小憩",
                subtitle: "返程清境民宿",
                description: "前往松雪樓觀景台略作休息，享用溫熱熱飲，隨後坐上專車踏上返程。沿途欣賞白天清晰的合歡公路景致，約上午九點左右返抵清境民宿，結束精彩的合歡山日出半日體驗。",
                duration: "60 分鐘",
                altitude: "3,150m → 1,750m",
                difficulty: "★☆☆☆☆",
                protip: "下山時海拔快速降低，可能會有耳鳴現象，可吞口水或嚼口香糖緩解。回到民宿後建議小睡補眠，補充清晨早起的體力。",
                image: "assets/hehuanshan_sunrise.png"
            }
        ],
        cingjing: [
            {
                time: "第一天 10:00",
                title: "埔里人文漫遊與午餐",
                subtitle: "清境的優雅前奏",
                description: "從台中出發前往清境的途中，先抵達埔里小鎮。造訪妮娜巧克力夢想城堡，隨後品嚐清境在地最具特色的「雲南擺夷風味餐」，酸辣開胃的香料菜餚為高山假期揭開美味序幕。",
                duration: "120 分鐘",
                altitude: "450m",
                difficulty: "★☆☆☆☆",
                protip: "推薦嘗試擺夷特色菜「錦灑」、「椒麻雞」與「當歸葉煎蛋」。吃飽後上山，山路多彎，易暈車者請提前30分鐘服用暈車藥。",
                image: "assets/cingjing_grassland.png"
            },
            {
                time: "第一天 14:00",
                title: "小瑞士花園與紙箱王",
                subtitle: "北歐童話花園漫步",
                description: "抵達清境並辦理民宿入住後，步行前往小瑞士花園。這裡充滿歐風風情，水杉林立，還有彩虹步道與定時演出的音樂水舞秀。隔壁的紙箱王則充滿創意紙藝造景，非常適合拍照打卡。",
                duration: "90 分鐘",
                altitude: "1,750m",
                difficulty: "★☆☆☆☆",
                protip: "持小瑞士花園門票蓋手章，夜間可再次免費入園觀看七彩水舞燈光秀。午後清境常有山霧繚繞，置身其中宛如仙境。",
                image: "assets/swiss_garden.png"
            },
            {
                time: "第一天 18:00",
                title: "暗空公園浪漫觀星",
                subtitle: "高海拔無光害夜空",
                description: "享用完暖胃的甕仔雞晚餐後，參與清境出發的觀星導覽。前往合歡山暗空公園，使用專業的天文望遠鏡，在專業導覽老師帶領下辨識星座，飽覽璀璨無瑕的星空景色。",
                duration: "150 分鐘",
                altitude: "1,750m → 2,800m",
                difficulty: "★☆☆☆☆",
                protip: "夜間觀星溫度常驟降至 10 度以下，必須攜帶羽絨外套。手電筒請務必加上紅色玻璃紙，避免破壞現場遊客暗適應與天文觀測。",
                image: "assets/cingjing_grassland.png"
            },
            {
                time: "第二天 09:00",
                title: "青青草原羊咩咩互動",
                subtitle: "翠綠綿延的紐西蘭風光",
                description: "早晨陽光灑落，前往清境農場的核心「青青草原」。站在翠綠綿延的草坡上，與自由漫步的可愛柯莉黛綿羊互動、餵食。隨後觀賞上午九點半著名的「羊咩咩脫衣秀」，幽默逗趣的牧羊剪毛示範不容錯過。",
                duration: "120 分鐘",
                altitude: "1,800m",
                difficulty: "★★☆☆☆",
                protip: "羊咩咩脫衣秀僅在例假日（週六、日）及暑假每日演出。草原坡度較陡，建議穿著舒適止滑的運動鞋，並隨時做好防曬。",
                image: "assets/cingjing_grassland.png"
            },
            {
                time: "第二天 11:30",
                title: "高空景觀步道俯瞰",
                subtitle: "全台最高無障礙步道",
                description: "銜接青青草原，漫步於全長 1.6 公里的高空觀景步道。步道架設於林冠之上，視野居高臨下，可遠眺奇萊群峰與合歡山，腳下則是自由吃草的羊群。平緩的無障礙設計讓散步輕鬆自在。",
                duration: "60 分鐘",
                altitude: "1,700m → 1,800m",
                difficulty: "★☆☆☆☆",
                protip: "高空步道採用單向高架鋼結構，單向步行至國民賓館端最順路。遮蔭較少，請備妥遮陽帽或陽傘遮蔽強烈的高山艷陽。",
                image: "assets/cingjing_grassland.png"
            },
            {
                time: "第二天 14:00",
                title: "觀山牧區馬術秀與賦歸",
                subtitle: "哈薩克勇士高難度表演",
                description: "下午前往觀山牧區，欣賞由哈薩克專業騎士帶來的精湛馬術表演，包含馬背倒立、飛身馳騁等高難度動作。表演結束後，可在山城商圈採購在地水果或高山伴手禮，隨後乘車賦歸。",
                duration: "90 分鐘",
                altitude: "1,750m",
                difficulty: "★☆☆☆☆",
                protip: "馬術秀每日 10:45 與 15:45 各有一場。表演免費觀賞。出發返家前可至清境星巴克（全台海拔最高星巴克之一）買杯限定馬克杯作紀念。",
                image: "assets/cingjing_grassland.png"
            }
        ]
    };

    // 天氣季節數據
    const seasonalWeatherData = {
        "3": { // 春櫻
            cingjing: { temp: "12°C ~ 20°C", rain: "35%", comfort: "溫和微涼，百花盛開", icon: "🌤️", advice: "春寒料峭。白天穿長袖襯衫加薄外套，晚上需防風夾克。正是清境櫻花怒放季！" },
            hehuan: { temp: "-2°C ~ 8°C", rain: "40%", wind: "5 級 (風寒效應顯著)", danger: "中 (高山氣溫極低，防寒防風)", icon: "❄️", advice: "高山春天氣溫仍逼近冰點。保暖內衣、中層刷毛與厚防風羽絨衣缺一不可。注意局部路面結冰！" }
        },
        "7": { // 夏避暑
            cingjing: { temp: "18°C ~ 25°C", rain: "45%", comfort: "涼爽怡人，最佳避暑地", icon: "☀️", advice: "白天陽光強烈但氣溫極舒適，短袖即可。但午後山區易有雷陣雨，雨具是必備品。" },
            hehuan: { temp: "6°C ~ 14°C", rain: "50%", wind: "3 級", danger: "中偏低 (紫外線特強)", icon: "💨", advice: "雖是夏天，但日出山頂仍僅有個位數溫度。必須準備防風防潑水外套與毛帽，以防吹風頭痛。" }
        },
        "10": { // 秋楓
            cingjing: { temp: "10°C ~ 18°C", rain: "15%", comfort: "天高氣爽，落羽松轉紅", icon: "🍂", advice: "秋高氣爽，雨量最少。日夜溫差很大，下午四點後氣溫驟降，洋蔥式大衣與圍巾此時最好用。" },
            hehuan: { temp: "1°C ~ 10°C", rain: "20%", wind: "4 級 (乾燥且風強)", danger: "中 (空氣乾燥，紫外線極強)", icon: "🌤️", advice: "秋季山頂極度乾燥清冷，清晨極易出現壯麗的波浪雲海。保暖大衣必備，並多塗抹護唇膏與防曬乳。" }
        },
        "1": { // 冬雪
            cingjing: { temp: "6°C ~ 14°C", rain: "25%", comfort: "寒冷乾燥，歐風濃郁", icon: "⛄", advice: "寒流來襲時清境會降至接近0度。保暖手套、厚毛襪與發熱衣極度重要，室內民宿多有電熱毯。" },
            hehuan: { temp: "-5°C ~ 3°C", rain: "30%", wind: "6 級 (寒風刺骨)", danger: "高 (積雪與路面結冰)", icon: "❄️", advice: "合歡山冬季經常降雪结冰。自駕必須攜帶雪鏈並有豐富雪地駕駛經驗，洋蔥式防寒需拉到最高等級！" }
        }
    };


    /* ==========================================================================
       2. 雙主題切換 (Theme Toggle)
       ========================================================================== */
    const themeSwitchBtn = document.getElementById('theme-switch');
    
    // 初始化主題
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    themeSwitchBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });


    /* ==========================================================================
       3. 互動時間軸 (Interactive Itinerary Explorer)
       ========================================================================== */
    const btnToggleHehuan = document.getElementById('btn-toggle-hehuan');
    const btnToggleCingjing = document.getElementById('btn-toggle-cingjing');
    const timelineRouteTitle = document.getElementById('timeline-route-title');
    const timelineRouteMeta = document.getElementById('timeline-route-meta');
    const timelineContainer = document.getElementById('timeline-container');
    
    const detailImage = document.getElementById('detail-image');
    const detailTimeTag = document.getElementById('detail-time-tag');
    const detailTitle = document.getElementById('detail-title');
    const detailDifficulty = document.getElementById('detail-difficulty');
    const detailDescription = document.getElementById('detail-description');
    const detailDuration = document.getElementById('detail-duration');
    const detailAltitude = document.getElementById('detail-altitude');
    const detailProtip = document.getElementById('detail-protip');

    let activeRoute = 'hehuan';
    let activeNodeIndex = 0;

    // 切換行程路線
    btnToggleHehuan.addEventListener('click', () => switchRoute('hehuan'));
    btnToggleCingjing.addEventListener('click', () => switchRoute('cingjing'));

    function switchRoute(route) {
        if (activeRoute === route) return;
        
        activeRoute = route;
        activeNodeIndex = 0;
        
        if (route === 'hehuan') {
            btnToggleHehuan.classList.add('active');
            btnToggleCingjing.classList.remove('active');
            timelineRouteTitle.textContent = "合歡山日出與最美百岳半日遊";
            timelineRouteMeta.textContent = "時間：4.5小時 | 難度：入門~中等";
            
            // 同步切換 Hero 背景
            document.getElementById('hero-img-hehuan').classList.add('active');
            document.getElementById('hero-img-cingjing').classList.remove('active');
            document.getElementById('hero-main-title').innerHTML = '橫跨雲海與綠茵的<br><span class="gradient-text">高山璀璨樂章</span>';
            document.getElementById('hero-badge').textContent = 'TAIWAN ALPINE ESCAPE';
            document.getElementById('select-hehuan-card').classList.add('active');
            document.getElementById('select-cingjing-card').classList.remove('active');
        } else {
            btnToggleHehuan.classList.remove('active');
            btnToggleCingjing.classList.add('active');
            timelineRouteTitle.textContent = "清境農場慢活渡假二日遊";
            timelineRouteMeta.textContent = "時間：2天1夜 | 難度：極輕鬆放鬆";
            
            // 同步切換 Hero 背景
            document.getElementById('hero-img-hehuan').classList.remove('active');
            document.getElementById('hero-img-cingjing').classList.add('active');
            document.getElementById('hero-main-title').innerHTML = '漫遊歐風草原與<br><span class="gradient-text">璀璨銀河暗空</span>';
            document.getElementById('hero-badge').textContent = 'CINGJING ALPINE RETREAT';
            document.getElementById('select-hehuan-card').classList.remove('active');
            document.getElementById('select-cingjing-card').classList.add('active');
        }

        renderTimeline();
    }

    // Hero 點擊快速切換與滾動
    document.getElementById('select-hehuan-card').addEventListener('click', () => {
        switchRoute('hehuan');
        scrollToSection('itinerary-section');
    });
    document.getElementById('select-cingjing-card').addEventListener('click', () => {
        switchRoute('cingjing');
        scrollToSection('itinerary-section');
    });
    document.getElementById('btn-scroll-down').addEventListener('click', () => {
        scrollToSection('itinerary-section');
    });

    function scrollToSection(id) {
        document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    }

    // 渲染時間軸節點
    function renderTimeline() {
        timelineContainer.innerHTML = '';
        const nodes = itineraries[activeRoute];

        nodes.forEach((node, index) => {
            const nodeEl = document.createElement('div');
            nodeEl.className = `timeline-node ${index === activeNodeIndex ? 'active' : ''}`;
            nodeEl.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-content-stub">
                    <span class="node-time">${node.time}</span>
                    <div class="node-text-wrap">
                        <h4 class="node-title">${node.title}</h4>
                        <span class="node-subtitle">${node.subtitle}</span>
                    </div>
                </div>
            `;
            
            nodeEl.addEventListener('click', () => {
                document.querySelectorAll('.timeline-node').forEach(el => el.classList.remove('active'));
                nodeEl.classList.add('active');
                activeNodeIndex = index;
                updateDetailPanel(node);
            });

            timelineContainer.appendChild(nodeEl);
        });

        // 預設更新細節面板為第一個節點
        updateDetailPanel(nodes[activeNodeIndex]);
    }

    // 更新細節面板內容，附帶流暢轉場動畫
    function updateDetailPanel(node) {
        const detailPanel = document.getElementById('detail-panel');
        detailPanel.style.opacity = 0.5;
        detailPanel.style.transform = 'translateY(5px)';
        
        setTimeout(() => {
            detailImage.src = node.image;
            detailImage.alt = node.title;
            detailTimeTag.textContent = node.time;
            detailTitle.textContent = node.title;
            detailDifficulty.textContent = node.difficulty;
            detailDescription.textContent = node.description;
            detailDuration.textContent = node.duration;
            detailAltitude.textContent = node.altitude;
            detailProtip.textContent = node.protip;
            
            detailPanel.style.opacity = 1;
            detailPanel.style.transform = 'translateY(0)';
        }, 150);
    }

    // 初始化渲染
    renderTimeline();


    /* ==========================================================================
       4. 高山適應度與安全 Quiz (High-Altitude Suitability Tool)
       ========================================================================== */
    const quizPanes = document.querySelectorAll('.quiz-step-pane');
    const quizCurrentStepSpan = document.getElementById('quiz-current-step');
    const quizProgressFill = document.getElementById('quiz-progress-fill');
    
    const btnQuizPrev = document.getElementById('btn-quiz-prev');
    const btnQuizNext = document.getElementById('btn-quiz-next');
    const btnRestartQuiz = document.getElementById('btn-restart-quiz');
    const btnResetChecklist = document.getElementById('btn-reset-checklist');
    
    const quizResultsPanel = document.getElementById('quiz-results');
    const scoreText = document.getElementById('score-text');
    const scoreGauge = document.getElementById('score-gauge');
    const readinessBadge = document.getElementById('readiness-badge');
    const readinessSummary = document.getElementById('readiness-summary');
    const packingChecklistContainer = document.getElementById('packing-checklist-container');

    let currentStep = 1;
    const totalSteps = 4;

    // 「無潛在疾病狀況」勾選排他邏輯
    const healthNoneCheckbox = document.getElementById('health-none');
    const otherHealthCheckboxes = document.querySelectorAll('input[name="health"]:not(#health-none)');

    healthNoneCheckbox.addEventListener('change', () => {
        if (healthNoneCheckbox.checked) {
            otherHealthCheckboxes.forEach(cb => cb.checked = false);
        }
    });

    otherHealthCheckboxes.forEach(cb => {
        cb.addEventListener('change', () => {
            if (cb.checked) {
                healthNoneCheckbox.checked = false;
            }
        });
    });

    // 測驗步驟導覽
    btnQuizNext.addEventListener('click', () => {
        if (currentStep < totalSteps) {
            goToStep(currentStep + 1);
        } else {
            // 已到最後一步，計算並顯示診斷結果
            calculateAndShowResults();
        }
    });

    btnQuizPrev.addEventListener('click', () => {
        if (currentStep > 1) {
            goToStep(currentStep - 1);
        }
    });

    btnRestartQuiz.addEventListener('click', () => {
        // 重置所有表單
        document.querySelectorAll('.quiz-option-card input').forEach(input => {
            if (input.type === 'checkbox') {
                input.checked = false;
            } else if (input.type === 'radio') {
                if (input.value === 'none' || input.value === 'sometimes' || input.value === 'normal') {
                    input.checked = true;
                } else {
                    input.checked = false;
                }
            }
        });
        healthNoneCheckbox.checked = true;
        
        quizResultsPanel.style.display = 'none';
        goToStep(1);
        btnQuizNext.style.display = 'inline-block';
        btnQuizPrev.style.display = 'inline-block';
        document.querySelector('.quiz-steps-wrapper').style.display = 'block';
        document.querySelector('.quiz-progress-bar-wrapper').style.display = 'block';
    });

    function goToStep(step) {
        quizPanes.forEach(pane => pane.classList.remove('active'));
        document.querySelector(`.quiz-step-pane[data-step="${step}"]`).classList.add('active');
        
        currentStep = step;
        quizCurrentStepSpan.textContent = step;
        
        // 更新進度條
        const progressPercentage = (step / totalSteps) * 100;
        quizProgressFill.style.width = `${progressPercentage}%`;
        
        // 按鈕狀態
        btnQuizPrev.disabled = (step === 1);
        
        if (step === totalSteps) {
            btnQuizNext.textContent = "完成診斷";
        } else {
            btnQuizNext.textContent = "下一步";
        }
    }

    // 計算診斷分數與個人打包清單
    function calculateAndShowResults() {
        // 隱藏問題面板，顯示結果
        document.querySelector('.quiz-steps-wrapper').style.display = 'none';
        document.querySelector('.quiz-progress-bar-wrapper').style.display = 'none';
        btnQuizNext.style.display = 'none';
        btnQuizPrev.style.display = 'none';
        quizResultsPanel.style.display = 'block';

        let score = 85; // 預設滿載適應分

        // 1. 潛在健康因子評估
        const checkedHealth = Array.from(document.querySelectorAll('input[name="health"]:checked')).map(cb => cb.value);
        let hasCv = false;
        let hasElderOrChild = false;
        let hasCold = false;

        checkedHealth.forEach(val => {
            if (val === 'cv') { score -= 30; hasCv = true; }
            if (val === 'age') { score -= 15; hasElderOrChild = true; }
            if (val === 'cold') { score -= 20; hasCold = true; }
        });

        // 2. 登高山經驗評估
        const selectedExp = document.querySelector('input[name="experience"]:checked').value;
        if (selectedExp === 'often') score += 15;
        if (selectedExp === 'once') score += 5;
        if (selectedExp === 'none') score -= 10;

        // 3. 體能狀況評估
        const selectedExercise = document.querySelector('input[name="experience-exercise"]:checked').value;
        if (selectedExercise === 'active') score += 10;
        if (selectedExercise === 'sedentary') score -= 15;

        // 4. 耐寒度評估
        const selectedCold = document.querySelector('input[name="cold-tolerance"]:checked').value;
        let isPoorCold = false;
        if (selectedCold === 'good') score += 5;
        if (selectedCold === 'poor') { score -= 10; isPoorCold = true; }

        // 分數邊界控制 [15, 100]
        score = Math.max(15, Math.min(100, score));

        // 動態繪製 SVG 測量計
        const radius = scoreGauge.r.baseVal.value;
        const circumference = 2 * Math.PI * radius; // 約 283
        const offset = circumference - (score / 100) * circumference;
        
        scoreGauge.style.strokeDasharray = circumference;
        scoreGauge.style.strokeDashoffset = circumference; // 先清空，再播放動畫

        setTimeout(() => {
            scoreGauge.style.strokeDashoffset = offset;
        }, 100);

        scoreText.textContent = `${score}%`;

        // 根據分數分級
        readinessBadge.className = 'status-badge';
        if (score >= 80) {
            readinessBadge.textContent = '🟢 低風險，高山適應力極佳';
            readinessBadge.classList.add('status-safe');
            readinessSummary.textContent = '您的身體狀況非常理想，登高經驗充足，是攀登合歡群峰的絕佳狀態！但山上氣溫仍低，仍請備好基礎保暖外套。';
        } else if (score >= 50) {
            readinessBadge.textContent = '🟡 中度風險，請緩步適應';
            readinessBadge.classList.add('status-warning');
            readinessSummary.textContent = '您的適應力正常，但由於高山氣溫與氣壓與平地差異顯著，上山後前兩小時請避免劇烈運動，多喝溫水，並加強頭部與雙手的保暖。';
        } else {
            readinessBadge.textContent = '🔴 高風險，請嚴防高山症與低溫';
            readinessBadge.classList.add('status-danger');
            readinessSummary.textContent = '偵測到您有心血管史、目前不適或尚無高海拔經驗。建議上山前諮詢醫師取得預防藥物，行程中若有微小頭痛、噁心，應立即向司機反映並往低海拔處移動，且務必準備高氧氣瓶！';
        }

        // 生成個人行李打包清單
        generatePackingList(hasCv, hasElderOrChild, hasCold, isPoorCold, score);
    }

    function generatePackingList(hasCv, hasElderOrChild, hasCold, isPoorCold, score) {
        packingChecklistContainer.innerHTML = '';
        
        // 基礎必備裝備 (所有人都需要)
        const packingData = [
            { id: 'essential-coat', text: '🧥 防風防潑水厚外套 (防山頂強風)', checked: false },
            { id: 'essential-hat', text: '🧣 保暖毛帽 (必須能遮住太陽穴防頭風)', checked: false },
            { id: 'essential-water', text: '💧 保溫瓶裝熱水 (舒緩乾燥氣管)', checked: false },
            { id: 'essential-sun', text: '🕶️ 偏光太陽眼鏡 (高山紫外線極強)', checked: false },
            { id: 'essential-energy', text: '🍫 高熱量零食 (巧克力/堅果補充體力)', checked: false }
        ];

        // 條件觸發裝備
        if (hasCv || score < 50) {
            packingData.push({ id: 'cond-oxygen', text: '💨 隨身攜帶型高純度氧氣瓶 (藥局可購得)', checked: false });
            packingData.push({ id: 'cond-medicine', text: '💊 高山症預防藥品 (如丹木斯，需醫生處方)', checked: false });
        }
        if (isPoorCold || hasCold) {
            packingData.push({ id: 'cond-warmer', text: '🔥 貼身暖暖包 (放置於口袋或腹部)', checked: false });
            packingData.push({ id: 'cond-gloves', text: '🧤 刷毛防風手套 (拍照操作必備)', checked: false });
        }
        if (hasElderOrChild) {
            packingData.push({ id: 'cond-thermos', text: '🍼 多備一個熱水瓶與溫和保暖毛毯', checked: false });
        }
        if (itineraries.hehuan.length > 0) {
            packingData.push({ id: 'cond-shoes', text: '👟 止滑防滑深紋運動鞋 (挑戰百岳步道用)', checked: false });
        }

        // 從 localStorage 恢復先前已勾選的裝備狀態
        const savedPackingState = JSON.parse(localStorage.getItem('packingChecklist')) || {};

        packingData.forEach(item => {
            const isChecked = savedPackingState[item.id] || false;
            
            const label = document.createElement('label');
            label.className = `checklist-item ${isChecked ? 'checked' : ''}`;
            label.innerHTML = `
                <input type="checkbox" id="${item.id}" ${isChecked ? 'checked' : ''}>
                <span class="item-text">${item.text}</span>
            `;
            
            const checkbox = label.querySelector('input');
            checkbox.addEventListener('change', () => {
                if (checkbox.checked) {
                    label.classList.add('checked');
                } else {
                    label.classList.remove('checked');
                }
                
                // 儲存進 localStorage
                const currentState = JSON.parse(localStorage.getItem('packingChecklist')) || {};
                currentState[item.id] = checkbox.checked;
                localStorage.setItem('packingChecklist', JSON.stringify(currentState));
            });

            packingChecklistContainer.appendChild(label);
        });
    }

    // 重置打包清單
    btnResetChecklist.addEventListener('click', () => {
        localStorage.removeItem('packingChecklist');
        // 重新繪製目前清單為未勾選
        document.querySelectorAll('.checklist-item').forEach(label => {
            label.classList.remove('checked');
            const checkbox = label.querySelector('input');
            if (checkbox) checkbox.checked = false;
        });
    });


    /* ==========================================================================
       5. 智慧預算與行程客製化計算機 (Smart Calculator)
       ========================================================================== */
    const budgetForm = document.getElementById('budget-form');
    const inputPeople = document.getElementById('input-people');
    const valPeople = document.getElementById('val-people');
    
    const selectHehuanTour = document.getElementById('select-hehuan-tour');
    const selectCingjingTour = document.getElementById('select-cingjing-tour');
    
    const selectTransport = document.getElementById('select-transport');
    const selectLodging = document.getElementById('select-lodging');
    const groupAccommodation = document.getElementById('group-accommodation');
    
    const totalPriceDisplay = document.getElementById('total-price-display');
    const perPersonDisplay = document.getElementById('per-person-display');
    const breakdownItemsContainer = document.getElementById('breakdown-items-container');
    const planFeaturesList = document.getElementById('plan-features-list');
    const planStyleBadge = document.getElementById('plan-style-badge');
    
    const btnSavePlan = document.getElementById('btn-save-plan');
    const btnPrintPlan = document.getElementById('btn-print-plan');
    const autosaveTimestamp = document.getElementById('autosave-timestamp');

    // 當出遊人數變動，即時更新文字標籤
    inputPeople.addEventListener('input', () => {
        valPeople.textContent = `${inputPeople.value} 人`;
        calculateBudget();
    });

    // 當選擇沒有「清境農場」行程，隱藏住宿選擇（因為合歡山是半日遊不需要過夜）
    selectCingjingTour.addEventListener('change', () => {
        if (selectCingjingTour.checked) {
            groupAccommodation.style.display = 'block';
        } else {
            groupAccommodation.style.display = 'none';
        }
        calculateBudget();
    });

    selectHehuanTour.addEventListener('change', calculateBudget);
    selectTransport.addEventListener('change', calculateBudget);
    selectLodging.addEventListener('change', calculateBudget);
    
    document.querySelectorAll('input[name="addons"]').forEach(input => {
        input.addEventListener('change', calculateBudget);
    });

    // 預算核心計算邏輯
    function calculateBudget() {
        const people = parseInt(inputPeople.value);
        const hasHehuan = selectHehuanTour.checked;
        const hasCingjing = selectCingjingTour.checked;
        
        let transportCost = 0;
        let lodgingCost = 0;
        let activitiesCost = 0;
        
        const breakdownItems = [];
        const planFeatures = [];

        // 若無選擇任何行程，金額為0
        if (!hasHehuan && !hasCingjing) {
            totalPriceDisplay.textContent = '0';
            perPersonDisplay.textContent = '(請至少選擇一項路線)';
            breakdownItemsContainer.innerHTML = '<p class="text-secondary" style="font-size: 0.8rem;">請勾選上方行程以開始估算花費明細。</p>';
            planFeaturesList.innerHTML = '<li>未安排行程</li>';
            planStyleBadge.textContent = '未安排';
            planStyleBadge.className = 'plan-badge';
            return;
        }

        // 1. 交通接駁費用估算
        const transportVal = selectTransport.value;
        if (transportVal === 'bus') {
            transportCost = 600 * people;
            breakdownItems.push({ label: `大眾客運接駁 (${people}人)`, cost: transportCost });
        } else if (transportVal === 'self') {
            const days = hasCingjing ? 2 : 1;
            transportCost = (1800 * days) + 400; // 租車費 + 油資
            breakdownItems.push({ label: `自駕租車 + 油資明細 (${days}天)`, cost: transportCost });
        } else if (transportVal === 'shuttle') {
            // CP值首選：清境接駁 600 + 合歡日出 600 = 1200 / 人
            transportCost = 1200 * people;
            breakdownItems.push({ label: `清境共乘 & 日出接駁專車 (${people}人)`, cost: transportCost });
        } else if (transportVal === 'charter') {
            const days = hasCingjing ? 2 : 1;
            transportCost = 6500 * days;
            breakdownItems.push({ label: `VIP 六人座專屬包車服務 (${days}天)`, cost: transportCost });
        }

        // 2. 住宿費用估算 (僅限二日遊)
        if (hasCingjing) {
            const lodgingVal = selectLodging.value;
            // 房間數量算法：兩人一間，奇數人數向上取整
            const roomsNeeded = Math.ceil(people / 2);
            
            if (lodgingVal === 'backpack') {
                lodgingCost = 1800 * roomsNeeded;
                breakdownItems.push({ label: `平價背包商旅 (共 ${roomsNeeded} 間房)`, cost: lodgingCost });
            } else if (lodgingVal === 'standard') {
                lodgingCost = 3600 * roomsNeeded;
                breakdownItems.push({ label: `經典歐風景觀民宿 (含早，共 ${roomsNeeded} 間)`, cost: lodgingCost });
            } else if (lodgingVal === 'luxury') {
                lodgingCost = 8000 * roomsNeeded;
                breakdownItems.push({ label: `奢華星空觀景別墅 (早晚餐，共 ${roomsNeeded} 間)`, cost: lodgingCost });
            }
        }

        // 3. 基礎行程門票與加購門票費用
        if (hasHehuan) {
            planFeatures.push("🌅 合歡山觀日出體驗");
            planFeatures.push("🧗 石門山百岳步道探索");
        }
        
        if (hasCingjing) {
            // 青青草原門票預設包含於基本花費 (假日票 200)
            const grasslandTickets = 200 * people;
            activitiesCost += grasslandTickets;
            breakdownItems.push({ label: `青青草原入門票 (${people}人)`, cost: grasslandTickets });
            
            planFeatures.push("🐑 青青草原綿羊脫衣秀");
            planFeatures.push("🐎 觀山牧區哈薩克馬術表演");
        }

        // 4. 加購活動
        const checkedAddons = Array.from(document.querySelectorAll('input[name="addons"]:checked')).map(cb => cb.value);
        checkedAddons.forEach(addon => {
            if (addon === 'skywalk') {
                const cost = 50 * people;
                activitiesCost += cost;
                breakdownItems.push({ label: `加購：清境高空景觀步道 (${people}人)`, cost: cost });
                planFeatures.push("🌉 漫步清境高空景觀步道");
            }
            if (addon === 'swiss') {
                const cost = 150 * people;
                activitiesCost += cost;
                breakdownItems.push({ label: `加購：小瑞士花園門票 (${people}人)`, cost: cost });
                planFeatures.push("🌷 小瑞士歐風童話花園");
            }
            if (addon === 'stargazing') {
                const cost = 350 * people;
                activitiesCost += cost;
                breakdownItems.push({ label: `加購：暗空公園專業觀星導覽 (${people}人)`, cost: cost });
                planFeatures.push("🌌 暗空公園高倍天文望遠鏡觀星");
            }
        });

        // 總和
        const grandTotal = transportCost + lodgingCost + activitiesCost;
        const perPersonTotal = Math.round(grandTotal / people);

        // 更新 UI 介面
        totalPriceDisplay.textContent = grandTotal.toLocaleString();
        perPersonDisplay.textContent = `(平均每人 NT$${perPersonTotal.toLocaleString()})`;

        // 渲染花費明細列表
        breakdownItemsContainer.innerHTML = '';
        breakdownItems.forEach(item => {
            const div = document.createElement('div');
            div.className = 'breakdown-item';
            div.innerHTML = `
                <span class="label">${item.label}</span>
                <span class="val">NT$ ${item.cost.toLocaleString()}</span>
            `;
            breakdownItemsContainer.appendChild(div);
        });

        // 渲染已排行程清單
        planFeaturesList.innerHTML = '';
        planFeatures.forEach(feat => {
            const li = document.createElement('li');
            li.textContent = feat;
            planFeaturesList.innerHTML += `<li>${feat}</li>`;
        });

        // 行程風格評等
        determinePlanStyle(transportVal, selectLodging.value, hasCingjing);
    }

    function determinePlanStyle(transport, lodging, hasCingjing) {
        planStyleBadge.className = 'plan-badge';
        
        if (transport === 'charter' && (!hasCingjing || lodging === 'luxury')) {
            planStyleBadge.textContent = '💎 奢華極致 VIP 旅程';
            planStyleBadge.style.background = 'rgba(139, 92, 246, 0.15)';
            planStyleBadge.style.color = 'var(--accent-purple)';
            planStyleBadge.style.borderColor = 'rgba(139, 92, 246, 0.3)';
        } else if (transport === 'bus' && (!hasCingjing || lodging === 'backpack')) {
            planStyleBadge.textContent = '🎒 超值經濟背包客';
            planStyleBadge.style.background = 'rgba(16, 185, 129, 0.15)';
            planStyleBadge.style.color = 'var(--accent-green)';
            planStyleBadge.style.borderColor = 'rgba(16, 185, 129, 0.3)';
        } else {
            planStyleBadge.textContent = '🏡 經典溫馨自由行';
            planStyleBadge.style.background = 'rgba(245, 158, 11, 0.15)';
            planStyleBadge.style.color = 'var(--accent-gold)';
            planStyleBadge.style.borderColor = 'rgba(245, 158, 11, 0.3)';
        }
    }

    // 儲存目前規劃至本機快取 LocalStorage
    btnSavePlan.addEventListener('click', () => {
        const formData = {
            people: inputPeople.value,
            hasHehuan: selectHehuanTour.checked,
            hasCingjing: selectCingjingTour.checked,
            transport: selectTransport.value,
            lodging: selectLodging.value,
            addons: Array.from(document.querySelectorAll('input[name="addons"]:checked')).map(cb => cb.value)
        };

        localStorage.setItem('savedTripPlan', JSON.stringify(formData));
        
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
        autosaveTimestamp.textContent = `💾 已成功儲存！存檔時間：${timeStr}`;
        autosaveTimestamp.style.color = 'var(--accent-green)';
    });

    // 載入先前儲存的規劃
    function loadSavedPlan() {
        const savedDataStr = localStorage.getItem('savedTripPlan');
        if (!savedDataStr) {
            calculateBudget();
            return;
        }

        try {
            const data = JSON.parse(savedDataStr);
            
            inputPeople.value = data.people;
            valPeople.textContent = `${data.people} 人`;
            
            selectHehuanTour.checked = data.hasHehuan;
            selectCingjingTour.checked = data.hasCingjing;
            
            selectTransport.value = data.transport;
            selectLodging.value = data.lodging;
            
            if (data.hasCingjing) {
                groupAccommodation.style.display = 'block';
            } else {
                groupAccommodation.style.display = 'none';
            }

            document.querySelectorAll('input[name="addons"]').forEach(cb => {
                cb.checked = data.addons.includes(cb.value);
            });

            calculateBudget();
            autosaveTimestamp.textContent = '🔔 已自動載入您上次的儲存規劃。';
        } catch (e) {
            console.error("無法還原先前儲存的預算資料", e);
            calculateBudget();
        }
    }

    // 一鍵啟動列印
    btnPrintPlan.addEventListener('click', () => {
        window.print();
    });

    // 初始化預算加載
    loadSavedPlan();


    /* ==========================================================================
       6. 四季氣候與天氣指南 (Weather & Seasonal Outfit Simulator)
       ========================================================================== */
    const seasonBtns = document.querySelectorAll('.season-btn');
    
    const tempCingjing = document.getElementById('temp-cingjing');
    const iconCingjing = document.getElementById('icon-cingjing');
    const rainCingjing = document.getElementById('rain-cingjing');
    const comfortCingjing = document.getElementById('comfort-cingjing');
    const adviceWearCingjing = document.getElementById('advice-wear-cingjing');

    const tempHehuan = document.getElementById('temp-hehuan');
    const iconHehuan = document.getElementById('icon-hehuan');
    const windHehuan = document.getElementById('wind-hehuan');
    const dangerHehuan = document.getElementById('danger-hehuan');
    const adviceWearHehuan = document.getElementById('advice-wear-hehuan');

    seasonBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            seasonBtns.forEach(el => el.classList.remove('active'));
            btn.classList.add('active');
            
            const month = btn.getAttribute('data-month');
            updateWeatherSimulator(month);
        });
    });

    function updateWeatherSimulator(month) {
        const data = seasonalWeatherData[month];
        if (!data) return;

        // 1. 更新清境氣候卡
        const wCardC = document.querySelector('.weather-card:first-child');
        wCardC.style.transform = 'scale(0.98)';
        wCardC.style.opacity = '0.6';

        setTimeout(() => {
            tempCingjing.textContent = data.cingjing.temp;
            iconCingjing.textContent = data.cingjing.icon;
            rainCingjing.textContent = data.cingjing.rain;
            comfortCingjing.textContent = data.cingjing.comfort;
            adviceWearCingjing.textContent = data.cingjing.advice;
            
            wCardC.style.transform = 'scale(1)';
            wCardC.style.opacity = '1';
        }, 150);

        // 2. 更新合歡山氣候卡
        const wCardH = document.querySelector('.weather-card:last-child');
        wCardH.style.transform = 'scale(0.98)';
        wCardH.style.opacity = '0.6';

        setTimeout(() => {
            tempHehuan.textContent = data.hehuan.temp;
            iconHehuan.textContent = data.hehuan.icon;
            windHehuan.textContent = data.hehuan.wind;
            dangerHehuan.textContent = data.hehuan.danger;
            
            // 標註高風險樣式
            if (month === '1') {
                dangerHehuan.className = 'val text-warning';
                dangerHehuan.style.color = '#ef4444';
            } else {
                dangerHehuan.className = 'val text-warning';
                dangerHehuan.style.color = ''; // 恢復樣式
            }
            
            adviceWearHehuan.textContent = data.hehuan.advice;
            
            wCardH.style.transform = 'scale(1)';
            wCardH.style.opacity = '1';
        }, 150);
    }
});
