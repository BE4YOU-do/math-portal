/**
 * MAT201 • Interactive Gamified Engine for TD 11 (Séries Entières & Normes) & TD 12 (Limites en R²)
 */
window.SerilerGame = (function () {
    let xp = 0;
    let streak = 0;
    try {
        xp = parseInt(localStorage.getItem('mat201_quiz_xp') || '0', 10) || 0;
    } catch (e) {}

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
            }
        } else {
            btn.classList.add('gt-wrong');
            resetStreak();
            if (fb) {
                fb.className = 'gt-feedback gt-fb-err';
                fb.innerHTML = '❌ <strong>Dikkat!</strong> ' + explanation;
                fb.style.display = 'block';
            }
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

        // Update SVG point (center 130,130; radius 1 = 80px)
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
            badge.innerHTML = `${tags}<br><span style="font-size:0.84rem; color:var(--text-secondary);">Eşitsizlik zinciri her zaman korunur: <strong>‖x‖∞ (${nInf.toFixed(2)}) ≤ ‖x‖₂ (${n2.toFixed(2)}) ≤ ‖x‖₁ (${n1.toFixed(2)}) ≤ 2‖x‖∞ (${(2*nInf).toFixed(2)})</strong></span>`;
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

        // Along axes (theta = 0): 0
        // Along y = x (theta = pi/4): (1/2) * r^(2 - 2*alpha)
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
            if (typeof renderMathInElement !== 'undefined') {
                renderMathInElement(status, { delimiters: [{left: '$$', right: '$$', display: true}, {left: '$', right: '$', display: false}], throwOnError: false });
            }
        }
    }

    function hydrateAll() {
        syncHUD(false);
        if (document.getElementById('ser-norm-x')) updateNormSim();
        if (document.getElementById('ser-alpha-slider')) updateAlphaSim();
    }

    return {
        quickQuiz,
        updateNormSim,
        updateAlphaSim,
        hydrateAll
    };
})();
