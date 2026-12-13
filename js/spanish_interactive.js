/**
 * Spanish Interactive Gamified Learning & Speaking Exam Studio (ESP101 - Aula Plus 1)
 * Galatasaray Üniversitesi • Telafi Sunumu (5 Dk) & Konuşma Sınavı (5 Dk)
 */

window.SpanishGame = (function () {
    let score = 0;
    let selectedTile = null;
    let matchedPairs = 0;

    try {
        score = parseInt(localStorage.getItem('esp101_game_score') || '0', 10) || 0;
    } catch (e) {}

    function syncScore(pulse) {
        try { localStorage.setItem('esp101_game_score', String(score)); } catch (e) {}
        document.querySelectorAll('.spanish-score-badge').forEach(b => {
            b.textContent = `Puan: ${score} 🏆`;
            if (pulse) {
                b.classList.add('pulse');
                setTimeout(() => b.classList.remove('pulse'), 400);
            }
        });
    }

    function addScore(points = 10) {
        score += points;
        syncScore(true);
    }

    // =========================================================================
    // 1. SPANISH TEXT-TO-SPEECH (Web Speech API - es-ES)
    // =========================================================================
    function getSpanishVoice() {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
        const voices = window.speechSynthesis.getVoices() || [];
        return (
            voices.find(v => /^es[-_]ES/i.test(v.lang)) ||
            voices.find(v => /^es/i.test(v.lang)) ||
            null
        );
    }

    function speak(text, rate = 0.94) {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
            alert('Tarayıcınız sesli okuma (SpeechSynthesis) desteklemiyor.');
            return;
        }
        try {
            window.speechSynthesis.cancel();
            const clean = String(text || '').replace(/\s+/g, ' ').trim();
            if (!clean) return;
            const utter = new SpeechSynthesisUtterance(clean);
            utter.lang = 'es-ES';
            utter.rate = rate;
            const voice = getSpanishVoice();
            if (voice) utter.voice = voice;
            window.speechSynthesis.speak(utter);
        } catch (e) {
            console.warn('TTS error:', e);
        }
    }

    function stopSpeak() {
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
        }
    }

    // =========================================================================
    // 2. CLASSIC QUIZ, MATCHING & DIALOGUE ENGINE (Backward Compatible)
    // =========================================================================
    function checkChoice(btn, isCorrect, explanation) {
        const container = btn.closest('.game-card');
        if (!container) return;

        const group = btn.closest('.options-group');
        if (group) {
            group.querySelectorAll('button').forEach(b => {
                b.disabled = true;
                b.style.pointerEvents = 'none';
            });
        }

        const feedback = container.querySelector('.game-feedback');
        if (isCorrect) {
            btn.classList.add('game-btn-correct');
            addScore(15);
            if (feedback) {
                feedback.innerHTML = `<div class="feedback-success">🎉 <strong>¡Excelente! (Harika!)</strong> ${explanation}</div>`;
                feedback.style.display = 'block';
            }
        } else {
            btn.classList.add('game-btn-wrong');
            if (feedback) {
                feedback.innerHTML = `<div class="feedback-error">⚠️ <strong>¡Cuidado! (Dikkat!)</strong> ${explanation}</div>`;
                feedback.style.display = 'block';
            }
        }
    }

    function handleTileClick(tile, pairId) {
        if (tile.classList.contains('matched')) return;

        if (!selectedTile) {
            selectedTile = { el: tile, pairId: pairId };
            tile.classList.add('selected');
        } else {
            if (selectedTile.el === tile) {
                tile.classList.remove('selected');
                selectedTile = null;
                return;
            }

            if (selectedTile.pairId === pairId) {
                selectedTile.el.classList.remove('selected');
                selectedTile.el.classList.add('matched');
                tile.classList.add('matched');
                addScore(20);
                selectedTile = null;
                matchedPairs++;

                const gameBoard = tile.closest('.matching-game-board');
                if (gameBoard) {
                    const totalPairs = parseInt(gameBoard.getAttribute('data-pairs') || '4', 10);
                    if (gameBoard.querySelectorAll('.matched').length >= totalPairs * 2) {
                        const winMsg = gameBoard.querySelector('.matching-win-msg');
                        if (winMsg) winMsg.style.display = 'block';
                    }
                }
            } else {
                tile.classList.add('shake-wrong');
                selectedTile.el.classList.add('shake-wrong');
                const prev = selectedTile.el;
                setTimeout(() => {
                    tile.classList.remove('shake-wrong');
                    prev.classList.remove('shake-wrong', 'selected');
                }, 550);
                selectedTile = null;
            }
        }
    }

    function chooseDialogue(stepNum, nextStepId, isCorrect, replyText, explanation) {
        const currentStepEl = document.getElementById(`dialogue-step-${stepNum}`);
        if (!currentStepEl) return;

        const optionsBox = currentStepEl.querySelector('.dialogue-options');
        if (optionsBox) optionsBox.style.display = 'none';

        const userBubble = document.createElement('div');
        userBubble.className = 'chat-bubble user-bubble';
        userBubble.innerHTML = `<div class="bubble-sender">Sen (Hamza)</div><div>${replyText}</div>`;
        currentStepEl.appendChild(userBubble);

        const expBox = document.createElement('div');
        expBox.className = isCorrect ? 'dialogue-note success' : 'dialogue-note error';
        expBox.innerHTML = isCorrect
            ? `✓ <em>${explanation}</em>`
            : `⚠️ <em>${explanation}</em>`;
        currentStepEl.appendChild(expBox);

        if (isCorrect) {
            addScore(25);
            speak(replyText, 0.94);
        }

        if (nextStepId) {
            const nextEl = document.getElementById(nextStepId);
            if (nextEl) {
                setTimeout(() => {
                    nextEl.style.display = 'block';
                    nextEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 500);
            }
        }
    }

    function resetDialogue(containerId) {
        const box = document.getElementById(containerId);
        if (!box) return;
        const steps = box.querySelectorAll('[id^="dialogue-step-"]');
        steps.forEach((step, i) => {
            step.querySelectorAll('.user-bubble, .dialogue-note').forEach(el => el.remove());
            const opts = step.querySelector('.dialogue-options');
            if (opts) opts.style.display = 'flex';
            step.style.display = i === 0 ? 'block' : 'none';
        });
    }

    // =========================================================================
    // 3. INTERACTIVE NUMBERS TRAINER (0 - 100)
    // =========================================================================
    const NUM_DICT = {
        0: ['cero', 'sero'],
        1: ['uno', 'uno'],
        2: ['dos', 'dos'],
        3: ['tres', 'tres'],
        4: ['cuatro', 'kuatro'],
        5: ['cinco', 'sinko'],
        6: ['seis', 'seys'],
        7: ['siete', 'syete'],
        8: ['ocho', 'oço'],
        9: ['nueve', 'nueve'],
        10: ['diez', 'dyes'],
        11: ['once', 'onse'],
        12: ['doce', 'dose'],
        13: ['trece', 'trese'],
        14: ['catorce', 'katorse'],
        15: ['quince', 'kinse'],
        16: ['dieciséis', 'diesiseys'],
        17: ['diecisiete', 'diesisyete'],
        18: ['dieciocho', 'diesioço'],
        19: ['diecinueve', 'diesinueve'],
        20: ['veinte', 'beynte'],
        21: ['veintiuno (veintiún años)', 'beyntiuno / beyntiun'],
        22: ['veintidós', 'beyntidos'],
        23: ['veintitrés', 'beyntitres'],
        24: ['veinticuatro', 'beyntikuatro'],
        25: ['veinticinco', 'beyntisinko'],
        26: ['veintiséis', 'beyntiseys'],
        27: ['veintisiete', 'beyntisyete'],
        28: ['veintiocho', 'beyntioço'],
        29: ['veintinueve', 'beyntinueve'],
        30: ['treinta', 'treynta'],
        31: ['treinta y uno', 'treynta i uno'],
        35: ['treinta y cinco', 'treynta i sinko'],
        40: ['cuarenta', 'kuarenta'],
        45: ['cuarenta y cinco', 'kuarenta i sinko'],
        50: ['cincuenta', 'sinkuenta'],
        52: ['cincuenta y dos', 'sinkuenta i dos'],
        55: ['cincuenta y cinco', 'sinkuenta i sinko'],
        60: ['sesenta', 'sesenta'],
        70: ['setenta', 'setenta'],
        80: ['ochenta', 'oçenta'],
        90: ['noventa', 'nobenta'],
        100: ['cien', 'syen']
    };

    const NUM_KEYS = Object.keys(NUM_DICT).map(Number);
    const EXAM_PRIORITY_NUMS = [0, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23, 25, 28, 30, 31, 40, 50, 52, 55, 60, 70, 80, 90, 100];
    let currentNumTarget = 23;
    let numStreak = 0;

    function numberToSpanish(n) {
        if (NUM_DICT[n]) return NUM_DICT[n][0];
        if (n > 30 && n < 100) {
            const ten = Math.floor(n / 10) * 10;
            const unit = n % 10;
            if (unit === 0) return NUM_DICT[ten][0];
            return `${NUM_DICT[ten][0]} y ${NUM_DICT[unit][0]}`;
        }
        return String(n);
    }

    function numSay(n) {
        const word = numberToSpanish(n).replace(/\s*\(.*?\)/g, '');
        const info = NUM_DICT[n];
        const preview = document.getElementById('esp-num-preview');
        if (preview) {
            preview.innerHTML = `<span class="esp-num-big">${n}</span> <span class="esp-num-word">${info ? info[0] : word}</span> <span class="esp-num-phon">[${info ? info[1] : word}]</span>`;
        }
        speak(word, 0.88);
    }

    function renderNumQuiz() {
        const box = document.getElementById('esp-num-quiz-box');
        if (!box) return;
        const pool = EXAM_PRIORITY_NUMS;
        currentNumTarget = pool[Math.floor(Math.random() * pool.length)];
        const correctWord = numberToSpanish(currentNumTarget);

        // Pick 3 plausible distractors
        const distractors = new Set();
        const nearby = pool.filter(x => x !== currentNumTarget);
        while (distractors.size < 3 && nearby.length > 0) {
            const pick = nearby[Math.floor(Math.random() * nearby.length)];
            distractors.add(pick);
        }
        const options = [currentNumTarget, ...Array.from(distractors)].sort(() => Math.random() - 0.5);

        const targetEl = document.getElementById('esp-num-quiz-target');
        const optsEl = document.getElementById('esp-num-quiz-opts');
        const fbEl = document.getElementById('esp-num-quiz-fb');
        const streakEl = document.getElementById('esp-num-streak');
        if (targetEl) targetEl.textContent = String(currentNumTarget);
        if (streakEl) streakEl.textContent = `Seri: ${numStreak} 🔥`;
        if (fbEl) { fbEl.style.display = 'none'; fbEl.innerHTML = ''; }
        if (optsEl) {
            optsEl.innerHTML = options.map(opt => {
                const label = numberToSpanish(opt);
                return `<button class="game-opt-btn" onclick="SpanishGame.numQuizCheck(this, ${opt})">${label}</button>`;
            }).join('');
        }
    }

    function numQuizCheck(btn, chosen) {
        const optsEl = document.getElementById('esp-num-quiz-opts');
        const fbEl = document.getElementById('esp-num-quiz-fb');
        const streakEl = document.getElementById('esp-num-streak');
        if (optsEl) {
            optsEl.querySelectorAll('button').forEach(b => { b.disabled = true; b.style.pointerEvents = 'none'; });
        }
        const correctWord = numberToSpanish(currentNumTarget);
        const speakWord = correctWord.replace(/\s*\(.*?\)/g, '');
        speak(speakWord, 0.9);

        if (chosen === currentNumTarget) {
            btn.classList.add('game-btn-correct');
            numStreak++;
            addScore(10);
            if (fbEl) {
                fbEl.innerHTML = `<div class="feedback-success">✅ <strong>¡Correcto!</strong> ${currentNumTarget} = <strong>${correctWord}</strong></div>`;
                fbEl.style.display = 'block';
            }
        } else {
            btn.classList.add('game-btn-wrong');
            numStreak = 0;
            if (fbEl) {
                fbEl.innerHTML = `<div class="feedback-error">❌ Doğrusu: <strong>${currentNumTarget} = ${correctWord}</strong></div>`;
                fbEl.style.display = 'block';
            }
        }
        if (streakEl) streakEl.textContent = `Seri: ${numStreak} 🔥`;
    }

    // =========================================================================
    // 4. 5-MINUTE SPEECH REHEARSAL STUDIO ("Mi familia y yo")
    // =========================================================================
    let speechTimerInterval = null;
    let speechSeconds = 0;
    let speechMode = 'full';
    let speechPerson2 = 'hasan'; // 'hasan' or 'yusuf'

    const SPEECH_BLOCKS = [
        {
            id: 1,
            timeRange: '0:00 – 1:00',
            title: 'Blok 1 • Tu información personal',
            es: '¡Hola! Buenos días. Me llamo Hamza y tengo veintitrés años. Soy de Turquía, soy turco, y vivo en Kartal, en la parte asiática de Estambul. Kartal es un barrio muy bonito, tranquilo y está cerca del mar. Soy estudiante de Matemáticas en la Universidad de Galatasaray. Estudio mucho porque las matemáticas son difíciles, pero también muy interesantes. Hablo cuatro idiomas: hablo turco, que es mi lengua materna, hablo francés, inglés y un poco de español. Estudio español en la universidad por interés y porque tengo un sueño: quiero viajar y vivir un día en Estados Unidos. Allí mucha gente habla español, y por eso aprendo este idioma para hablar con la gente y conocer otra cultura.',
            esCloze: '¡Hola! Buenos días. {{Me llamo}} Hamza y {{tengo}} {{veintitrés}} años. {{Soy}} de Turquía, soy turco, y {{vivo}} en Kartal, en la parte asiática de Estambul. Kartal {{es}} un barrio {{muy}} bonito, tranquilo y {{está}} cerca del mar. {{Soy estudiante}} de Matemáticas en la Universidad de Galatasaray. Estudio {{mucho}} {{porque}} las matemáticas son difíciles, pero también muy interesantes. {{Hablo}} cuatro idiomas: hablo turco, que es mi lengua materna, hablo francés, inglés y un poco de español. Estudio español {{por}} interés y {{porque}} tengo un sueño: {{quiero}} viajar y vivir un día en Estados Unidos. Allí {{mucha gente}} habla español, y por eso {{aprendo}} este idioma {{para}} hablar con la gente y conocer otra cultura.',
            tr: 'Merhaba! İyi günler. Adım Hamza ve 23 yaşındayım. Türkiyeliyim, Türküm ve İstanbul Anadolu yakasında Kartal\'da yaşıyorum. Kartal çok güzel, sakin bir semt ve denize yakın. GSÜ\'de Matematik öğrencisiyim. Çok çalışıyorum çünkü matematik zor ama ilginç. 4 dil konuşuyorum: ana dilim Türkçe, Fransızca, İngilizce ve biraz İspanyolca. İlgiden dolayı ve bir hayalim olduğu için İspanyolca öğreniyorum: bir gün ABD\'ye seyahat etmek ve yaşamak istiyorum. Orada çok insan İspanyolca konuşuyor, bu yüzden insanlarla konuşmak ve başka kültür tanımak için öğreniyorum.',
            cues: ['Adım Hamza, 23 yaş (tengo veintitrés)', 'Türküm, Kartal / Anadolu yakası, denize yakın (está)', 'GSÜ Matematik öğrencisi (un/una YOK!)', '4 dil: TR, FR, EN, biraz ES', 'ABD hayali: por interés + porque quiero + para hablar']
        },
        {
            id: 2,
            timeRange: '1:00 – 2:00',
            title: 'Blok 2 • Tu familia (nombres, edades y profesiones)',
            es: 'Ahora voy a hablar de mi familia. Mi familia no es muy grande; en casa somos cuatro personas: mis padres, mi hermana y yo. Tenemos una familia muy unida y feliz. Mi padre se llama Hasan, tiene cincuenta y cinco años y es ingeniero. Trabaja mucho en una empresa en Estambul. Mi madre se llama Rukiye, tiene cincuenta y dos años y es profesora. Le gusta mucho su trabajo y siempre cuida muy bien de nuestra familia. También tengo una hermana pequeña. Se llama Sena, tiene veinte años y es estudiante de economía en la universidad.',
            esCloze: 'Ahora {{voy a hablar}} de {{mi}} familia. Mi familia no es muy grande; en casa {{somos}} cuatro personas: {{mis}} padres, mi hermana y yo. {{Tenemos}} una familia muy unida y feliz. Mi padre {{se llama}} Hasan, {{tiene}} {{cincuenta y cinco}} años y {{es}} ingeniero. {{Trabaja}} mucho en una empresa en Estambul. Mi madre se llama Rukiye, tiene {{cincuenta y dos}} años y es profesora. {{Le gusta}} mucho {{su}} trabajo y siempre cuida muy bien de {{nuestra}} familia. También {{tengo}} una hermana pequeña. Se llama Sena, tiene {{veinte}} años y es estudiante de economía en la universidad.',
            tr: 'Şimdi ailemden bahsedeceğim. Ailem çok büyük değil; evde 4 kişiyiz: anne-babam, kız kardeşim ve ben. Çok bağlı ve mutlu bir ailemiz var. Babamın adı Hasan, 55 yaşında ve mühendis. İstanbul\'da bir şirkette çok çalışıyor. Annemin adı Rukiye, 52 yaşında ve öğretmen. İşini çok seviyor ve ailemize hep çok iyi bakar. Ayrıca küçük bir kız kardeşim var. Adı Sena, 20 yaşında ve üniversitede iktisat öğrencisi.',
            cues: ['Geçiş: Ahora voy a hablar de mi familia', '4 kişiyiz (somos cuatro): mis padres, mi hermana y yo', 'Baba: Hasan, 55 (cincuenta y cinco), ingeniero', 'Anne: Rukiye, 52 (cincuenta y dos), profesora', 'Kardeş: Sena, 20 (veinte), estudiante de economía']
        },
        {
            id: 3,
            timeRange: '2:00 – 3:00',
            title: 'Blok 3 • Descripción física y carácter (2 miembros)',
            es: 'Ahora quiero describir a dos miembros de mi familia: mi hermana Sena y mi padre Hasan. Primero, mi hermana Sena es una persona muy especial para mí. Físicamente, es alta y delgada. Tiene el pelo largo, liso y castaño, y tiene los ojos marrones. A veces lleva gafas cuando estudia o lee. De carácter, es muy inteligente, simpática, creativa y un poco habladora. Siempre está contenta y tiene mucha energía. Segundo, mi padre Hasan es bastante alto y fuerte. Tiene el pelo corto y un poco canoso, y tiene los ojos oscuros. Lleva barba y también lleva gafas. En cuanto a su carácter, es muy trabajador, tranquilo, responsable y generoso. Es la persona más paciente de nuestra familia.',
            esCloze: 'Ahora {{quiero describir}} a dos miembros de mi familia: mi hermana Sena y mi padre Hasan. Primero, mi hermana Sena es una persona muy especial para mí. Físicamente, {{es}} {{alta}} y {{delgada}}. {{Tiene}} el pelo largo, liso y castaño, y tiene {{los ojos}} marrones. A veces {{lleva gafas}} cuando estudia o lee. De carácter, es muy inteligente, {{simpática}}, creativa y un poco habladora. Siempre {{está contenta}} y tiene {{mucha energía}}. Segundo, mi padre Hasan es bastante {{alto}} y {{fuerte}}. Tiene el pelo corto y un poco canoso, y tiene los ojos oscuros. {{Lleva barba}} y también lleva gafas. En cuanto a su carácter, es muy {{trabajador}}, tranquilo, responsable y generoso. Es {{la persona más paciente}} de nuestra familia.',
            esYusuf: 'Ahora quiero describir a dos miembros de mi familia: mi hermana Sena y mi primo Yusuf. Primero, mi hermana Sena es una persona muy especial para mí. Físicamente, es alta y delgada. Tiene el pelo largo, liso y castaño, y tiene los ojos marrones. A veces lleva gafas cuando estudia o lee. De carácter, es muy inteligente, simpática, creativa y un poco habladora. Siempre está contenta y tiene mucha energía. Segundo, mi primo Yusuf es bastante alto y fuerte porque hace deporte. Tiene el pelo corto y negro, y tiene los ojos oscuros. No lleva gafas, pero lleva un poco de barba. En cuanto a su carácter, es muy divertido, sociable, tranquilo y simpático. Es la persona más divertida de nuestra familia.',
            esYusufCloze: 'Ahora {{quiero describir}} a dos miembros de mi familia: mi hermana Sena y {{mi primo}} Yusuf. Primero, mi hermana Sena es una persona muy especial para mí. Físicamente, {{es}} {{alta}} y {{delgada}}. {{Tiene}} el pelo largo, liso y castaño, y tiene {{los ojos}} marrones. A veces {{lleva gafas}} cuando estudia o lee. De carácter, es muy inteligente, {{simpática}}, creativa y un poco habladora. Siempre {{está contenta}} y tiene {{mucha energía}}. Segundo, mi primo Yusuf es bastante {{alto}} y {{fuerte}} porque {{hace deporte}}. Tiene el pelo corto y negro, y tiene los ojos oscuros. No lleva gafas, pero {{lleva}} un poco de barba. En cuanto a su carácter, es muy {{divertido}}, sociable, tranquilo y simpático. Es {{la persona más divertida}} de nuestra familia.',
            tr: 'Şimdi ailemin 2 üyesini betimlemek istiyorum: kız kardeşim Sena ve babam Hasan. İlk olarak Sena benim için çok özel. Fiziksel olarak uzun ve zayıf. Uzun, düz, kumral saçlı ve kahverengi gözlü. Ders çalışırken/okurken bazen gözlük takar. Karakter olarak çok zeki, sempatik, yaratıcı ve biraz konuşkan. Hep mutlu ve çok enerjik. İkinci olarak babam Hasan oldukça uzun ve güçlü. Kısa ve biraz kır saçlı, koyu gözlü. Sakallı ve gözlük takıyor. Karakter olarak çok çalışkan, sakin, sorumluluk sahibi ve cömert. Ailemizin en sabırlı kişisi.',
            trYusuf: 'Şimdi ailemin 2 üyesini betimlemek istiyorum: kız kardeşim Sena ve kuzenim Yusuf. İlk olarak Sena benim için çok özel. Fiziksel olarak uzun ve zayıf, uzun düz kumral saçlı, kahverengi gözlü, bazen gözlük takar; zeki, sempatik, yaratıcı, konuşkan, hep mutlu. İkinci olarak kuzenim Yusuf spor yaptığı için oldukça uzun ve güçlü. Kısa siyah saçlı, koyu gözlü. Gözlük takmıyor ama biraz sakalı var. Karakter olarak çok eğlenceli, sosyal, sakin ve sempatik. Ailemizin en eğlenceli kişisi.',
            cues: ['Geçiş: Ahora quiero describir a dos miembros de mi familia', 'Sena (SER): alta, delgada / (TENER): pelo largo, liso, castaño; ojos marrones / (LLEVAR): gafas', 'Sena karakter: inteligente, simpática, creativa, habladora, está contenta', 'Hasan/Yusuf (SER): alto, fuerte / (TENER): pelo corto, ojos oscuros / (LLEVAR): barba', 'Karakter + Süperlatif: trabajador, tranquilo, generoso → la persona más paciente de nuestra familia']
        },
        {
            id: 4,
            timeRange: '3:00 – 4:00',
            title: 'Blok 4 • Actividades con tu familia',
            es: 'Durante la semana todos estamos muy ocupados porque mis padres trabajan, y Sena y yo estudiamos en la universidad. Pero los fines de semana pasamos mucho tiempo juntos y hacemos muchas actividades. Los sábados y los domingos desayunamos juntos en casa. Comemos mucho, tomamos té y hablamos sobre nuestra semana. Por la tarde, cuando hace buen tiempo, vamos a pasear por la costa de Kartal. A veces salimos a cenar en un restaurante cerca del mar. Por la noche, en casa, vemos películas o series juntos y escuchamos música. También en verano viajamos con nuestra familia a otras ciudades de Turquía para descansar y disfrutar.',
            esCloze: 'Durante la semana todos {{estamos}} muy ocupados porque mis padres {{trabajan}}, y Sena y yo {{estudiamos}} en la universidad. Pero los fines de semana {{pasamos}} mucho tiempo juntos y {{hacemos}} muchas actividades. Los sábados y los domingos {{desayunamos}} juntos en casa. {{Comemos}} mucho, {{tomamos}} té y {{hablamos}} sobre {{nuestra}} semana. Por la tarde, cuando {{hace buen tiempo}}, {{vamos a pasear}} por la costa de Kartal. A veces {{salimos}} a cenar en un restaurante cerca del mar. Por la noche, en casa, {{vemos}} películas o series juntos y {{escuchamos}} música. También en verano {{viajamos}} con nuestra familia a otras ciudades de Turquía {{para}} descansar y disfrutar.',
            tr: 'Hafta içi hepimiz çok meşgulüz çünkü anne-babam çalışıyor, Sena ve ben üniversitede okuyoruz. Ama hafta sonları birlikte çok vakit geçiriyor ve çok aktivite yapıyoruz. Cumartesi-pazar evde birlikte kahvaltı ediyoruz; çok yiyoruz, çay içiyoruz ve haftamızdan konuşuyoruz. Öğleden sonra hava güzelken Kartal sahilinde yürüyüşe çıkıyoruz. Bazen deniz kenarında restoranda akşam yemeğine çıkıyoruz. Akşam evde birlikte film/dizi izliyor, müzik dinliyoruz. Yazın da dinlenmek ve eğlenmek için ailece Türkiye\'nin başka şehirlerine seyahat ediyoruz.',
            cues: ['Hafta içi: estamos ocupados (çalışıyorlar / okuyoruz)', 'Sabah (hafta sonu): desayunamos, comemos, tomamos té, hablamos', 'Öğlen: cuando hace buen tiempo → vamos a pasear (Kartal sahili) / salimos a cenar', 'Akşam: vemos películas o series + escuchamos música', 'Yaz: viajamos a otras ciudades para descansar y disfrutar']
        },
        {
            id: 5,
            timeRange: '4:00 – 5:00',
            title: 'Blok 5 • Tus gustos y preferencias + Kapanış',
            es: 'Para terminar, voy a hablar de mis gustos y preferencias. En mi tiempo libre me gusta mucho hacer deporte. Me encanta el fitness y voy al gimnasio casi todos los días porque quiero estar fuerte y sano. También me gusta mucho la escalada. Para mí, escalar es una actividad muy interesante y emocionante, y prefiero los deportes activos. En cambio, no me gusta nada correr. Nunca corro porque me parece aburrido y muy cansado. Además del deporte, me gusta escuchar música y me gustan mucho las películas en inglés y en español. También me gusta la comida turca, especialmente la comida de mi madre. Esto es todo sobre mi familia y sobre mí. ¡Muchas gracias por escuchar!',
            esCloze: '{{Para terminar}}, voy a hablar de {{mis}} gustos y preferencias. En mi tiempo libre {{me gusta mucho}} hacer deporte. {{Me encanta}} el fitness y {{voy}} al gimnasio casi todos los días porque {{quiero estar}} fuerte y sano. También me gusta mucho {{la escalada}}. Para mí, escalar es una actividad muy interesante y emocionante, y {{prefiero}} los deportes activos. En cambio, {{no me gusta nada}} correr. Nunca {{corro}} porque me parece aburrido y muy cansado. Además del deporte, me gusta escuchar música y {{me gustan}} mucho las películas en inglés y en español. También me gusta la comida turca, especialmente la comida de mi madre. Esto es todo sobre mi familia y sobre mí. ¡Muchas gracias por escuchar!',
            tr: 'Bitirmek için zevklerimden ve tercihlerimden bahsedeceğim. Boş zamanımda spor yapmayı çok severim. Fitness\'a bayılıyorum ve güçlü/sağlıklı olmak istediğim için neredeyse her gün spor salonuna gidiyorum. Ayrıca kaya tırmanışını çok seviyorum. Benim için tırmanmak çok ilginç ve heyecan verici, aktif sporları tercih ediyorum. Buna karşılık koşmayı hiç sevmiyorum. Asla koşmam çünkü sıkıcı ve çok yorucu geliyor. Sporun yanında müzik dinlemeyi ve İngilizce/İspanyolca filmleri çok seviyorum. Türk yemeğini, özellikle annemin yemeklerini severim. Hepsi bu kadar. Dinlediğiniz için çok teşekkür ederim!',
            cues: ['Geçiş: Para terminar, voy a hablar de mis gustos y preferencias', 'Fitness: me encanta el fitness, voy al gimnasio (fuerte y sano)', 'Tırmanış: me gusta mucho la escalada, prefiero deportes activos', 'Sevmediğim: no me gusta nada correr (aburrido y cansado)', 'Ek + Kapanış: música, me gustan las películas, comida de mi madre → ¡Muchas gracias por escuchar!']
        }
    ];

    function formatClozeHtml(str) {
        return str.replace(/\{\{([^}]+)\}\}/g, (_, word) => {
            const safe = word.replace(/'/g, "\\'");
            return `<span class="esp-cloze-blank" onclick="SpanishGame.toggleCloze(this, '${safe}')" title="Tıkla ve gör">${word}</span>`;
        });
    }

    function getBlockEs(block) {
        if (block.id === 3 && speechPerson2 === 'yusuf') return block.esYusuf;
        return block.es;
    }

    function getBlockCloze(block) {
        if (block.id === 3 && speechPerson2 === 'yusuf') return block.esYusufCloze;
        return block.esCloze;
    }

    function getBlockTr(block) {
        if (block.id === 3 && speechPerson2 === 'yusuf') return block.trYusuf;
        return block.tr;
    }

    function renderSpeechStudio() {
        const container = document.getElementById('esp-speech-blocks-container');
        if (!container) return;

        // Update mode buttons
        document.querySelectorAll('.esp-mode-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-mode') === speechMode);
        });
        document.querySelectorAll('.esp-p2-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-p2') === speechPerson2);
        });

        const clozeToolbar = speechMode === 'cloze'
            ? `<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
                   <button class="esp-reveal-btn" onclick="SpanishGame.revealAllCloze(true)">👁️ Tüm Boşlukları Aç</button>
                   <button class="esp-reveal-btn" onclick="SpanishGame.revealAllCloze(false)">🙈 Tümünü Gizle (Sıfırla)</button>
               </div>`
            : '';

        container.innerHTML = clozeToolbar + SPEECH_BLOCKS.map((b, idx) => {
            const esText = getBlockEs(b);
            const trText = getBlockTr(b);
            let bodyHtml = '';

            if (speechMode === 'full') {
                bodyHtml = `
                    <div class="esp-speech-es">${esText}</div>
                    <div class="esp-speech-tr"><strong>🇹🇷 Türkçe:</strong> ${trText}</div>
                `;
            } else if (speechMode === 'cloze') {
                bodyHtml = `
                    <div class="esp-speech-es">${formatClozeHtml(getBlockCloze(b))}</div>
                    <div class="esp-cloze-hint">💡 Mor kutucuklara tıklayarak gizli fiil/kelimeleri açıp kapatabilirsin.</div>
                `;
            } else {
                bodyHtml = `
                    <div class="esp-cue-list">
                        <div class="esp-cue-title">🧠 Kağıtsız İpucu Sırası (Buna bakarak İspanyolca anlat!):</div>
                        <ul>${b.cues.map(c => `<li>${c}</li>`).join('')}</ul>
                    </div>
                    <button class="esp-reveal-btn" onclick="SpanishGame.toggleBlockReveal(${idx})">👁️ İspanyolca Metni Göster / Gizle</button>
                    <div class="esp-speech-es esp-hidden-reveal" id="esp-reveal-block-${idx}" style="display:none; margin-top:10px;">${esText}</div>
                `;
            }

            return `
                <div class="esp-speech-card" id="esp-speech-card-${b.id}">
                    <div class="esp-speech-card-head">
                        <div>
                            <span class="esp-time-pill">⏱ ${b.timeRange}</span>
                            <strong class="esp-block-title">${b.title}</strong>
                        </div>
                        <div class="esp-tts-group">
                            <button class="esp-tts-btn" onclick="SpanishGame.speakBlock(${idx}, 0.94)" title="Normal hızda İspanyolca dinle">🔊 Dinle</button>
                            <button class="esp-tts-btn slow" onclick="SpanishGame.speakBlock(${idx}, 0.72)" title="Yavaş hızda telaffuzu dinle">🐢 Yavaş</button>
                        </div>
                    </div>
                    ${bodyHtml}
                </div>
            `;
        }).join('');
    }

    function setSpeechMode(mode) {
        speechMode = mode;
        renderSpeechStudio();
    }

    function setSpeechPerson2(p2) {
        speechPerson2 = p2;
        renderSpeechStudio();
    }

    function toggleCloze(el, word) {
        el.classList.toggle('revealed');
        if (el.classList.contains('revealed')) {
            speak(word, 0.9);
        }
    }

    function revealAllCloze(show) {
        document.querySelectorAll('.esp-cloze-blank').forEach(el => {
            el.classList.toggle('revealed', !!show);
        });
    }

    function toggleBlockReveal(idx) {
        const el = document.getElementById(`esp-reveal-block-${idx}`);
        if (!el) return;
        el.style.display = el.style.display === 'none' ? 'block' : 'none';
    }

    function speakBlock(idx, rate = 0.94) {
        const b = SPEECH_BLOCKS[idx];
        if (!b) return;
        speak(getBlockEs(b), rate);
    }

    function speakFullSpeech(rate = 0.94) {
        const fullText = SPEECH_BLOCKS.map(b => getBlockEs(b)).join(' ');
        speak(fullText, rate);
    }

    function updateTimerUI() {
        const display = document.getElementById('esp-timer-display');
        const bar = document.getElementById('esp-timer-fill');
        const stage = document.getElementById('esp-timer-stage');
        if (!display) return;
        const mins = Math.floor(speechSeconds / 60);
        const secs = speechSeconds % 60;
        display.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')} / 05:00`;
        const pct = Math.min(100, (speechSeconds / 300) * 100);
        if (bar) bar.style.width = `${pct}%`;

        let activeBlock = 1;
        if (speechSeconds < 60) activeBlock = 1;
        else if (speechSeconds < 120) activeBlock = 2;
        else if (speechSeconds < 180) activeBlock = 3;
        else if (speechSeconds < 240) activeBlock = 4;
        else activeBlock = 5;

        if (stage) {
            if (speechSeconds >= 300) {
                stage.textContent = '🏁 5:00 Doldu! Mükemmel tempo!';
            } else {
                stage.textContent = `Şu an hedeflenen bölüm: Blok ${activeBlock} (${SPEECH_BLOCKS[activeBlock - 1].timeRange})`;
            }
        }
        document.querySelectorAll('.esp-speech-card').forEach(c => c.classList.remove('active-timer-block'));
        const curCard = document.getElementById(`esp-speech-card-${activeBlock}`);
        if (curCard && speechTimerInterval) curCard.classList.add('active-timer-block');
    }

    function timerToggle() {
        const btn = document.getElementById('esp-timer-btn');
        if (speechTimerInterval) {
            clearInterval(speechTimerInterval);
            speechTimerInterval = null;
            if (btn) btn.textContent = '▶ Devam Et';
        } else {
            speechTimerInterval = setInterval(() => {
                speechSeconds++;
                updateTimerUI();
            }, 1000);
            if (btn) btn.textContent = '⏸ Duraklat';
        }
        updateTimerUI();
    }

    function timerReset() {
        if (speechTimerInterval) {
            clearInterval(speechTimerInterval);
            speechTimerInterval = null;
        }
        speechSeconds = 0;
        const btn = document.getElementById('esp-timer-btn');
        if (btn) btn.textContent = '▶ 5 Dk Kronometreyi Başlat';
        updateTimerUI();
    }

    // =========================================================================
    // 5. LIVE 5-MINUTE SPEAKING EXAM SIMULATOR (GÜLŞAH HOCA MODU)
    // =========================================================================
    const EXAM_QUESTIONS = [
        {
            id: 1, unit: 'Ünite 1',
            q: '¿Cómo te llamas, cuántos años tienes y dónde vives?',
            tr: 'Adın ne, kaç yaşındasın ve nerede yaşıyorsun?',
            a: 'Me llamo Hamza, tengo veintitrés años y vivo en Kartal, en la parte asiática de Estambul. Kartal es un barrio muy bonito y está cerca del mar.',
            tip: 'Yaş için ASLA "soy" deme, daima "tengo veintitrés años"!'
        },
        {
            id: 2, unit: 'Ünite 1',
            q: '¿Qué estudias y dónde estudias?',
            tr: 'Ne okuyorsun ve nerede okuyorsun?',
            a: 'Estudio Matemáticas en la Universidad de Galatasaray. Soy estudiante de matemáticas y mi universidad está en el Bósforo, en Estambul.',
            tip: 'Meslek/statüde "un" kullanılmaz: "Soy estudiante", konumda "está"!'
        },
        {
            id: 3, unit: 'Ünite 2',
            q: '¿Qué idiomas hablas y por qué estudias español?',
            tr: 'Hangi dilleri konuşuyorsun ve neden İspanyolca öğreniyorsun?',
            a: 'Hablo turco, francés, inglés y un poco de español. Estudio español por interés y porque quiero viajar y vivir un día en Estados Unidos. También lo estudio para conocer otra cultura.',
            tip: 'Tek cevapta POR + isim, PORQUE + fiil ve PARA + mastar üçlüsünü göster!'
        },
        {
            id: 4, unit: 'Ünite 2',
            q: '¿Qué quieres hacer en el futuro o en tus próximas vacaciones?',
            tr: 'Gelecekte veya sıradaki tatilinde ne yapmak istiyorsun?',
            a: 'En el futuro quiero viajar a Estados Unidos y mejorar mi español. En mis vacaciones quiero descansar, visitar nuevas ciudades y pasar tiempo con mi familia.',
            tip: 'QUERER (quiero) + mastar fiil (viajar, descansar, visitar).'
        },
        {
            id: 5, unit: 'Ünite 3',
            q: '¿Cómo es Estambul? ¿Qué hay en tu ciudad?',
            tr: 'İstanbul nasıl bir şehir? Şehrinde neler var?',
            a: 'Estambul es una ciudad muy grande, bonita e histórica. Hay muchos museos, restaurantes, parques y mucha gente. El Bósforo está en el centro de la ciudad.',
            tip: 'HAY belirsiz şeylerle (muchos museos, mucha gente), ESTÁ belirli yerle (El Bósforo).'
        },
        {
            id: 6, unit: 'Ünite 3',
            q: '¿Qué tiempo hace hoy en Estambul? ¿Y en verano y en invierno?',
            tr: 'Bugün İstanbul\'da hava nasıl? Peki yazın ve kışın?',
            a: 'Hoy hace frío y está nublado. En verano hace mucho calor y hace sol, pero en invierno hace frío, hace viento y llueve mucho.',
            tip: 'Hava durumlarında HACER kullanılır: hace frío, hace calor, hace sol, hace buen tiempo!'
        },
        {
            id: 7, unit: 'Ünite 3',
            q: '¿Cuál es tu ciudad favorita de Turquía y por qué?',
            tr: 'Türkiye\'de en sevdiğin şehir hangisi ve neden?',
            a: 'Mi ciudad favorita es Estambul porque es la ciudad más interesante de Turquía. Tiene mar, mucha historia y comida muy buena.',
            tip: 'Süperlatif kalıbı: "la ciudad más interesante de Turquía" (+5 puan!).'
        },
        {
            id: 8, unit: 'Ünite 3',
            q: '¿Qué país hispanohablante quieres visitar? ¿Por qué?',
            tr: 'Hangi İspanyolca konuşulan ülkeyi gezmek istiyorsun? Neden?',
            a: 'Quiero visitar España porque hay ciudades muy bonitas como Madrid y Barcelona, hace buen tiempo y me gusta mucho la cultura y la comida española.',
            tip: 'İspanya veya Meksika seçip "porque hay... y me gusta..." ile aç.'
        },
        {
            id: 9, unit: 'Ünite 4',
            q: '¿Qué ropa llevas normalmente y qué llevas hoy?',
            tr: 'Normalde ne giyersin ve bugün üstünde ne var?',
            a: 'Normalmente llevo ropa cómoda y deportiva: unos vaqueros o pantalones deportivos, una camiseta y unas zapatillas. Hoy llevo una camiseta negra, unos pantalones y una chaqueta.',
            tip: 'Kıyafet giymek/taşımak için LLEVAR (llevo) kullanılır!'
        },
        {
            id: 10, unit: 'Ünite 4',
            q: '¿Cuál es tu color favorito? ¿Qué colores prefieres para tu ropa?',
            tr: 'En sevdiğin renk hangisi? Kıyafetlerinde hangi renkleri tercih edersin?',
            a: 'Mi color favorito es el negro. Prefiero los colores oscuros, como el negro, el azul y el gris, porque son muy cómodos y elegantes.',
            tip: 'PREFERIR düzensiz fiildir (e → ie): yo prefiero!'
        },
        {
            id: 11, unit: 'Ünite 4',
            q: '¿Te gusta ir de compras? ¿Dónde prefieres comprar?',
            tr: 'Alışverişe çıkmayı sever misin? Nereden alışveriş yapmayı tercih edersin?',
            a: 'No me gusta mucho ir de compras, pero a veces compro ropa deportiva porque voy al gimnasio. Prefiero comprar por internet porque es mucho más rápido y cómodo.',
            tip: 'ALTIN İSTİSNA: "más" önünde MUY değil, MUCHO kullanılır → "mucho más rápido"!'
        },
        {
            id: 12, unit: 'Ünite 4',
            q: '¿Qué tienes que hacer esta semana? ¿Qué tienes que llevar para un viaje?',
            tr: 'Bu hafta ne yapmak zorundasın? Bir seyahat için yanına neler almalısın?',
            a: 'Esta semana tengo que estudiar mucho para mis exámenes de la universidad. Para un viaje, tengo que llevar mi pasaporte, ropa cómoda, dinero y mi teléfono.',
            tip: 'Zorunluluk kalıbı: TENER QUE + mastar (tengo que estudiar / tengo que llevar).'
        },
        {
            id: 13, unit: 'Ünite 5',
            q: '¿Cómo es tu mejor amigo? Descríbelo físicamente y de carácter.',
            tr: 'En iyi arkadaşın nasıl biri? Fiziksel ve karakter olarak betimle.',
            a: 'Mi mejor amigo se llama Yusuf. Es alto y fuerte porque hace deporte. Tiene el pelo corto y negro, y los ojos marrones. De carácter, es muy simpático, divertido y tranquilo.',
            tip: 'Yusuf\'u tam burada kullan! SER (alto, simpático) + TENER (pelo, ojos).'
        },
        {
            id: 14, unit: 'Ünite 5',
            q: '¿Qué te gusta hacer en tu tiempo libre y qué no te gusta nada?',
            tr: 'Boş zamanında ne yapmayı seversin ve neyi hiç sevmezsin?',
            a: 'En mi tiempo libre me encanta el fitness y me gusta mucho la escalada. También me gustan las películas en inglés y español. En cambio, no me gusta nada correr porque es muy aburrido.',
            tip: 'Tekil/fiilde "me gusta / me encanta", çoğulda "me gustan las películas"!'
        },
        {
            id: 15, unit: 'Ünite 5',
            q: 'A mí me gusta mucho escuchar música y viajar. ¿Y a ti?',
            tr: '(Hoca): Ben müzik dinlemeyi ve seyahat etmeyi çok severim. Peki ya sen?',
            a: '¡A mí también! Me gusta mucho escuchar música cuando voy al gimnasio y también quiero viajar a muchos países.',
            tip: 'Olumlu cümleye katılırken: "A mí también!" (Katılmazsan: "Pues a mí no...").'
        },
        {
            id: 16, unit: 'Ünite 5',
            q: 'A mí no me gusta nada correr por la mañana. ¿Y a ti?',
            tr: '(Hoca): Ben sabahları koşmayı hiç sevmem. Peki ya sen?',
            a: 'A mí tampoco, no me gusta nada correr porque me parece muy cansado. Prefiero hacer fitness o practicar la escalada.',
            tip: 'Olumsuz cümleye katılırken ASLA "también" deme → daima "A mí tampoco!"'
        }
    ];

    let examFiltered = EXAM_QUESTIONS.slice();
    let examIdx = 0;
    let examAudioOnly = false;
    let examShowHint = false;
    let examShowAns = false;
    let examDoneSet = new Set();
    try {
        const saved = JSON.parse(localStorage.getItem('esp101_exam_done') || '[]');
        if (Array.isArray(saved)) examDoneSet = new Set(saved);
    } catch (e) {}

    function renderExamSim() {
        const box = document.getElementById('esp-exam-sim-box');
        if (!box || examFiltered.length === 0) return;
        if (examIdx >= examFiltered.length) examIdx = 0;
        if (examIdx < 0) examIdx = examFiltered.length - 1;
        const item = examFiltered[examIdx];

        const unitBadge = document.getElementById('esp-ex-unit');
        const counter = document.getElementById('esp-ex-counter');
        const doneCount = document.getElementById('esp-ex-done-count');
        const qBox = document.getElementById('esp-ex-question');
        const trBox = document.getElementById('esp-ex-tr');
        const ansBox = document.getElementById('esp-ex-answer');
        const tipBox = document.getElementById('esp-ex-tip');
        const audioBtn = document.getElementById('esp-ex-audio-toggle');
        const doneBtn = document.getElementById('esp-ex-done-btn');

        if (unitBadge) unitBadge.textContent = item.unit;
        if (counter) counter.textContent = `Soru ${examIdx + 1} / ${examFiltered.length}`;
        if (doneCount) doneCount.textContent = `✓ ${examDoneSet.size} / ${EXAM_QUESTIONS.length} Hazır`;
        if (audioBtn) {
            audioBtn.classList.toggle('active', examAudioOnly);
            audioBtn.textContent = examAudioOnly ? '🎧 Sadece Dinle: AÇIK' : '🎧 Sadece Dinle: KAPALI';
        }
        if (qBox) {
            if (examAudioOnly) {
                qBox.innerHTML = `<span style="opacity:0.75; font-style:italic;">🎧 Soru gizli — "Soruyu Dinle"ye bas ve kulaktan anlamaya çalış!</span>`;
            } else {
                qBox.textContent = item.q;
            }
        }
        if (trBox) {
            trBox.style.display = examShowHint ? 'block' : 'none';
            trBox.innerHTML = `<strong>🇹🇷 Anlamı:</strong> ${item.tr}`;
        }
        if (ansBox) {
            ansBox.style.display = examShowAns ? 'block' : 'none';
            ansBox.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px; flex-wrap:wrap;">
                    <strong>🏆 Tam Puanlık Örnek Cevap:</strong>
                    <div class="esp-tts-group">
                        <button class="esp-tts-btn" onclick="SpanishGame.examSpeakA(0.94)">🔊 Cevabı Dinle</button>
                        <button class="esp-tts-btn slow" onclick="SpanishGame.examSpeakA(0.74)">🐢 Yavaş</button>
                    </div>
                </div>
                <div class="esp-ex-ans-text">${item.a}</div>
                <div class="esp-ex-tip-line">💡 <strong>Puan İpucu:</strong> ${item.tip}</div>
            `;
        }
        if (tipBox) tipBox.style.display = 'none';
        if (doneBtn) {
            const isDone = examDoneSet.has(item.id);
            doneBtn.classList.toggle('done', isDone);
            doneBtn.textContent = isDone ? '✅ Bu Soruya Hazırım' : '☐ Bunu Cevapladım';
        }
    }

    function examFilterUnit(filter) {
        document.querySelectorAll('.esp-unit-filter-btn').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-unit') === filter);
        });
        if (filter === 'all') examFiltered = EXAM_QUESTIONS.slice();
        else if (filter === '1-2') examFiltered = EXAM_QUESTIONS.filter(x => x.unit === 'Ünite 1' || x.unit === 'Ünite 2');
        else examFiltered = EXAM_QUESTIONS.filter(x => x.unit === filter);
        examIdx = 0;
        examShowHint = false;
        examShowAns = false;
        renderExamSim();
    }

    function examNext() {
        examIdx = (examIdx + 1) % examFiltered.length;
        examShowHint = false;
        examShowAns = false;
        renderExamSim();
        if (examAudioOnly) examSpeakQ(0.92);
    }

    function examPrev() {
        examIdx = (examIdx - 1 + examFiltered.length) % examFiltered.length;
        examShowHint = false;
        examShowAns = false;
        renderExamSim();
    }

    function examRandom() {
        if (examFiltered.length > 1) {
            let next = examIdx;
            while (next === examIdx) next = Math.floor(Math.random() * examFiltered.length);
            examIdx = next;
        }
        examShowHint = false;
        examShowAns = false;
        renderExamSim();
        examSpeakQ(0.92);
    }

    function examToggleAudioOnly() {
        examAudioOnly = !examAudioOnly;
        renderExamSim();
        if (examAudioOnly) examSpeakQ(0.92);
    }

    function examToggleHint() {
        examShowHint = !examShowHint;
        renderExamSim();
    }

    function examToggleAnswer() {
        examShowAns = !examShowAns;
        renderExamSim();
    }

    function examSpeakQ(rate = 0.92) {
        const item = examFiltered[examIdx];
        if (item) speak(item.q, rate);
    }

    function examSpeakA(rate = 0.94) {
        const item = examFiltered[examIdx];
        if (item) speak(item.a, rate);
    }

    function examMarkDone() {
        const item = examFiltered[examIdx];
        if (!item) return;
        if (examDoneSet.has(item.id)) {
            examDoneSet.delete(item.id);
        } else {
            examDoneSet.add(item.id);
            addScore(15);
        }
        try { localStorage.setItem('esp101_exam_done', JSON.stringify(Array.from(examDoneSet))); } catch (e) {}
        renderExamSim();
    }

    // =========================================================================
    // 6. HYDRATION ON MODULE RENDER
    // =========================================================================
    function hydrateAll() {
        syncScore(false);
        if (document.getElementById('esp-num-quiz-box')) renderNumQuiz();
        if (document.getElementById('esp-speech-blocks-container')) {
            renderSpeechStudio();
            updateTimerUI();
        }
        if (document.getElementById('esp-exam-sim-box')) renderExamSim();
    }

    // Preload voices in browsers that load speechSynthesis asynchronously
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try { window.speechSynthesis.getVoices(); } catch (e) {}
    }

    return {
        speak,
        stopSpeak,
        checkChoice,
        handleTileClick,
        chooseDialogue,
        resetDialogue,
        addScore,
        numSay,
        renderNumQuiz,
        numQuizCheck,
        setSpeechMode,
        setSpeechPerson2,
        toggleCloze,
        revealAllCloze,
        toggleBlockReveal,
        speakBlock,
        speakFullSpeech,
        timerToggle,
        timerReset,
        examFilterUnit,
        examNext,
        examPrev,
        examRandom,
        examToggleAudioOnly,
        examToggleHint,
        examToggleAnswer,
        examSpeakQ,
        examSpeakA,
        examMarkDone,
        hydrateAll
    };
})();
