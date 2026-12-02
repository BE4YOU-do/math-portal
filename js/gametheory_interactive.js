/**
 * INF354 • Game Theory Interactive & Gamified Learning Engine
 * Covers: Classification Matching, Interactive IEDS Board, Pure NE Hunter,
 * Live Mixed-Strategy Indifference Slider, and Cournot Duopoly & Cartel Betrayal Simulator.
 */
window.GTGame = (function () {
    let xp = 0;
    let streak = 0;
    try {
        xp = parseInt(localStorage.getItem('inf354_gt_xp') || '0', 10) || 0;
    } catch (e) {}

    function syncHUD(gained) {
        try {
            localStorage.setItem('inf354_gt_xp', String(xp));
        } catch (e) {}
        document.querySelectorAll('.gt-xp-val').forEach(el => {
            el.textContent = xp;
        });
        document.querySelectorAll('.gt-streak-val').forEach(el => {
            el.textContent = streak;
        });
        if (gained) {
            document.querySelectorAll('.gt-score-pill').forEach(pill => {
                pill.classList.add('gt-pulse');
                setTimeout(() => pill.classList.remove('gt-pulse'), 420);
            });
        }
    }

    function addXP(points) {
        xp += points;
        streak += 1;
        syncHUD(true);
    }

    function resetStreak() {
        streak = 0;
        syncHUD(false);
    }

    // =========================================================================
    // 1. MODULE 1: MATCHING GAME (4'lü Bilgi-Zaman-Denge) & QUICK QUIZ
    // =========================================================================
    let selectedMatch = null;

    function matchTile(btn, pairId) {
        if (btn.classList.contains('matched')) return;
        const board = btn.closest('.gt-match-board');
        if (!board) return;

        if (!selectedMatch || selectedMatch.board !== board) {
            if (selectedMatch && selectedMatch.el) selectedMatch.el.classList.remove('selected');
            selectedMatch = { el: btn, pairId, board };
            btn.classList.add('selected');
            return;
        }

        if (selectedMatch.el === btn) {
            btn.classList.remove('selected');
            selectedMatch = null;
            return;
        }

        // Prevent clicking two from same side
        if (selectedMatch.el.getAttribute('data-side') === btn.getAttribute('data-side')) {
            selectedMatch.el.classList.remove('selected');
            selectedMatch = { el: btn, pairId, board };
            btn.classList.add('selected');
            return;
        }

        if (selectedMatch.pairId === pairId) {
            selectedMatch.el.classList.remove('selected');
            selectedMatch.el.classList.add('matched');
            btn.classList.add('matched');
            addXP(20);
            selectedMatch = null;

            const total = parseInt(board.getAttribute('data-pairs') || '4', 10);
            if (board.querySelectorAll('.matched').length >= total * 2) {
                const win = board.parentElement.querySelector('.gt-match-win');
                if (win) win.style.display = 'block';
            }
        } else {
            resetStreak();
            const prev = selectedMatch.el;
            btn.classList.add('shake-wrong');
            prev.classList.add('shake-wrong');
            setTimeout(() => {
                btn.classList.remove('shake-wrong');
                prev.classList.remove('shake-wrong', 'selected');
            }, 500);
            selectedMatch = null;
        }
    }

    function resetMatch(btn) {
        const arena = btn.closest('.gt-arena');
        if (!arena) return;
        arena.querySelectorAll('.gt-tile').forEach(t => t.classList.remove('matched', 'selected', 'shake-wrong'));
        const win = arena.querySelector('.gt-match-win');
        if (win) win.style.display = 'none';
        selectedMatch = null;
    }

    function quickQuiz(btn, isCorrect, msg) {
        const card = btn.closest('.gt-quiz-card');
        if (!card) return;
        card.querySelectorAll('.gt-opt-btn').forEach(b => {
            b.disabled = true;
            b.style.pointerEvents = 'none';
        });
        const fb = card.querySelector('.gt-feedback');
        if (isCorrect) {
            btn.classList.add('gt-correct');
            addXP(15);
            if (fb) {
                fb.className = 'gt-feedback gt-fb-ok';
                fb.innerHTML = '✅ <strong>Doğru! (+15 XP)</strong> ' + msg;
                fb.style.display = 'block';
            }
        } else {
            btn.classList.add('gt-wrong');
            resetStreak();
            if (fb) {
                fb.className = 'gt-feedback gt-fb-err';
                fb.innerHTML = '❌ <strong>Dikkat!</strong> ' + msg;
                fb.style.display = 'block';
            }
        }
    }

    // =========================================================================
    // 2. MODULE 2: INTERACTIVE IEDS ELIMINATION BOARD (Örnek 2)
    // =========================================================================
    const iedsState = { step: 0 }; // 0: start, 1: Sağ eliminated, 2: Aşağı eliminated, 3: Sol eliminated -> DONE

    function renderIEDS() {
        const board = document.getElementById('gt-ieds-board');
        if (!board) return;
        const s = iedsState.step;
        board.querySelectorAll('[data-col="sag"]').forEach(el => el.classList.toggle('gt-elim', s >= 1));
        board.querySelectorAll('[data-row="asagi"]').forEach(el => el.classList.toggle('gt-elim', s >= 2));
        board.querySelectorAll('[data-col="sol"]').forEach(el => el.classList.toggle('gt-elim', s >= 3));
        board.querySelectorAll('[data-cell="yukari-orta"]').forEach(el => el.classList.toggle('gt-ne-win', s >= 3));

        const stepLabel = document.getElementById('gt-ieds-step-label');
        if (stepLabel) {
            const labels = [
                'Adım 1/3: İlk olarak hangi strateji mutlak domine ediliyor? Aşağıdan seç!',
                'Adım 2/3: Sağ sütunu elendi! Kalan 2×2 matriste şimdi hangi strateji domine ediliyor?',
                'Adım 3/3: Aşağı satırı elendi! Kalan 1×2 matriste Oyuncu 2 hangisini eler?',
                '🏆 TAMAMLANDI! Tekil IEDS Dengesi bulundu: (Yukarı, Orta) → (1, 2)!'
            ];
            stepLabel.textContent = labels[s] || labels[0];
        }
    }

    function iedsTry(choice) {
        const fb = document.getElementById('gt-ieds-fb');
        const s = iedsState.step;
        if (s >= 3) return;

        const expected = ['sag', 'asagi', 'sol'][s];
        const okMsgs = [
            'Harika (+20 XP)! Oyuncu 2 için <strong>Sağ</strong> (1, 0), <strong>Orta</strong> (2, 1) tarafından her satırda kesin domine ediliyor (2>1 ve 1>0). Sağ silindi!',
            'Mükemmel (+20 XP)! Sağ gidince kalan Sol/Orta sütunlarında Oyuncu 1 için <strong>Yukarı</strong> (1, 1), <strong>Aşağı</strong> (0, 0)\'yı kesin domine ediyor. Aşağı silindi!',
            '🏆 Tebrikler (+30 XP)! Yukarı satırında Oyuncu 2 için Orta (2) > Sol (0) olduğundan <strong>Sol</strong> silindi. Tekil Denge: <strong>(Yukarı, Orta) = (1, 2)</strong>!'
        ];
        const errReasons = {
            yukari: 'Yukarı silinemez! Sol ve Orta sütunlarında Yukarı (1) > Aşağı (0) kazandırır.',
            asagi: s === 0
                ? 'Henüz erken! Sağ sütun dururken Aşağı (2) > Yukarı (0) olduğu için Aşağı domine edilmiyor. Önce Oyuncu 2\'nin sütunlarına bak!'
                : 'Aşağı zaten elendi!',
            sol: s < 2
                ? 'Sol silinemez! Aşağı satırında Sol (3) Oyuncu 2\'nin en yüksek getirisini veriyor.'
                : 'Sol zaten elendi!',
            orta: 'Orta asla silinemez! Yukarı satırında Oyuncu 2\'ye en yüksek getiriyi (2) verir.',
            sag: 'Sağ zaten elendi!'
        };

        if (choice === expected) {
            iedsState.step += 1;
            addXP(iedsState.step === 3 ? 30 : 20);
            renderIEDS();
            if (fb) {
                fb.className = 'gt-feedback gt-fb-ok';
                fb.innerHTML = '✅ ' + okMsgs[s];
                fb.style.display = 'block';
            }
        } else {
            resetStreak();
            if (fb) {
                fb.className = 'gt-feedback gt-fb-err';
                fb.innerHTML = '❌ ' + (errReasons[choice] || 'Bu strateji şu an mutlak domine edilmiyor, tekrar dene!');
                fb.style.display = 'block';
            }
        }
    }

    function iedsReset() {
        iedsState.step = 0;
        renderIEDS();
        const fb = document.getElementById('gt-ieds-fb');
        if (fb) fb.style.display = 'none';
    }

    // =========================================================================
    // 3. MODULE 3: PURE NASH EQUILIBRIUM HUNTER (Click Cells!)
    // =========================================================================
    const NE_GAMES = {
        hawk: {
            title: 'Şahin–Güvercin (Örnek 3)',
            p1: 'Hayvan 1', p2: 'Hayvan 2',
            rows: ['Güvercin', 'Şahin'], cols: ['Güvercin', 'Şahin'],
            payoffs: [['(3, 3)', '(1, 4)'], ['(4, 1)', '(0, 0)']],
            ne: ['0-1', '1-0'],
            explain: 'İki anti-koordinasyon Saf NE vardır: <strong>(Güvercin, Şahin) → (1,4)</strong> ve <strong>(Şahin, Güvercin) → (4,1)</strong>. (3,3)\'te her iki taraf Şahin\'e sapıp 4 almak ister!'
        },
        battle: {
            title: 'Cinsiyetlerin Savaşı (Örnek 8)',
            p1: 'Chris', p2: 'Pat',
            rows: ['Opera', 'Futbol'], cols: ['Opera', 'Futbol'],
            payoffs: [['(2, 1)', '(0, 0)'], ['(0, 0)', '(1, 2)']],
            ne: ['0-0', '1-1'],
            explain: 'İki koordinasyon Saf NE vardır: <strong>(Opera, Opera) → (2,1)</strong> ve <strong>(Futbol, Futbol) → (1,2)</strong>.'
        },
        ex4: {
            title: 'IEDS\'nin Çözemediği 2×3 Oyun (Örnek 4)',
            p1: 'Oyuncu 1', p2: 'Oyuncu 2',
            rows: ['Yukarı', 'Aşağı'], cols: ['Sol', 'Orta', 'Sağ'],
            payoffs: [['(1, 0)', '(1, 2)', '(0, 1)'], ['(0, 3)', '(0, 1)', '(2, 2)']],
            ne: ['0-1'],
            explain: 'Tek Saf NE: <strong>(Yukarı, Orta) → (1, 2)</strong>! Dikkat: (Aşağı, Sağ) = (2,2) NE değildir çünkü Oyuncu 2 tek başına Sol\'a kayıp 2→3 yapabilir!'
        },
        pennies: {
            title: 'Eşleşen Paralar (Örnek 9 — Tuzak!)',
            p1: 'Oyuncu 1', p2: 'Oyuncu 2',
            rows: ['Yazı', 'Tura'], cols: ['Yazı', 'Tura'],
            payoffs: [['(-1, 1)', '(1, -1)'], ['(1, -1)', '(-1, 1)']],
            ne: [],
            explain: '<strong>Saf NE YOKTUR!</strong> Her hücrede -1 alan oyuncu tek başına hamle değiştirip +1\'e geçmek ister. Bu yüzden Karma Strateji (p=1/2, q=1/2) gerekir!'
        }
    };

    let activeNEKey = 'hawk';
    let selectedNECells = new Set();

    function renderNEGame() {
        const wrap = document.getElementById('gt-ne-table-wrap');
        if (!wrap) return;
        const g = NE_GAMES[activeNEKey];
        selectedNECells = new Set();

        document.querySelectorAll('.gt-ne-tab').forEach(t => {
            t.classList.toggle('active', t.getAttribute('data-game') === activeNEKey);
        });

        let thCols = g.cols.map(c => `<th>${c}</th>`).join('');
        let body = g.rows.map((r, ri) => {
            let p1Cell = ri === 0 ? `<th rowspan="${g.rows.length}" class="gt-p1-hdr">${g.p1}</th>` : '';
            let cells = g.cols.map((_, ci) => {
                const key = `${ri}-${ci}`;
                return `<td><button type="button" class="gt-ne-cell-btn" data-cell="${key}" onclick="GTGame.toggleNECell(this, '${key}')">${g.payoffs[ri][ci]}</button></td>`;
            }).join('');
            return `<tr>${p1Cell}<th class="gt-row-hdr">${r}</th>${cells}</tr>`;
        }).join('');

        wrap.innerHTML = `
            <table class="gt-play-table">
                <thead>
                    <tr><th colspan="2" rowspan="2"></th><th colspan="${g.cols.length}" class="gt-p2-hdr">${g.p2}</th></tr>
                    <tr>${thCols}</tr>
                </thead>
                <tbody>${body}</tbody>
            </table>
        `;
        const fb = document.getElementById('gt-ne-fb');
        if (fb) fb.style.display = 'none';
    }

    function switchNEGame(key) {
        if (!NE_GAMES[key]) return;
        activeNEKey = key;
        renderNEGame();
    }

    function toggleNECell(btn, key) {
        if (selectedNECells.has(key)) {
            selectedNECells.delete(key);
            btn.classList.remove('selected');
        } else {
            selectedNECells.add(key);
            btn.classList.add('selected');
        }
    }

    function checkNE(declareNone) {
        const g = NE_GAMES[activeNEKey];
        const fb = document.getElementById('gt-ne-fb');
        const chosen = declareNone ? [] : Array.from(selectedNECells).sort();
        const target = [...g.ne].sort();
        const isOk = chosen.length === target.length && chosen.every((v, i) => v === target[i]);

        document.querySelectorAll('#gt-ne-table-wrap .gt-ne-cell-btn').forEach(btn => {
            const k = btn.getAttribute('data-cell');
            btn.classList.remove('gt-correct', 'gt-wrong');
            if (target.includes(k)) btn.classList.add('gt-correct');
            else if (chosen.includes(k)) btn.classList.add('gt-wrong');
        });

        if (isOk) {
            addXP(25);
            if (fb) {
                fb.className = 'gt-feedback gt-fb-ok';
                fb.innerHTML = '🏆 <strong>Mükemmel! (+25 XP)</strong> ' + g.explain;
                fb.style.display = 'block';
            }
        } else {
            resetStreak();
            if (fb) {
                fb.className = 'gt-feedback gt-fb-err';
                fb.innerHTML = '⚠️ <strong>Tam isabet değil!</strong> Yeşil işaretlenen hücrelere bak: ' + g.explain;
                fb.style.display = 'block';
            }
        }
    }

    // =========================================================================
    // 4. MODULE 4: LIVE MIXED STRATEGY INDIFFERENCE SLIDER (Örnek 11)
    // =========================================================================
    function updateMixedSim(val) {
        const q = parseFloat(val);
        if (isNaN(q)) return;
        const euUst = 3 * q;
        const euAlt = 2 * (1 - q);

        const qDisp = document.getElementById('gt-mix-q-val');
        const ustVal = document.getElementById('gt-mix-ust-val');
        const altVal = document.getElementById('gt-mix-alt-val');
        const ustBar = document.getElementById('gt-mix-ust-bar');
        const altBar = document.getElementById('gt-mix-alt-bar');
        const brBadge = document.getElementById('gt-mix-br-badge');

        if (qDisp) qDisp.textContent = q.toFixed(2) + (Math.abs(q - 0.4) < 0.005 ? ' (= 2/5 🎯)' : '');
        if (ustVal) ustVal.textContent = euUst.toFixed(2);
        if (altVal) altVal.textContent = euAlt.toFixed(2);
        if (ustBar) ustBar.style.width = Math.min(100, (euUst / 3) * 100).toFixed(1) + '%';
        if (altBar) altBar.style.width = Math.min(100, (euAlt / 3) * 100).toFixed(1) + '%';

        if (brBadge) {
            if (Math.abs(q - 0.4) < 0.015) {
                brBadge.className = 'gt-br-status gt-br-indiff';
                brBadge.innerHTML = '🎯 <strong>KAYITSIZLIK NOKTASI (q = 2/5)!</strong> E[Üst] = E[Alt] = 1.20 → Oyuncu 1 her p ∈ [0, 1] ile karma oynayabilir!';
            } else if (q > 0.4) {
                brBadge.className = 'gt-br-status gt-br-ust';
                brBadge.innerHTML = '⬆️ <strong>En İyi Cevap: ÜST (p = 1)</strong> — Çünkü 3q (' + euUst.toFixed(2) + ') > 2(1−q) (' + euAlt.toFixed(2) + ')';
            } else {
                brBadge.className = 'gt-br-status gt-br-alt';
                brBadge.innerHTML = '⬇️ <strong>En İyi Cevap: ALT (p = 0)</strong> — Çünkü 2(1−q) (' + euAlt.toFixed(2) + ') > 3q (' + euUst.toFixed(2) + ')';
            }
        }
    }

    // =========================================================================
    // 5. MODULE 5: COURNOT DUOPOLY & CARTEL BETRAYAL SIMULATOR
    // P(Q) = 100 - 2(q1 + q2), c1 = c2 = 10 => R1(q2) = 22.5 - 0.5*q2
    // =========================================================================
    const cournotState = { q1: 11.25, q2: 11.25 };

    function renderCournotSim(statusNote) {
        const q1 = cournotState.q1;
        const q2 = cournotState.q2;
        const Q = q1 + q2;
        const P = Math.max(0, 100 - 2 * Q);
        const pi1 = (P - 10) * q1;
        const pi2 = (P - 10) * q2;
        const r1 = Math.max(0, 22.5 - 0.5 * q2);
        const r2 = Math.max(0, 22.5 - 0.5 * q1);

        const s1 = document.getElementById('gt-cn-q1');
        const s2 = document.getElementById('gt-cn-q2');
        if (s1) s1.value = q1;
        if (s2) s2.value = q2;

        const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
        setTxt('gt-cn-q1-lbl', q1.toFixed(2));
        setTxt('gt-cn-q2-lbl', q2.toFixed(2));
        setTxt('gt-cn-P', P.toFixed(2));
        setTxt('gt-cn-pi1', pi1.toFixed(1));
        setTxt('gt-cn-pi2', pi2.toFixed(1));
        setTxt('gt-cn-r1', r1.toFixed(2));
        setTxt('gt-cn-r2', r2.toFixed(2));

        const statusEl = document.getElementById('gt-cn-status');
        if (statusEl) {
            if (statusNote) {
                statusEl.innerHTML = statusNote;
            } else if (Math.abs(q1 - 15) < 0.2 && Math.abs(q2 - 15) < 0.2) {
                statusEl.innerHTML = '🏆 <strong>COURNOT–NASH DENGESİ (15, 15)!</strong> İki firma da birbirinin en iyi tepkisini veriyor ($P=40 > c=10$, Pareto-etkin değil).';
            } else if (Math.abs(q1 - 11.25) < 0.2 && Math.abs(q2 - 11.25) < 0.2) {
                statusEl.innerHTML = '🤝 <strong>KARTEL NOKTASI (11.25, 11.25):</strong> Kârlar yüksek (506.3) ama dikkat — Firma 1\'in en iyi tepkisi R₁(11.25) = <strong>16.88</strong>! «Kartele İhanet Et» butonuna bas!';
            } else {
                statusEl.innerHTML = `⚡ <strong>Denge-Dışı (Out-of-Equilibrium):</strong> Firma 1 için optimum <strong>${r1.toFixed(2)}</strong>, Firma 2 için optimum <strong>${r2.toFixed(2)}</strong>. «Rakip Tepki Versin» ile NE'ye yakınsamayı izle!`;
            }
        }
    }

    function setCournotQ(which, val) {
        const v = parseFloat(val);
        if (isNaN(v)) return;
        if (which === 1) cournotState.q1 = v;
        else cournotState.q2 = v;
        renderCournotSim();
    }

    function cournotCartelBetray() {
        cournotState.q2 = 11.25;
        cournotState.q1 = 16.875;
        addXP(20);
        renderCournotSim('💥 <strong>KARTELE İHANET! (+20 XP)</strong> Firma 2 anlaşmaya sadık kalıp 11.25 üretirken sen R₁(11.25) = <strong>16.88</strong> ürettin: Kârın 506.3 → <strong>569.5</strong>\'e fırladı, Firma 2\'nin kârı 379.7\'ye çöktü! İşte bu yüzden kartel NE değildir.');
    }

    function cournotBestResponseStep() {
        // Alternate / simultaneous best response towards (15, 15)
        const nextQ2 = Math.max(0, 22.5 - 0.5 * cournotState.q1);
        const nextQ1 = Math.max(0, 22.5 - 0.5 * nextQ2);
        cournotState.q2 = parseFloat(nextQ2.toFixed(2));
        cournotState.q1 = parseFloat(nextQ1.toFixed(2));
        if (Math.abs(cournotState.q1 - 15) < 0.15 && Math.abs(cournotState.q2 - 15) < 0.15) {
            cournotState.q1 = 15;
            cournotState.q2 = 15;
            addXP(25);
        }
        renderCournotSim();
    }

    function cournotResetCartel() {
        cournotState.q1 = 11.25;
        cournotState.q2 = 11.25;
        renderCournotSim();
    }

    // Auto-hydrate widgets when module HTML is injected into DOM
    function hydrateAll() {
        syncHUD(false);
        if (document.getElementById('gt-ieds-board')) renderIEDS();
        if (document.getElementById('gt-ne-table-wrap')) renderNEGame();
        const mixSlider = document.getElementById('gt-mix-q-slider');
        if (mixSlider) updateMixedSim(mixSlider.value);
        if (document.getElementById('gt-cn-q1')) renderCournotSim();
    }

    // Observe #main-content changes so widgets always initialize cleanly after module/page switches
    if (typeof window !== 'undefined' && typeof MutationObserver !== 'undefined') {
        window.addEventListener('DOMContentLoaded', () => {
            const main = document.getElementById('main-content');
            if (main) {
                const obs = new MutationObserver(() => {
                    if (main.querySelector('.gt-arena')) {
                        hydrateAll();
                    }
                });
                obs.observe(main, { childList: true, subtree: false });
            }
            hydrateAll();
        });
    }

    return {
        matchTile,
        resetMatch,
        quickQuiz,
        iedsTry,
        iedsReset,
        switchNEGame,
        toggleNECell,
        checkNE,
        updateMixedSim,
        setCournotQ,
        cournotCartelBetray,
        cournotBestResponseStep,
        cournotResetCartel,
        hydrateAll
    };
})();
