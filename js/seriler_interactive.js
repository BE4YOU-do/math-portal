/**
 * MAT201 • Interactive Gamified Engine
 * Covers: Final Rescue Games (Series Blitz, Power Series Lab, TD 13-14 Trap Detective, Gradient Compass)
 *       + TD 11 Norm Explorer & TD 12 Polar Limit Simulator
 */
window.SerilerGame = (function () {
    let xp = 0;
    let streak = 0;
    try {
        xp = parseInt(localStorage.getItem('mat201_quiz_xp') || '0', 10) || 0;
    } catch (e) {}

    function renderMath(el) {
        if (!el || typeof renderMathInElement === 'undefined') return;
        try {
            renderMathInElement(el, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '$', right: '$', display: false }
                ],
                throwOnError: false
            });
        } catch (e) {}
    }

    function syncHUD(gained) {
        try { localStorage.setItem('mat201_quiz_xp', String(xp)); } catch (e) {}
        document.querySelectorAll('.ser-xp-val').forEach(el => { el.textContent = xp; });
        document.querySelectorAll('.ser-streak-val').forEach(el => { el.textContent = streak; });
        if (gained) {
            document.querySelectorAll('.ser-score-pill').forEach(p => {
                p.classList.add('gt-pulse');
                setTimeout(() => p.classList.remove('gt-pulse'), 420);
            });
        }
    }

    function addXP(pts) {
        xp += pts;
        streak += 1;
        syncHUD(true);
    }

    function resetStreak() {
        streak = 0;
        syncHUD(false);
    }

    function quickQuiz(btn, isCorrect, explanation) {
        const card = btn.closest('.gt-quiz-card');
        if (!card) return;
        card.querySelectorAll('.gt-opt-btn').forEach(b => {
            b.disabled = true;
            b.style.pointerEvents = 'none';
        });
        const fb = card.querySelector('.gt-feedback');
        if (isCorrect) {
            btn.classList.add('gt-correct');
            addXP(20);
            if (fb) {
                fb.className = 'gt-feedback gt-fb-ok';
                fb.innerHTML = '✅ <strong>Doğru! (+20 XP)</strong> ' + explanation;
                fb.style.display = 'block';
                renderMath(fb);
            }
        } else {
            btn.classList.add('gt-wrong');
            resetStreak();
            if (fb) {
                fb.className = 'gt-feedback gt-fb-err';
                fb.innerHTML = '❌ <strong>Dikkat!</strong> ' + explanation;
                fb.style.display = 'block';
                renderMath(fb);
            }
        }
    }

    // =========================================================================
    // GAME 1: SERİ BLİTZ (Mutlak Yakınsak / Koşullu Yakınsak / Iraksak)
    // =========================================================================
    const SERIES_DECK = [
        {
            tag: 'Rattrapage Q2(i) • BÜYÜK TUZAK',
            expr: '$$\\sum_{n=2}^{+\\infty} \\ln\\!\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right)$$',
            ans: 'div',
            why: 'Taylor 2. terim tuzağı! $\\ln(1+u) = u - \\frac{u^2}{2} + O(u^3) = \\frac{(-1)^n}{\\sqrt{n}} - \\frac{1}{2n} + O(n^{-3/2})$. Ortadaki $-\\frac{1}{2n}$ (harmonik) yüzünden <strong>IRAKSAR!</strong>'
        },
        {
            tag: 'Rattrapage Q2(ii)',
            expr: '$$\\sum_{n=2}^{+\\infty} \\ln\\!\\left(1 + \\frac{(-1)^n}{2n}\\right)$$',
            ans: 'cond',
            why: 'Taylor açılımı: $\\frac{(-1)^n}{2n} - \\frac{1}{8n^2} + O(n^{-3})$. İkisi de yakınsar (CSSA + Riemann $p=2$). Ama $|u_n| \\sim \\frac{1}{2n}$ ıraksadığı için <strong>KOŞULLU YAKINSAK!</strong>'
        },
        {
            tag: 'Rattrapage Q1 (x = 2 ucu)',
            expr: '$$\\sum_{n=1}^{+\\infty} \\left(\\frac{2n}{2n+1}\\right)^n$$',
            ans: 'div',
            why: 'Kaba ıraksaklık! $\\left(1 + \\frac{1}{2n}\\right)^{-n} \\to e^{-1/2} \\neq 0$. Genel terim $0$\'a gitmediği için <strong>IRAKSAR!</strong>'
        },
        {
            tag: 'Quiz 2 Q2 (x = -1 ucu)',
            expr: '$$\\sum_{n=1}^{+\\infty} (-1)^n \\frac{n+1}{n^2+1}$$',
            ans: 'cond',
            why: '$b_n = \\frac{n+1}{n^2+1}$ pozitif, azalan ve $\\to 0$ (CSSA ile yakınsak). Ama $b_n \\sim \\frac{1}{n}$ harmonik olduğu için <strong>KOŞULLU YAKINSAK!</strong>'
        },
        {
            tag: 'Quiz 2 Q2 (x = 5 ucu)',
            expr: '$$\\sum_{n=1}^{+\\infty} \\frac{n+1}{n^2+1}$$',
            ans: 'div',
            why: 'Pozitif terimli! En büyük dereceleri al: $\\frac{n+1}{n^2+1} \\sim \\frac{1}{n}$ (Harmonik seri, $p=1$) $\\implies$ <strong>IRAKSAR!</strong>'
        },
        {
            tag: 'Rattrapage Q5 (x = 0 ucu)',
            expr: '$$\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n(n+1)}$$',
            ans: 'abs',
            why: 'Mutlak değerini al: $\\frac{1}{n(n+1)} \\sim \\frac{1}{n^2}$ (Riemann $p = 2 > 1$ yakınsak!) $\\implies$ <strong>MUTLAK YAKINSAK!</strong>'
        },
        {
            tag: 'Klasik Riemann',
            expr: '$$\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n\\sqrt{n}}$$',
            ans: 'abs',
            why: 'Mutlak değeri $\\frac{1}{n^{3/2}}$ — Riemann $p = \\frac{3}{2} > 1$ olduğundan <strong>MUTLAK YAKINSAK!</strong>'
        },
        {
            tag: 'Rattrapage Q3 (x = 0)',
            expr: '$$\\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{n}$$',
            ans: 'cond',
            why: 'Meşhur alterne harmonik seri! CSSA ile yakınsar ama $\\sum \\frac{1}{n}$ ıraksadığı için <strong>KOŞULLU YAKINSAK!</strong>'
        },
        {
            tag: 'Kaba Iraksaklık Tuzağı',
            expr: '$$\\sum_{n=1}^{+\\infty} (-1)^n \\frac{n}{n+1}$$',
            ans: 'div',
            why: 'CSSA\'nın 3. şartı ($b_n \\to 0$) patladı! $\\frac{n}{n+1} \\to 1 \\neq 0$ (kaba ıraksaklık) $\\implies$ <strong>IRAKSAR!</strong>'
        },
        {
            tag: 'Rattrapage Q1 (x = 1)',
            expr: '$$\\sum_{n=1}^{+\\infty} \\left(\\frac{n}{2n+1}\\right)^n$$',
            ans: 'abs',
            why: 'Cauchy kök testi: $|u_n|^{1/n} = \\frac{n}{2n+1} \\to \\frac{1}{2} < 1 \\implies$ <strong>MUTLAK YAKINSAK!</strong>'
        }
    ];

    let blitzIdx = 0;
    let blitzScore = 0;
    let blitzOrder = SERIES_DECK.map((_, i) => i);

    function renderBlitz() {
        const box = document.getElementById('ser-blitz-stage');
        if (!box) return;
        if (blitzIdx >= blitzOrder.length) {
            const pct = Math.round((blitzScore / blitzOrder.length) * 100);
            box.innerHTML = `
                <div style="text-align:center; padding:16px 8px;">
                    <div style="font-size:2rem; margin-bottom:6px;">${pct >= 80 ? '🏆' : pct >= 60 ? '🔥' : '💪'}</div>
                    <div style="font-size:1.15rem; font-weight:700; color:var(--text-main);">Seri Blitz Tamamlandı: ${blitzScore} / ${blitzOrder.length} (%${pct})</div>
                    <p style="font-size:0.88rem; color:var(--text-secondary); margin:8px 0 14px;">${pct >= 80 ? 'Sayısal seri reflekslerin sınav kıvamında! Kuvvet serisi uç noktalarını da tek bakışta çözersin.' : 'Tuzakları (özellikle Taylor 2. terim & harmonik) bir tur daha karıştırıp 8/10+ yap!'}</p>
                    <button type="button" class="gt-action-btn" onclick="SerilerGame.restartBlitz()">🔀 Karıştır &amp; Tekrar Oyna</button>
                </div>`;
            return;
        }
        const item = SERIES_DECK[blitzOrder[blitzIdx]];
        const prog = Math.round((blitzIdx / blitzOrder.length) * 100);
        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem; color:var(--text-secondary); margin-bottom:6px;">
                <span>Soru <strong>${blitzIdx + 1}/${blitzOrder.length}</strong> • <span style="color:#d97706; font-weight:600;">${item.tag}</span></span>
                <span>Skor: <strong>${blitzScore}</strong></span>
            </div>
            <div style="height:6px; background:rgba(148,163,184,0.22); border-radius:99px; overflow:hidden; margin-bottom:12px;">
                <div style="height:100%; width:${prog}%; background:linear-gradient(90deg,#10b981,#3b82f6); transition:width 0.3s;"></div>
            </div>
            <div style="text-align:center; font-size:1.08rem; padding:12px 10px; background:rgba(15,23,42,0.04); border:1px solid var(--border-color); border-radius:8px; margin-bottom:12px;">
                ${item.expr}
            </div>
            <div class="gt-btn-row" id="ser-blitz-btns">
                <button type="button" class="gt-opt-btn" onclick="SerilerGame.answerBlitz('abs', this)">🟢 Mutlak Yakınsak</button>
                <button type="button" class="gt-opt-btn" onclick="SerilerGame.answerBlitz('cond', this)">🟡 Koşullu Yakınsak</button>
                <button type="button" class="gt-opt-btn" onclick="SerilerGame.answerBlitz('div', this)">🔴 Iraksak</button>
            </div>
            <div id="ser-blitz-fb" class="gt-feedback" style="display:none; margin-top:10px;"></div>
            <div id="ser-blitz-next" style="display:none; margin-top:10px; text-align:right;">
                <button type="button" class="gt-action-btn" onclick="SerilerGame.nextBlitz()">Sonraki Soru →</button>
            </div>`;
        renderMath(box);
    }

    function answerBlitz(choice, btn) {
        const item = SERIES_DECK[blitzOrder[blitzIdx]];
        const btns = document.getElementById('ser-blitz-btns');
        if (btns) btns.querySelectorAll('button').forEach(b => { b.disabled = true; b.style.pointerEvents = 'none'; });
        const fb = document.getElementById('ser-blitz-fb');
        const nextWrap = document.getElementById('ser-blitz-next');
        if (choice === item.ans) {
            btn.classList.add('gt-correct');
            blitzScore += 1;
            addXP(25);
            if (fb) {
                fb.className = 'gt-feedback gt-fb-ok';
                fb.innerHTML = '✅ <strong>Süper! (+25 XP)</strong> ' + item.why;
                fb.style.display = 'block';
                renderMath(fb);
            }
        } else {
            btn.classList.add('gt-wrong');
            resetStreak();
            if (fb) {
                fb.className = 'gt-feedback gt-fb-err';
                fb.innerHTML = '❌ <strong>Tuzak!</strong> ' + item.why;
                fb.style.display = 'block';
                renderMath(fb);
            }
        }
        if (nextWrap) nextWrap.style.display = 'block';
    }

    function nextBlitz() {
        blitzIdx += 1;
        renderBlitz();
    }

    function restartBlitz() {
        blitzOrder = SERIES_DECK.map((_, i) => i).sort(() => Math.random() - 0.5);
        blitzIdx = 0;
        blitzScore = 0;
        renderBlitz();
    }

    // =========================================================================
    // GAME 2: CANLI KUVVET SERİSİ SAYI DOĞRUSU LABORATUVARI
    // =========================================================================
    const PS_PRESETS = [
        {
            name: 'Rattrapage Q5',
            formula: '$\\sum_{n=1}^{\\infty} \\frac{(x-1)^n}{n(n+1)}$',
            x0: 1, R: 1, min: -1, max: 3, step: 0.25,
            leftType: 'abs', rightType: 'abs',
            leftNote: '$x=0$: $\\sum \\frac{(-1)^n}{n(n+1)}$ → <strong>Mutlak Yakınsak</strong> (Riemann $p=2$)',
            rightNote: '$x=2$: $\\sum \\frac{1}{n(n+1)}$ → <strong>Mutlak Yakınsak</strong> (Riemann $p=2$)',
            domain: '$[0, 2]$ (Mutlak: $[0, 2]$)'
        },
        {
            name: 'Quiz 2 Q2',
            formula: '$\\sum_{n=1}^{\\infty} \\frac{n+1}{n^2+1}\\frac{(x-2)^n}{3^n}$',
            x0: 2, R: 3, min: -2.5, max: 6.5, step: 0.5,
            leftType: 'cond', rightType: 'div',
            leftNote: '$x=-1$: $\\sum (-1)^n\\frac{n+1}{n^2+1}$ → <strong>Koşullu Yakınsak</strong> (CSSA ✓, harmonik ✗)',
            rightNote: '$x=5$: $\\sum \\frac{n+1}{n^2+1} \\sim \\frac{1}{n}$ → <strong>Iraksak</strong> (harmonik)',
            domain: '$[-1, 5[$ (Mutlak: $]-1, 5[$)'
        },
        {
            name: 'Rattrapage Q5 Türevi',
            formula: '$S\'(x) = \\sum_{k=0}^{\\infty} \\frac{(x-1)^k}{k+2}$',
            x0: 1, R: 1, min: -1, max: 3, step: 0.25,
            leftType: 'cond', rightType: 'div',
            leftNote: '$x=0$: $\\sum \\frac{(-1)^k}{k+2}$ → <strong>Koşullu Yakınsak</strong> (CSSA)',
            rightNote: '$x=2$: $\\sum \\frac{1}{k+2}$ → <strong>Iraksak</strong> (harmonik — türev ucu daralttı!)',
            domain: '$[0, 2[$ (Mutlak: $]0, 2[$)'
        },
        {
            name: 'Rattrapage Q1',
            formula: '$\\sum_{n=1}^{\\infty} \\left(\\frac{nx}{2n+1}\\right)^n$',
            x0: 0, R: 2, min: -3.5, max: 3.5, step: 0.25,
            leftType: 'div', rightType: 'div',
            leftNote: '$x=-2$: $|u_n| \\to e^{-1/2} \\neq 0$ → <strong>Iraksak</strong> (kaba ıraksaklık)',
            rightNote: '$x=2$: $|u_n| \\to e^{-1/2} \\neq 0$ → <strong>Iraksak</strong> (kaba ıraksaklık)',
            domain: '$]-2, 2[$ (Mutlak: $]-2, 2[$)'
        }
    ];
    let psActive = 0;

    function selectPowerPreset(idx) {
        psActive = idx;
        document.querySelectorAll('.ser-ps-tab').forEach((b, i) => {
            b.classList.toggle('active', i === idx);
        });
        const p = PS_PRESETS[psActive];
        const sl = document.getElementById('ser-ps-slider');
        if (sl) {
            sl.min = p.min;
            sl.max = p.max;
            sl.step = p.step;
            sl.value = p.x0;
        }
        const fEl = document.getElementById('ser-ps-formula');
        if (fEl) {
            fEl.innerHTML = `${p.formula} &nbsp; | &nbsp; Merkez $x_0 = ${p.x0}$, Yarıçap $R = ${p.R}$ &nbsp; | &nbsp; Küme: <strong>${p.domain}</strong>`;
            renderMath(fEl);
        }
        updatePowerSim();
    }

    function updatePowerSim() {
        const sl = document.getElementById('ser-ps-slider');
        if (!sl) return;
        const p = PS_PRESETS[psActive];
        const x = parseFloat(sl.value);
        const dist = Math.abs(x - p.x0);
        const left = p.x0 - p.R;
        const right = p.x0 + p.R;

        const lbl = document.getElementById('ser-ps-xval');
        if (lbl) lbl.textContent = x.toFixed(2);
        const dLbl = document.getElementById('ser-ps-dist');
        if (dLbl) dLbl.textContent = `${dist.toFixed(2)} ${dist < p.R - 1e-6 ? '<' : Math.abs(dist - p.R) < 1e-6 ? '=' : '>'} R (${p.R})`;

        // Map x in [min, max] to SVG [24, 296]
        const toX = v => 24 + ((v - p.min) / (p.max - p.min)) * 272;
        const xL = toX(left), xR = toX(right), x0px = toX(p.x0), xCur = toX(x);

        const svg = document.getElementById('ser-ps-svg');
        if (svg) {
            const leftFill = p.leftType === 'div' ? '#ffffff' : (p.leftType === 'cond' ? '#f59e0b' : '#10b981');
            const leftStroke = p.leftType === 'div' ? '#ef4444' : (p.leftType === 'cond' ? '#d97706' : '#059669');
            const rightFill = p.rightType === 'div' ? '#ffffff' : (p.rightType === 'cond' ? '#f59e0b' : '#10b981');
            const rightStroke = p.rightType === 'div' ? '#ef4444' : (p.rightType === 'cond' ? '#d97706' : '#059669');

            let dotColor = '#ef4444';
            if (dist < p.R - 1e-6) dotColor = '#10b981';
            else if (Math.abs(x - left) < 1e-6) dotColor = p.leftType === 'div' ? '#ef4444' : (p.leftType === 'cond' ? '#f59e0b' : '#10b981');
            else if (Math.abs(x - right) < 1e-6) dotColor = p.rightType === 'div' ? '#ef4444' : (p.rightType === 'cond' ? '#f59e0b' : '#10b981');

            svg.innerHTML = `
                <line x1="16" y1="42" x2="304" y2="42" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
                <line x1="${xL.toFixed(1)}" y1="42" x2="${xR.toFixed(1)}" y2="42" stroke="#10b981" stroke-width="7" stroke-linecap="round" opacity="0.85"/>
                <line x1="${x0px.toFixed(1)}" y1="32" x2="${x0px.toFixed(1)}" y2="52" stroke="#2563eb" stroke-width="2" stroke-dasharray="3,2"/>
                <circle cx="${xL.toFixed(1)}" cy="42" r="6.5" fill="${leftFill}" stroke="${leftStroke}" stroke-width="2.5"/>
                <circle cx="${xR.toFixed(1)}" cy="42" r="6.5" fill="${rightFill}" stroke="${rightStroke}" stroke-width="2.5"/>
                <circle cx="${xCur.toFixed(1)}" cy="42" r="8" fill="${dotColor}" stroke="#ffffff" stroke-width="2.5"/>
                <text x="${xL.toFixed(1)}" y="66" text-anchor="middle" font-size="11" fill="currentColor">${left}</text>
                <text x="${x0px.toFixed(1)}" y="24" text-anchor="middle" font-size="10.5" fill="#2563eb" font-weight="700">x₀=${p.x0}</text>
                <text x="${xR.toFixed(1)}" y="66" text-anchor="middle" font-size="11" fill="currentColor">${right}</text>
                <text x="${xCur.toFixed(1)}" y="14" text-anchor="middle" font-size="11" fill="${dotColor}" font-weight="700">x=${x.toFixed(2)}</text>`;
        }

        const st = document.getElementById('ser-ps-status');
        if (st) {
            if (dist < p.R - 1e-6) {
                st.className = 'gt-br-status gt-br-indiff';
                st.innerHTML = `🟢 <strong>MUTLAK YAKINSAK!</strong> $|x - ${p.x0}| = ${dist.toFixed(2)} < R = ${p.R}$ → Açık aralığın içindesin, garanti yakınsak!`;
            } else if (Math.abs(x - left) < 1e-6) {
                st.className = 'gt-br-status ' + (p.leftType === 'div' ? 'gt-fb-err' : p.leftType === 'cond' ? 'gt-br-alt' : 'gt-br-indiff');
                st.innerHTML = '🎯 <strong>SOL UÇ NOKTA:</strong> ' + p.leftNote;
            } else if (Math.abs(x - right) < 1e-6) {
                st.className = 'gt-br-status ' + (p.rightType === 'div' ? 'gt-fb-err' : p.rightType === 'cond' ? 'gt-br-alt' : 'gt-br-indiff');
                st.innerHTML = '🎯 <strong>SAĞ UÇ NOKTA:</strong> ' + p.rightNote;
            } else {
                st.className = 'gt-br-status gt-fb-err';
                st.innerHTML = `🔴 <strong>KESİN IRAKSAK!</strong> $|x - ${p.x0}| = ${dist.toFixed(2)} > R = ${p.R}$ → Yarıçap dışındasın!`;
            }
            renderMath(st);
        }
    }

    // =========================================================================
    // GAME 3: TD 13-14 TUZAK DEDEKTİFİ (Karşı-Örnek Boss Savaşı!)
    // =========================================================================
    const TRAP_DECK = [
        {
            tag: 'TD 13 • Ex 4',
            expr: '$$f(x,y) = \\frac{y^2}{x} \\;\\; (x\\neq 0), \\quad f(0,y)=0$$',
            ans: 'notcont',
            why: 'Her yönde yönlü türevi ($b^2/a$) VAR ama $x = y^2$ parabolünde $f(y^2,y) = 1 \\neq 0$ $\\implies$ <strong>SÜREKLİ BİLE DEĞİL!</strong>'
        },
        {
            tag: 'TD 13 • Ex 5a & TD 14 • Ex 4',
            expr: '$$f(x,y) = \\frac{x^2 y}{x^2+y^2} \\;\\; ((x,y)\\neq(0,0)), \\quad f(0,0)=0$$',
            ans: 'cont_nodiff',
            why: '$|f| \\le |y| \\to 0$ (SÜREKLİ!), ama $D_{(1,1)}f(0,0) = \\frac{1}{2} \\neq 0$ (lineer değil!) $\\implies$ <strong>Sürekli, ama Diff DEĞİL!</strong>'
        },
        {
            tag: 'TD 13 • Ex 5b',
            expr: '$$g(x,y) = \\frac{x^2 y^2}{x^2+y^2} \\;\\; ((x,y)\\neq(0,0)), \\quad g(0,0)=0$$',
            ans: 'c1',
            why: 'Pay derecesi 4, payda 2 (fark 2)! $|\\partial_x g| = \\frac{2|x|y^4}{(x^2+y^2)^2} \\le 2|x| \\to 0$ $\\implies$ <strong>Hem Diff Hem $\\mathcal{C}^1$!</strong>'
        },
        {
            tag: 'TD 13 • Ex 6 (Efsane Tuzak!)',
            expr: '$$f(x,y) = \\frac{x^3 y}{x^4+y^2} \\;\\; ((x,y)\\neq(0,0)), \\quad f(0,0)=0$$',
            ans: 'cont_nodiff',
            why: '$|f| \\le |x|/2 \\to 0$ (sürekli) + TÜM yönlü türevleri $0$, AMA $y=x^2$ yolunda $\\frac{|f(x,x^2)|}{\\sqrt{x^2+x^4}} \\to \\frac{1}{2} \\neq 0$ $\\implies$ <strong>Sürekli, ama Diff DEĞİL!</strong>'
        },
        {
            tag: 'TD 14 • Ex 4',
            expr: '$$f(x,y) = \\frac{x^3 y}{x^6+y^2} \\;\\; ((x,y)\\neq(0,0)), \\quad f(0,0)=0$$',
            ans: 'notcont',
            why: 'TÜM yönlü türevleri $0$ ama $y = x^3$ eğrisinde $f(x, x^3) = \\frac{1}{2} \\neq 0$ $\\implies$ <strong>SÜREKLİ BİLE DEĞİL!</strong>'
        },
        {
            tag: 'TD 14 • Ex 5 (C¹ Tuzağı!)',
            expr: '$$f(x,y) = x^2\\sin\\!\\left(\\frac{1}{x}\\right) + y^2 \\;\\; (x\\neq 0), \\quad f(0,y)=y^2$$',
            ans: 'diff_noc1',
            why: '$\\frac{|f(h,k)|}{\\sqrt{h^2+k^2}} \\le \\sqrt{h^2+k^2} \\to 0$ (DİFERANSİYELLENEBİLİR!), AMA $\\partial_x f = 2x\\sin(1/x) - \\cos(1/x)$ süreksiz $\\implies$ <strong>Diff, ama $\\mathcal{C}^1$ DEĞİL!</strong>'
        },
        {
            tag: 'TD 13 • Ex 7',
            expr: '$$f(x,y) = \\frac{\\sin(xy)}{x} \\;\\; (x\\neq 0), \\quad f(0,y)=y$$',
            ans: 'c1',
            why: '$\\partial_y f = \\cos(xy) \\to 1$ ve $\\partial_x f = \\frac{xy\\cos(xy)-\\sin(xy)}{x^2} \\to 0$ sürekli $\\implies$ <strong>Hem Diff Hem $\\mathcal{C}^1$!</strong>'
        },
        {
            tag: 'Rattrapage Q4(c) • Limit Tuzağı',
            expr: '$$f(x,y) = \\frac{x^3}{x^2-y^2} \\;\\; (|x|\\neq|y|), \\quad 0 \\;\\; (|x|=|y|)$$',
            ans: 'notcont',
            why: '$y = x - x^2$ yolunda $f(x, x-x^2) = \\frac{1}{2-x} \\to \\frac{1}{2} \\neq 0$ (limit bile yok!) $\\implies$ <strong>SÜREKLİ BİLE DEĞİL!</strong>'
        }
    ];

    let trapIdx = 0;
    let trapScore = 0;
    let trapOrder = TRAP_DECK.map((_, i) => i);

    function renderTrap() {
        const box = document.getElementById('ser-trap-stage');
        if (!box) return;
        if (trapIdx >= trapOrder.length) {
            const pct = Math.round((trapScore / trapOrder.length) * 100);
            box.innerHTML = `
                <div style="text-align:center; padding:16px 8px;">
                    <div style="font-size:2rem; margin-bottom:6px;">${pct >= 80 ? '🕵️‍♂️🏆' : '🎯'}</div>
                    <div style="font-size:1.15rem; font-weight:700; color:var(--text-main);">Tuzak Dedektifi Tamamlandı: ${trapScore} / ${trapOrder.length} (%${pct})</div>
                    <p style="font-size:0.88rem; color:var(--text-secondary); margin:8px 0 14px;">${pct >= 80 ? 'TD 13–14 karşı-örneklerinin tamamını söktün! Meral Hoca bunlardan hangisini sorsa 10 saniyede teşhis edersin.' : 'Bu 8 fonksiyon finalin kalbi — 1 tur daha karıştırıp 8/8 yap!'}</p>
                    <button type="button" class="gt-action-btn" onclick="SerilerGame.restartTrap()">🔀 Karıştır &amp; Tekrar Oyna</button>
                </div>`;
            return;
        }
        const item = TRAP_DECK[trapOrder[trapIdx]];
        const prog = Math.round((trapIdx / trapOrder.length) * 100);
        box.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.8rem; color:var(--text-secondary); margin-bottom:6px;">
                <span>Boss <strong>${trapIdx + 1}/${trapOrder.length}</strong> • <span style="color:#ec4899; font-weight:600;">${item.tag}</span></span>
                <span>Skor: <strong>${trapScore}</strong></span>
            </div>
            <div style="height:6px; background:rgba(148,163,184,0.22); border-radius:99px; overflow:hidden; margin-bottom:12px;">
                <div style="height:100%; width:${prog}%; background:linear-gradient(90deg,#ec4899,#8b5cf6); transition:width 0.3s;"></div>
            </div>
            <div style="text-align:center; font-size:1.05rem; padding:12px 10px; background:rgba(15,23,42,0.04); border:1px solid var(--border-color); border-radius:8px; margin-bottom:12px;">
                ${item.expr}
                <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">$(0,0)$ noktasında ulaştığı <strong>EN YÜKSEK</strong> basamak hangisi?</div>
            </div>
            <div class="gt-btn-row" id="ser-trap-btns">
                <button type="button" class="gt-opt-btn" onclick="SerilerGame.answerTrap('notcont', this)">🔴 Sürekli Bile Değil</button>
                <button type="button" class="gt-opt-btn" onclick="SerilerGame.answerTrap('cont_nodiff', this)">🟡 Sürekli, Diff Değil</button>
                <button type="button" class="gt-opt-btn" onclick="SerilerGame.answerTrap('diff_noc1', this)">🔵 Diff, ama C¹ Değil</button>
                <button type="button" class="gt-opt-btn" onclick="SerilerGame.answerTrap('c1', this)">🟢 Hem Diff Hem C¹</button>
            </div>
            <div id="ser-trap-fb" class="gt-feedback" style="display:none; margin-top:10px;"></div>
            <div id="ser-trap-next" style="display:none; margin-top:10px; text-align:right;">
                <button type="button" class="gt-action-btn" onclick="SerilerGame.nextTrap()">Sonraki Fonksiyon →</button>
            </div>`;
        renderMath(box);
    }

    function answerTrap(choice, btn) {
        const item = TRAP_DECK[trapOrder[trapIdx]];
        const btns = document.getElementById('ser-trap-btns');
        if (btns) btns.querySelectorAll('button').forEach(b => { b.disabled = true; b.style.pointerEvents = 'none'; });
        const fb = document.getElementById('ser-trap-fb');
        const nextWrap = document.getElementById('ser-trap-next');
        if (choice === item.ans) {
            btn.classList.add('gt-correct');
            trapScore += 1;
            addXP(30);
            if (fb) {
                fb.className = 'gt-feedback gt-fb-ok';
                fb.innerHTML = '✅ <strong>Tam İsabet! (+30 XP)</strong> ' + item.why;
                fb.style.display = 'block';
                renderMath(fb);
            }
        } else {
            btn.classList.add('gt-wrong');
            resetStreak();
            if (fb) {
                fb.className = 'gt-feedback gt-fb-err';
                fb.innerHTML = '❌ <strong>Tuzağa Düştün!</strong> ' + item.why;
                fb.style.display = 'block';
                renderMath(fb);
            }
        }
        if (nextWrap) nextWrap.style.display = 'block';
    }

    function nextTrap() {
        trapIdx += 1;
        renderTrap();
    }

    function restartTrap() {
        trapOrder = TRAP_DECK.map((_, i) => i).sort(() => Math.random() - 0.5);
        trapIdx = 0;
        trapScore = 0;
        renderTrap();
    }

    // =========================================================================
    // GAME 4: TD 14 Ex 8 CANLI GRADYAN & TEĞET PUSULASI (T = 100 - x² - 2y², A=(2,3))
    // =========================================================================
    let compassBadges = { max: false, min: false, zero: false };

    function updateGradientCompass() {
        const sl = document.getElementById('ser-grad-angle');
        if (!sl) return;
        const deg = parseFloat(sl.value) || 0;
        const rad = (deg * Math.PI) / 180;
        const ux = Math.cos(rad);
        const uy = Math.sin(rad);

        // ∇T(2,3) = (-4, -12), norm = 4√10 ≈ 12.6491
        const gx = -4, gy = -12;
        const normG = Math.hypot(gx, gy);
        const du = gx * ux + gy * uy;

        const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
        setTxt('ser-grad-deg', `${Math.round(deg)}°`);
        setTxt('ser-grad-u', `(${ux.toFixed(2)}, ${uy.toFixed(2)})`);
        setTxt('ser-grad-du', (du >= 0 ? '+' : '') + du.toFixed(2));

        // Update SVG arrow (Origin A=(130,105), vector length 68px)
        const arrow = document.getElementById('ser-grad-u-line');
        const tip = document.getElementById('ser-grad-u-dot');
        if (arrow && tip) {
            const tx = 130 + ux * 68;
            const ty = 105 - uy * 68;
            arrow.setAttribute('x2', tx.toFixed(1));
            arrow.setAttribute('y2', ty.toFixed(1));
            tip.setAttribute('cx', tx.toFixed(1));
            tip.setAttribute('cy', ty.toFixed(1));
            const color = Math.abs(du) < 0.7 ? '#f59e0b' : (du > 0 ? '#10b981' : '#ef4444');
            arrow.setAttribute('stroke', color);
            tip.setAttribute('fill', color);
        }

        const st = document.getElementById('ser-grad-status');
        if (st) {
            if (du >= normG - 0.35) {
                if (!compassBadges.max) { compassBadges.max = true; addXP(30); }
                st.className = 'gt-br-status gt-br-indiff';
                st.innerHTML = '🏆 <strong>EN HIZLI ARTIŞ YÖNÜNÜ YAKALADIN!</strong> $\\mathbf{u}_+ = (-\\frac{1}{\\sqrt{10}}, -\\frac{3}{\\sqrt{10}}) \\approx (-0.32, -0.95)$ — $D_{\\mathbf{u}}T(A) = +4\\sqrt{10} \\approx +12.65$!';
            } else if (du <= -normG + 0.35) {
                if (!compassBadges.min) { compassBadges.min = true; addXP(30); }
                st.className = 'gt-br-status gt-fb-err';
                st.innerHTML = '🏆 <strong>EN HIZLI AZALIŞ YÖNÜNÜ YAKALADIN!</strong> $\\mathbf{u}_- = (+\\frac{1}{\\sqrt{10}}, +\\frac{3}{\\sqrt{10}}) \\approx (0.32, 0.95)$ — $D_{\\mathbf{u}}T(A) = -4\\sqrt{10} \\approx -12.65$!';
            } else if (Math.abs(du) < 0.55) {
                if (!compassBadges.zero) { compassBadges.zero = true; addXP(30); }
                st.className = 'gt-br-status gt-br-alt';
                st.innerHTML = '🏆 <strong>SIFIR DEĞİŞİM (TEĞET) YÖNÜNÜ YAKALADIN!</strong> $\\mathbf{u} \\perp \\nabla T(A) \\implies D_{\\mathbf{u}}T(A) = 0$ (elipse teğet)! Unutma: bu yönde düz gidersen $T(\\gamma(t)) = 78 - 1.1t^2$ azalır!';
            } else if (du > 0) {
                st.className = 'gt-br-status gt-br-indiff';
                st.innerHTML = `📈 Sıcaklık artıyor ($D_{\\mathbf{u}}T(A) = +${du.toFixed(2)}$). <strong>252°</strong> civarına getirip maksimumu ($+12.65$) yakala!`;
            } else {
                st.className = 'gt-br-status gt-fb-err';
                st.innerHTML = `📉 Sıcaklık azalıyor ($D_{\\mathbf{u}}T(A) = ${du.toFixed(2)}$). <strong>72°</strong> civarı en hızlı azalış, <strong>162° / 342°</strong> sıfır teğet!`;
            }
            renderMath(st);
        }

        const bEl = document.getElementById('ser-grad-badges');
        if (bEl) {
            bEl.innerHTML = [
                `<span style="padding:3px 8px; border-radius:99px; font-size:0.78rem; font-weight:600; background:${compassBadges.max ? 'rgba(16,185,129,0.18); color:#059669' : 'rgba(148,163,184,0.15); color:var(--text-secondary)'};">${compassBadges.max ? '✅' : '⬜'} Max Artış (~252°)</span>`,
                `<span style="padding:3px 8px; border-radius:99px; font-size:0.78rem; font-weight:600; background:${compassBadges.min ? 'rgba(239,68,68,0.16); color:#dc2626' : 'rgba(148,163,184,0.15); color:var(--text-secondary)'};">${compassBadges.min ? '✅' : '⬜'} Max Azalış (~72°)</span>`,
                `<span style="padding:3px 8px; border-radius:99px; font-size:0.78rem; font-weight:600; background:${compassBadges.zero ? 'rgba(245,158,11,0.18); color:#d97706' : 'rgba(148,163,184,0.15); color:var(--text-secondary)'};">${compassBadges.zero ? '✅' : '⬜'} Teğet Sıfır (~162°/342°)</span>`
            ].join(' ');
        }
    }

    // =========================================================================
    // TD 11: LIVE 2D NORM & UNIT BALL EXPLORER (B1 ⊂ B2 ⊂ B∞)
    // =========================================================================
    function updateNormSim() {
        const xEl = document.getElementById('ser-norm-x');
        const yEl = document.getElementById('ser-norm-y');
        if (!xEl || !yEl) return;
        const x = parseFloat(xEl.value) || 0;
        const y = parseFloat(yEl.value) || 0;
        const n1 = Math.abs(x) + Math.abs(y);
        const n2 = Math.hypot(x, y);
        const nInf = Math.max(Math.abs(x), Math.abs(y));

        const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
        setTxt('ser-norm-x-lbl', x.toFixed(2));
        setTxt('ser-norm-y-lbl', y.toFixed(2));
        setTxt('ser-n1-val', n1.toFixed(2));
        setTxt('ser-n2-val', n2.toFixed(2));
        setTxt('ser-ninf-val', nInf.toFixed(2));

        const dot = document.getElementById('ser-ball-dot');
        if (dot) {
            const cx = Math.max(15, Math.min(245, 130 + x * 80));
            const cy = Math.max(15, Math.min(245, 130 - y * 80));
            dot.setAttribute('cx', cx.toFixed(1));
            dot.setAttribute('cy', cy.toFixed(1));
        }

        const badge = document.getElementById('ser-ball-status');
        if (badge) {
            const in1 = n1 < 1, in2 = n2 < 1, inInf = nInf < 1;
            const tags = [
                `<strong style="color:${in1 ? '#059669' : '#ef4444'}">B₁(0,1): ${in1 ? 'İÇİNDE ✓' : 'DIŞINDA ✗'}</strong>`,
                `<strong style="color:${in2 ? '#059669' : '#ef4444'}">B₂(0,1): ${in2 ? 'İÇİNDE ✓' : 'DIŞINDA ✗'}</strong>`,
                `<strong style="color:${inInf ? '#059669' : '#ef4444'}">B∞(0,1): ${inInf ? 'İÇİNDE ✓' : 'DIŞINDA ✗'}</strong>`
            ].join(' &nbsp;|&nbsp; ');
            badge.innerHTML = `${tags}<br><span style="font-size:0.84rem; color:var(--text-secondary);">Eşitsizlik zinciri her zaman korunur: <strong>‖x‖∞ (${nInf.toFixed(2)}) ≤ ‖x‖₂ (${n2.toFixed(2)}) ≤ ‖x‖₁ (${n1.toFixed(2)}) ≤ 2‖x‖∞ (${(2 * nInf).toFixed(2)})</strong></span>`;
        }
    }

    // =========================================================================
    // TD 12: LIVE α-PARAMETER POLAR LIMIT SIMULATOR — f_α(x,y) = xy / (x²+y²)^α
    // =========================================================================
    function updateAlphaSim() {
        const aEl = document.getElementById('ser-alpha-slider');
        const rEl = document.getElementById('ser-r-slider');
        if (!aEl || !rEl) return;
        const alpha = parseFloat(aEl.value);
        const r = parseFloat(rEl.value);
        const exp = 2 - 2 * alpha;
        const valDiag = 0.5 * Math.pow(r, exp);

        const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
        setTxt('ser-alpha-val', alpha.toFixed(2));
        setTxt('ser-r-val', r.toFixed(3));
        setTxt('ser-exp-val', exp.toFixed(2));
        setTxt('ser-diag-val', valDiag > 9999 ? '∞ (patlıyor!)' : valDiag.toFixed(4));

        const status = document.getElementById('ser-alpha-status');
        if (status) {
            if (alpha < 0.99) {
                status.className = 'gt-br-status gt-br-indiff';
                status.innerHTML = `✅ <strong>0 &lt; α &lt; 1 (2 − 2α = ${exp.toFixed(2)} &gt; 0):</strong> $|f_\\alpha| \\le \\frac{1}{2} r^{${exp.toFixed(2)}} \\xrightarrow{r \\to 0^+} 0$ (θ'dan bağımsız üniform!) $\\implies$ <strong>LİMİT VARDIR ve 0'dır!</strong>`;
            } else if (Math.abs(alpha - 1) <= 0.02) {
                status.className = 'gt-br-status gt-br-alt';
                status.innerHTML = `⚠️ <strong>α = 1 (2 − 2α = 0 — KRİTİK SINIR!):</strong> $f_1(r,\\theta) = \\frac{1}{2}\\sin(2\\theta)$ — $r$ tamamen sadeleşti! Eksenlerde $0$, $y=x$'te $0.5000$ $\\implies$ <strong>LİMİT YOKTUR!</strong>`;
            } else {
                status.className = 'gt-br-status gt-fb-err';
                status.innerHTML = `❌ <strong>α &gt; 1 (2 − 2α = ${exp.toFixed(2)} &lt; 0):</strong> Eksenlerde $0$, ancak $y=x$ boyunca $\\frac{1}{2} r^{${exp.toFixed(2)}} \\to +\\infty$ $\\implies$ <strong>LİMİT YOKTUR!</strong>`;
            }
            renderMath(status);
        }
    }

    function hydrateAll() {
        syncHUD(false);
        if (document.getElementById('ser-norm-x')) updateNormSim();
        if (document.getElementById('ser-alpha-slider')) updateAlphaSim();
        if (document.getElementById('ser-blitz-stage')) renderBlitz();
        if (document.getElementById('ser-ps-slider')) selectPowerPreset(psActive);
        if (document.getElementById('ser-trap-stage')) renderTrap();
        if (document.getElementById('ser-grad-angle')) updateGradientCompass();
    }

    return {
        quickQuiz,
        answerBlitz,
        nextBlitz,
        restartBlitz,
        selectPowerPreset,
        updatePowerSim,
        answerTrap,
        nextTrap,
        restartTrap,
        updateGradientCompass,
        updateNormSim,
        updateAlphaSim,
        hydrateAll
    };
})();
