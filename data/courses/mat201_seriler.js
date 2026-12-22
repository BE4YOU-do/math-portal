window.COURSES_DB = window.COURSES_DB || {};
window.COURSES_DB["mat201_seriler"] = {
  "id": "mat201_seriler",
  "code": "MAT201",
  "title": "Seriler & Analiz",
  "faculty": "Lisans Matematik",
  "color": "#10b981",
  "icon": "courseSeriler",
  "modules": {
    "seriler_mod0": {
      "id": "seriler_mod0",
      "title": "Modül 0: 🚨 Sıfırdan Final Kurtarma (Yolda Okuma + 5 Altın Şablon)",
      "shortTitle": "🚨 SIFIRDAN FİNAL KURTARMA",
      "badge": "BURADAN BAŞLA",
      "breadcrumb": "MAT201 > 🚨 Sıfırdan Final Kurtarma",
      "description": "Derse hiç girmediysen ve vize konularını unuttuysan BURADAN BAŞLA! Yolda telefondan oynayarak öğreneceğin 4 interaktif oyun (Seri Blitz, Kuvvet Serisi Lab, TD 13–14 Tuzak Dedektifi, Canlı Gradyan Pusulası) + 6 özet sayfa + 5 Altın Sınav Şablonu!",
      "concepts": [
        "lignes_niveau_domaine",
        "limites_plusieurs_variables",
        "derivees_partielles_directionnelles",
        "differentiabilite_classe_c1",
        "matrice_jacobienne_gradient",
        "approximation_affine_plan_tangent"
      ],
      "theoryPages": [
        {
          "title": "1/6 • Vize Temeli: Sayısal Seri 4 Kural & Taylor Tuzağı",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(239,68,68,0.16), rgba(245,158,11,0.14)); border-left: 4px solid #ef4444; border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">🚨 1/6 — Yolda Okuma: Sıfırdan Vize Temeli (Sayısal Seri 4 Altın Kuralı)</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">Hiçbir şey hatırlamıyorsan buradan başla! Bu 4 kural hem sayısal serilerde, hem fonksiyon serilerinde, hem kuvvet serisi uçlarında karşına çıkacak.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">🧰 4 ALTIN KURAL (Defterinin İlk Sayfasına Yaz!)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Kaba Iraksaklık (<em>Divergence grossière</em>):</strong> $\\displaystyle\\lim_{n\\to\\infty} u_n \\neq 0 \\implies \\sum u_n$ <strong>KESİN IRAKSAK!</strong><br>\n      <em>Örnek (16 Ara Rattrapage Q1):</em> $u_n = \\left(\\frac{2n}{2n+1}\\right)^n \\to e^{-1/2} \\neq 0 \\implies$ <strong>IRAKSAK!</strong><br>\n      <em>⚠️ Dikkat:</em> $u_n \\to 0$ çıkarsa yakınsak demek <strong>DEĞİLDİR</strong>, teste devam edilir!</li>\n      <li><strong>Riemann Serisi ($\\sum \\frac{1}{n^p}$):</strong>\n        <ul>\n          <li><strong>$p > 1 \\implies$ YAKINSAK</strong> (örn. $\\sum \\frac{1}{n^2}$, $\\sum \\frac{1}{n^{3/2}}$)</li>\n          <li><strong>$p \\le 1 \\implies$ IRAKSAK</strong> (örn. Harmonik seri $\\sum \\frac{1}{n}$ ve $\\sum \\frac{1}{\\sqrt{n}}$ <strong>IRAKSAK</strong>!)</li>\n        </ul>\n      </li>\n      <li><strong>Eşdeğerlik (<em>Équivalence — SADECE pozitif terimlerde!</em>):</strong> $u_n, v_n > 0$ ve $\\frac{u_n}{v_n} \\to 1$ ($u_n \\sim v_n$) ise aynı karakterdedirler.<br>\n      <em>Kısayol:</em> Polinom oranında sadece en büyük dereceleri al: $\\frac{n+1}{n^2+1} \\sim \\frac{1}{n} \\implies$ <strong>ıraksak!</strong></li>\n      <li><strong>Alterne Seri Kriteri (<em>CSSA / Leibniz</em> — $\\sum (-1)^n b_n$):</strong> Şu 3 şart varsa <strong>YAKINSAK:</strong>\n        <br>(i) $b_n > 0$, &nbsp; (ii) $b_n$ azalan ($b_{n+1} \\le b_n$), &nbsp; (iii) $\\lim b_n = 0$.\n        <br><strong>Mutlak mı, Koşullu mu?</strong> $\\sum b_n$ yakınsaksa <strong>Mutlak</strong>, ıraksaksa <strong>Koşullu yakınsak!</strong>\n        <br><strong>Kalan tahmini (çok önemli!):</strong> $|R_N| = \\left|\\sum_{n=N+1}^\\infty (-1)^n b_n\\right| \\le b_{N+1}$.\n      </li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⚠️ 20 PUANLIK BÜYÜK TUZAK (16 Aralık Rattrapage Q2): İşaret Değiştiren Seride Eşdeğerlik YASAK!</div>\n  <div class=\"theory-box-body\">\n    $\\sum \\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right)$ gelirse asla \"$\\sim \\frac{(-1)^n}{\\sqrt{n}}$, o halde yakınsak\" DEME! <strong>Taylor açılımı</strong> yap ($\\ln(1+t) = t - \\frac{t^2}{2} + O(t^3)$):\n    $$\\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right) = \\underbrace{\\frac{(-1)^n}{\\sqrt{n}}}_{\\text{CSSA: yakınsak}} \\underbrace{- \\frac{1}{2n}}_{\\text{Harmonik: IRAKSAK!}} + \\underbrace{O\\left(\\frac{1}{n^{3/2}}\\right)}_{\\text{Riemann: yakınsak}} \\implies \\mathbf{\\text{IRAKSAK!}}$$\n    Ama paydada $2n$ olsaydı: $\\ln\\left(1 + \\frac{(-1)^n}{2n}\\right) = \\frac{(-1)^n}{2n} - \\frac{1}{8n^2} + O(n^{-3}) \\implies$ 2. terim yakınsadığı için <strong>KOŞULLU YAKINSAK!</strong>\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">🎮 Mini-Oyun 1: Seri Blitz (10 Gerçek Sınav Serisi)</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">Telefondan tek dokunuşla test et! Her serinin <strong>Mutlak Yakınsak</strong>, <strong>Koşullu Yakınsak</strong> ya da <strong>Iraksak</strong> olduğunu tahmin et (+25 XP).</p>\n  <div id=\"ser-blitz-stage\"></div>\n</div>\n"
        },
        {
          "title": "2/6 • Kuvvet Serileri Sıfırdan (5 Adımlı Şablon)",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.12)); border-left: 4px solid var(--accent-green); border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">📗 2/6 — Sıfırdan Kuvvet Serileri (Garanti 15–20 Puan!)</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">Meral Hoca'nın hem Quiz 2'de hem Rattrapage'da birebir sorduğu en kolay, en mekanik 5 adımlı şablon.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ KUVVET SERİSİ 5 ADIMLI ŞABLON: $S(x) = \\sum a_n (x - x_0)^n$</div>\n  <div class=\"theory-box-body\">\n    <p>Sonsuz polinom gibi düşün: $x_0$ = <strong>merkez</strong>, $a_n$ = <strong>katsayı</strong> (içinde $x$ yok!).</p>\n    <ol>\n      <li><strong>Yarıçap $R$'yi bul (d'Alembert):</strong>\n        $$\\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = \\ell \\implies \\mathbf{R = \\frac{1}{\\ell}}$$\n        <em>($\\ell = 0 \\implies R = +\\infty$; $\\ell = +\\infty \\implies R = 0$.)</em><br>\n        <strong>Açık aralık:</strong> $|x - x_0| < R \\iff \\mathbf{]x_0 - R,\\; x_0 + R[}$ (burada kesin <strong>mutlak yakınsak</strong>; dışarıda kesin <strong>ıraksak</strong>!).\n      </li>\n      <li><strong>İki uç noktayı ($x_0 - R$ ve $x_0 + R$) TEK TEK yerine koy:</strong> Sayfa 1'deki 4 Altın Kural ile (Riemann / Eşdeğerlik / CSSA) hangisinin yakınsak, hangisinin ıraksak olduğunu bul.</li>\n      <li><strong>Yakınsaklık kümesi vs Mutlak yakınsaklık kümesi:</strong> Açık aralık ikisinde de ortak; koşullu yakınsayan uç sadece yakınsaklık kümesine girer, mutlak yakınsayan uç ikisine de girer!</li>\n      <li><strong>Süreklilik / CVN sorulursa:</strong> Eğer iki uçta da mutlak yakınsıyorsa $[x_0-R, x_0+R]$ üzerinde $|a_n(x-x_0)^n| \\le |a_n|R^n$ yaz → sağ taraf yakınsak $\\implies$ <strong>CVN $\\implies$ sürekli!</strong></li>\n      <li><strong>$\\mathcal{C}^\\infty$ ve Türev $S'(x)$:</strong> Açık aralıkta $S \\in \\mathcal{C}^\\infty$ ve polinom gibi terim terim türevlenir:\n        $$S'(x) = \\sum n a_n (x - x_0)^{n-1}$$\n        <strong>⚠️ Altın kural:</strong> Türev alınca <strong>$R$ DEĞİŞMEZ</strong>, ama uç noktalar değişebilir — sorarsa tekrar kontrol et!\n      </li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box\">\n  <div class=\"theory-box-title\">⚡ 30 Saniyelik Örnek (16 Aralık Rattrapage Q5)</div>\n  <div class=\"theory-box-body\">\n    $S(x) = \\sum_{n=1}^\\infty \\frac{(x-1)^n}{n(n+1)}$ → $x_0 = 1$, $a_n = \\frac{1}{n(n+1)}$.<br>\n    • $\\frac{a_{n+1}}{a_n} = \\frac{n}{n+2} \\to 1 \\implies R = 1$, açık aralık $]0, 2[$.<br>\n    • $x=2$: $\\sum \\frac{1}{n(n+1)}$ yakınsak ($p=2$). $x=0$: $\\sum \\frac{(-1)^n}{n(n+1)}$ mutlak yakınsak. Küme = <strong>$[0, 2]$</strong>.<br>\n    • Türev: $S'(x) = \\sum_{n=1}^\\infty \\frac{(x-1)^{n-1}}{n+1}$ ($R=1$ aynı, ama $x=2$'de harmonik ıraksar $\\implies$ küme <strong>$[0, 2[$</strong>!).\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">🎯 İnteraktif Lab 2: Kuvvet Serisi Sayı Doğrusu &amp; Uç Nokta Testi</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">Gerçek sınav serisini seç, $x$ sürgüsünü sağa-sola kaydır; açık aralığın içinde, tam uç noktalarda ve dışında ne olduğunu canlı gör!</p>\n  <div class=\"gt-btn-row\" style=\"margin-bottom:10px;\">\n    <button type=\"button\" class=\"gt-ne-tab ser-ps-tab active\" onclick=\"SerilerGame.selectPowerPreset(0)\">Rattrapage Q5</button>\n    <button type=\"button\" class=\"gt-ne-tab ser-ps-tab\" onclick=\"SerilerGame.selectPowerPreset(1)\">Quiz 2 Q2</button>\n    <button type=\"button\" class=\"gt-ne-tab ser-ps-tab\" onclick=\"SerilerGame.selectPowerPreset(2)\">Q5 Türevi S'(x)</button>\n    <button type=\"button\" class=\"gt-ne-tab ser-ps-tab\" onclick=\"SerilerGame.selectPowerPreset(3)\">Rattrapage Q1</button>\n  </div>\n  <div id=\"ser-ps-formula\" style=\"font-size:0.9rem; text-align:center; padding:8px; border-radius:6px; background:rgba(15,23,42,0.04); margin-bottom:10px;\"></div>\n  <svg id=\"ser-ps-svg\" viewBox=\"0 0 320 76\" style=\"width:100%; max-width:440px; display:block; margin:0 auto 8px; overflow:visible;\"></svg>\n  <div class=\"gt-slider-wrap\">\n    <div class=\"gt-slider-label\">\n      <span>Seçilen x: <strong id=\"ser-ps-xval\" style=\"color:#2563eb; font-family:'JetBrains Mono',monospace;\">1.00</strong></span>\n      <span id=\"ser-ps-dist\" style=\"font-size:0.82rem; color:var(--text-secondary);\"></span>\n    </div>\n    <input type=\"range\" id=\"ser-ps-slider\" class=\"gt-slider\" min=\"-1\" max=\"3\" step=\"0.25\" value=\"1\" oninput=\"SerilerGame.updatePowerSim()\">\n  </div>\n  <div id=\"ser-ps-status\" class=\"gt-br-status gt-br-indiff\" style=\"margin-top:8px;\"></div>\n  <div class=\"gt-quiz-card\" style=\"margin-top:14px;\">\n    <div class=\"gt-quiz-q\">⚡ Hızlı Kontrol: $T(x) = \\sum_{n=1}^{\\infty} \\frac{(x-2)^n}{n \\cdot 3^n}$ serisinin yarıçapı $R$ ve yakınsaklık kümesi hangisidir?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'a_{n+1}/a_n → 1/3 olduğundan R = 3 (1/3 değil!). Açık aralık |x-2| < 3 ⟹ ]-1, 5[.')\">R = 1/3, ]5/3, 7/3[</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Mükemmel! R = 3, açık aralık ]-1, 5[. x=5 koyunca harmonik ıraksar; x=-1 koyunca alterne harmonik CSSA ile yakınsar ⟹ [-1, 5[!')\">R = 3, [-1, 5[</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'x = 5 koyunca (5-2)^n / (n·3^n) = 1/n (harmonik seri) IRAKSAR, yani 5 dahil değil!')\">R = 3, [-1, 5]</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n</div>\n"
        },
        {
          "title": "3/6 • Fonksiyon Serisi 6'lı Paketi (CVS/CVN/CVU/C¹)",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(99,102,241,0.12)); border-left: 4px solid var(--accent-blue); border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">📘 3/6 — Fonksiyon Serisi 6'lı Paketi (Rattrapage'da 25 Puan!)</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">$\\sum f_n(x)$ sorusu gelirse 4 kavramın sırasını bilmen yeter: CVS → CVN → CVU → Süreklilik / $\\mathcal{C}^1$!</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ 4 KAVRAMIN SÜPER BASİT ANLAMI ($\\sum f_n(x)$, $I$ aralığında)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>CVS (Basit Yakınsaklık):</strong> $x$'i sabit bir sayı gibi düşün, sayısal seri $\\sum f_n(x)$ yakınsıyor mu bak.</li>\n      <li><strong>CVN (Normal Yakınsaklık — EN GÜÇLÜSÜ!):</strong> Her $n$ için $x$ üzerindeki tepe değeri bul:\n        $$\\|f_n\\|_\\infty = \\sup_{x \\in I} |f_n(x)|$$\n        Eğer $\\sum \\|f_n\\|_\\infty$ sayısal serisi yakınsaksa $\\implies$ <strong>CVN VAR</strong> (ve otomatik olarak <strong>CVU da VAR!</strong>).\n      </li>\n      <li><strong>CVU (Üniform Yakınsaklık):</strong> CVN çıkmazsa (mesela alterne seride), kalanın tepe değerine bak:\n        $$\\|R_N\\|_\\infty = \\sup_{x \\in I} \\left|\\sum_{n=N+1}^\\infty f_n(x)\\right| \\xrightarrow[N\\to\\infty]{} 0 \\iff \\mathbf{\\text{CVU VAR!}}$$\n        <em>Altın numara (CSSA):</em> Alterne seride $|R_N(x)| \\le b_{N+1}(x)$ yaz, bunun $x$'teki maksimumu $0$'a gidiyorsa CVU bitti!\n      </li>\n      <li><strong>Süreklilik &amp; $\\mathcal{C}^1$ (Türev Teoremi):</strong>\n        <ul>\n          <li>Her $f_n$ sürekli + <strong>CVU</strong> $\\implies$ Toplam $S(x)$ <strong>sürekli!</strong></li>\n          <li>Her $f_n \\in \\mathcal{C}^1$ + $\\sum f_n$ CVS + <strong>$\\sum f_n'$ CVU (veya CVN!)</strong> $\\implies S \\in \\mathcal{C}^1$ ve $S'(x) = \\sum f_n'(x)$!</li>\n        </ul>\n      </li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box\">\n  <div class=\"theory-box-title\">⚡ 30 Saniyelik Örnek (16 Aralık Rattrapage Q3): $f_n(x) = \\frac{(-1)^n}{n+x}$ ($x \\ge 0$)</div>\n  <div class=\"theory-box-body\">\n    • <strong>CVS:</strong> Sabit $x\\ge 0$ için $\\frac{1}{n+x}$ pozitif, azalan, $\\to 0$ $\\implies$ CSSA ile yakınsak.<br>\n    • <strong>CVN:</strong> $\\sup_{x\\ge 0} \\frac{1}{n+x} = \\frac{1}{n}$ ($x=0$'da). $\\sum \\frac{1}{n}$ ıraksak $\\implies$ <strong>CVN YOK!</strong><br>\n    • <strong>CVU:</strong> CSSA kalanı $|R_N(x)| \\le \\frac{1}{N+1+x} \\le \\frac{1}{N+1} \\to 0 \\implies$ <strong>CVU VAR!</strong> $\\implies$ $S$ <strong>sürekli!</strong><br>\n    • <strong>$\\mathcal{C}^1$:</strong> $f_n'(x) = \\frac{(-1)^{n+1}}{(n+x)^2} \\implies |f_n'(x)| \\le \\frac{1}{n^2}$ (Riemann yakınsak!) $\\implies \\sum f_n'$ <strong>CVN</strong> $\\implies S \\in \\mathcal{C}^1$!\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">⚡ Hızlı Arena 3: CVS → CVN → CVU → C¹ Refleks Testi</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">16 Aralık Rattrapage Q3 ($f_n(x) = \\frac{(-1)^n}{n+x}$, $x \\ge 0$) üzerinden 3 kritik sınav sorusu:</p>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">1) $f_n(x) = \\frac{(-1)^n}{n+x}$ serisi $[0,+\\infty[$ üzerinde <strong>CVN</strong> midir?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'sup_{x≥0} |f_n(x)| = 1/n (x=0 noktasında). ∑ 1/n harmonik seri IRAKSAK olduğundan CVN YOKTUR!')\">Evet, x → ∞ iken 0'a gidiyor</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Harika! ‖f_n‖_∞ = 1/n ve ∑ 1/n ıraksadığı için CVN YOKTUR!')\">Hayır, ‖f_n‖_∞ = 1/n ve ∑1/n ıraksar</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">2) CVN yoksa, $[0,+\\infty[$ üzerinde <strong>CVU</strong> nasıl kanıtlanır?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Tam 5 puanlık cevap! Alterne seride kalan tahmini: |R_N(x)| ≤ 1/(N+1+x) ≤ 1/(N+1) → 0 (x\\'ten bağımsız!). Bu doğrudan CVU demektir!')\">CSSA kalanı: |R_N(x)| ≤ 1/(N+1+x) ≤ 1/(N+1) → 0</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'CVN olmaması CVU olmadığı anlamına gelmez! Alterne serilerde CSSA kalanı CVU verir.')\">CVN yoksa CVU da olamaz</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">3) $S(x)$'in $\\mathcal{C}^1$ olduğunu göstermek için türev serisi $\\sum f_n'(x)$ için neye bakılır?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Süper! f_n\\'(x) = (-1)^{n+1}/(n+x)² ve |f_n\\'(x)| ≤ 1/n² (Riemann yakınsak!) ⟹ ∑ f_n\\' CVN (dolayısıyla CVU) ⟹ S ∈ C¹!')\">|f_n'(x)| ≤ 1/n² ile ∑ f_n' serisinin CVN (dolayısıyla CVU) olduğuna</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'Sadece f_n\\' serisinin basit yakınsak olması yetmez; teorem için türev serisinin ÜNİFORM (CVU veya CVN) yakınsaması şarttır!')\">Sadece ∑ f_n' serisinin basit yakınsak (CVS) olduğuna</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n</div>\n"
        },
        {
          "title": "4/6 • Çok Değişkenli: Tanım, Seviye Eğrisi & (0,0) Limit",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(139,92,246,0.15), rgba(37,99,235,0.12)); border-left: 4px solid var(--accent-purple); border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">📙 4/6 — Çok Değişkenli: Tanım Kümesi, Seviye Eğrisi &amp; $(0,0)$ Limitleri</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">Quiz 2'de 60 puan, Rattrapage'da 25 puan geldi — finalde garanti banko puan!</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">1️⃣ Tanım Kümesi + \"Açık mı?\" + Seviye Eğrisi (Bedava 15 Puan)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Tanım Kümesi $D_f$:</strong> 3 yasak kuralı yaz: (i) $\\ln(A) \\implies A > 0$, (ii) $\\sqrt{A} \\implies A \\ge 0$, (iii) Payda $B \\neq 0$.</li>\n      <li><strong>\"Bu küme açık mı?\" (Meral Hoca'nın favorisi!):</strong>\n        <ul>\n          <li>Koşullarda hep <strong>kesin</strong> eşitsizlik ($<, >, \\neq$) varsa $\\implies$ <strong>AÇIK!</strong></li>\n          <li>Bir tane bile <strong>$\\le$ veya $\\ge$</strong> varsa sınırda bir nokta $a \\in D_f$ seç ve şunu yaz: <em>\"Her $r > 0$ için $B(a, r)$ yuvarında $D_f$'nin dışına taşan bir nokta vardır (örn. $(0, -r/2)$), dolayısıyla $a$ iç nokta değildir $\\implies D_f$ açık DEĞİLDİR!\"</em></li>\n        </ul>\n      </li>\n      <li><strong>Seviye Eğrisi $L_c$:</strong> $f(x,y) = c$ denklemini çöz (gerekirse tam kareye tamamla: $x^2 - 2x = (x-1)^2 - 1$).<br>\n      <em>Sık çıkan şekiller:</em> $x^2+y^2=k$ (çember), $(x-1)^2-y^2=k$ (hiperbol), $(x+y-1)^2=k$ (paralel doğrular). $L_c \\neq \\emptyset$ şartı genelde $k \\ge 0$!</li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">2️⃣ $(0,0)$'da Limit Karar Ağacı (30 Saniyede Çöz!)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Pay ve payda derecelerini karşılaştır ($x = r\\cos\\theta, y = r\\sin\\theta$):</strong>\n        <ul>\n          <li><strong>Pay derecesi &gt; Payda derecesi</strong> (ve payda sadece $(0,0)$'da sıfır oluyorsa): Limit <strong>$= 0$</strong>! Kanıt için şu 3 altın eşitsizlikten birini kullan:\n            $$|xy| \\le \\frac{x^2+y^2}{2}, \\qquad |x| \\le \\sqrt{x^2+y^2}, \\qquad 2x^2y^2 \\le x^4+y^4$$\n          </li>\n          <li><strong>Pay derecesi $\\le$ Payda derecesi:</strong> Limit <strong>YOK!</strong> İki farklı yol dene ($y = 0$ ve $y = x$), farklı iki sayı bul → bitti!</li>\n        </ul>\n      </li>\n      <li><strong>⚠️ 2 BÜYÜK TUZAK (Bunlara asla düşme!):</strong>\n        <ul>\n          <li><strong>Farklı kuvvetli payda ($x^6 + y^2$ veya $x^4 + y^2$):</strong> Tüm doğrular $0$ verir! Paydadaki iki terimi eşitleyen eğriyi seç: $x^6 = y^2 \\implies \\mathbf{y = x^3}$ (veya $y = x^2$).</li>\n          <li><strong>Eksi işaretli payda ($\\frac{x^3}{x^2-y^2}$, Rattrapage Q4c!):</strong> $y=x$ doğrusu paydayı $0$ yapıyor! O doğruya yapışan $\\mathbf{y = x - x^2}$ yolunu seç: $f(x, x-x^2) = \\frac{1}{2-x} \\to \\frac{1}{2} \\neq 0 \\implies$ <strong>LİMİT YOK!</strong></li>\n        </ul>\n      </li>\n    </ol>\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">⚡ Hızlı Arena 4: Açık Küme &amp; $(0,0)$ Limit Tuzakları</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">Quiz 2 ve Rattrapage'da öğrencilerin yarısını eleyen 3 klasik tuzak:</p>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">1) $D_F = \\{(x,y) : y \\ge x^2, \\; x^2+y^2 < 4\\}$ kümesi <strong>açık</strong> mıdır?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'y ≥ x² içinde eşitlik (=) var! (0,0) ∈ D_F ama her r>0 için (0, -r/2) ∉ D_F ⟹ açık DEĞİL!')\">Evet, x² + y² &lt; 4 kesin eşitsizlik</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Kesinlikle! Sınır noktası (0,0) ∈ D_F ama hiçbir B((0,0), r) yuvarı D_F içinde kalamaz (çünkü (0, -r/2) ∉ D_F) ⟹ AÇIK DEĞİL!')\">Hayır, (0,0) ∈ D_F ama (0, -r/2) ∉ D_F olduğu için</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">2) Rattrapage Q4(c): $f(x,y) = \\frac{x^3}{x^2 - y^2}$ ($|x|\\neq|y|$) için $(0,0)$'da limit var mı?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'BÜYÜK TUZAK! Kutupsalda r·cos³θ/cos(2θ) gelir ama 1/cos(2θ) θ=π/4 yakınında SINIRSIZDIR! y = x - x² yolunda limit 1/2 ≠ 0 çıkar ⟹ LİMİT YOK!')\">Evet, kutupsalda r³/r² = r → 0 geliyor</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Efsane! y=0 yolunda 0, ama tekillik doğrusuna yapışan y = x - x² yolunda x³/(x³(2-x)) → 1/2 ≠ 0 ⟹ LİMİT YOKTUR!')\">Hayır! y = x - x² yolunda 1/2 ≠ 0 çıktığı için LİMİT YOK</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">3) Quiz 2 Q1(c): $h(x,y) = \\frac{x^3 y^2}{x^4 + y^4}$ fonksiyonunun $(0,0)$'da limiti nedir?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Süper! 2x²y² ≤ x⁴ + y⁴ eşitsizliğinden |h(x,y)| = |x|·(x²y²/(x⁴+y⁴)) ≤ |x|/2 → 0 ⟹ LİMİT = 0!')\">0 (çünkü 2x²y² ≤ x⁴+y⁴ ile |h| ≤ |x|/2 → 0)</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'Pay derecesi 5, payda derecesi 4 ve payda sadece (0,0)\\'da sıfır! 2x²y² ≤ x⁴+y⁴ ile |h| ≤ |x|/2 → 0.')\">Limit yoktur</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n</div>\n"
        },
        {
          "title": "5/6 • TD 13 Sıfırdan: Türev, Diff & 4 Karşı-Örnek",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(236,72,153,0.14), rgba(139,92,246,0.14)); border-left: 4px solid #ec4899; border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">📕 5/6 — TD 13 Sıfırdan: Kısmi/Yönlü Türev, Diferansiyellenebilirlik &amp; 3 Karşı-Örnek</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">Quiz 2'den sonra işlenen ana final konusu! Mantığı çok net — sadece 1 zinciri ve 4 adımı bil.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ 3 TEMEL TANIM (Tek Değişkenlinin Doğal Uzantısı)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Kısmi türev ($\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}$):</strong> $x$'e göre türev alırken $y$'yi sabit sayı gibi tut! <em>Parçalı fonksiyonda $(0,0)$ noktasında formül yerine ASLA koyma — doğrudan limit tanımını kullan:</em>\n        $$\\frac{\\partial f}{\\partial x}(0,0) = \\lim_{h\\to 0}\\frac{f(h,0) - f(0,0)}{h}, \\qquad \\frac{\\partial f}{\\partial y}(0,0) = \\lim_{k\\to 0}\\frac{f(0,k) - f(0,0)}{k}$$\n      </li>\n      <li><strong>Yönlü türev ($D_{\\mathbf{v}}f(\\mathbf{a})$):</strong> $\\mathbf{a}$ noktasından $\\mathbf{v}$ yönünde giderken anlık değişim:\n        $$D_{\\mathbf{v}}f(\\mathbf{a}) = \\lim_{t\\to 0}\\frac{f(\\mathbf{a} + t\\mathbf{v}) - f(\\mathbf{a})}{t}$$\n        <em>(Eğer $f$ diferansiyellenebilir ise çok kolay: $D_{\\mathbf{v}}f(\\mathbf{a}) = d_{\\mathbf{a}}f(\\mathbf{v}) = \\nabla f(\\mathbf{a}) \\cdot \\mathbf{v}$!)</em>\n      </li>\n      <li><strong>Diferansiyellenebilirlik:</strong> Tek değişkenlide teğet doğru neyse, çok değişkenlide <strong>teğet düzlem (lineer yaklaşım $L$)</strong> odur!\n        $$\\lim_{(h,k)\\to(0,0)} \\frac{|f(a+h, b+k) - f(a,b) - L(h,k)|}{\\sqrt{h^2 + k^2}} = 0$$\n        Burada tek aday: $L(h,k) = \\partial_x f(a,b)\\,h + \\partial_y f(a,b)\\,k$.\n      </li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⭐ ALTIN ZİNCİR &amp; EZBERLENECEK 4 KARŞI-ÖRNEK (TD 13–14'ün Özeti!)</div>\n  <div class=\"theory-box-body\">\n    $$\\mathbf{\\mathcal{C}^1} \\implies \\mathbf{\\text{Différentiable}} \\implies \\begin{cases} \\mathbf{\\text{Continue}} \\\\ \\mathbf{\\forall \\mathbf{v},\\; D_{\\mathbf{v}}f(\\mathbf{a}) = d_{\\mathbf{a}}f(\\mathbf{v}) \\text{ (lineer!)}} \\end{cases}$$\n    <p><strong>Terslerin hepsi YANLIŞ! İşte Meral Hoca'nın 4 standart karşı-örneği:</strong></p>\n    <ul>\n      <li><strong>$y^2/x$ (TD 13 Ex 4)</strong> veya <strong>$\\frac{x^3y}{x^6+y^2}$ (TD 14 Ex 4):</strong> Her yönde yönlü türev VAR, ama <em>sürekli bile değil</em> ($x=y^2$ veya $y=x^3$) $\\implies$ <strong>Diff DEĞİL!</strong></li>\n      <li><strong>$\\frac{x^2y}{x^2+y^2}$ (TD 13 Ex 5a):</strong> Sürekli + her yönde yönlü türev var, ama $D_{(a,b)}f(0,0) = \\frac{a^2b}{a^2+b^2}$ <em>lineer değil</em> ($D_{(1,1)}=1/2 \\neq 0$) $\\implies$ <strong>Diff DEĞİL!</strong></li>\n      <li><strong>$\\frac{x^3y}{x^4+y^2}$ (TD 13 Ex 6):</strong> Sürekli + tüm yönlü türevler $0$, AMA $y=x^2$ yolunda $\\frac{|f(x,x^2)|}{\\sqrt{x^2+x^4}} \\to \\frac{1}{2} \\neq 0 \\implies$ <strong>Diff DEĞİL!</strong></li>\n      <li><strong>$x^2\\sin(1/x) + y^2$ (TD 14 Ex 5):</strong> Tanımdan <strong>DİFERANSİYELLENEBİLİR</strong> ($\\frac{|f|}{\\sqrt{h^2+k^2}} \\le \\sqrt{h^2+k^2} \\to 0$), AMA $\\partial_x f = 2x\\sin(1/x) - \\cos(1/x)$ süreksiz $\\implies$ <strong>$\\mathcal{C}^1$ DEĞİL!</strong></li>\n    </ul>\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">🕵️‍♂️ Mini-Oyun 3: Tuzak Dedektifi (8 Klasik TD 13–14 Boss'u!)</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">Meral Hoca'nın TD 13 ve TD 14'teki TÜM parçalı fonksiyonları burada! Her fonksiyonun $(0,0)$ noktasında çıkabildiği <strong>en yüksek basamağı</strong> seç (+30 XP):</p>\n  <div id=\"ser-trap-stage\"></div>\n</div>\n"
        },
        {
          "title": "6/6 • TD 14 Sıfırdan: Jakobiyen, Gradyan, Teğet & Plan",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(245,158,11,0.16), rgba(16,185,129,0.14)); border-left: 4px solid var(--accent-amber); border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">🏆 6/6 — TD 14 Sıfırdan: Jakobiyen, Gradyan, Teğet Düzlem &amp; Kütüphane Planı</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">Müfredatın SON konusu (Schwarz / Hessian / Zincir Kuralı YOK!). En kolay, en yüksek puan getiren hesaplama bölümü.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ 4 FORMÜLLE TÜM TD 14'Ü BİTİR!</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Jakobiyen Matrisi ($f = (f_1, \\dots, f_p) : \\mathbb{R}^n \\to \\mathbb{R}^p$):</strong>\n        Satırlar = bileşenler ($f_1, f_2, \\dots$), Sütunlar = değişkenler ($x, y, z$). Örn. $f(x,y,z) = (xy+z^2, xe^z)$:\n        $$J_f(x,y,z) = \\begin{pmatrix} y & x & 2z \\\\ e^z & 0 & xe^z \\end{pmatrix} \\quad \\text{ve} \\quad d_{\\mathbf{a}}f(\\mathbf{v}) = J_f(\\mathbf{a})\\mathbf{v}$$\n      </li>\n      <li><strong>Gradyan ($\\nabla f$) — Sadece skaler $f : \\mathbb{R}^n \\to \\mathbb{R}$ için:</strong> $\\nabla f(\\mathbf{a}) = (\\partial_x f, \\partial_y f, \\dots)$.\n        <ul>\n          <li><strong>En hızlı artış birim yönü:</strong> $\\mathbf{u}_+ = +\\dfrac{\\nabla f(\\mathbf{a})}{\\|\\nabla f(\\mathbf{a})\\|}$ (değişim oranı: $+\\|\\nabla f(\\mathbf{a})\\|$).</li>\n          <li><strong>En hızlı azalış birim yönü:</strong> $\\mathbf{u}_- = -\\mathbf{u}_+$ (değişim oranı: $-\\|\\nabla f(\\mathbf{a})\\|$).</li>\n          <li><strong>Sıfır değişim yönleri (1. mertebe):</strong> $\\nabla f(\\mathbf{a}) \\cdot \\mathbf{w} = 0$ (seviye eğrisine <strong>teğet</strong>, gradyana <strong>dik</strong>!).</li>\n          <li><em>Not (TD 14 Ex 3):</em> Birim olmayan $\\mathbf{v}$ için $D_{\\mathbf{v}}f(\\mathbf{a}) = \\|\\mathbf{v}\\| D_{\\mathbf{u}}f(\\mathbf{a})$.</li>\n        </ul>\n      </li>\n      <li><strong>Afin Yaklaşım (Sayısal Tahmin — TD 13 Ex 8, TD 14 Ex 6–7):</strong>\n        $$f(a+h, b+k) \\approx T_{\\mathbf{a}}f(a+h, b+k) = f(a,b) + \\partial_x f(a,b)\\cdot h + \\partial_y f(a,b)\\cdot k$$\n        <em>(Hemen $(h,k) = (x-a, y-b)$ farkını bulup yerine koy — örn. $(1.02, 0.99)$ için $(h,k)=(0.02, -0.01)$!)</em>\n      </li>\n      <li><strong>Teğet Düzlem &amp; Normal Vektör ($P = (a, b, f(a,b))$):</strong>\n        $$z = f(a,b) + \\partial_x f(a,b)(x-a) + \\partial_y f(a,b)(y-b), \\qquad \\mathbf{N} = \\big(\\partial_x f(a,b),\\; \\partial_y f(a,b),\\; -1\\big)$$\n      </li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box\">\n  <div class=\"theory-box-title\">🗓️ KÜTÜPHANEYE VARINCA TAM UYGULAMA PLANI (22 Aralık 15:00 → 23 Aralık 12:30)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>🚌 Şimdi Yolda (30–40 dk):</strong> Sadece bu modülün <strong>6 sayfasını</strong> telefondan sırayla oku (kalem gerekmez, mantığı oturt).</li>\n      <li><strong>📚 Kütüphane 1. Tur (15:00 – 17:30):</strong> Aşağıdaki <strong>5 Altın Şablon Sorusunu</strong> kağıda kendin çözmeye çalış + <strong>Modül 15 (Rattrapage Q1–Q5)</strong> tüm çözümleri incele.</li>\n      <li><strong>📚 Kütüphane 2. Tur (18:00 – 20:30):</strong> <strong>Modül 13 (TD 13)</strong> Ex 4, 5, 6, 7 + <strong>Modül 14 (TD 14)</strong> Ex 2, 5, 6, 7, 8 kâğıtta el alıştırması!</li>\n      <li><strong>🌙 Akşam (21:00 – 22:30):</strong> <strong>ESP101 (İspanyolca)</strong> hızlı tekrar + uyku!</li>\n      <li><strong>☀️ Yarın 11:00 – 12:15 (İspanyolca → Seriler arası):</strong> Sadece bu Modül 0'daki 6 özet sayfasına hızlı göz atıp sınava gir!</li>\n    </ul>\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">🧭 İnteraktif Pusula 4: Canlı Gradyan &amp; Teğet Avı (TD 14 Ex 8)</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">$T(x,y) = 100 - x^2 - 2y^2$ plakasında $A = (2,3)$ noktasındasın ($\\nabla T(A) = (-4, -12)$). Sürgüyle birim yön $\\mathbf{u}$'yu döndür ve <strong>3 rozeti (+30 XP)</strong> topla!</p>\n  <div id=\"ser-grad-badges\" style=\"display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;\"></div>\n  <svg viewBox=\"0 0 260 210\" style=\"width:100%; max-width:300px; display:block; margin:0 auto 8px; background:rgba(15,23,42,0.03); border:1px solid var(--border-color); border-radius:10px;\">\n    <line x1=\"30\" y1=\"72\" x2=\"230\" y2=\"138\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\" opacity=\"0.75\"/>\n    <path d=\"M 52 55 Q 130 105 215 162\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.5\" opacity=\"0.5\"/>\n    <line x1=\"130\" y1=\"105\" x2=\"108.5\" y2=\"169.5\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n    <circle cx=\"108.5\" cy=\"169.5\" r=\"4.5\" fill=\"#2563eb\"/>\n    <text x=\"64\" y=\"184\" font-size=\"10.5\" fill=\"#2563eb\" font-weight=\"700\">∇T = (-4,-12)</text>\n    <line id=\"ser-grad-u-line\" x1=\"130\" y1=\"105\" x2=\"198\" y2=\"105\" stroke=\"#10b981\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n    <circle id=\"ser-grad-u-dot\" cx=\"198\" cy=\"105\" r=\"6\" fill=\"#10b981\" stroke=\"#fff\" stroke-width=\"2\"/>\n    <circle cx=\"130\" cy=\"105\" r=\"5\" fill=\"#0f172a\"/>\n    <text x=\"138\" y=\"98\" font-size=\"11\" fill=\"currentColor\" font-weight=\"700\">A(2,3)</text>\n    <text x=\"158\" y=\"148\" font-size=\"9.5\" fill=\"#d97706\">Teğet (0)</text>\n  </svg>\n  <div class=\"gt-slider-wrap\">\n    <div class=\"gt-slider-label\">\n      <span>Yön açısı θ: <strong id=\"ser-grad-deg\" style=\"color:#2563eb;\">0°</strong></span>\n      <span>Birim vektör u = <strong id=\"ser-grad-u\" style=\"font-family:'JetBrains Mono',monospace;\">(1.00, 0.00)</strong></span>\n    </div>\n    <input type=\"range\" id=\"ser-grad-angle\" class=\"gt-slider\" min=\"0\" max=\"360\" step=\"2\" value=\"0\" oninput=\"SerilerGame.updateGradientCompass()\">\n  </div>\n  <div class=\"gt-cn-metrics\" style=\"margin-top:8px;\">\n    <div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">Anlık D_u T(A)</div><div class=\"gt-cn-stat-val\" id=\"ser-grad-du\">-4.00</div></div>\n    <div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">Maksimum (+‖∇T‖)</div><div class=\"gt-cn-stat-val\" style=\"color:#059669;\">+12.65</div></div>\n    <div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">Sıcaklık T(2,3)</div><div class=\"gt-cn-stat-val\" style=\"color:#7c3aed;\">78°</div></div>\n  </div>\n  <div id=\"ser-grad-status\" class=\"gt-br-status gt-fb-err\" style=\"margin-top:8px;\"></div>\n  <div class=\"gt-quiz-card\" style=\"margin-top:14px;\">\n    <div class=\"gt-quiz-q\">⚡ TD 14 Ex 8(7) Sürpriz Soru: $A=(2,3)$'ten sıfır değişim (teğet) yönünde <strong>düz bir doğru boyunca</strong> yürürsek sıcaklık $78$'de sabit kalır mı?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'Sınav tuzağı! Sadece 1. mertebeden değişim sıfırdır. Düz teğet doğru elipsten dışarı çıktığı için T(γ(t)) = 78 - 1.1t² olur ve sıcaklık AZALIR!')\">Evet, çünkü D_w T(A) = 0</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Harika! T(γ(t)) = 78 - (11/10)t² çıkar: lineer t terimi sıfırlanır ama -1.1t² < 0 yüzünden sıcaklık azalır!')\">Hayır! T(γ(t)) = 78 - 1.1t² olduğu için azalır</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">⚡ TD 14 Ex 7 Hızlı Kontrol: $f(x,y) = x^2y^2 - x$ için $P=(2,1,2)$'deki teğet düzlemin normal vektörü $\\mathbf{N}$ hangisidir?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Tam puan! ∇f(2,1) = (3, 8) olduğundan z = 3x + 8y - 12 ⟹ 3x + 8y - z = 12 ⟹ N = (3, 8, -1)!')\">N = (3, 8, -1)</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'z bileşeninin katsayısı -1 olmalı: z = f(a,b) + f_x(x-a) + f_y(y-b) ⟹ f_x·x + f_y·y - z = sabit ⟹ N = (3, 8, -1)!')\">N = (3, 8, 1)</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(239,68,68,0.16), rgba(245,158,11,0.14)); border-left: 4px solid #ef4444; border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">🚨 1/6 — Yolda Okuma: Sıfırdan Vize Temeli (Sayısal Seri 4 Altın Kuralı)</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">Hiçbir şey hatırlamıyorsan buradan başla! Bu 4 kural hem sayısal serilerde, hem fonksiyon serilerinde, hem kuvvet serisi uçlarında karşına çıkacak.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">🧰 4 ALTIN KURAL (Defterinin İlk Sayfasına Yaz!)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Kaba Iraksaklık (<em>Divergence grossière</em>):</strong> $\\displaystyle\\lim_{n\\to\\infty} u_n \\neq 0 \\implies \\sum u_n$ <strong>KESİN IRAKSAK!</strong><br>\n      <em>Örnek (16 Ara Rattrapage Q1):</em> $u_n = \\left(\\frac{2n}{2n+1}\\right)^n \\to e^{-1/2} \\neq 0 \\implies$ <strong>IRAKSAK!</strong><br>\n      <em>⚠️ Dikkat:</em> $u_n \\to 0$ çıkarsa yakınsak demek <strong>DEĞİLDİR</strong>, teste devam edilir!</li>\n      <li><strong>Riemann Serisi ($\\sum \\frac{1}{n^p}$):</strong>\n        <ul>\n          <li><strong>$p > 1 \\implies$ YAKINSAK</strong> (örn. $\\sum \\frac{1}{n^2}$, $\\sum \\frac{1}{n^{3/2}}$)</li>\n          <li><strong>$p \\le 1 \\implies$ IRAKSAK</strong> (örn. Harmonik seri $\\sum \\frac{1}{n}$ ve $\\sum \\frac{1}{\\sqrt{n}}$ <strong>IRAKSAK</strong>!)</li>\n        </ul>\n      </li>\n      <li><strong>Eşdeğerlik (<em>Équivalence — SADECE pozitif terimlerde!</em>):</strong> $u_n, v_n > 0$ ve $\\frac{u_n}{v_n} \\to 1$ ($u_n \\sim v_n$) ise aynı karakterdedirler.<br>\n      <em>Kısayol:</em> Polinom oranında sadece en büyük dereceleri al: $\\frac{n+1}{n^2+1} \\sim \\frac{1}{n} \\implies$ <strong>ıraksak!</strong></li>\n      <li><strong>Alterne Seri Kriteri (<em>CSSA / Leibniz</em> — $\\sum (-1)^n b_n$):</strong> Şu 3 şart varsa <strong>YAKINSAK:</strong>\n        <br>(i) $b_n > 0$, &nbsp; (ii) $b_n$ azalan ($b_{n+1} \\le b_n$), &nbsp; (iii) $\\lim b_n = 0$.\n        <br><strong>Mutlak mı, Koşullu mu?</strong> $\\sum b_n$ yakınsaksa <strong>Mutlak</strong>, ıraksaksa <strong>Koşullu yakınsak!</strong>\n        <br><strong>Kalan tahmini (çok önemli!):</strong> $|R_N| = \\left|\\sum_{n=N+1}^\\infty (-1)^n b_n\\right| \\le b_{N+1}$.\n      </li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⚠️ 20 PUANLIK BÜYÜK TUZAK (16 Aralık Rattrapage Q2): İşaret Değiştiren Seride Eşdeğerlik YASAK!</div>\n  <div class=\"theory-box-body\">\n    $\\sum \\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right)$ gelirse asla \"$\\sim \\frac{(-1)^n}{\\sqrt{n}}$, o halde yakınsak\" DEME! <strong>Taylor açılımı</strong> yap ($\\ln(1+t) = t - \\frac{t^2}{2} + O(t^3)$):\n    $$\\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right) = \\underbrace{\\frac{(-1)^n}{\\sqrt{n}}}_{\\text{CSSA: yakınsak}} \\underbrace{- \\frac{1}{2n}}_{\\text{Harmonik: IRAKSAK!}} + \\underbrace{O\\left(\\frac{1}{n^{3/2}}\\right)}_{\\text{Riemann: yakınsak}} \\implies \\mathbf{\\text{IRAKSAK!}}$$\n    Ama paydada $2n$ olsaydı: $\\ln\\left(1 + \\frac{(-1)^n}{2n}\\right) = \\frac{(-1)^n}{2n} - \\frac{1}{8n^2} + O(n^{-3}) \\implies$ 2. terim yakınsadığı için <strong>KOŞULLU YAKINSAK!</strong>\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">🎮 Mini-Oyun 1: Seri Blitz (10 Gerçek Sınav Serisi)</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">Telefondan tek dokunuşla test et! Her serinin <strong>Mutlak Yakınsak</strong>, <strong>Koşullu Yakınsak</strong> ya da <strong>Iraksak</strong> olduğunu tahmin et (+25 XP).</p>\n  <div id=\"ser-blitz-stage\"></div>\n</div>\n\n\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.12)); border-left: 4px solid var(--accent-green); border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">📗 2/6 — Sıfırdan Kuvvet Serileri (Garanti 15–20 Puan!)</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">Meral Hoca'nın hem Quiz 2'de hem Rattrapage'da birebir sorduğu en kolay, en mekanik 5 adımlı şablon.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ KUVVET SERİSİ 5 ADIMLI ŞABLON: $S(x) = \\sum a_n (x - x_0)^n$</div>\n  <div class=\"theory-box-body\">\n    <p>Sonsuz polinom gibi düşün: $x_0$ = <strong>merkez</strong>, $a_n$ = <strong>katsayı</strong> (içinde $x$ yok!).</p>\n    <ol>\n      <li><strong>Yarıçap $R$'yi bul (d'Alembert):</strong>\n        $$\\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = \\ell \\implies \\mathbf{R = \\frac{1}{\\ell}}$$\n        <em>($\\ell = 0 \\implies R = +\\infty$; $\\ell = +\\infty \\implies R = 0$.)</em><br>\n        <strong>Açık aralık:</strong> $|x - x_0| < R \\iff \\mathbf{]x_0 - R,\\; x_0 + R[}$ (burada kesin <strong>mutlak yakınsak</strong>; dışarıda kesin <strong>ıraksak</strong>!).\n      </li>\n      <li><strong>İki uç noktayı ($x_0 - R$ ve $x_0 + R$) TEK TEK yerine koy:</strong> Sayfa 1'deki 4 Altın Kural ile (Riemann / Eşdeğerlik / CSSA) hangisinin yakınsak, hangisinin ıraksak olduğunu bul.</li>\n      <li><strong>Yakınsaklık kümesi vs Mutlak yakınsaklık kümesi:</strong> Açık aralık ikisinde de ortak; koşullu yakınsayan uç sadece yakınsaklık kümesine girer, mutlak yakınsayan uç ikisine de girer!</li>\n      <li><strong>Süreklilik / CVN sorulursa:</strong> Eğer iki uçta da mutlak yakınsıyorsa $[x_0-R, x_0+R]$ üzerinde $|a_n(x-x_0)^n| \\le |a_n|R^n$ yaz → sağ taraf yakınsak $\\implies$ <strong>CVN $\\implies$ sürekli!</strong></li>\n      <li><strong>$\\mathcal{C}^\\infty$ ve Türev $S'(x)$:</strong> Açık aralıkta $S \\in \\mathcal{C}^\\infty$ ve polinom gibi terim terim türevlenir:\n        $$S'(x) = \\sum n a_n (x - x_0)^{n-1}$$\n        <strong>⚠️ Altın kural:</strong> Türev alınca <strong>$R$ DEĞİŞMEZ</strong>, ama uç noktalar değişebilir — sorarsa tekrar kontrol et!\n      </li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box\">\n  <div class=\"theory-box-title\">⚡ 30 Saniyelik Örnek (16 Aralık Rattrapage Q5)</div>\n  <div class=\"theory-box-body\">\n    $S(x) = \\sum_{n=1}^\\infty \\frac{(x-1)^n}{n(n+1)}$ → $x_0 = 1$, $a_n = \\frac{1}{n(n+1)}$.<br>\n    • $\\frac{a_{n+1}}{a_n} = \\frac{n}{n+2} \\to 1 \\implies R = 1$, açık aralık $]0, 2[$.<br>\n    • $x=2$: $\\sum \\frac{1}{n(n+1)}$ yakınsak ($p=2$). $x=0$: $\\sum \\frac{(-1)^n}{n(n+1)}$ mutlak yakınsak. Küme = <strong>$[0, 2]$</strong>.<br>\n    • Türev: $S'(x) = \\sum_{n=1}^\\infty \\frac{(x-1)^{n-1}}{n+1}$ ($R=1$ aynı, ama $x=2$'de harmonik ıraksar $\\implies$ küme <strong>$[0, 2[$</strong>!).\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">🎯 İnteraktif Lab 2: Kuvvet Serisi Sayı Doğrusu &amp; Uç Nokta Testi</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">Gerçek sınav serisini seç, $x$ sürgüsünü sağa-sola kaydır; açık aralığın içinde, tam uç noktalarda ve dışında ne olduğunu canlı gör!</p>\n  <div class=\"gt-btn-row\" style=\"margin-bottom:10px;\">\n    <button type=\"button\" class=\"gt-ne-tab ser-ps-tab active\" onclick=\"SerilerGame.selectPowerPreset(0)\">Rattrapage Q5</button>\n    <button type=\"button\" class=\"gt-ne-tab ser-ps-tab\" onclick=\"SerilerGame.selectPowerPreset(1)\">Quiz 2 Q2</button>\n    <button type=\"button\" class=\"gt-ne-tab ser-ps-tab\" onclick=\"SerilerGame.selectPowerPreset(2)\">Q5 Türevi S'(x)</button>\n    <button type=\"button\" class=\"gt-ne-tab ser-ps-tab\" onclick=\"SerilerGame.selectPowerPreset(3)\">Rattrapage Q1</button>\n  </div>\n  <div id=\"ser-ps-formula\" style=\"font-size:0.9rem; text-align:center; padding:8px; border-radius:6px; background:rgba(15,23,42,0.04); margin-bottom:10px;\"></div>\n  <svg id=\"ser-ps-svg\" viewBox=\"0 0 320 76\" style=\"width:100%; max-width:440px; display:block; margin:0 auto 8px; overflow:visible;\"></svg>\n  <div class=\"gt-slider-wrap\">\n    <div class=\"gt-slider-label\">\n      <span>Seçilen x: <strong id=\"ser-ps-xval\" style=\"color:#2563eb; font-family:'JetBrains Mono',monospace;\">1.00</strong></span>\n      <span id=\"ser-ps-dist\" style=\"font-size:0.82rem; color:var(--text-secondary);\"></span>\n    </div>\n    <input type=\"range\" id=\"ser-ps-slider\" class=\"gt-slider\" min=\"-1\" max=\"3\" step=\"0.25\" value=\"1\" oninput=\"SerilerGame.updatePowerSim()\">\n  </div>\n  <div id=\"ser-ps-status\" class=\"gt-br-status gt-br-indiff\" style=\"margin-top:8px;\"></div>\n  <div class=\"gt-quiz-card\" style=\"margin-top:14px;\">\n    <div class=\"gt-quiz-q\">⚡ Hızlı Kontrol: $T(x) = \\sum_{n=1}^{\\infty} \\frac{(x-2)^n}{n \\cdot 3^n}$ serisinin yarıçapı $R$ ve yakınsaklık kümesi hangisidir?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'a_{n+1}/a_n → 1/3 olduğundan R = 3 (1/3 değil!). Açık aralık |x-2| < 3 ⟹ ]-1, 5[.')\">R = 1/3, ]5/3, 7/3[</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Mükemmel! R = 3, açık aralık ]-1, 5[. x=5 koyunca harmonik ıraksar; x=-1 koyunca alterne harmonik CSSA ile yakınsar ⟹ [-1, 5[!')\">R = 3, [-1, 5[</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'x = 5 koyunca (5-2)^n / (n·3^n) = 1/n (harmonik seri) IRAKSAR, yani 5 dahil değil!')\">R = 3, [-1, 5]</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n</div>\n\n\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(99,102,241,0.12)); border-left: 4px solid var(--accent-blue); border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">📘 3/6 — Fonksiyon Serisi 6'lı Paketi (Rattrapage'da 25 Puan!)</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">$\\sum f_n(x)$ sorusu gelirse 4 kavramın sırasını bilmen yeter: CVS → CVN → CVU → Süreklilik / $\\mathcal{C}^1$!</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ 4 KAVRAMIN SÜPER BASİT ANLAMI ($\\sum f_n(x)$, $I$ aralığında)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>CVS (Basit Yakınsaklık):</strong> $x$'i sabit bir sayı gibi düşün, sayısal seri $\\sum f_n(x)$ yakınsıyor mu bak.</li>\n      <li><strong>CVN (Normal Yakınsaklık — EN GÜÇLÜSÜ!):</strong> Her $n$ için $x$ üzerindeki tepe değeri bul:\n        $$\\|f_n\\|_\\infty = \\sup_{x \\in I} |f_n(x)|$$\n        Eğer $\\sum \\|f_n\\|_\\infty$ sayısal serisi yakınsaksa $\\implies$ <strong>CVN VAR</strong> (ve otomatik olarak <strong>CVU da VAR!</strong>).\n      </li>\n      <li><strong>CVU (Üniform Yakınsaklık):</strong> CVN çıkmazsa (mesela alterne seride), kalanın tepe değerine bak:\n        $$\\|R_N\\|_\\infty = \\sup_{x \\in I} \\left|\\sum_{n=N+1}^\\infty f_n(x)\\right| \\xrightarrow[N\\to\\infty]{} 0 \\iff \\mathbf{\\text{CVU VAR!}}$$\n        <em>Altın numara (CSSA):</em> Alterne seride $|R_N(x)| \\le b_{N+1}(x)$ yaz, bunun $x$'teki maksimumu $0$'a gidiyorsa CVU bitti!\n      </li>\n      <li><strong>Süreklilik &amp; $\\mathcal{C}^1$ (Türev Teoremi):</strong>\n        <ul>\n          <li>Her $f_n$ sürekli + <strong>CVU</strong> $\\implies$ Toplam $S(x)$ <strong>sürekli!</strong></li>\n          <li>Her $f_n \\in \\mathcal{C}^1$ + $\\sum f_n$ CVS + <strong>$\\sum f_n'$ CVU (veya CVN!)</strong> $\\implies S \\in \\mathcal{C}^1$ ve $S'(x) = \\sum f_n'(x)$!</li>\n        </ul>\n      </li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box\">\n  <div class=\"theory-box-title\">⚡ 30 Saniyelik Örnek (16 Aralık Rattrapage Q3): $f_n(x) = \\frac{(-1)^n}{n+x}$ ($x \\ge 0$)</div>\n  <div class=\"theory-box-body\">\n    • <strong>CVS:</strong> Sabit $x\\ge 0$ için $\\frac{1}{n+x}$ pozitif, azalan, $\\to 0$ $\\implies$ CSSA ile yakınsak.<br>\n    • <strong>CVN:</strong> $\\sup_{x\\ge 0} \\frac{1}{n+x} = \\frac{1}{n}$ ($x=0$'da). $\\sum \\frac{1}{n}$ ıraksak $\\implies$ <strong>CVN YOK!</strong><br>\n    • <strong>CVU:</strong> CSSA kalanı $|R_N(x)| \\le \\frac{1}{N+1+x} \\le \\frac{1}{N+1} \\to 0 \\implies$ <strong>CVU VAR!</strong> $\\implies$ $S$ <strong>sürekli!</strong><br>\n    • <strong>$\\mathcal{C}^1$:</strong> $f_n'(x) = \\frac{(-1)^{n+1}}{(n+x)^2} \\implies |f_n'(x)| \\le \\frac{1}{n^2}$ (Riemann yakınsak!) $\\implies \\sum f_n'$ <strong>CVN</strong> $\\implies S \\in \\mathcal{C}^1$!\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">⚡ Hızlı Arena 3: CVS → CVN → CVU → C¹ Refleks Testi</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">16 Aralık Rattrapage Q3 ($f_n(x) = \\frac{(-1)^n}{n+x}$, $x \\ge 0$) üzerinden 3 kritik sınav sorusu:</p>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">1) $f_n(x) = \\frac{(-1)^n}{n+x}$ serisi $[0,+\\infty[$ üzerinde <strong>CVN</strong> midir?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'sup_{x≥0} |f_n(x)| = 1/n (x=0 noktasında). ∑ 1/n harmonik seri IRAKSAK olduğundan CVN YOKTUR!')\">Evet, x → ∞ iken 0'a gidiyor</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Harika! ‖f_n‖_∞ = 1/n ve ∑ 1/n ıraksadığı için CVN YOKTUR!')\">Hayır, ‖f_n‖_∞ = 1/n ve ∑1/n ıraksar</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">2) CVN yoksa, $[0,+\\infty[$ üzerinde <strong>CVU</strong> nasıl kanıtlanır?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Tam 5 puanlık cevap! Alterne seride kalan tahmini: |R_N(x)| ≤ 1/(N+1+x) ≤ 1/(N+1) → 0 (x\\'ten bağımsız!). Bu doğrudan CVU demektir!')\">CSSA kalanı: |R_N(x)| ≤ 1/(N+1+x) ≤ 1/(N+1) → 0</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'CVN olmaması CVU olmadığı anlamına gelmez! Alterne serilerde CSSA kalanı CVU verir.')\">CVN yoksa CVU da olamaz</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">3) $S(x)$'in $\\mathcal{C}^1$ olduğunu göstermek için türev serisi $\\sum f_n'(x)$ için neye bakılır?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Süper! f_n\\'(x) = (-1)^{n+1}/(n+x)² ve |f_n\\'(x)| ≤ 1/n² (Riemann yakınsak!) ⟹ ∑ f_n\\' CVN (dolayısıyla CVU) ⟹ S ∈ C¹!')\">|f_n'(x)| ≤ 1/n² ile ∑ f_n' serisinin CVN (dolayısıyla CVU) olduğuna</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'Sadece f_n\\' serisinin basit yakınsak olması yetmez; teorem için türev serisinin ÜNİFORM (CVU veya CVN) yakınsaması şarttır!')\">Sadece ∑ f_n' serisinin basit yakınsak (CVS) olduğuna</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n</div>\n\n\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(139,92,246,0.15), rgba(37,99,235,0.12)); border-left: 4px solid var(--accent-purple); border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">📙 4/6 — Çok Değişkenli: Tanım Kümesi, Seviye Eğrisi &amp; $(0,0)$ Limitleri</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">Quiz 2'de 60 puan, Rattrapage'da 25 puan geldi — finalde garanti banko puan!</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">1️⃣ Tanım Kümesi + \"Açık mı?\" + Seviye Eğrisi (Bedava 15 Puan)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Tanım Kümesi $D_f$:</strong> 3 yasak kuralı yaz: (i) $\\ln(A) \\implies A > 0$, (ii) $\\sqrt{A} \\implies A \\ge 0$, (iii) Payda $B \\neq 0$.</li>\n      <li><strong>\"Bu küme açık mı?\" (Meral Hoca'nın favorisi!):</strong>\n        <ul>\n          <li>Koşullarda hep <strong>kesin</strong> eşitsizlik ($<, >, \\neq$) varsa $\\implies$ <strong>AÇIK!</strong></li>\n          <li>Bir tane bile <strong>$\\le$ veya $\\ge$</strong> varsa sınırda bir nokta $a \\in D_f$ seç ve şunu yaz: <em>\"Her $r > 0$ için $B(a, r)$ yuvarında $D_f$'nin dışına taşan bir nokta vardır (örn. $(0, -r/2)$), dolayısıyla $a$ iç nokta değildir $\\implies D_f$ açık DEĞİLDİR!\"</em></li>\n        </ul>\n      </li>\n      <li><strong>Seviye Eğrisi $L_c$:</strong> $f(x,y) = c$ denklemini çöz (gerekirse tam kareye tamamla: $x^2 - 2x = (x-1)^2 - 1$).<br>\n      <em>Sık çıkan şekiller:</em> $x^2+y^2=k$ (çember), $(x-1)^2-y^2=k$ (hiperbol), $(x+y-1)^2=k$ (paralel doğrular). $L_c \\neq \\emptyset$ şartı genelde $k \\ge 0$!</li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">2️⃣ $(0,0)$'da Limit Karar Ağacı (30 Saniyede Çöz!)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Pay ve payda derecelerini karşılaştır ($x = r\\cos\\theta, y = r\\sin\\theta$):</strong>\n        <ul>\n          <li><strong>Pay derecesi &gt; Payda derecesi</strong> (ve payda sadece $(0,0)$'da sıfır oluyorsa): Limit <strong>$= 0$</strong>! Kanıt için şu 3 altın eşitsizlikten birini kullan:\n            $$|xy| \\le \\frac{x^2+y^2}{2}, \\qquad |x| \\le \\sqrt{x^2+y^2}, \\qquad 2x^2y^2 \\le x^4+y^4$$\n          </li>\n          <li><strong>Pay derecesi $\\le$ Payda derecesi:</strong> Limit <strong>YOK!</strong> İki farklı yol dene ($y = 0$ ve $y = x$), farklı iki sayı bul → bitti!</li>\n        </ul>\n      </li>\n      <li><strong>⚠️ 2 BÜYÜK TUZAK (Bunlara asla düşme!):</strong>\n        <ul>\n          <li><strong>Farklı kuvvetli payda ($x^6 + y^2$ veya $x^4 + y^2$):</strong> Tüm doğrular $0$ verir! Paydadaki iki terimi eşitleyen eğriyi seç: $x^6 = y^2 \\implies \\mathbf{y = x^3}$ (veya $y = x^2$).</li>\n          <li><strong>Eksi işaretli payda ($\\frac{x^3}{x^2-y^2}$, Rattrapage Q4c!):</strong> $y=x$ doğrusu paydayı $0$ yapıyor! O doğruya yapışan $\\mathbf{y = x - x^2}$ yolunu seç: $f(x, x-x^2) = \\frac{1}{2-x} \\to \\frac{1}{2} \\neq 0 \\implies$ <strong>LİMİT YOK!</strong></li>\n        </ul>\n      </li>\n    </ol>\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">⚡ Hızlı Arena 4: Açık Küme &amp; $(0,0)$ Limit Tuzakları</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">Quiz 2 ve Rattrapage'da öğrencilerin yarısını eleyen 3 klasik tuzak:</p>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">1) $D_F = \\{(x,y) : y \\ge x^2, \\; x^2+y^2 < 4\\}$ kümesi <strong>açık</strong> mıdır?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'y ≥ x² içinde eşitlik (=) var! (0,0) ∈ D_F ama her r>0 için (0, -r/2) ∉ D_F ⟹ açık DEĞİL!')\">Evet, x² + y² &lt; 4 kesin eşitsizlik</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Kesinlikle! Sınır noktası (0,0) ∈ D_F ama hiçbir B((0,0), r) yuvarı D_F içinde kalamaz (çünkü (0, -r/2) ∉ D_F) ⟹ AÇIK DEĞİL!')\">Hayır, (0,0) ∈ D_F ama (0, -r/2) ∉ D_F olduğu için</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">2) Rattrapage Q4(c): $f(x,y) = \\frac{x^3}{x^2 - y^2}$ ($|x|\\neq|y|$) için $(0,0)$'da limit var mı?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'BÜYÜK TUZAK! Kutupsalda r·cos³θ/cos(2θ) gelir ama 1/cos(2θ) θ=π/4 yakınında SINIRSIZDIR! y = x - x² yolunda limit 1/2 ≠ 0 çıkar ⟹ LİMİT YOK!')\">Evet, kutupsalda r³/r² = r → 0 geliyor</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Efsane! y=0 yolunda 0, ama tekillik doğrusuna yapışan y = x - x² yolunda x³/(x³(2-x)) → 1/2 ≠ 0 ⟹ LİMİT YOKTUR!')\">Hayır! y = x - x² yolunda 1/2 ≠ 0 çıktığı için LİMİT YOK</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">3) Quiz 2 Q1(c): $h(x,y) = \\frac{x^3 y^2}{x^4 + y^4}$ fonksiyonunun $(0,0)$'da limiti nedir?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Süper! 2x²y² ≤ x⁴ + y⁴ eşitsizliğinden |h(x,y)| = |x|·(x²y²/(x⁴+y⁴)) ≤ |x|/2 → 0 ⟹ LİMİT = 0!')\">0 (çünkü 2x²y² ≤ x⁴+y⁴ ile |h| ≤ |x|/2 → 0)</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'Pay derecesi 5, payda derecesi 4 ve payda sadece (0,0)\\'da sıfır! 2x²y² ≤ x⁴+y⁴ ile |h| ≤ |x|/2 → 0.')\">Limit yoktur</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n</div>\n\n\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(236,72,153,0.14), rgba(139,92,246,0.14)); border-left: 4px solid #ec4899; border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">📕 5/6 — TD 13 Sıfırdan: Kısmi/Yönlü Türev, Diferansiyellenebilirlik &amp; 3 Karşı-Örnek</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">Quiz 2'den sonra işlenen ana final konusu! Mantığı çok net — sadece 1 zinciri ve 4 adımı bil.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ 3 TEMEL TANIM (Tek Değişkenlinin Doğal Uzantısı)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Kısmi türev ($\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}$):</strong> $x$'e göre türev alırken $y$'yi sabit sayı gibi tut! <em>Parçalı fonksiyonda $(0,0)$ noktasında formül yerine ASLA koyma — doğrudan limit tanımını kullan:</em>\n        $$\\frac{\\partial f}{\\partial x}(0,0) = \\lim_{h\\to 0}\\frac{f(h,0) - f(0,0)}{h}, \\qquad \\frac{\\partial f}{\\partial y}(0,0) = \\lim_{k\\to 0}\\frac{f(0,k) - f(0,0)}{k}$$\n      </li>\n      <li><strong>Yönlü türev ($D_{\\mathbf{v}}f(\\mathbf{a})$):</strong> $\\mathbf{a}$ noktasından $\\mathbf{v}$ yönünde giderken anlık değişim:\n        $$D_{\\mathbf{v}}f(\\mathbf{a}) = \\lim_{t\\to 0}\\frac{f(\\mathbf{a} + t\\mathbf{v}) - f(\\mathbf{a})}{t}$$\n        <em>(Eğer $f$ diferansiyellenebilir ise çok kolay: $D_{\\mathbf{v}}f(\\mathbf{a}) = d_{\\mathbf{a}}f(\\mathbf{v}) = \\nabla f(\\mathbf{a}) \\cdot \\mathbf{v}$!)</em>\n      </li>\n      <li><strong>Diferansiyellenebilirlik:</strong> Tek değişkenlide teğet doğru neyse, çok değişkenlide <strong>teğet düzlem (lineer yaklaşım $L$)</strong> odur!\n        $$\\lim_{(h,k)\\to(0,0)} \\frac{|f(a+h, b+k) - f(a,b) - L(h,k)|}{\\sqrt{h^2 + k^2}} = 0$$\n        Burada tek aday: $L(h,k) = \\partial_x f(a,b)\\,h + \\partial_y f(a,b)\\,k$.\n      </li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⭐ ALTIN ZİNCİR &amp; EZBERLENECEK 4 KARŞI-ÖRNEK (TD 13–14'ün Özeti!)</div>\n  <div class=\"theory-box-body\">\n    $$\\mathbf{\\mathcal{C}^1} \\implies \\mathbf{\\text{Différentiable}} \\implies \\begin{cases} \\mathbf{\\text{Continue}} \\\\ \\mathbf{\\forall \\mathbf{v},\\; D_{\\mathbf{v}}f(\\mathbf{a}) = d_{\\mathbf{a}}f(\\mathbf{v}) \\text{ (lineer!)}} \\end{cases}$$\n    <p><strong>Terslerin hepsi YANLIŞ! İşte Meral Hoca'nın 4 standart karşı-örneği:</strong></p>\n    <ul>\n      <li><strong>$y^2/x$ (TD 13 Ex 4)</strong> veya <strong>$\\frac{x^3y}{x^6+y^2}$ (TD 14 Ex 4):</strong> Her yönde yönlü türev VAR, ama <em>sürekli bile değil</em> ($x=y^2$ veya $y=x^3$) $\\implies$ <strong>Diff DEĞİL!</strong></li>\n      <li><strong>$\\frac{x^2y}{x^2+y^2}$ (TD 13 Ex 5a):</strong> Sürekli + her yönde yönlü türev var, ama $D_{(a,b)}f(0,0) = \\frac{a^2b}{a^2+b^2}$ <em>lineer değil</em> ($D_{(1,1)}=1/2 \\neq 0$) $\\implies$ <strong>Diff DEĞİL!</strong></li>\n      <li><strong>$\\frac{x^3y}{x^4+y^2}$ (TD 13 Ex 6):</strong> Sürekli + tüm yönlü türevler $0$, AMA $y=x^2$ yolunda $\\frac{|f(x,x^2)|}{\\sqrt{x^2+x^4}} \\to \\frac{1}{2} \\neq 0 \\implies$ <strong>Diff DEĞİL!</strong></li>\n      <li><strong>$x^2\\sin(1/x) + y^2$ (TD 14 Ex 5):</strong> Tanımdan <strong>DİFERANSİYELLENEBİLİR</strong> ($\\frac{|f|}{\\sqrt{h^2+k^2}} \\le \\sqrt{h^2+k^2} \\to 0$), AMA $\\partial_x f = 2x\\sin(1/x) - \\cos(1/x)$ süreksiz $\\implies$ <strong>$\\mathcal{C}^1$ DEĞİL!</strong></li>\n    </ul>\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">🕵️‍♂️ Mini-Oyun 3: Tuzak Dedektifi (8 Klasik TD 13–14 Boss'u!)</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">Meral Hoca'nın TD 13 ve TD 14'teki TÜM parçalı fonksiyonları burada! Her fonksiyonun $(0,0)$ noktasında çıkabildiği <strong>en yüksek basamağı</strong> seç (+30 XP):</p>\n  <div id=\"ser-trap-stage\"></div>\n</div>\n\n\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(245,158,11,0.16), rgba(16,185,129,0.14)); border-left: 4px solid var(--accent-amber); border-radius: 6px; padding: 16px 20px; margin-bottom: 18px;\">\n  <h2 style=\"font-size: 1.28rem; margin: 0; color: var(--text-main); font-weight: 700;\">🏆 6/6 — TD 14 Sıfırdan: Jakobiyen, Gradyan, Teğet Düzlem &amp; Kütüphane Planı</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.9rem; color: var(--text-secondary);\">Müfredatın SON konusu (Schwarz / Hessian / Zincir Kuralı YOK!). En kolay, en yüksek puan getiren hesaplama bölümü.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ 4 FORMÜLLE TÜM TD 14'Ü BİTİR!</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Jakobiyen Matrisi ($f = (f_1, \\dots, f_p) : \\mathbb{R}^n \\to \\mathbb{R}^p$):</strong>\n        Satırlar = bileşenler ($f_1, f_2, \\dots$), Sütunlar = değişkenler ($x, y, z$). Örn. $f(x,y,z) = (xy+z^2, xe^z)$:\n        $$J_f(x,y,z) = \\begin{pmatrix} y & x & 2z \\\\ e^z & 0 & xe^z \\end{pmatrix} \\quad \\text{ve} \\quad d_{\\mathbf{a}}f(\\mathbf{v}) = J_f(\\mathbf{a})\\mathbf{v}$$\n      </li>\n      <li><strong>Gradyan ($\\nabla f$) — Sadece skaler $f : \\mathbb{R}^n \\to \\mathbb{R}$ için:</strong> $\\nabla f(\\mathbf{a}) = (\\partial_x f, \\partial_y f, \\dots)$.\n        <ul>\n          <li><strong>En hızlı artış birim yönü:</strong> $\\mathbf{u}_+ = +\\dfrac{\\nabla f(\\mathbf{a})}{\\|\\nabla f(\\mathbf{a})\\|}$ (değişim oranı: $+\\|\\nabla f(\\mathbf{a})\\|$).</li>\n          <li><strong>En hızlı azalış birim yönü:</strong> $\\mathbf{u}_- = -\\mathbf{u}_+$ (değişim oranı: $-\\|\\nabla f(\\mathbf{a})\\|$).</li>\n          <li><strong>Sıfır değişim yönleri (1. mertebe):</strong> $\\nabla f(\\mathbf{a}) \\cdot \\mathbf{w} = 0$ (seviye eğrisine <strong>teğet</strong>, gradyana <strong>dik</strong>!).</li>\n          <li><em>Not (TD 14 Ex 3):</em> Birim olmayan $\\mathbf{v}$ için $D_{\\mathbf{v}}f(\\mathbf{a}) = \\|\\mathbf{v}\\| D_{\\mathbf{u}}f(\\mathbf{a})$.</li>\n        </ul>\n      </li>\n      <li><strong>Afin Yaklaşım (Sayısal Tahmin — TD 13 Ex 8, TD 14 Ex 6–7):</strong>\n        $$f(a+h, b+k) \\approx T_{\\mathbf{a}}f(a+h, b+k) = f(a,b) + \\partial_x f(a,b)\\cdot h + \\partial_y f(a,b)\\cdot k$$\n        <em>(Hemen $(h,k) = (x-a, y-b)$ farkını bulup yerine koy — örn. $(1.02, 0.99)$ için $(h,k)=(0.02, -0.01)$!)</em>\n      </li>\n      <li><strong>Teğet Düzlem &amp; Normal Vektör ($P = (a, b, f(a,b))$):</strong>\n        $$z = f(a,b) + \\partial_x f(a,b)(x-a) + \\partial_y f(a,b)(y-b), \\qquad \\mathbf{N} = \\big(\\partial_x f(a,b),\\; \\partial_y f(a,b),\\; -1\\big)$$\n      </li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box\">\n  <div class=\"theory-box-title\">🗓️ KÜTÜPHANEYE VARINCA TAM UYGULAMA PLANI (22 Aralık 15:00 → 23 Aralık 12:30)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>🚌 Şimdi Yolda (30–40 dk):</strong> Sadece bu modülün <strong>6 sayfasını</strong> telefondan sırayla oku (kalem gerekmez, mantığı oturt).</li>\n      <li><strong>📚 Kütüphane 1. Tur (15:00 – 17:30):</strong> Aşağıdaki <strong>5 Altın Şablon Sorusunu</strong> kağıda kendin çözmeye çalış + <strong>Modül 15 (Rattrapage Q1–Q5)</strong> tüm çözümleri incele.</li>\n      <li><strong>📚 Kütüphane 2. Tur (18:00 – 20:30):</strong> <strong>Modül 13 (TD 13)</strong> Ex 4, 5, 6, 7 + <strong>Modül 14 (TD 14)</strong> Ex 2, 5, 6, 7, 8 kâğıtta el alıştırması!</li>\n      <li><strong>🌙 Akşam (21:00 – 22:30):</strong> <strong>ESP101 (İspanyolca)</strong> hızlı tekrar + uyku!</li>\n      <li><strong>☀️ Yarın 11:00 – 12:15 (İspanyolca → Seriler arası):</strong> Sadece bu Modül 0'daki 6 özet sayfasına hızlı göz atıp sınava gir!</li>\n    </ul>\n  </div>\n</div>\n\n<!-- SERILER_GAME_BLOCK -->\n\n<div class=\"gt-arena\">\n  <div class=\"gt-arena-header\">\n    <div class=\"gt-arena-title\">🧭 İnteraktif Pusula 4: Canlı Gradyan &amp; Teğet Avı (TD 14 Ex 8)</div>\n    <span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span>\n  </div>\n  <p class=\"gt-arena-desc\">$T(x,y) = 100 - x^2 - 2y^2$ plakasında $A = (2,3)$ noktasındasın ($\\nabla T(A) = (-4, -12)$). Sürgüyle birim yön $\\mathbf{u}$'yu döndür ve <strong>3 rozeti (+30 XP)</strong> topla!</p>\n  <div id=\"ser-grad-badges\" style=\"display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;\"></div>\n  <svg viewBox=\"0 0 260 210\" style=\"width:100%; max-width:300px; display:block; margin:0 auto 8px; background:rgba(15,23,42,0.03); border:1px solid var(--border-color); border-radius:10px;\">\n    <line x1=\"30\" y1=\"72\" x2=\"230\" y2=\"138\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\" opacity=\"0.75\"/>\n    <path d=\"M 52 55 Q 130 105 215 162\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.5\" opacity=\"0.5\"/>\n    <line x1=\"130\" y1=\"105\" x2=\"108.5\" y2=\"169.5\" stroke=\"#2563eb\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n    <circle cx=\"108.5\" cy=\"169.5\" r=\"4.5\" fill=\"#2563eb\"/>\n    <text x=\"64\" y=\"184\" font-size=\"10.5\" fill=\"#2563eb\" font-weight=\"700\">∇T = (-4,-12)</text>\n    <line id=\"ser-grad-u-line\" x1=\"130\" y1=\"105\" x2=\"198\" y2=\"105\" stroke=\"#10b981\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\n    <circle id=\"ser-grad-u-dot\" cx=\"198\" cy=\"105\" r=\"6\" fill=\"#10b981\" stroke=\"#fff\" stroke-width=\"2\"/>\n    <circle cx=\"130\" cy=\"105\" r=\"5\" fill=\"#0f172a\"/>\n    <text x=\"138\" y=\"98\" font-size=\"11\" fill=\"currentColor\" font-weight=\"700\">A(2,3)</text>\n    <text x=\"158\" y=\"148\" font-size=\"9.5\" fill=\"#d97706\">Teğet (0)</text>\n  </svg>\n  <div class=\"gt-slider-wrap\">\n    <div class=\"gt-slider-label\">\n      <span>Yön açısı θ: <strong id=\"ser-grad-deg\" style=\"color:#2563eb;\">0°</strong></span>\n      <span>Birim vektör u = <strong id=\"ser-grad-u\" style=\"font-family:'JetBrains Mono',monospace;\">(1.00, 0.00)</strong></span>\n    </div>\n    <input type=\"range\" id=\"ser-grad-angle\" class=\"gt-slider\" min=\"0\" max=\"360\" step=\"2\" value=\"0\" oninput=\"SerilerGame.updateGradientCompass()\">\n  </div>\n  <div class=\"gt-cn-metrics\" style=\"margin-top:8px;\">\n    <div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">Anlık D_u T(A)</div><div class=\"gt-cn-stat-val\" id=\"ser-grad-du\">-4.00</div></div>\n    <div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">Maksimum (+‖∇T‖)</div><div class=\"gt-cn-stat-val\" style=\"color:#059669;\">+12.65</div></div>\n    <div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">Sıcaklık T(2,3)</div><div class=\"gt-cn-stat-val\" style=\"color:#7c3aed;\">78°</div></div>\n  </div>\n  <div id=\"ser-grad-status\" class=\"gt-br-status gt-fb-err\" style=\"margin-top:8px;\"></div>\n  <div class=\"gt-quiz-card\" style=\"margin-top:14px;\">\n    <div class=\"gt-quiz-q\">⚡ TD 14 Ex 8(7) Sürpriz Soru: $A=(2,3)$'ten sıfır değişim (teğet) yönünde <strong>düz bir doğru boyunca</strong> yürürsek sıcaklık $78$'de sabit kalır mı?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'Sınav tuzağı! Sadece 1. mertebeden değişim sıfırdır. Düz teğet doğru elipsten dışarı çıktığı için T(γ(t)) = 78 - 1.1t² olur ve sıcaklık AZALIR!')\">Evet, çünkü D_w T(A) = 0</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Harika! T(γ(t)) = 78 - (11/10)t² çıkar: lineer t terimi sıfırlanır ama -1.1t² < 0 yüzünden sıcaklık azalır!')\">Hayır! T(γ(t)) = 78 - 1.1t² olduğu için azalır</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n  <div class=\"gt-quiz-card\">\n    <div class=\"gt-quiz-q\">⚡ TD 14 Ex 7 Hızlı Kontrol: $f(x,y) = x^2y^2 - x$ için $P=(2,1,2)$'deki teğet düzlemin normal vektörü $\\mathbf{N}$ hangisidir?</div>\n    <div class=\"gt-btn-row\">\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Tam puan! ∇f(2,1) = (3, 8) olduğundan z = 3x + 8y - 12 ⟹ 3x + 8y - z = 12 ⟹ N = (3, 8, -1)!')\">N = (3, 8, -1)</button>\n      <button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'z bileşeninin katsayısı -1 olmalı: z = f(a,b) + f_x(x-a) + f_y(y-b) ⟹ f_x·x + f_y·y - z = sabit ⟹ N = (3, 8, -1)!')\">N = (3, 8, 1)</button>\n    </div>\n    <div class=\"gt-feedback\"></div>\n  </div>\n</div>\n",
      "exercises": [
        {
          "id": "s0_altin1",
          "name": "Altın Şablon #1 (15–20p) : Kuvvet Serisi Tam Paket",
          "subtitle": "T(x) = Σ (x-2)ⁿ / (n · 3ⁿ) — Merkez, R, Uç Noktalar, C^∞ ve T'(x)",
          "tag": "KURTARMA #1",
          "concepts": [
            "lignes_niveau_domaine"
          ],
          "enonce": "<p><strong>Kütüphane Alıştırması #1 (Kuvvet Serisi Şablonu) :</strong> Soit $T(x) = \\displaystyle\\sum_{n=1}^{+\\infty} \\frac{(x-2)^n}{n \\cdot 3^n}$.<br>(a) Déterminer le rayon de convergence $R$ et l'intervalle ouvert.<br>(b) Étudier les extrémités et donner les domaines de convergence et de convergence absolue.<br>(c) Justifier $T \\in \\mathcal{C}^\\infty$ sur l'intervalle ouvert et calculer $T'(x)$.</p>",
          "hint": "Sayfa 2'deki 5 adımı birebir uygula: x₀ = 2, a_n = 1/(n·3ⁿ). d'Alembert'ten R = 3 gelecek!",
          "solTitle": "Adım Adım Çözüm",
          "steps": [
            {
              "title": "(a) Rayon de convergence R = 3",
              "content": "<p>$a_n = \\dfrac{1}{n\\cdot 3^n}$. Par d'Alembert :<br>$$\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{n \\cdot 3^n}{(n+1) \\cdot 3^{n+1}} = \\frac{1}{3}\\frac{n}{n+1} \\xrightarrow[n\\to\\infty]{} \\frac{1}{3} \\implies \\mathbf{R = 3}$$<br>Intervalle ouvert : $|x - 2| < 3 \\iff -3 < x - 2 < 3 \\iff \\mathbf{]-1, 5[}$.</p>"
            },
            {
              "title": "(b) Extrémités x = -1 et x = 5",
              "content": "<p>• <strong>En $x = 5$ :</strong> $(5-2)^n = 3^n$, donc $\\sum \\dfrac{3^n}{n\\cdot 3^n} = \\sum \\dfrac{1}{n}$ (série harmonique) $\\implies$ <strong>DIVERGE</strong>.<br>• <strong>En $x = -1$ :</strong> $(-1-2)^n = (-3)^n$, donc $\\sum \\dfrac{(-1)^n}{n}$ : par le CSSA ($1/n > 0$, décroissante, $\\to 0$), <strong>CONVERGE conditionnellement</strong> (car $\\sum 1/n$ diverge).<br><strong>Conclusion :</strong> Domaine de convergence $= \\mathbf{[-1, 5[}$ ; domaine de convergence absolue $= \\mathbf{]-1, 5[}$.</p>"
            },
            {
              "title": "(c) Classe C^∞ et dérivée T'(x)",
              "content": "<p>Par le théorème de dérivation des séries entières, $T \\in \\mathcal{C}^\\infty(]-1, 5[)$ et pour $x \\in ]-1, 5[$ :<br>$$T'(x) = \\sum_{n=1}^{+\\infty} \\frac{n(x-2)^{n-1}}{n\\cdot 3^n} = \\sum_{n=1}^{+\\infty} \\frac{(x-2)^{n-1}}{3^n} = \\frac{1}{3}\\sum_{k=0}^{+\\infty} \\left(\\frac{x-2}{3}\\right)^k = \\frac{1}{5 - x}$$</p>"
            }
          ]
        },
        {
          "id": "s0_altin2",
          "name": "Altın Şablon #2 (20p) : Tanım Kümesi, Açık mı? & (0,0) Limit Düellosu",
          "subtitle": "F(x,y) açık mı ispatı + x³y²/(x⁴+y⁴) (limit=0) vs x³y/(x⁶+y²) (limit yok!)",
          "tag": "KURTARMA #2",
          "concepts": [
            "lignes_niveau_domaine",
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>Kütüphane Alıştırması #2 :</strong><br>(a) $F(x,y) = (\\sqrt{y-x^2}, \\; \\ln(4-x^2-y^2))$. Déterminer $D_F$. Est-il ouvert ?<br>(b) Étudier les limites en $(0,0)$ de $f_1(x,y) = \\dfrac{x^3 y^2}{x^4+y^4}$ et $f_2(x,y) = \\dfrac{x^3 y}{x^6+y^2}$.</p>",
          "hint": "≥ işareti varsa (0,0) sınır noktasını seçip açık olmadığını çürüt! f₁ için 2x²y² ≤ x⁴+y⁴, f₂ için y = x³ yolu!",
          "solTitle": "Adım Adım Çözüm",
          "steps": [
            {
              "title": "(a) Domaine et non-ouverture",
              "content": "<p>$D_F = \\{(x,y) \\in \\mathbb{R}^2 \\mid y \\ge x^2 \\text{ et } x^2 + y^2 < 4\\}$.<br><strong>Non ouvert :</strong> $(0,0) \\in D_F$, mais pour tout $r > 0$, $(0, -r/2) \\in B((0,0), r) \\setminus D_F$ (car $-r/2 < 0$). Donc $(0,0)$ n'est pas intérieur à $D_F$.</p>"
            },
            {
              "title": "(b) Majoration pour f₁ et chemin y = x³ pour f₂",
              "content": "<p>• <strong>$f_1$ :</strong> Comme $2x^2y^2 \\le x^4 + y^4$, on a $0 \\le |f_1(x,y)| = |x|\\dfrac{x^2y^2}{x^4+y^4} \\le \\dfrac{|x|}{2} \\to 0 \\implies \\mathbf{\\lim = 0}$.<br>• <strong>$f_2$ :</strong> Sur $y = 0$, $f_2(x,0) = 0 \\to 0$. Sur $y = x^3$ ($x\\neq 0$), $f_2(x, x^3) = \\dfrac{x^6}{2x^6} = \\dfrac{1}{2} \\neq 0 \\implies$ <strong>la limite n'existe pas !</strong></p>"
            }
          ]
        },
        {
          "id": "s0_altin3",
          "name": "Altın Şablon #3 (20p) : Diferansiyellenebilirlik & C¹ Testi (TD 13 Özet)",
          "subtitle": "f(x,y) = x²y/(x²+y²) (Diff DEĞİL) vs g(x,y) = x²y²/(x²+y²) (Diff + C¹)",
          "tag": "KURTARMA #3",
          "concepts": [
            "differentiabilite_classe_c1",
            "derivees_partielles_directionnelles"
          ],
          "enonce": "<p><strong>Kütüphane Alıştırması #3 :</strong> Comparer en $(0,0)$ la continuité, les dérivées directionnelles et la différentiabilité de $f(x,y) = \\dfrac{x^2y}{x^2+y^2}$ et $g(x,y) = \\dfrac{x^2y^2}{x^2+y^2}$ (nulles en $(0,0)$).</p>",
          "hint": "İkisinde de kısmi türevler 0! O yüzden diferansiyellenebilir iseler df(0,0)=0 olmak zorunda. Yönlü türeve bak: f'de a²b/(a²+b²) ≠ 0 çıkar → PATLAR!",
          "solTitle": "Adım Adım Çözüm",
          "steps": [
            {
              "title": "f : Continue mais NON différentiable",
              "content": "<p>• $|f(x,y)| \\le |y| \\to 0 \\implies$ continue.<br>• $\\partial_x f(0,0) = \\partial_y f(0,0) = 0$.<br>• $D_{(a,b)}f(0,0) = \\lim_{t\\to 0} \\frac{t^3 a^2 b}{t\\cdot t^2(a^2+b^2)} = \\frac{a^2b}{a^2+b^2}$. En $(1,1)$, $D_{(1,1)}f(0,0) = \\frac{1}{2} \\neq 0 = 0\\cdot 1 + 0\\cdot 1 \\implies$ <strong>NON différentiable</strong> (et non $\\mathcal{C}^1$).</p>"
            },
            {
              "title": "g : Différentiable (dg(0,0)=0) et même C¹",
              "content": "<p>• $\\partial_x g(0,0) = \\partial_y g(0,0) = 0$.<br>• $\\dfrac{|g(h,k) - 0 - 0|}{\\sqrt{h^2+k^2}} = \\dfrac{h^2k^2}{(h^2+k^2)^{3/2}} \\le \\dfrac{1}{4}\\sqrt{h^2+k^2} \\to 0 \\implies$ <strong>Différentiable en $(0,0)$ !</strong><br>• De plus $\\partial_x g = \\frac{2xy^4}{(x^2+y^2)^2}$ vérifie $|\\partial_x g| \\le 2|x| \\to 0$ (idem pour $\\partial_y g$) $\\implies \\mathbf{g \\in \\mathcal{C}^1(\\mathbb{R}^2)}$.</p>"
            }
          ]
        },
        {
          "id": "s0_altin4",
          "name": "Altın Şablon #4 (20p) : Gradyan, Teğet Düzlem, Afin Yaklaşım & En Hızlı Artış",
          "subtitle": "f(x,y) = x²y² - x ve T(x,y) = 100 - x² - 2y² — TD 14'ün garanti hesap sorusu!",
          "tag": "KURTARMA #4",
          "concepts": [
            "matrice_jacobienne_gradient",
            "approximation_affine_plan_tangent"
          ],
          "enonce": "<p><strong>Kütüphane Alıştırması #4 :</strong><br>(a) Soit $f(x,y) = x^2y^2 - x$. Donner $\\nabla f(2,1)$, le plan tangent en $P=(2,1,2)$, un vecteur normal, et estimer $f(1.9, 1.1)$.<br>(b) Soit $T(x,y) = 100 - x^2 - 2y^2$ en $A=(2,3)$. Donner la direction unitaire de plus forte croissance et le taux maximal.</p>",
          "hint": "Formül kartı Sayfa 6! Teğet düzlem z = f(a,b) + f_x(x-a) + f_y(y-b); en hızlı artış = +∇T / ‖∇T‖ ve oran = +‖∇T‖!",
          "solTitle": "Adım Adım Çözüm",
          "steps": [
            {
              "title": "(a) Plan tangent & approximation affine de f",
              "content": "<p>• $\\partial_x f = 2xy^2 - 1 \\implies \\partial_x f(2,1) = 3$ ; $\\partial_y f = 2x^2y \\implies \\partial_y f(2,1) = 8$. Donc $\\nabla f(2,1) = \\mathbf{(3, 8)}$.<br>• Plan tangent : $z = 2 + 3(x-2) + 8(y-1) \\iff \\mathbf{z = 3x + 8y - 12}$. Vecteur normal : $\\mathbf{N = (3, 8, -1)}$.<br>• Estimation : $(h,k) = (-0.1, 0.1) \\implies f(1.9, 1.1) \\approx 2 + 3(-0.1) + 8(0.1) = \\mathbf{2.5}$.</p>"
            },
            {
              "title": "(b) Direction de plus forte croissance de T en A=(2,3)",
              "content": "<p>• $\\nabla T(x,y) = (-2x, -4y) \\implies \\nabla T(2,3) = (-4, -12)$, de norme $\\|\\nabla T(A)\\| = \\sqrt{16+144} = \\mathbf{4\\sqrt{10}}$.<br>• Direction unitaire de plus forte croissance : $\\mathbf{u}_+ = \\dfrac{(-4,-12)}{4\\sqrt{10}} = \\mathbf{\\left(-\\dfrac{1}{\\sqrt{10}}, \\; -\\dfrac{3}{\\sqrt{10}}\\right)}$.<br>• Taux de variation maximal : $\\mathbf{+4\\sqrt{10}}$.</p>"
            }
          ]
        },
        {
          "id": "s0_altin5",
          "name": "Altın Şablon #5 (20p) : Diferansiyellenebilir AMA C¹ Değil + Taylor Serisi Tuzağı",
          "subtitle": "İki klasik Meral Tosun tuzağı tek kartta: x²sin(1/x)+y² ve ln(1+(-1)ⁿ/√n)",
          "tag": "KURTARMA #5 • TUZAK",
          "concepts": [
            "differentiabilite_classe_c1"
          ],
          "enonce": "<p><strong>Kütüphane Alıştırması #5 (İki Büyük Tuzak) :</strong><br>(a) Montrer que $f(x,y) = x^2\\sin(1/x) + y^2$ ($x\\neq 0$), $y^2$ ($x=0$) est différentiable en $(0,0)$ mais <strong>non $\\mathcal{C}^1$</strong>.<br>(b) Déterminer la nature de $\\displaystyle\\sum_{n=2}^{+\\infty} \\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right)$.</p>",
          "hint": "(a) |f(h,k)|/√(h²+k²) ≤ √(h²+k²) → 0 ama ∂_x f = 2x sin(1/x) - cos(1/x) süreksiz! (b) ln(1+u) = u - u²/2 + O(u³) → -1/(2n) ıraksar!",
          "solTitle": "Adım Adım Çözüm",
          "steps": [
            {
              "title": "(a) Différentiable mais non C¹",
              "content": "<p>• $\\partial_x f(0,0) = \\lim_{h\\to 0} h\\sin(1/h) = 0$ et $\\partial_y f(0,0) = 0 \\implies$ candidat $L = 0$.<br>• $\\dfrac{|f(h,k)|}{\\sqrt{h^2+k^2}} \\le \\dfrac{h^2+k^2}{\\sqrt{h^2+k^2}} = \\sqrt{h^2+k^2} \\to 0 \\implies$ <strong>Différentiable en $(0,0)$ !</strong><br>• Or pour $x\\neq 0$, $\\partial_x f(x,0) = 2x\\sin(1/x) - \\cos(1/x)$ n'a pas de limite en $0$ $\\implies$ <strong>NON $\\mathcal{C}^1$ !</strong></p>"
            },
            {
              "title": "(b) Divergence par DL d'ordre 2",
              "content": "<p>$$\\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right) = \\frac{(-1)^n}{\\sqrt{n}} - \\frac{1}{2n} + O\\left(\\frac{1}{n^{3/2}}\\right)$$<br>$\\sum \\frac{(-1)^n}{\\sqrt{n}}$ converge (CSSA) et $\\sum O(n^{-3/2})$ converge (Riemann $3/2>1$), mais $\\sum (-\\frac{1}{2n})$ <strong>diverge</strong> (harmonique). Donc la série <strong>DIVERGE</strong> !</p>"
            }
          ]
        }
      ]
    },
    "seriler_mod1": {
      "id": "seriler_mod1",
      "title": "Modül 1: TD 0 - Rappels sur les Suites (Diziler ve Yakınsaklık)",
      "shortTitle": "TD-0: Diziler & Yakınsaklık",
      "badge": "TD 0",
      "description": "Galatasaray Üniversitesi MAT201 TD 0 çalışma föyündeki tüm 12 teorem ve örnek: Dizi sınırlılığı, monotonluk, sandviç teoremi, epsilon-N ispatı, alt diziler ve Cauchy kriteri.",
      "exercises": [
        {
          "id": "s1_ex1",
          "name": "TD 0 • Ex 1 : Suites Bornées et Majorations",
          "subtitle": "Trigonometrik Terimli Dizi Sınırlılığı (Example 1.4 : u_n = 2 sin n - 3 cos(n²))",
          "tag": "TD 0",
          "concepts": [
            "theoreme_gendarmes",
            "suites_adjacentes_cauchy"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Hatırlatma (Rappel) : Dizi Sınırlılığı (Suites Bornées)</div><div class=\"theory-box-body\">\nUne suite réelle $(u_n)_{n \\ge n_0}$ est dite :\n<ul>\n  <li><strong>majorée</strong> s'il existe $M \\in \\mathbb{R}$ tel que $u_n \\le M$ pour tout $n$,</li>\n  <li><strong>minorée</strong> s'il existe $m \\in \\mathbb{R}$ tel que $u_n \\ge m$ pour tout $n$,</li>\n  <li><strong>bornée</strong> si elle est à la fois majorée et minorée (i.e. $\\exists M > 0, \\; |u_n| \\le M$ pour tout $n$).</li>\n</ul>\n</div></div>\n<strong>TD 0 • Example 1.4 :</strong><br>\nSoit la suite $(u_n)_{n \\in \\mathbb{N}}$ définie par :\n$$ u_n = 2 \\sin n - 3 \\cos(n^2) $$\n(1) Rappeler l'encadrement des fonctions trigonométriques $\\sin$ et $\\cos$.<br>\n(2) À l'aide de l'inégalité triangulaire, montrer que la suite $(u_n)$ est bornée en trouvant une constante $M > 0$ explicite.<br>\n(3) Peut-on en déduire la convergence de la suite $(u_n)$ ? Justifier.",
          "hint": "Trigonometrik fonksiyonlar $|\\sin \theta| \\le 1$ ve $|\\cos \theta| \\le 1$ aralığında salınır. Üçgen eşitsizliği $|a + b| \\le |a| + |b|$ ile mutlak değerce üst sınır $M$ bulunur. Unutma: Sınırlı olmak yakınsaklık için yeterli DEĞİLDİR (Örn: $(-1)^n$).",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Propriétés Fondamentales des Fonctions Trigonométriques",
              "content": "<p>Pour tout nombre réel $\\theta \\in \\mathbb{R}$, les fonctions sinus et cosinus prennent leurs valeurs dans le segment $[-1, 1]$ :\n$$ \\forall \\theta \\in \\mathbb{R}, \\quad -1 \\le \\sin \\theta \\le 1 \\implies |\\sin \\theta| \\le 1 $$\n$$ \\forall \\theta \\in \\mathbb{R}, \\quad -1 \\le \\cos \\theta \\le 1 \\implies |\\cos \\theta| \\le 1 $$\nEn appliquant ces inégalités aux arguments $n$ et $n^2$ pour tout $n \\in \\mathbb{N}$ :\n$$ |\\sin n| \\le 1 \\quad \\text{et} \\quad |\\cos(n^2)| \\le 1 $$"
            },
            {
              "title": "Étape 2 : Majoration par l'Inégalité Triangulaire & Bornitude",
              "content": "<p>Soit $n \\in \\mathbb{N}$. Appliquons l'inégalité triangulaire $|a + b| \\le |a| + |b|$ au terme général $u_n$ :\n$$ |u_n| = |2 \\sin n - 3 \\cos(n^2)| \\le |2 \\sin n| + |-3 \\cos(n^2)| $$\nPar homogénéité de la valeur absolue ($|\\lambda x| = |\\lambda| \\cdot |x|$) :\n$$ |u_n| \\le 2 |\\sin n| + 3 |\\cos(n^2)| $$\nPuisque $|\\sin n| \\le 1$ et $|\\cos(n^2)| \\le 1$ :\n$$ |u_n| \\le 2(1) + 3(1) = 5 $$\nIl existe donc une constante réelle $M = 5 > 0$ telle que pour tout $n \\in \\mathbb{N}$, $|u_n| \\le 5$.\nD'après la Proposition 1.3 du cours, <strong>la suite $(u_n)$ est bornée</strong> (elle est minorée par $-5$ et majorée par $5$)."
            },
            {
              "title": "Étape 3 : Analyse de la Convergence & Conclusion Pédagogique",
              "content": "<p><strong>Non</strong>, la bornitude d'une suite n'implique pas sa convergence.\nBien que $(u_n)$ soit bornée par $5$, elle ne converge pas : les termes $\\sin n$ et $\\cos(n^2)$ oscillent de manière chaotique et dense dans $[-1, 1]$ lorsque $n$ parcourt $\\mathbb{N}$ (les multiples entiers de $1$ radian ne sont jamais commensurables avec $2\\pi$).\n<div class=\"theory-box tip\"><div class=\"theory-box-title\">Meral Hoca Sınav Püf Noktası</div><div class=\"theory-box-body\">\nSınavda her zaman şunu hatırla: <em>« Toute suite convergente est bornée, mais la réciproque est FAUSSE. »</em> (Her yakınsak dizi sınırlıdır, ancak her sınırlı dizi yakınsak olmak zorunda değildir). En klasik karşıt örnekler: $a_n = (-1)^n$ ve $u_n = \\sin n$.\n</div></div>"
            }
          ]
        },
        {
          "id": "s1_ex2",
          "name": "TD 0 • Ex 2 : Monotonie et Signe de la Différence",
          "subtitle": "Artanlık ve Üst Sınır İncelemesi (Example 1.6 : u_n = n / (n+1))",
          "tag": "TD 0",
          "concepts": [
            "theoreme_gendarmes"
          ],
          "enonce": "<strong>TD 0 • Example 1.6 :</strong><br>\nOn considère la suite $(u_n)_{n \\ge 0}$ définie par :\n$$ u_n = \\frac{n}{n+1} $$\n(1) Étudier le signe de la différence $u_{n+1} - u_n$ pour tout $n \\ge 0$. En déduire la monotonie de la suite $(u_n)$.<br>\n(2) Montrer que la suite $(u_n)$ est majorée par $1$.<br>\n(3) Calculer sa limite quand $n \\to +\\infty$ et vérifier le Théorème de la convergence monotone.",
          "hint": "Açık formülle verilen bir dizinin monotonluğunu bulmanın en temel yolu $u_{n+1} - u_n$ farkının işaretini incelemektir. Paydaları eşitleyip payın işaretine bak.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Calcul de la Différence u_{n+1} - u_n",
              "content": "<p>Pour tout entier $n \\ge 0$, exprimons $u_{n+1}$ en remplaçant $n$ par $n+1$ :\n$$ u_{n+1} = \\frac{n+1}{(n+1)+1} = \\frac{n+1}{n+2} $$\nCalculons maintenant la différence $u_{n+1} - u_n$ :\n$$ u_{n+1} - u_n = \\frac{n+1}{n+2} - \\frac{n}{n+1} $$\nMettons les deux fractions au même dénominateur $(n+1)(n+2)$ :\n$$ u_{n+1} - u_n = \\frac{(n+1)^2 - n(n+2)}{(n+1)(n+2)} = \\frac{(n^2 + 2n + 1) - (n^2 + 2n)}{(n+1)(n+2)} = \\frac{1}{(n+1)(n+2)} $$\nPuisque $n \\ge 0$, le numérateur est $1 > 0$ et le dénominateur vérifie $(n+1)(n+2) > 0$.\nPar conséquent :\n$$ \\forall n \\ge 0, \\quad u_{n+1} - u_n > 0 \\iff u_{n+1} > u_n $$\nLa suite $(u_n)_{n \\ge 0}$ est donc <strong>strictement croissante</strong>."
            },
            {
              "title": "Étape 2 : Majoration de la Suite",
              "content": "<p>Pour tout $n \\ge 0$ :\n$$ u_n = \\frac{n}{n+1} = \\frac{n+1 - 1}{n+1} = 1 - \\frac{1}{n+1} $$\nComme $n+1 > 0$, la quantité $\\frac{1}{n+1}$ est strictement positive. Par suite :\n$$ 1 - \\frac{1}{n+1} < 1 \\implies u_n < 1 $$\nDe plus, $u_n \\ge 0$ pour tout $n \\ge 0$.\nLa suite $(u_n)$ est donc <strong>bornée</strong>, et en particulier <strong>majorée par 1</strong>."
            },
            {
              "title": "Étape 3 : Limite et Théorème de la Convergence Monotone",
              "content": "<p>Puisque $(u_n)$ est croissante et majorée par 1, le <strong>Théorème de convergence monotone (Théorème 1.22)</strong> garantit qu'elle converge vers une limite réelle $\\ell = \\sup_{n \\ge 0} u_n \\le 1$.\nCalculons directement cette limite :\n$$ \\lim_{n \\to +\\infty} u_n = \\lim_{n \\to +\\infty} \\frac{n}{n+1} = \\lim_{n \\to +\\infty} \\frac{1}{1 + \\frac{1}{n}} = \\frac{1}{1 + 0} = 1 $$\nLa suite converge bien vers $\\ell = 1 = \\sup \\{u_n \\mid n \\ge 0\\}$. ■"
            }
          ]
        },
        {
          "id": "s1_ex3",
          "name": "TD 0 • Ex 3 : Monotonie par Quotient (u_n = 2ⁿ / n!)",
          "subtitle": "Faktöriyelli Dizi Monotonluğu ve Terim Oranı (Example 1.7)",
          "tag": "TD 0",
          "concepts": [
            "theoreme_gendarmes"
          ],
          "enonce": "<strong>TD 0 • Example 1.7 :</strong><br>\nSoit la suite $(u_n)_{n \\ge 1}$ définie par :\n$$ u_n = \\frac{2^n}{n!} $$\n(1) Justifier que $u_n > 0$ pour tout $n \\ge 1$.<br>\n(2) Calculer et simplifier le quotient $\\frac{u_{n+1}}{u_n}$.<br>\n(3) Montrer que $\\frac{u_{n+1}}{u_n} \\le 1$ pour tout $n \\ge 1$. En déduire la monotonie de la suite $(u_n)_{n \\ge 1}$.",
          "hint": "Faktöriyel ve üstel ifadeler pozitif olduğunda $u_{n+1} - u_n$ yerine ardışık terimler oranı $\\frac{u_{n+1}}{u_n}$ incelenir. Bu oran $1$'den küçükse dizi azalandır.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Positivité et Expression du Quotient",
              "content": "<p>Pour tout entier $n \\ge 1$, on a $2^n > 0$ et $n! > 0$, donc $u_n > 0$.\nPuisque tous les termes sont strictement positifs, nous pouvons étudier la monotonie via le quotient $\\frac{u_{n+1}}{u_n}$ :\n$$ \\frac{u_{n+1}}{u_n} = \\frac{\\frac{2^{n+1}}{(n+1)!}}{\\frac{2^n}{n!}} = \\frac{2^{n+1}}{(n+1)!} \\times \\frac{n!}{2^n} $$\nUtilisons les propriétés fondamentales des puissances et de la factorielle :\n$$ 2^{n+1} = 2 \\cdot 2^n \\quad \\text{et} \\quad (n+1)! = (n+1) \\cdot n! $$\nOn obtient après simplification immédiate :\n$$ \\frac{u_{n+1}}{u_n} = \\frac{2 \\cdot 2^n \\cdot n!}{(n+1) \\cdot n! \\cdot 2^n} = \\frac{2}{n+1} $$"
            },
            {
              "title": "Étape 2 : Comparaison à 1 et Conclusion sur la Monotonie",
              "content": "<p>Comparons le quotient obtenu $\\frac{2}{n+1}$ au nombre $1$ :\n$$ \\frac{u_{n+1}}{u_n} \\le 1 \\iff \\frac{2}{n+1} \\le 1 \\iff 2 \\le n+1 \\iff n \\ge 1 $$\nPour tout entier $n \\ge 1$, on a donc bien :\n$$ \\frac{u_{n+1}}{u_n} \\le 1 \\iff u_{n+1} \\le u_n $$\nLa suite $(u_n)_{n \\ge 1}$ est donc <strong>décroissante à partir du rang 1</strong>.<br>\nDe plus, pour $n \\ge 2$, on a $\\frac{2}{n+1} < 1$, donc la suite est <strong>strictement décroissante à partir du rang 2</strong> :\n$$ u_1 = 2, \\quad u_2 = 2, \\quad u_3 = \\frac{8}{6} = \\frac{4}{3} \\approx 1.33, \\quad u_4 = \\frac{16}{24} = \\frac{2}{3} \\approx 0.67, \\quad \\dots $$"
            }
          ]
        },
        {
          "id": "s1_ex4",
          "name": "TD 0 • Ex 4 : Définition Rigoureuse ε - N de Limite",
          "subtitle": "Epsilon-N Tanımı ile 1/n → 0 İspatı (Example 1.9 & Définition 1.8)",
          "tag": "TD 0",
          "concepts": [
            "theoreme_gendarmes"
          ],
          "enonce": "<strong>TD 0 • Définition 1.8 & Example 1.9 :</strong><br>\n(1) Écrire avec des quantificateurs la définition formelle de « la suite $(u_n)$ converge vers $\\ell$ » ($\\varepsilon - N$).<br>\n(2) Démontrer rigoureusement à l'aide de cette définition que :\n$$ \\lim_{n \\to +\\infty} \\frac{1}{n} = 0 $$\nen explicitant le choix de l'entier $N \\in \\mathbb{N}$ pour tout $\\varepsilon > 0$ donné.",
          "hint": "Verilen her $\\varepsilon > 0$ için $|u_n - \\ell| < \\varepsilon$ eşitsizliğini $n$ cinsinden çöz: $|1/n - 0| = 1/n < \\varepsilon \\iff n > 1/\\varepsilon$. Arşimet özelliği gereği $N > 1/\\varepsilon$ seçilir.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Rappel de la Définition Formelle avec Quantificateurs",
              "content": "<p>Soit $(u_n)_{n \\ge 1}$ une suite réelle et $\\ell \\in \\mathbb{R}$.\nPar définition (Définition 1.8), on dit que $(u_n)$ converge vers $\\ell$, et on note $\\lim_{n \\to +\\infty} u_n = \\ell$, si :\n$$ \\forall \\varepsilon > 0, \\quad \\exists N \\in \\mathbb{N}, \\quad \\forall n \\ge N \\implies |u_n - \\ell| < \\varepsilon $$\nGéométriquement, cela signifie que pour tout intervalle ouvert $]\\ell - \\varepsilon, \\ell + \\varepsilon[$ centré en $\\ell$, tous les termes de la suite appartiennent à cet intervalle à partir du rang $N$."
            },
            {
              "title": "Étape 2 : Démonstration Complète pour u_n = 1/n",
              "content": "<p>Soit $\\varepsilon > 0$ fixé arbitrairement.\nNous cherchons un entier naturel $N \\in \\mathbb{N}$ tel que pour tout $n \\ge N$, $|u_n - 0| < \\varepsilon$.\nCalculons la distance :\n$$ |u_n - 0| = \\left| \\frac{1}{n} - 0 \\right| = \\frac{1}{n} $$\nNous souhaitons obtenir :\n$$ \\frac{1}{n} < \\varepsilon \\iff n > \\frac{1}{\\varepsilon} $$\nD'après la propriété archimédienne de $\\mathbb{R}$, il existe toujours un entier naturel $N \\in \\mathbb{N}$ tel que :\n$$ N > \\frac{1}{\\varepsilon} \\quad \\left( \\text{par exemple } N = \\left\\lfloor \\frac{1}{\\varepsilon} \\right\\rfloor + 1 \\right) $$\nVérifions alors l'implication : soit $n \\ge N$.\nPuisque $n \\ge N > \\frac{1}{\\varepsilon}$, nous avons par décroissance de la fonction inverse sur $]0, +\\infty[$ :\n$$ \\left| \\frac{1}{n} - 0 \\right| = \\frac{1}{n} \\le \\frac{1}{N} < \\varepsilon $$\nNous avons ainsi démontré que :\n$$ \\forall \\varepsilon > 0, \\quad \\exists N \\in \\mathbb{N}, \\quad \\forall n \\ge N \\implies \\left| \\frac{1}{n} - 0 \\right| < \\varepsilon $$\nCe qui établit rigoureusement que $\\lim_{n \\to +\\infty} \\frac{1}{n} = 0$. ■"
            }
          ]
        },
        {
          "id": "s1_ex5",
          "name": "TD 0 • Ex 5 : Suites Bornées mais Divergentes",
          "subtitle": "Salınım ve Yakınsaklığın Olmayışı (Example 1.12 & Proposition 1.11)",
          "tag": "TD 0",
          "concepts": [
            "theoreme_gendarmes"
          ],
          "enonce": "<strong>TD 0 • Proposition 1.11 & Example 1.12 :</strong><br>\n(1) Rappeler l'énoncé de la Proposition 1.11 : toute suite convergente est-elle bornée ?<br>\n(2) La réciproque est-elle vraie ? Justifier en étudiant la suite $u_n = (-1)^n$ :\n<ul>\n  <li>Montrer que la suite $(u_n)$ est bornée.</li>\n  <li>Montrer qu'elle ne converge pas.</li>\n</ul>",
          "hint": "Bir dizinin iki farklı alt dizisi farklı limitlere gidiyorsa o dizi ıraksaktır ($u_{2k} = 1 \\to 1$ ve $u_{2k+1} = -1 \\to -1$).",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Proposition 1.11 & Bornitude de (-1)ⁿ",
              "content": "<p><strong>Proposition 1.11 :</strong> Toute suite convergente dans $\\mathbb{R}$ est bornée.\nEn effet, si $u_n \\to \\ell$, pour $\\varepsilon = 1$, il existe $N$ tel que pour tout $n \\ge N$, $|u_n| \\le |\\ell| + 1$. Il suffit alors de poser $M = \\max(|u_0|, |u_1|, \\dots, |u_{N-1}|, |\\ell|+1)$ pour avoir $|u_n| \\le M$ pour tout $n$.\n<p><strong>La réciproque est FAUSSE :</strong> une suite bornée n'est pas nécessairement convergente.\nConsidérons la suite $u_n = (-1)^n$ pour $n \\in \\mathbb{N}$.\nPour tout $n \\in \\mathbb{N}$, on a $|u_n| = |(-1)^n| = 1 \\le 1$.\nLa suite $(u_n)$ est donc parfaitement <strong>bornée</strong> (tous ses termes appartiennent à $\\{-1, 1\\} \\subset [-1, 1]$)."
            },
            {
              "title": "Étape 2 : Preuve de la Non-Convergence par les Sous-Suites",
              "content": "<p>Montrons que $(u_n)$ ne converge pas.\nD'après la Proposition 1.26, si une suite converge vers une limite $\\ell$, alors TOUTE sous-suite extraite converge également vers $\\ell$.\nExtrayons les deux sous-suites canoniques des indices pairs et impairs :\n<ul>\n  <li><strong>Sous-suite des rangs pairs :</strong> $u_{2k} = (-1)^{2k} = ((-1)^2)^k = 1^k = 1$.<br>\n  C'est une suite constante égale à 1, donc $\\lim_{k \\to +\\infty} u_{2k} = 1$.</li>\n  <li><strong>Sous-suite des rangs impairs :</strong> $u_{2k+1} = (-1)^{2k+1} = (-1)^{2k} \\cdot (-1) = -1$.<br>\n  C'est une suite constante égale à $-1$, donc $\\lim_{k \\to +\\infty} u_{2k+1} = -1$.</li>\n</ul>\nPuisque les deux sous-suites $(u_{2k})$ et $(u_{2k+1})$ convergent vers des limites distinctes ($1 \\ne -1$), d'après la Proposition 1.27, la suite $(u_n)$ <strong>ne converge pas (elle diverge par oscillation)</strong>. ■"
            }
          ]
        },
        {
          "id": "s1_ex6",
          "name": "TD 0 • Ex 6 : Opérations sur les Limites Rationnelles",
          "subtitle": "Polinom Oranlarında Baskın Terim Faktörizasyonu (Example 1.14 & 1.15)",
          "tag": "TD 0",
          "concepts": [
            "theoreme_gendarmes"
          ],
          "enonce": "<strong>TD 0 • Example 1.14 & 1.15 :</strong><br>\nÀ l'aide des opérations sur les limites (Proposition 1.13), calculer les limites des suites suivantes :\n$$ (a) \\quad u_n = \\frac{3n+2}{2n+1} \\qquad (n \\ge 0) $$\n$$ (b) \\quad v_n = \\frac{n^2 + 2n}{3n^2 - 1} \\qquad (n \\ge 1) $$",
          "hint": "$n \\to +\\infty$ iken belirsizlikleri ($\frac{\\infty}{\\infty}$) gidermek için pay ve paydayı en yüksek dereceli terimin parantezine al, $1/n \\to 0$ kuralını uygula.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Calcul de la Limite pour la Suite (a)",
              "content": "<p>Pour tout $n \\ge 1$, factorisons le numérateur et le dénominateur par le terme dominant $n$ :\n$$ u_n = \\frac{3n+2}{2n+1} = \\frac{n \\left(3 + \\frac{2}{n}\\right)}{n \\left(2 + \\frac{1}{n}\\right)} = \\frac{3 + \\frac{2}{n}}{2 + \\frac{1}{n}} $$\nPuisque $\\lim_{n \\to +\\infty} \\frac{1}{n} = 0$, nous avons par opérations sur les limites :\n$$ \\lim_{n \\to +\\infty} \\left(3 + \\frac{2}{n}\\right) = 3 + 2(0) = 3 $$\n$$ \\lim_{n \\to +\\infty} \\left(2 + \\frac{1}{n}\\right) = 2 + 0 = 2 \\ne 0 $$\nPar quotient de limites (Proposition 1.13) :\n$$ \\lim_{n \\to +\\infty} u_n = \\frac{3}{2} $$"
            },
            {
              "title": "Étape 2 : Calcul de la Limite pour la Suite (b)",
              "content": "<p>Pour tout $n \\ge 1$, le terme dominant au numérateur et au dénominateur est $n^2$. Factorisons par $n^2$ :\n$$ v_n = \\frac{n^2 + 2n}{3n^2 - 1} = \\frac{n^2 \\left(1 + \\frac{2}{n}\\right)}{n^2 \\left(3 - \\frac{1}{n^2}\\right)} = \\frac{1 + \\frac{2}{n}}{3 - \\frac{1}{n^2}} $$\nComme $\\lim_{n \\to +\\infty} \\frac{2}{n} = 0$ et $\\lim_{n \\to +\\infty} \\frac{1}{n^2} = 0$, il vient :\n$$ \\lim_{n \\to +\\infty} \\left(1 + \\frac{2}{n}\\right) = 1 \\quad \\text{et} \\quad \\lim_{n \\to +\\infty} \\left(3 - \\frac{1}{n^2}\\right) = 3 \\ne 0 $$\nPar conséquent :\n$$ \\lim_{n \\to +\\infty} v_n = \\frac{1}{3} $$"
            }
          ]
        },
        {
          "id": "s1_ex7",
          "name": "TD 0 • Ex 7 : Théorème des Deux Gendarmes",
          "subtitle": "Sandviç Teoremi ile Limit Hesabı (Example 1.18 : u_n = (3 + sin(n²)) / n)",
          "tag": "TD 0",
          "concepts": [
            "theoreme_gendarmes"
          ],
          "enonce": "<strong>TD 0 • Example 1.18 & Théorème 1.17 :</strong><br>\nSoit la suite $(u_n)_{n \\ge 1}$ définie par :\n$$ u_n = \\frac{3 + \\sin(n^2)}{n} $$\n(1) Rappeler l'énoncé du Théorème des deux gendarmes.<br>\n(2) Encadrer le terme $3 + \\sin(n^2)$ pour tout $n \\ge 1$.<br>\n(3) En déduire un encadrement de $u_n$, puis calculer la limite $\\lim_{n \\to +\\infty} u_n$.",
          "hint": "Trigonometrik ifadeyi $-1 \\le \\sin(n^2) \\le 1$ ile sınırla, her tarafa 3 ekle, sonra $n$'ye böl. İki tarafın limiti aynı çıkınca sandviç teoreminden ortadaki limit bulunur.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Théorème des Deux Gendarmes & Encadrement du Numérateur",
              "content": "<p><strong>Théorème des deux gendarmes (Théorème 1.17) :</strong> Soient $(a_n)$, $(u_n)$ et $(b_n)$ trois suites réelles telles que $a_n \\le u_n \\le b_n$ à partir d'un certain rang. Si $\\lim_{n \\to +\\infty} a_n = \\lim_{n \\to +\\infty} b_n = \\ell$, alors la suite $(u_n)$ converge et $\\lim_{n \\to +\\infty} u_n = \\ell$.\n<p>Pour tout entier $n \\ge 1$, la fonction sinus vérifie :\n$$ -1 \\le \\sin(n^2) \\le 1 $$\nAjoutons 3 à chaque membre de cette double inégalité :\n$$ 3 - 1 \\le 3 + \\sin(n^2) \\le 3 + 1 \\implies 2 \\le 3 + \\sin(n^2) \\le 4 $$"
            },
            {
              "title": "Étape 2 : Encadrement de la Suite et Passage à la Limite",
              "content": "<p>Puisque $n \\ge 1 > 0$, divisons l'inégalité précédente par $n$ sans changer le sens des inégalités :\n$$ \\forall n \\ge 1, \\quad \\frac{2}{n} \\le \\frac{3 + \\sin(n^2)}{n} \\le \\frac{4}{n} \\implies \\frac{2}{n} \\le u_n \\le \\frac{4}{n} $$\nCalculons les limites des deux suites encadrantes :\n$$ \\lim_{n \\to +\\infty} \\frac{2}{n} = 2 \\times 0 = 0 $$\n$$ \\lim_{n \\to +\\infty} \\frac{4}{n} = 4 \\times 0 = 0 $$\nPuisque les deux gendarmes convergent vers la même limite $\\ell = 0$, d'après le théorème des deux gendarmes, la suite $(u_n)$ converge et :\n$$ \\lim_{n \\to +\\infty} \\frac{3 + \\sin(n^2)}{n} = 0 \\quad \\blacksquare $$"
            }
          ]
        },
        {
          "id": "s1_ex8",
          "name": "TD 0 • Ex 8 : Gendarmes avec Factorielle & Majoration Géométrique",
          "subtitle": "Faktöriyel / Üstel Limit Kanıtı (Example 1.20 : lim 2ⁿ / n! = 0)",
          "tag": "TD 0",
          "concepts": [
            "theoreme_gendarmes"
          ],
          "enonce": "<strong>TD 0 • Example 1.20 :</strong><br>\nSoit $u_n = \\frac{2^n}{n!}$ pour $n \\ge 1$.<br>\n(1) Montrer que pour tout $n \\ge 2$, on a $\\frac{u_{n+1}}{u_n} \\le \\frac{2}{3}$.<br>\n(2) En déduire par récurrence immédiate que pour tout $n \\ge 2$ :\n$$ 0 < u_n \\le u_2 \\cdot \\left(\\frac{2}{3}\\right)^{n-2} = 2 \\cdot \\left(\\frac{2}{3}\\right)^{n-2} $$\n(3) À l'aide du théorème des deux gendarmes, prouver rigoureusement que :\n$$ \\lim_{n \\to +\\infty} \\frac{2^n}{n!} = 0 $$",
          "hint": "Bu soru derste hocanın özellikle sorduğu kilit adımdır! $n \\ge 2$ için $n+1 \\ge 3$ olduğundan $u_{n+1}/u_n = 2/(n+1) \\le 2/3$. Ardışık çarpmayla $u_n \\le u_2 (2/3)^{n-2}$ geometrik dizisine sıkıştırılır.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Majoration Uniforme du Quotient",
              "content": "<p>D'après l'Exemple 1.7 (exercice 3), nous savons que :\n$$ \\forall n \\ge 1, \\quad \\frac{u_{n+1}}{u_n} = \\frac{2}{n+1} $$\nPour tout entier $n \\ge 2$, on a $n+1 \\ge 3$, d'où :\n$$ \\frac{2}{n+1} \\le \\frac{2}{3} $$\nAinsi, pour tout $n \\ge 2$, nous avons la majoration fondamentale :\n$$ u_{n+1} \\le \\frac{2}{3} u_n $$"
            },
            {
              "title": "Étape 2 : Établissement de la Majoration Géométrique",
              "content": "<p>Calculons les premiers termes pour initialiser la récurrence :\n$$ u_1 = \\frac{2^1}{1!} = 2, \\quad u_2 = \\frac{2^2}{2!} = \\frac{4}{2} = 2 $$\nEn écrivant l'inégalité de l'Étape 1 de proche en proche pour les indices successifs :\n$$ u_3 \\le \\frac{2}{3} u_2 $$\n$$ u_4 \\le \\frac{2}{3} u_3 \\le \\left(\\frac{2}{3}\\right)^2 u_2 $$\n$$ u_n \\le \\left(\\frac{2}{3}\\right)^{n-2} u_2 = 2 \\cdot \\left(\\frac{2}{3}\\right)^{n-2} $$\nPuisque $2^n > 0$ et $n! > 0$, le terme $u_n$ est strictement positif pour tout $n$.\nOn obtient ainsi l'encadrement géométrique valable pour tout $n \\ge 2$ :\n$$ 0 < u_n \\le 2 \\left(\\frac{2}{3}\\right)^{n-2} $$"
            },
            {
              "title": "Étape 3 : Théorème des Gendarmes & Conclusion",
              "content": "<p>Étudions les deux suites qui encadrent $u_n$ :\n<ul>\n  <li>La suite minorante est identiquement nulle, donc elle tend vers 0.</li>\n  <li>Pour la suite majorante, puisque $\\left|\\frac{2}{3}\\right| < 1$, la suite géométrique $\\left(\\frac{2}{3}\\right)^{n-2}$ tend vers 0 quand $n \\to +\\infty$ :\n  $$ \\lim_{n \\to +\\infty} 2 \\left(\\frac{2}{3}\\right)^{n-2} = 2 \\times 0 = 0 $$</li>\n</ul>\nD'après le <strong>théorème des deux gendarmes</strong>, la suite $(u_n)$ converge nécessairement et :\n$$ \\lim_{n \\to +\\infty} \\frac{2^n}{n!} = 0 \\quad \\blacksquare $$"
            }
          ]
        },
        {
          "id": "s1_ex9",
          "name": "TD 0 • Ex 9 : Croissances Comparées et Limites Fondamentales",
          "subtitle": "Temel Büyüme Hiyerarşisi (Section 1.6 & Example 1.21)",
          "tag": "TD 0",
          "concepts": [
            "theoreme_dalembert"
          ],
          "enonce": "<strong>TD 0 • Section 1.6 & Example 1.21 :</strong><br>\nDans le cours, les limites fondamentales suivantes sont rappelées :\n<ul>\n  <li>Pour tout $\\alpha > 0$ et $a > 1$ : $\\ln n \\ll n^\\alpha \\ll a^n \\ll n! \\ll n^n$.</li>\n  <li>$\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n = e \\approx 2.718$.</li>\n</ul>\n(1) En déduire les limites suivantes :\n$$ \\lim_{n \\to +\\infty} \\frac{\\ln n}{n} \\qquad \\text{et} \\qquad \\lim_{n \\to +\\infty} \\frac{n^2}{2^n} $$\n(2) Calculer $\\lim_{n \\to +\\infty} \\left(1 + \\frac{2}{n}\\right)^n$ en utilisant la limite exponentielle fondamentale.",
          "hint": "Büyüme hiyerarşisi: Logaritma $\\ll$ Polinom $\\ll$ Üstel $\\ll$ Faktöriyel $\\ll n^n$. $(1+x/n)^n \\to e^x$ formülü d'Alembert ve Cauchy testlerinde sürekli karşımıza çıkacaktır.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Application Directe des Croissances Comparées",
              "content": "<p>D'après les théorèmes de croissances comparées :\n<ul>\n  <li>La fonction logarithme croît strictement moins vite que toute puissance positive de $n$ :\n  $$ \\lim_{n \\to +\\infty} \\frac{\\ln n}{n^\\alpha} = 0 \\quad (\\text{ici avec } \\alpha = 1) \\implies \\lim_{n \\to +\\infty} \\frac{\\ln n}{n} = 0 $$</li>\n  <li>Toute puissance polynomiale croît strictement moins vite que toute suite exponentielle de base $a > 1$ :\n  $$ \\lim_{n \\to +\\infty} \\frac{n^p}{a^n} = 0 \\quad (\\text{ici avec } p = 2, \\; a = 2 > 1) \\implies \\lim_{n \\to +\\infty} \\frac{n^2}{2^n} = 0 $$</li>\n</ul>"
            },
            {
              "title": "Étape 2 : Généralisation de la Limite Exponentielle (1 + x/n)ⁿ → eˣ",
              "content": "<p>Calculons $\\lim_{n \\to +\\infty} \\left(1 + \\frac{2}{n}\\right)^n$.\nPassons sous forme exponentielle :\n$$ \\left(1 + \\frac{2}{n}\\right)^n = \\exp\\left( n \\ln\\left(1 + \\frac{2}{n}\\right) \\right) $$\nLorsque $n \\to +\\infty$, $\\frac{2}{n} \\to 0$. Utilisons le développement limité usuel $\\ln(1 + u) = u + o(u)$ au voisinage de 0 avec $u = \\frac{2}{n}$ :\n$$ \\ln\\left(1 + \\frac{2}{n}\\right) = \\frac{2}{n} + o\\left(\\frac{1}{n}\\right) $$\nMultiplions par $n$ :\n$$ n \\ln\\left(1 + \\frac{2}{n}\\right) = n \\left(\\frac{2}{n} + o\\left(\\frac{1}{n}\\right)\\right) = 2 + o(1) \\xrightarrow[n \\to +\\infty]{} 2 $$\nPar continuité de la fonction exponentielle sur $\\mathbb{R}$ :\n$$ \\lim_{n \\to +\\infty} \\left(1 + \\frac{2}{n}\\right)^n = e^2 \\quad \\blacksquare $$"
            }
          ]
        },
        {
          "id": "s1_ex10",
          "name": "TD 0 • Ex 10 : Convergence des Suites Monotones et Bornées",
          "subtitle": "Monoton Yakınsaklık Teoremi (Example 1.23 & Théorème 1.22 : u_n = 2 - 1/(n+1))",
          "tag": "TD 0",
          "concepts": [
            "theoreme_gendarmes"
          ],
          "enonce": "<strong>TD 0 • Théorème 1.22 & Example 1.23 :</strong><br>\nSoit $(u_n)_{n \\ge 0}$ la suite définie par :\n$$ u_n = 2 - \\frac{1}{n+1} $$\n(1) Rappeler le Théorème de convergence monotone.<br>\n(2) Montrer que $(u_n)$ est strictement croissante.<br>\n(3) Montrer que $(u_n)$ est majorée par 2.<br>\n(4) En déduire que la suite converge et déterminer sa limite $\\lim_{n \\to +\\infty} u_n = \\sup_{n \\ge 0} u_n$.",
          "hint": "$u_{n+1} - u_n$ farkını hesapla. Artan ve üstten sınırlı her dizi kesinlikle $\\mathbb{R}$ içinde yakınsar.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Théorème de Convergence Monotone",
              "content": "<p><strong>Théorème 1.22 :</strong>\n<ul>\n  <li>Toute suite croissante et majorée converge dans $\\mathbb{R}$, et sa limite est sa borne supérieure : $\\lim_{n \\to +\\infty} u_n = \\sup \\{u_n \\mid n \\ge n_0\\}$.</li>\n  <li>Toute suite décroissante et minorée converge dans $\\mathbb{R}$, et sa limite est sa borne inférieure : $\\lim_{n \\to +\\infty} u_n = \\inf \\{u_n \\mid n \\ge n_0\\}$.</li>\n</ul>"
            },
            {
              "title": "Étape 2 : Monotonie et Bornitude",
              "content": "<p>Pour tout entier $n \\ge 0$, calculons $u_{n+1} - u_n$ :\n$$ u_{n+1} - u_n = \\left(2 - \\frac{1}{n+2}\\right) - \\left(2 - \\frac{1}{n+1}\\right) = \\frac{1}{n+1} - \\frac{1}{n+2} $$\nMettons au même dénominateur :\n$$ u_{n+1} - u_n = \\frac{(n+2) - (n+1)}{(n+1)(n+2)} = \\frac{1}{(n+1)(n+2)} > 0 $$\nLa suite $(u_n)$ est donc <strong>strictement croissante</strong>.\n<p>De plus, pour tout $n \\ge 0$, comme $\\frac{1}{n+1} > 0$ :\n$$ u_n = 2 - \\frac{1}{n+1} < 2 $$\nLa suite $(u_n)$ est donc <strong>majorée par 2</strong>."
            },
            {
              "title": "Étape 3 : Convergence et Limite",
              "content": "<p>Puisque $(u_n)$ est croissante et majorée par 2, le Théorème 1.22 garantit qu'elle converge vers une limite réelle $\\ell = \\sup_{n \\ge 0} u_n \\le 2$.\nCalculons directement la limite :\n$$ \\lim_{n \\to +\\infty} u_n = \\lim_{n \\to +\\infty} \\left(2 - \\frac{1}{n+1}\\right) = 2 - 0 = 2 $$\nAinsi, $\\lim_{n \\to +\\infty} u_n = 2 = \\sup_{n \\ge 0} u_n$. ■"
            }
          ]
        },
        {
          "id": "s1_ex11",
          "name": "TD 0 • Ex 11 : Sous-suites et Preuve de Divergence",
          "subtitle": "Alt Dizilerle Iraksaklık İspatı (Example 1.28 & 1.29 : u_n = (-1)ⁿ n/(n+1))",
          "tag": "TD 0",
          "concepts": [
            "theoreme_gendarmes"
          ],
          "enonce": "<strong>TD 0 • Example 1.28 & 1.29 :</strong><br>\nSoit la suite $(u_n)_{n \\ge 0}$ définie par :\n$$ u_n = (-1)^n \\frac{n}{n+1} $$\n(1) Calculer les premiers termes $u_0, u_1, u_2, u_3$. La suite est-elle bornée ?<br>\n(2) Déterminer la sous-suite des termes d'indice pair $(u_{2k})_{k \\ge 0}$ et calculer sa limite quand $k \\to +\\infty$.<br>\n(3) Déterminer la sous-suite des termes d'indice impair $(u_{2k+1})_{k \\ge 0}$ et calculer sa limite quand $k \\to +\\infty$.<br>\n(4) Conclure sur la convergence de la suite $(u_n)$.",
          "hint": "Bir dizinin yakınsak olabilmesi için TÜM alt dizilerinin aynı limite gitmesi şarttır. $u_{2k} \\to 1$ ve $u_{2k+1} \\to -1$ bulununca teorem gereği dizi ıraksar.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Calcul des Premiers Termes et Bornitude",
              "content": "<p>Calculons les premiers termes :\n$$ u_0 = 0, \\quad u_1 = - \\frac{1}{2}, \\quad u_2 = \\frac{2}{3}, \\quad u_3 = - \\frac{3}{4} $$\nPour tout $n \\ge 0$, on a $|u_n| = \\left|(-1)^n \\frac{n}{n+1}\\right| = \\frac{n}{n+1} < 1$.\nLa suite $(u_n)$ est donc <strong>bornée</strong> dans $]-1, 1[$."
            },
            {
              "title": "Étape 2 : Étude des Deux Sous-Suites Extraites",
              "content": "<p>Extrayons les deux sous-suites :\n<ul>\n  <li><strong>Sous-suite paire ($n = 2k$) :</strong>\n  $$ u_{2k} = (-1)^{2k} \\frac{2k}{2k+1} = \\frac{2k}{2k+1} = \\frac{2}{2 + \\frac{1}{k}} \\xrightarrow[k \\to +\\infty]{} 1 $$</li>\n  <li><strong>Sous-suite impaire ($n = 2k+1$) :</strong>\n  $$ u_{2k+1} = (-1)^{2k+1} \\frac{2k+1}{(2k+1)+1} = - \\frac{2k+1}{2k+2} = - \\frac{2 + \\frac{1}{k}}{2 + \\frac{2}{k}} \\xrightarrow[k \\to +\\infty]{} -1 $$</li>\n</ul>"
            },
            {
              "title": "Étape 3 : Conclusion par la Proposition 1.27",
              "content": "<p><strong>Proposition 1.27 :</strong> Si une suite possède deux sous-suites qui convergent vers deux limites différentes, alors la suite ne converge pas.\nIci :\n$$ \\lim_{k \\to +\\infty} u_{2k} = 1 \\quad \\text{et} \\quad \\lim_{k \\to +\\infty} u_{2k+1} = -1 $$\nPuisque $1 \\ne -1$, la suite $(u_n)$ <strong>est divergente</strong> (bien qu'elle soit bornée). ■"
            }
          ]
        },
        {
          "id": "s1_ex12",
          "name": "TD 0 • Ex 12 : Suites de Cauchy et Complétude de ℝ",
          "subtitle": "Cauchy Kriteri ile Limiti Bilmeden Yakınsaklık (Example 1.32 & Théorème 1.31)",
          "tag": "TD 0",
          "concepts": [
            "suites_adjacentes_cauchy"
          ],
          "enonce": "<strong>TD 0 • Définition 1.30, Théorème 1.31 & Example 1.32 :</strong><br>\n(1) Rappeler la définition d'une suite de Cauchy dans $\\mathbb{R}$.<br>\n(2) Montrer directement que la suite $u_n = \\frac{1}{n}$ ($n \\ge 1$) est une suite de Cauchy.<br>\n(3) Énoncer le Critère de Cauchy (Théorème 1.31) et expliquer pourquoi il sera crucial pour l'étude des séries numériques.",
          "hint": "Cauchy tanımı: Her $\\varepsilon > 0$ için $m, n \\ge N$ iken $|u_n - u_m| < \\varepsilon$. Üçgen eşitsizliği ile $|1/n - 1/m| \\le 1/n + 1/m \\le 2/N < \\varepsilon$.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Définition d'une Suite de Cauchy",
              "content": "<p><strong>Définition 1.30 :</strong> Une suite réelle $(a_n)_{n \\ge 1}$ est dite <strong>de Cauchy</strong> si :\n$$ \\forall \\varepsilon > 0, \\quad \\exists N \\in \\mathbb{N}, \\quad \\forall m, n \\ge N \\implies |a_n - a_m| < \\varepsilon $$\nIntuituon : Les termes de la suite deviennent arbitrairement proches les uns des autres lorsque les indices deviennent suffisamment grands, <em>sans que l'on ait besoin de connaître à l'avance la limite $\\ell$</em>."
            },
            {
              "title": "Étape 2 : Preuve Directe pour u_n = 1/n",
              "content": "<p>Soit $\\varepsilon > 0$. Soient $m, n \\ge N$.\nPar l'inégalité triangulaire :\n$$ |u_n - u_m| = \\left| \\frac{1}{n} - \\frac{1}{m} \\right| \\le \\frac{1}{n} + \\frac{1}{m} $$\nComme $n \\ge N$ et $m \\ge N$, on a $\\frac{1}{n} \\le \\frac{1}{N}$ et $\\frac{1}{m} \\le \\frac{1}{N}$. Par conséquent :\n$$ |u_n - u_m| \\le \\frac{1}{N} + \\frac{1}{N} = \\frac{2}{N} $$\nPour rendre cette quantité strictement inférieure à $\\varepsilon$, il suffit de choisir $N \\in \\mathbb{N}$ tel que :\n$$ \\frac{2}{N} < \\varepsilon \\iff N > \\frac{2}{\\varepsilon} $$\nAinsi, pour tout $\\varepsilon > 0$, en choisissant $N = \\left\\lfloor \\frac{2}{\\varepsilon} \\right\\rfloor + 1$, on a :\n$$ \\forall m, n \\ge N \\implies |u_n - u_m| < \\varepsilon $$\nLa suite $(u_n) = (1/n)$ est donc bien une <strong>suite de Cauchy</strong>."
            },
            {
              "title": "Étape 3 : Théorème 1.31 & Rôle Fondamental pour les Séries",
              "content": "<p><strong>Théorème 1.31 (Critère de Cauchy dans $\\mathbb{R}$) :</strong>\nDans le corps des réels $\\mathbb{R}$, une suite converge si et seulement si elle est de Cauchy.\n<p><strong>Rôle crucial pour les séries numériques :</strong>\nUne série $\\sum u_n$ converge si et seulement si sa suite des sommes partielles $S_n = \\sum_{k=0}^n u_k$ est de Cauchy.\nOr :\n$$ |S_m - S_n| = \\left| \\sum_{k=n+1}^m u_k \\right| \\le \\sum_{k=n+1}^m |u_k| $$\nSi la série des valeurs absolues $\\sum |u_k|$ converge, alors la suite de ses sommes partielles est de Cauchy, ce qui force $(S_n)$ à être de Cauchy dans $\\mathbb{R}$, et donc à converger !\nC'est la clé de voûte de la démonstration du grand théorème : <strong>« Toute série absolument convergente est convergente »</strong>. ■"
            }
          ]
        },
        {
          "id": "s1_ex13",
          "name": "TD 0 • Ex 13 : Suite Récurrente & Théorème du Point Fixe",
          "subtitle": "Özyinelemeli Dizi ve Sabit Nokta Teoremi (u_{n+1} = √(2+u_n))",
          "tag": "Diziler (TD 0)",
          "concepts": [
            "theoreme_point_fixe",
            "theoreme_gendarmes"
          ],
          "enonce": "<p>Soit la suite $(u_n)_{n \\in \\mathbb{N}}$ définie par $u_0 = 0$ et pour tout $n \\ge 0$ :<br>$$ u_{n+1} = \\sqrt{2 + u_n} $$<br><strong>(1)</strong> Montrer par récurrence que pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 2$.<br><strong>(2)</strong> Montrer que $(u_n)$ est croissante.<br><strong>(3)</strong> En déduire que $(u_n)$ converge et déterminer sa limite $L$.</p>",
          "solTitle": "Solution Détaillée (Rédaction Examen)",
          "steps": [
            {
              "title": "Étape 1 : Encadrement par Récurrence (0 ≤ u_n ≤ 2)",
              "content": "<p>Démontrons par récurrence que pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 2$ :</p><ul style=\"margin-left: 22px; margin-bottom: 12px; line-height: 1.7;\"><li><strong>Initialisation :</strong> Pour $n=0$, $u_0 = 0 \\in [0, 2]$. L'initialisation est vérifiée.</li><li><strong>Hérédité :</strong> Supposons que $0 \\le u_n \\le 2$ pour un certain rang $n$. Alors $2 \\le 2 + u_n \\le 4$. Par stricte croissance de la fonction racine carrée sur $[0, +\\infty[$ :<br>$$\\sqrt{2} \\le \\sqrt{2 + u_n} \\le \\sqrt{4} = 2 \\implies 0 \\le u_{n+1} \\le 2$$</li></ul><p>La propriété est donc établie pour tout $n \\in \\mathbb{N}$. La suite $(u_n)$ est donc <strong>bornée</strong>.</p>"
            },
            {
              "title": "Étape 2 : Monotonie de la Suite (u_{n+1} - u_n ≥ 0)",
              "content": "<p>Étudions le signe de la différence $u_{n+1} - u_n$ en multipliant par la quantité conjuguée :<br>$$u_{n+1} - u_n = \\sqrt{2 + u_n} - u_n = \\frac{(\\sqrt{2 + u_n} - u_n)(\\sqrt{2 + u_n} + u_n)}{\\sqrt{2 + u_n} + u_n} = \\frac{2 + u_n - u_n^2}{\\sqrt{2 + u_n} + u_n}$$</p><p>Factorisons le numérateur du second degré : $-u_n^2 + u_n + 2 = (2 - u_n)(1 + u_n)$.<br>D'où :<br>$$u_{n+1} - u_n = \\frac{(2 - u_n)(1 + u_n)}{\\sqrt{2 + u_n} + u_n}$$</p><p>Puisque d'après l'Étape 1 on a $u_n \\in [0, 2]$, tous les facteurs sont positifs : $(2 - u_n) \\ge 0$, $(1 + u_n) > 0$ et le dénominateur est strictement positif. Par conséquent, $u_{n+1} - u_n \\ge 0$. La suite $(u_n)$ est donc <strong>croissante</strong>.</p>"
            },
            {
              "title": "Étape 3 : Convergence & Équation du Point Fixe (L = 2)",
              "content": "<p>Puisque $(u_n)$ est croissante et majorée par 2, d'après le théorème de la limite monotone, elle converge vers une limite finie notée $L \\in [0, 2]$.</p><p>Par continuité de la fonction $f(x) = \\sqrt{2 + x}$ sur $[0, 2]$, la limite satisfait nécessairement l'équation de <span class=\"term-link\" onclick=\"openConceptModal('theoreme_point_fixe')\">point fixe</span> :<br>$$L = \\sqrt{2 + L} \\iff L^2 - L - 2 = 0 \\iff (L - 2)(L + 1) = 0$$</p><p>Les solutions algébriques sont $L = 2$ et $L = -1$. Puisque tous les termes de la suite sont positifs ($u_n \\ge 0$), la limite vérifie $L \\ge 0$, ce qui élimine la solution négative $L = -1$.</p><p><strong>Conclusion finale :</strong> La suite $(u_n)$ converge vers $\\mathbf{L = 2}$. ■</p>"
            }
          ],
          "hint": "Tümevarımla u_n ≤ 2 göster. Eşlenikle u_{n+1} - u_n farkını çarpanlarına ayır ((2-u_n)(1+u_n)). Artan ve üstten sınırlı dizi yakınsar; limiti L = √(2+L) sabit nokta denkleminin pozitif kökü olan 2'dir."
        }
      ],
      "breadcrumb": "MAT201 Seriler",
      "concepts": [
        "theoreme_gendarmes",
        "suites_adjacentes_cauchy",
        "theoreme_point_fixe"
      ],
      "theoryPages": [
        {
          "title": "1. Dizilerin Tanımı, Sınırlılık & Monotonluk",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 0 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">Dizilerde Sınırlılık, Monotonluk ve Limit Kavramı</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Analizin ve seriler teorisinin temeli reel sayı dizileridir. Bir seri aslında kısmi toplamlar dizisinden başka bir şey olmadığı için, dizilerin sınırlılık ve monotonluk özelliklerini kusursuz bilmek vize için şarttır.\n</p>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Tanım 1.1 &amp; 1.2: Reel Sayı Dizisi ve Sınırlılık (Suites Bornées)</div>\n  <div class=\"theory-box-body\">\n    <p>Bir $(u_n)_{n \\ge n_0}$ reel sayı dizisi, doğal sayılardan $\\mathbb{R}$'ye tanımlı bir fonksiyondur ($n \\mapsto u_n$).</p>\n    <ul>\n      <li><strong>Üstten Sınırlı (Majorée) :</strong> $\\exists M \\in \\mathbb{R}, \\; \\forall n \\ge n_0, \\; u_n \\le M$.</li>\n      <li><strong>Alttan Sınırlı (Minorée) :</strong> $\\exists m \\in \\mathbb{R}, \\; \\forall n \\ge n_0, \\; u_n \\ge m$.</li>\n      <li><strong>Sınırlı (Bornée) :</strong> Dizi hem alttan hem üstten sınırlıdır $\\iff \\exists K > 0, \\; \\forall n \\ge n_0, \\; |u_n| \\le K$.</li>\n    </ul>\n    <p><strong>Örnek:</strong> Trigonometrik fonksiyonlar daima $[-1, 1]$ aralığında sınırlıdır: $\\forall x \\in \\mathbb{R}, \\; |\\sin(x)| \\le 1$ ve $|\\cos(x)| \\le 1$. Dolayısıyla $u_n = 2\\sin(n) - 3\\cos(n^2)$ için üçgen eşitsizliğinden $|u_n| \\le 2(1) + 3(1) = 5$ olup dizi $K=5$ ile sınırlıdır.</p>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Teorem 1.22: Monotonluk Testleri ve Monoton Limit Teoremi</div>\n  <div class=\"theory-box-body\">\n    <p>Bir $(u_n)$ dizisinin monotonluğunu kanıtlamak için iki standart analiz yöntemi kullanılır:</p>\n    <ol>\n      <li><strong>Fark İncelemesi :</strong> $u_{n+1} - u_n \\ge 0 \\implies (u_n)$ artandır (croissante). Negatifse azalandır (décroissante).</li>\n      <li><strong>Pozitif Terimlerde Oran Testi :</strong> Terimler kesin pozitif ($u_n > 0$) iken $\\frac{u_{n+1}}{u_n} \\ge 1 \\implies$ artan; $\\frac{u_{n+1}}{u_n} \\le 1 \\implies$ azalan.</li>\n    </ol>\n    <div style=\"margin-top: 12px; padding: 12px 14px; border-left: 3px solid var(--accent-emerald); background: var(--bg-card); border-radius: 4px;\">\n      <strong>📌 Théorème de la Limite Monotone (Temel Analiz Teoremi) :</strong><br>\n      • Artan ve <strong>üstten sınırlı</strong> her dizi $\\mathbb{R}$'de bir $\\ell$ limitine yakınsar ($\\ell = \\sup_{n} \\{u_n\\}$).<br>\n      • Azalan ve <strong>alttan sınırlı</strong> her dizi $\\mathbb{R}$'de bir $\\ell$ limitine yakınsar ($\\ell = \\inf_{n} \\{u_n\\}$).\n    </div>\n  </div>\n</div>\n"
        },
        {
          "title": "2. Sıkıştırma Teoremi & Sabit Nokta (Point Fixe)",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">KRİTİK VİZE TEOREMLERİ</span>\n  <h2 class=\"theory-title\">Théorème des Gendarmes &amp; Théorème du Point Fixe</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Sınavlarda doğrudan limit hesabı zor olan ifadelerde ya iki taraftan bilinen dizilerle kıstırma (Gendarmes) yapılır ya da özyinelemeli dizilerde sabit nokta denklemi çözülür.\n</p>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Teorem 1.17: Théorème des Deux Gendarmes (Sıkıştırma / Sandviç)</div>\n  <div class=\"theory-box-body\">\n    <p>Belirli bir basamaktan itibaren $v_n \\le u_n \\le w_n$ eşitsizliği sağlanıyorsa ve:</p>\n    $$\\lim_{n\\to+\\infty} v_n = \\lim_{n\\to+\\infty} w_n = \\ell \\implies \\lim_{n\\to+\\infty} u_n = \\ell$$\n    <p><strong>Sınav Taktiği:</strong> $n!$ faktöriyelli veya trigonometrik paydalı ifadelerde üst sınır geometrik diziye benzetilerek ($n! \\ge 6 \\cdot 4^{n-3}$) iki uçtan $0$'a sıkıştırılır.</p>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Théorème du Point Fixe &amp; Özyinelemeli Diziler ($u_{n+1} = f(u_n)$)</div>\n  <div class=\"theory-box-body\">\n    <p>Sınavlarda özyinelemeli dizi sorularını çözerken şu 3 aşamalı şablon izlenir:</p>\n    <ul>\n      <li><strong>1. Adım (Stabilité &amp; Bornitude) :</strong> $f(I) \\subset I$ gösterilir. Tümevarımla $\\forall n, \\; u_n \\in I$ ispatlanır.</li>\n      <li><strong>2. Adım (Monotonie) :</strong> $u_{n+1} - u_n = f(u_n) - u_n$ farkının işareti $u_n \\in I$ aralık bilgisi kullanılarak incelenir.</li>\n      <li><strong>3. Adım (Point Fixe Denklemi) :</strong> Monoton ve sınırlı dizi yakınsar ($u_n \\to L$). $f$ sürekli olduğundan $L = f(L)$ sabit nokta denklemi çözülür ve $I$ aralığındaki kök seçilir.</li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">Asimptotik Büyüme Hiyerarşisi (Croissances Comparées)</div>\n  <div class=\"theory-box-body\">\n    $$ \\ln n \\ll n^\\alpha \\ll a^n \\ll n! \\ll n^n \\quad (\\alpha > 0, \\; a > 1) $$\n    <p>Bu hiyerarşide sağdaki ifade soldakini sonsuzda ezer: $\\lim_{n\\to\\infty} \\frac{\\ln n}{n^\\alpha} = 0$, $\\lim_{n\\to\\infty} \\frac{n^\\alpha}{a^n} = 0$, $\\lim_{n\\to\\infty} \\frac{a^n}{n!} = 0$.</p>\n  </div>\n</div>\n"
        },
        {
          "title": "3. Alt Diziler & Cauchy Dizisi (Critère de Cauchy)",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">İLERİ DÜZEY ANALİZ</span>\n  <h2 class=\"theory-title\">Alt Diziler (Sous-suites) &amp; Cauchy Kriteri (Complétude)</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Teorem: Alt Diziler ile Iraksaklık İspatı</div>\n  <div class=\"theory-box-body\">\n    <p>Eğer $(u_n)$ dizisi bir $\\ell$ limitine yakınsıyorsa, onun <strong>herhangi bir alt dizisi</strong> $(u_{\\varphi(n)})$ de aynı $\\ell$ limitine yakınsamak zorundadır.</p>\n    <p><strong>Karşıt Ters (Iraksaklık İspat Silahı):</strong> Bir dizinin farklı limitlere yakınsayan iki alt dizisi bulunursa dizi <strong>ıraksaktır</strong>:</p>\n    $$ \\lim_{k\\to\\infty} u_{2k} = \\ell_1 \\neq \\ell_2 = \\lim_{k\\to\\infty} u_{2k+1} \\implies (u_n) \\text{ diverge.} $$\n    <p><em>Örnek:</em> $u_n = (-1)^n$ dizisi için $u_{2k} = 1 \\to 1$ ve $u_{2k+1} = -1 \\to -1$ olduğundan limit yoktur.</p>\n  </div>\n</div>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Tanım 1.25 &amp; Teorem: Cauchy Dizisi ve $\\mathbb{R}$'nin Tamlığı (Complétude)</div>\n  <div class=\"theory-box-body\">\n    <p>Bir $(u_n)$ dizisine, terimleri indeks büyüdükçe birbirine keyfi derecede yaklaşıyorsa <strong>Cauchy dizisi</strong> denir:</p>\n    $$ \\forall \\varepsilon > 0, \\; \\exists N \\in \\mathbb{N}, \\; \\forall p, q \\ge N \\implies |u_p - u_q| < \\varepsilon $$\n    <p><strong>Critère de Cauchy :</strong> $\\mathbb{R}$ tam (complet) bir metrik uzay olduğundan:</p>\n    $$ (u_n) \\text{ yakınsaktır} \\iff (u_n) \\text{ bir Cauchy dizisidir.} $$\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 0 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">Dizilerde Sınırlılık, Monotonluk ve Limit Kavramı</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Analizin ve seriler teorisinin temeli reel sayı dizileridir. Bir seri aslında kısmi toplamlar dizisinden başka bir şey olmadığı için, dizilerin sınırlılık ve monotonluk özelliklerini kusursuz bilmek vize için şarttır.\n</p>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Tanım 1.1 &amp; 1.2: Reel Sayı Dizisi ve Sınırlılık (Suites Bornées)</div>\n  <div class=\"theory-box-body\">\n    <p>Bir $(u_n)_{n \\ge n_0}$ reel sayı dizisi, doğal sayılardan $\\mathbb{R}$'ye tanımlı bir fonksiyondur ($n \\mapsto u_n$).</p>\n    <ul>\n      <li><strong>Üstten Sınırlı (Majorée) :</strong> $\\exists M \\in \\mathbb{R}, \\; \\forall n \\ge n_0, \\; u_n \\le M$.</li>\n      <li><strong>Alttan Sınırlı (Minorée) :</strong> $\\exists m \\in \\mathbb{R}, \\; \\forall n \\ge n_0, \\; u_n \\ge m$.</li>\n      <li><strong>Sınırlı (Bornée) :</strong> Dizi hem alttan hem üstten sınırlıdır $\\iff \\exists K > 0, \\; \\forall n \\ge n_0, \\; |u_n| \\le K$.</li>\n    </ul>\n    <p><strong>Örnek:</strong> Trigonometrik fonksiyonlar daima $[-1, 1]$ aralığında sınırlıdır: $\\forall x \\in \\mathbb{R}, \\; |\\sin(x)| \\le 1$ ve $|\\cos(x)| \\le 1$. Dolayısıyla $u_n = 2\\sin(n) - 3\\cos(n^2)$ için üçgen eşitsizliğinden $|u_n| \\le 2(1) + 3(1) = 5$ olup dizi $K=5$ ile sınırlıdır.</p>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Teorem 1.22: Monotonluk Testleri ve Monoton Limit Teoremi</div>\n  <div class=\"theory-box-body\">\n    <p>Bir $(u_n)$ dizisinin monotonluğunu kanıtlamak için iki standart analiz yöntemi kullanılır:</p>\n    <ol>\n      <li><strong>Fark İncelemesi :</strong> $u_{n+1} - u_n \\ge 0 \\implies (u_n)$ artandır (croissante). Negatifse azalandır (décroissante).</li>\n      <li><strong>Pozitif Terimlerde Oran Testi :</strong> Terimler kesin pozitif ($u_n > 0$) iken $\\frac{u_{n+1}}{u_n} \\ge 1 \\implies$ artan; $\\frac{u_{n+1}}{u_n} \\le 1 \\implies$ azalan.</li>\n    </ol>\n    <div style=\"margin-top: 12px; padding: 12px 14px; border-left: 3px solid var(--accent-emerald); background: var(--bg-card); border-radius: 4px;\">\n      <strong>📌 Théorème de la Limite Monotone (Temel Analiz Teoremi) :</strong><br>\n      • Artan ve <strong>üstten sınırlı</strong> her dizi $\\mathbb{R}$'de bir $\\ell$ limitine yakınsar ($\\ell = \\sup_{n} \\{u_n\\}$).<br>\n      • Azalan ve <strong>alttan sınırlı</strong> her dizi $\\mathbb{R}$'de bir $\\ell$ limitine yakınsar ($\\ell = \\inf_{n} \\{u_n\\}$).\n    </div>\n  </div>\n</div>\n\n<hr style='margin: 36px 0; border: none; border-top: 1px dashed var(--border-subtle);'>\n\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">KRİTİK VİZE TEOREMLERİ</span>\n  <h2 class=\"theory-title\">Théorème des Gendarmes &amp; Théorème du Point Fixe</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Sınavlarda doğrudan limit hesabı zor olan ifadelerde ya iki taraftan bilinen dizilerle kıstırma (Gendarmes) yapılır ya da özyinelemeli dizilerde sabit nokta denklemi çözülür.\n</p>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Teorem 1.17: Théorème des Deux Gendarmes (Sıkıştırma / Sandviç)</div>\n  <div class=\"theory-box-body\">\n    <p>Belirli bir basamaktan itibaren $v_n \\le u_n \\le w_n$ eşitsizliği sağlanıyorsa ve:</p>\n    $$\\lim_{n\\to+\\infty} v_n = \\lim_{n\\to+\\infty} w_n = \\ell \\implies \\lim_{n\\to+\\infty} u_n = \\ell$$\n    <p><strong>Sınav Taktiği:</strong> $n!$ faktöriyelli veya trigonometrik paydalı ifadelerde üst sınır geometrik diziye benzetilerek ($n! \\ge 6 \\cdot 4^{n-3}$) iki uçtan $0$'a sıkıştırılır.</p>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Théorème du Point Fixe &amp; Özyinelemeli Diziler ($u_{n+1} = f(u_n)$)</div>\n  <div class=\"theory-box-body\">\n    <p>Sınavlarda özyinelemeli dizi sorularını çözerken şu 3 aşamalı şablon izlenir:</p>\n    <ul>\n      <li><strong>1. Adım (Stabilité &amp; Bornitude) :</strong> $f(I) \\subset I$ gösterilir. Tümevarımla $\\forall n, \\; u_n \\in I$ ispatlanır.</li>\n      <li><strong>2. Adım (Monotonie) :</strong> $u_{n+1} - u_n = f(u_n) - u_n$ farkının işareti $u_n \\in I$ aralık bilgisi kullanılarak incelenir.</li>\n      <li><strong>3. Adım (Point Fixe Denklemi) :</strong> Monoton ve sınırlı dizi yakınsar ($u_n \\to L$). $f$ sürekli olduğundan $L = f(L)$ sabit nokta denklemi çözülür ve $I$ aralığındaki kök seçilir.</li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">Asimptotik Büyüme Hiyerarşisi (Croissances Comparées)</div>\n  <div class=\"theory-box-body\">\n    $$ \\ln n \\ll n^\\alpha \\ll a^n \\ll n! \\ll n^n \\quad (\\alpha > 0, \\; a > 1) $$\n    <p>Bu hiyerarşide sağdaki ifade soldakini sonsuzda ezer: $\\lim_{n\\to\\infty} \\frac{\\ln n}{n^\\alpha} = 0$, $\\lim_{n\\to\\infty} \\frac{n^\\alpha}{a^n} = 0$, $\\lim_{n\\to\\infty} \\frac{a^n}{n!} = 0$.</p>\n  </div>\n</div>\n\n<hr style='margin: 36px 0; border: none; border-top: 1px dashed var(--border-subtle);'>\n\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">İLERİ DÜZEY ANALİZ</span>\n  <h2 class=\"theory-title\">Alt Diziler (Sous-suites) &amp; Cauchy Kriteri (Complétude)</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Teorem: Alt Diziler ile Iraksaklık İspatı</div>\n  <div class=\"theory-box-body\">\n    <p>Eğer $(u_n)$ dizisi bir $\\ell$ limitine yakınsıyorsa, onun <strong>herhangi bir alt dizisi</strong> $(u_{\\varphi(n)})$ de aynı $\\ell$ limitine yakınsamak zorundadır.</p>\n    <p><strong>Karşıt Ters (Iraksaklık İspat Silahı):</strong> Bir dizinin farklı limitlere yakınsayan iki alt dizisi bulunursa dizi <strong>ıraksaktır</strong>:</p>\n    $$ \\lim_{k\\to\\infty} u_{2k} = \\ell_1 \\neq \\ell_2 = \\lim_{k\\to\\infty} u_{2k+1} \\implies (u_n) \\text{ diverge.} $$\n    <p><em>Örnek:</em> $u_n = (-1)^n$ dizisi için $u_{2k} = 1 \\to 1$ ve $u_{2k+1} = -1 \\to -1$ olduğundan limit yoktur.</p>\n  </div>\n</div>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Tanım 1.25 &amp; Teorem: Cauchy Dizisi ve $\\mathbb{R}$'nin Tamlığı (Complétude)</div>\n  <div class=\"theory-box-body\">\n    <p>Bir $(u_n)$ dizisine, terimleri indeks büyüdükçe birbirine keyfi derecede yaklaşıyorsa <strong>Cauchy dizisi</strong> denir:</p>\n    $$ \\forall \\varepsilon > 0, \\; \\exists N \\in \\mathbb{N}, \\; \\forall p, q \\ge N \\implies |u_p - u_q| < \\varepsilon $$\n    <p><strong>Critère de Cauchy :</strong> $\\mathbb{R}$ tam (complet) bir metrik uzay olduğundan:</p>\n    $$ (u_n) \\text{ yakınsaktır} \\iff (u_n) \\text{ bir Cauchy dizisidir.} $$\n  </div>\n</div>\n"
    },
    "seriler_mod2": {
      "id": "seriler_mod2",
      "title": "Modül 2: TD 1 - Premières Séries Numériques (Seriler ve Kısmi Toplamlar)",
      "shortTitle": "TD-1: Temel Seriler & Toplam",
      "badge": "TD 1",
      "description": "Galatasaray Üniversitesi MAT201 TD 1 çalışma föyündeki 9 sorunun eksiksiz çözümü: İndis kaydırma, geometrik seri ispatı, u_n → 0 testi, devirli ondalıklar, teleskopik çift kök, Bertrand serileri ve Koch kar tanesi.",
      "exercises": [
        {
          "id": "s2_ex1",
          "name": "TD 1 • Ex 1 : Somme des Impairs & Changement d'Indice",
          "subtitle": "∑(2k-1) = n² ve İndis Kaydırma Metodu",
          "tag": "TD 1",
          "concepts": [
            "series_telescopiques_absolue",
            "theoreme_gendarmes"
          ],
          "enonce": "<strong>TD 1 • Exercice 1 :</strong><br>\n(a) Calculer pour tout $n \\ge 1$ la somme des $n$ premiers entiers impairs :\n$$ S_n = \\sum_{k=1}^n (2k - 1) $$\n(b) Effectuer un changement d'indice dans la somme :\n$$ \\sum_{k=0}^n \\frac{1}{k+2} $$\nafin de l'écrire sous la forme d'une somme dont l'indice commence à $2$.",
          "hint": "Toplam sembolünün doğrusallığını (linéarité) kullan: $\\sum (2k-1) = 2\\sum k - \\sum 1$. İndis kaydırmada $j = k+2$ dönüşümü yap.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (a) — Calcul de la Somme des Impairs",
              "content": "<p>Par linéarité de l'opérateur somme $\\sum$ :\n$$ S_n = \\sum_{k=1}^n (2k - 1) = 2 \\sum_{k=1}^n k - \\sum_{k=1}^n 1 $$\nUtilisons la formule classique de la somme des $n$ premiers entiers naturels (somme arithmétique de Gauss) :\n$$ \\sum_{k=1}^n k = \\frac{n(n+1)}{2} \\quad \\text{et} \\quad \\sum_{k=1}^n 1 = n $$\nSubstituons ces expressions dans $S_n$ :\n$$ S_n = 2 \\times \\frac{n(n+1)}{2} - n = n(n+1) - n = n^2 + n - n = n^2 $$\nLa somme des $n$ premiers entiers impairs est donc exactement égale à $n^2$.<br>\n<em>Vérification pour $n=3$ :</em> $1 + 3 + 5 = 9 = 3^2$. Formule confirmée."
            },
            {
              "title": "Étape 2 : Partie (b) — Changement d'Indice Rigoureux",
              "content": "<p>Considérons la somme :\n$$ A = \\sum_{k=0}^n \\frac{1}{k+2} $$\nPosons le changement d'indice $j = k+2$.\nDéterminons les nouvelles bornes de sommation :\n<ul>\n  <li>Lorsque la borne inférieure est $k = 0$ : $j = 0 + 2 = 2$.</li>\n  <li>Lorsque la borne supérieure est $k = n$ : $j = n + 2$.</li>\n</ul>\nDe plus, le terme général devient simplement $\\frac{1}{j}$.\nAinsi, en réécrivant la somme avec le nouvel indice muet $j$ :\n$$ \\sum_{k=0}^n \\frac{1}{k+2} = \\sum_{j=2}^{n+2} \\frac{1}{j} $$\nPuisque l'indice de sommation est une variable muette, on peut également le noter $k$ :\n$$ \\sum_{k=2}^{n+2} \\frac{1}{k} \\quad \\blacksquare $$"
            }
          ]
        },
        {
          "id": "s2_ex2",
          "name": "TD 1 • Ex 2 : Série Géométrique ∑ qⁿ (Preuve Complète)",
          "subtitle": "Geometrik Seri Yakınsaklık Şartı (|q| < 1) ve Toplam Formülü",
          "tag": "TD 1",
          "concepts": [
            "series_riemann_bertrand",
            "series_telescopiques_absolue"
          ],
          "enonce": "<strong>TD 1 • Exercice 2 :</strong><br>\nSoit $q \\in \\mathbb{R} \\setminus \\{1\\}$.<br>\n(1) Rappeler et démontrer l'expression de la somme partielle $S_N = \\sum_{n=0}^N q^n$.<br>\n(2) Montrer que la série géométrique $\\sum_{n=0}^{+\\infty} q^n$ converge si et seulement si $|q| < 1$.<br>\n(3) Dans ce cas, calculer sa somme totale $S = \\sum_{n=0}^{+\\infty} q^n$.",
          "hint": "$(1-q)S_N = 1 - q^{N+1}$ cebirsel özdeşliğini kur. $N \to +\\infty$ limitinde $q^{N+1}$ ifadesinin ne zaman sıfıra gittiğini incele.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Calcul Algébrique de la Somme Partielle S_N",
              "content": "<p>Soit $q \\in \\mathbb{R} \\setminus \\{1\\}$. Écrivons la somme partielle $S_N$ :\n$$ S_N = \\sum_{n=0}^N q^n = 1 + q + q^2 + \\dots + q^N $$\nMultiplions les deux membres par $q$ :\n$$ q S_N = q + q^2 + q^3 + \\dots + q^{N+1} $$\nSoustrayons membre à membre $S_N - q S_N$ :\n$$ S_N - q S_N = (1 + q + \\dots + q^N) - (q + q^2 + \\dots + q^{N+1}) = 1 - q^{N+1} $$\nFactorisons par $S_N$ : $(1 - q) S_N = 1 - q^{N+1}$.\nPuisque $q \\ne 1$, nous pouvons diviser par $1 - q$ :\n$$ S_N = \\frac{1 - q^{N+1}}{1 - q} $$"
            },
            {
              "title": "Étape 2 : Étude de la Limite du Reste q^{N+1}",
              "content": "<p>La série géométrique converge si et seulement si la suite des sommes partielles $(S_N)_{N \\ge 0}$ admet une limite finie dans $\\mathbb{R}$ quand $N \\to +\\infty$.\nDans l'expression de $S_N$, seul le terme $q^{N+1}$ dépend de $N$ :\n<ul>\n  <li><strong>Si $|q| < 1$ :</strong> $\\lim_{N \\to +\\infty} q^{N+1} = 0$. Donc $S_N \\xrightarrow[N \\to +\\infty]{} \\frac{1 - 0}{1 - q} = \\frac{1}{1 - q}$. La série converge.</li>\n  <li><strong>Si $q > 1$ :</strong> $\\lim_{N \\to +\\infty} q^{N+1} = +\\infty$. Donc $S_N \\to +\\infty$. La série diverge.</li>\n  <li><strong>Si $q \\le -1$ :</strong> la suite $q^{N+1}$ oscille sans limite (ou diverge en valeur absolue). $S_N$ n'admet aucune limite. La série diverge.</li>\n  <li><strong>Si $q = 1$ :</strong> $S_N = \\sum_{n=0}^N 1 = N + 1 \\to +\\infty$. La série diverge.</li>\n</ul>\nConclusion : La série géométrique converge <strong>si et seulement si $|q| < 1$</strong>."
            },
            {
              "title": "Étape 3 : Calcul de la Somme Totale",
              "content": "<p>Lorsque $|q| < 1$, la somme de la série est donnée par la limite finie :\n$$ S = \\sum_{n=0}^{+\\infty} q^n = \\lim_{N \\to +\\infty} S_N = \\frac{1}{1 - q} \\quad \\blacksquare $$"
            }
          ]
        },
        {
          "id": "s2_ex3",
          "name": "TD 1 • Ex 3 : Condition Nécessaire de Convergence (u_n → 0)",
          "subtitle": "Genel Terim Limiti Testi ve Harmonik Karşıt Örnek",
          "tag": "TD 1",
          "concepts": [
            "series_riemann_bertrand",
            "series_telescopiques_absolue"
          ],
          "enonce": "<strong>TD 1 • Exercice 3 :</strong><br>\nPour chacune des séries suivantes, étudier la limite du terme général $u_n$ quand $n \\to +\\infty$ et préciser ce que l'on peut en déduire concernant la convergence de la série :\n$$ (1) \\quad \\sum_{n=1}^{+\\infty} \\frac{n+2}{n+1} \\qquad (2) \\quad \\sum_{n=1}^{+\\infty} \\cos\\left(\\frac{1}{n}\\right) \\qquad (3) \\quad \\sum_{n=1}^{+\\infty} \\frac{1}{n^2} $$\n<strong>Question fondamentale :</strong> La condition $u_n \\to 0$ est-elle suffisante pour assurer la convergence de la série $\\sum u_n$ ? Donner un contre-exemple explicite.",
          "hint": "Bir serinin yakınsak olabilmesi için İLK ŞART genel terimin sıfıra gitmesidir ($u_n \\to 0$). Eğer $\\lim u_n \\ne 0$ ise seri DOĞRUDAN IRAKSAR (Divergence grossière). $u_n \\to 0$ ise test sonuç vermez (harmonik seri örneği).",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Analyse des Séries (1) et (2) — Divergence Grossière",
              "content": "<p><strong>(1) Série $\\sum_{n=1}^{+\\infty} \\frac{n+2}{n+1}$ :</strong>\nCalculons la limite du terme général :\n$$ \\lim_{n \\to +\\infty} u_n = \\lim_{n \\to +\\infty} \\frac{n+2}{n+1} = \\lim_{n \\to +\\infty} \\frac{1 + \\frac{2}{n}}{1 + \\frac{1}{n}} = 1 $$\nPuisque $\\lim_{n \\to +\\infty} u_n = 1 \\ne 0$, la condition nécessaire de convergence n'est pas vérifiée.\nLa série $\\sum_{n=1}^{+\\infty} \\frac{n+2}{n+1}$ <strong>diverge grossièrement (divergence triviale)</strong>.\n<p><strong>(2) Série $\\sum_{n=1}^{+\\infty} \\cos\\left(\\frac{1}{n}\\right)$ :</strong>\nQuand $n \\to +\\infty$, $\\frac{1}{n} \\to 0$. Par continuité de la fonction cosinus en 0 :\n$$ \\lim_{n \\to +\\infty} u_n = \\lim_{n \\to +\\infty} \\cos\\left(\\frac{1}{n}\\right) = \\cos(0) = 1 $$\nComme la limite vaut $1 \\ne 0$, la série $\\sum_{n=1}^{+\\infty} \\cos\\left(\\frac{1}{n}\\right)$ <strong>diverge grossièrement</strong>."
            },
            {
              "title": "Étape 2 : Analyse de la Série (3) — Condition Nécessaire Satisfaite",
              "content": "<p><strong>(3) Série $\\sum_{n=1}^{+\\infty} \\frac{1}{n^2}$ :</strong>\nCalculons la limite du terme général :\n$$ \\lim_{n \\to +\\infty} u_n = \\lim_{n \\to +\\infty} \\frac{1}{n^2} = 0 $$\nLe terme général tend vers 0 : la condition nécessaire est satisfaite.<br>\nAttention : cela ne garantit pas la convergence à ce stade ! Cependant, d'après la règle des séries de Riemann $\\sum \\frac{1}{n^\\alpha}$, ici $\\alpha = 2 > 1$, donc la série <strong>converge</strong>."
            },
            {
              "title": "Étape 3 : Question Fondamentale & Contre-Exemple Harmonique",
              "content": "<p><strong>Non, la condition $u_n \\to 0$ n'est PAS suffisante.</strong>\nLe contre-exemple universel est la <strong>série harmonique</strong> :\n$$ \\sum_{n=1}^{+\\infty} \\frac{1}{n} $$\nSon terme général est $u_n = \\frac{1}{n} \\xrightarrow[n \\to +\\infty]{} 0$.\nPourtant, la série diverge vers $+\\infty$ :\n$$ S_{2^k} \\ge 1 + \\frac{k}{2} \\xrightarrow[k \\to +\\infty]{} +\\infty $$\n<div class=\"theory-box tip\"><div class=\"theory-box-title\">Meral Hoca Sınav Kuralı</div><div class=\"theory-box-body\">\n« $u_n \\to 0$ est une condition NÉCESSAIRE mais NON SUFFISANTE. Si $u_n \\not\\to 0$, on conclut immédiatement à la divergence grossière. Si $u_n \\to 0$, on NE PEUT RIEN CONCLURE : il faut utiliser un critère (Riemann, d'Alembert, Cauchy, Leibniz...). »\n</div></div>"
            }
          ]
        },
        {
          "id": "s2_ex4",
          "name": "TD 1 • Ex 4 : Calculs Explicites de Séries Géométriques",
          "subtitle": "∑(3/4)ⁿ, ∑(-1/3)ⁿ, ∑(-5/4)ⁿ Yakınsaklık ve Toplam Hesabı",
          "tag": "TD 1",
          "concepts": [
            "series_telescopiques_absolue"
          ],
          "enonce": "<strong>TD 1 • Exercice 4 :</strong><br>\nDéterminer la nature des séries suivantes et calculer leur somme lorsqu'elles convergent :\n$$ (1) \\quad \\sum_{n=0}^{+\\infty} \\left(\\frac{3}{4}\\right)^n \\qquad (2) \\quad \\sum_{n=0}^{+\\infty} \\left(-\\frac{1}{3}\\right)^n \\qquad (3) \\quad \\sum_{n=0}^{+\\infty} \\left(-\\frac{5}{4}\\right)^n $$",
          "hint": "Her seride ortak çarpan $q$'yu tespit et. $|q| < 1$ ise seri yakınsar ve toplam $S = \\frac{1}{1-q}$ olur. $|q| \\ge 1$ ise genel terim sıfıra gitmediği için seri ıraksar.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Calcul de la Série (1)",
              "content": "<p>Il s'agit d'une série géométrique de terme général $u_n = q^n$ avec $q = \\frac{3}{4}$.\nCalculons la valeur absolue de la raison :\n$$ |q| = \\left|\\frac{3}{4}\\right| = \\frac{3}{4} < 1 $$\nPuisque $|q| < 1$, la série géométrique converge.\nSa somme est donnée par la formule $S = \\frac{1}{1-q}$ :\n$$ S = \\sum_{n=0}^{+\\infty} \\left(\\frac{3}{4}\\right)^n = \\frac{1}{1 - \\frac{3}{4}} = \\frac{1}{\\frac{1}{4}} = 4 $$"
            },
            {
              "title": "Étape 2 : Calcul de la Série (2)",
              "content": "<p>C'est une série géométrique de raison $q = -\\frac{1}{3}$.\nVérifions la condition de convergence :\n$$ |q| = \\left|-\\frac{1}{3}\\right| = \\frac{1}{3} < 1 $$\nComme $|q| < 1$, la série converge.\nCalculons sa somme :\n$$ S = \\sum_{n=0}^{+\\infty} \\left(-\\frac{1}{3}\\right)^n = \\frac{1}{1 - \\left(-\\frac{1}{3}\\right)} = \\frac{1}{1 + \\frac{1}{3}} = \\frac{1}{\\frac{4}{3}} = \\frac{3}{4} $$"
            },
            {
              "title": "Étape 3 : Analyse de la Série (3)",
              "content": "<p>C'est une série géométrique de raison $q = -\\frac{5}{4}$.\nCalculons la valeur absolue de $q$ :\n$$ |q| = \\left|-\\frac{5}{4}\\right| = \\frac{5}{4} = 1.25 \\ge 1 $$\nPuisque $|q| \\ge 1$, le terme général ne tend pas vers 0 :\n$$ |u_n| = \\left(\\frac{5}{4}\\right)^n \\xrightarrow[n \\to +\\infty]{} +\\infty \\implies \\lim_{n \\to +\\infty} u_n \\ne 0 $$\nLa série $\\sum_{n=0}^{+\\infty} \\left(-\\frac{5}{4}\\right)^n$ <strong>diverge grossièrement</strong>. ■"
            }
          ]
        },
        {
          "id": "s2_ex5",
          "name": "TD 1 • Ex 5 : Écritures Décimales Périodiques (0.333... & 0.999...)",
          "subtitle": "Devirli Ondalık Sayıların Geometrik Seri Temsili",
          "tag": "TD 1",
          "concepts": [
            "series_riemann_bertrand",
            "series_telescopiques_absolue"
          ],
          "enonce": "<strong>TD 1 • Exercice 5 :</strong><br>\n(1) Écrire le nombre décimal périodique $0.3333\\dots$ sous la forme d'une série géométrique. Montrer que $0.33\\dots = \\frac{1}{3}$.<br>\n(2) En utilisant la même méthode, déterminer la valeur exacte de $0.999999\\dots$.",
          "hint": "$0.333\\dots = \\frac{3}{10} + \\frac{3}{100} + \\dots = \\frac{3}{10} \\sum_{n=0}^\\infty (1/10)^n$. Geometrik seri toplamını hesapla.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (1) — Preuve que 0.333... = 1/3",
              "content": "<p>Décomposons le nombre $0.3333\\dots$ selon la numération décimale positionnelle :\n$$ 0.3333\\dots = \\frac{3}{10} + \\frac{3}{100} + \\frac{3}{1000} + \\dots = \\sum_{n=1}^{+\\infty} \\frac{3}{10^n} $$\nFactorisons par le premier terme $\\frac{3}{10}$ :\n$$ 0.3333\\dots = \\frac{3}{10} \\sum_{k=0}^{+\\infty} \\left(\\frac{1}{10}\\right)^k $$\nC'est une série géométrique de raison $q = \\frac{1}{10}$. Comme $|q| = 0.1 < 1$, elle converge et sa somme vaut :\n$$ \\sum_{k=0}^{+\\infty} \\left(\\frac{1}{10}\\right)^k = \\frac{1}{1 - \\frac{1}{10}} = \\frac{1}{\\frac{9}{10}} = \\frac{10}{9} $$\nMultiplions par $\\frac{3}{10}$ :\n$$ 0.3333\\dots = \\frac{3}{10} \\times \\frac{10}{9} = \\frac{3}{9} = \\frac{1}{3} \\quad \\blacksquare $$"
            },
            {
              "title": "Étape 2 : Partie (2) — Valeur Exacte de 0.999999...",
              "content": "<p>Appliquons exactement la même démarche pour $0.999999\\dots$ :\n$$ 0.999999\\dots = \\sum_{n=1}^{+\\infty} \\frac{9}{10^n} = \\frac{9}{10} \\sum_{k=0}^{+\\infty} \\left(\\frac{1}{10}\\right)^k $$\nEn utilisant la somme de la série géométrique de raison $q = 1/10$ calculée à l'étape 1 :\n$$ 0.999999\\dots = \\frac{9}{10} \\times \\frac{10}{9} = \\frac{9}{9} = 1 $$\nCe résultat fondamental montre qu'en analyse réelle, $0.999999\\dots$ et $1$ sont deux représentations décimales du <strong>même nombre réel</strong>. ■"
            }
          ]
        },
        {
          "id": "s2_ex6",
          "name": "TD 1 • Ex 6 : Série Télescopique à Double Radical",
          "subtitle": "Kısmi Toplamlar Sadeleşmesi ve Limit (∑ (1/√(n-1) - 2/√n + 1/√(n+1)))",
          "tag": "TD 1",
          "concepts": [
            "series_telescopiques_absolue"
          ],
          "enonce": "<strong>TD 1 • Exercice 6 :</strong><br>\nOn considère la série :\n$$ \\sum_{n=2}^{+\\infty} \\left( \\frac{1}{\\sqrt{n-1}} - \\frac{2}{\\sqrt{n}} + \\frac{1}{\\sqrt{n+1}} \\right) $$\n(1) Décomposer le terme général en une différence de deux termes consécutifs d'une suite auxiliaire.<br>\n(2) Calculer explicitement la somme partielle $S_N = \\sum_{n=2}^N u_n$ pour tout $N \\ge 2$.<br>\n(3) En déduire que la série converge et calculer sa somme totale.",
          "hint": "$-2/\\sqrt{n}$ terimini $-1/\\sqrt{n} - 1/\\sqrt{n}$ olarak ikiye ayır! $v_n = \\frac{1}{\\sqrt{n-1}} - \\frac{1}{\\sqrt{n}}$ tanımıyla teleskopik sadeleşme elde et.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Décomposition Télescopique du Terme Général",
              "content": "<p>Scindons le terme médian $-\\frac{2}{\\sqrt{n}}$ en deux termes : $-\\frac{1}{\\sqrt{n}} - \\frac{1}{\\sqrt{n}}$.\nLe terme général $u_n$ s'écrit alors :\n$$ u_n = \\left(\\frac{1}{\\sqrt{n-1}} - \\frac{1}{\\sqrt{n}}\\right) - \\left(\\frac{1}{\\sqrt{n}} - \\frac{1}{\\sqrt{n+1}}\\right) $$\nPosons la suite auxiliaire $v_n = \\frac{1}{\\sqrt{n-1}} - \\frac{1}{\\sqrt{n}}$ pour tout $n \\ge 2$.\nOn remarque que $v_{n+1} = \\frac{1}{\\sqrt{n}} - \\frac{1}{\\sqrt{n+1}}$.\nPar conséquent :\n$$ u_n = v_n - v_{n+1} $$\nC'est une <strong>somme télescopique parfaite</strong> !"
            },
            {
              "title": "Étape 2 : Calcul Explicite de la Somme Partielle S_N",
              "content": "<p>Calculons la somme partielle $S_N$ pour $N \\ge 2$ :\n$$ S_N = \\sum_{n=2}^N u_n = \\sum_{n=2}^N (v_n - v_{n+1}) = (v_2 - v_3) + (v_3 - v_4) + \\dots + (v_N - v_{N+1}) $$\nTous les termes intermédiaires s'annulent deux à deux (effet domino). Il ne reste que le premier et le dernier terme :\n$$ S_N = v_2 - v_{N+1} $$\nRemplaçons avec la définition de la suite $v$ :\n$$ v_2 = \\frac{1}{\\sqrt{2-1}} - \\frac{1}{\\sqrt{2}} = 1 - \\frac{1}{\\sqrt{2}} $$\n$$ v_{N+1} = \\frac{1}{\\sqrt{N}} - \\frac{1}{\\sqrt{N+1}} $$\nAinsi, pour tout $N \\ge 2$ :\n$$ S_N = 1 - \\frac{1}{\\sqrt{2}} - \\frac{1}{\\sqrt{N}} + \\frac{1}{\\sqrt{N+1}} $$"
            },
            {
              "title": "Étape 3 : Passage à la Limite et Somme de la Série",
              "content": "<p>Calculons la limite de $S_N$ quand $N \\to +\\infty$ :\n$$ \\lim_{N \\to +\\infty} \\frac{1}{\\sqrt{N}} = 0 \\quad \\text{et} \\quad \\lim_{N \\to +\\infty} \\frac{1}{\\sqrt{N+1}} = 0 $$\nPar conséquent :\n$$ \\lim_{N \\to +\\infty} S_N = 1 - \\frac{1}{\\sqrt{2}} - 0 + 0 = 1 - \\frac{\\sqrt{2}}{2} $$\nLa suite des sommes partielles admet une limite finie.\nLa série converge donc, et sa somme vaut :\n$$ \\sum_{n=2}^{+\\infty} \\left( \\frac{1}{\\sqrt{n-1}} - \\frac{2}{\\sqrt{n}} + \\frac{1}{\\sqrt{n+1}} \\right) = 1 - \\frac{\\sqrt{2}}{2} \\quad \\blacksquare $$"
            }
          ]
        },
        {
          "id": "s2_ex7",
          "name": "TD 1 • Ex 7 : Combinaison Linéaire de Séries Géométriques",
          "subtitle": "∑ (3 / 2ⁿ + 5 (-2/7)ⁿ) Lineerliği ve Toplamı",
          "tag": "TD 1",
          "concepts": [
            "series_telescopiques_absolue"
          ],
          "enonce": "<strong>TD 1 • Exercice 7 :</strong><br>\nOn considère la série :\n$$ \\sum_{n=0}^{+\\infty} \\left( \\frac{3}{2^n} + 5 \\left(-\\frac{2}{7}\\right)^n \\right) $$\n(1) Justifier que la série converge en utilisant la linéarité des séries convergentes.<br>\n(2) Calculer sa somme exacte sous forme de fraction irréductible.",
          "hint": "Seriyi iki ayrı geometrik serinin toplamı olarak yaz: $3 \\sum (1/2)^n + 5 \\sum (-2/7)^n$. İki serinin ortak çarpanları mutlak değerce 1'den küçüktür.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Justification de la Convergence par Linéarité",
              "content": "<p>Écrivons le terme général comme la combinaison linéaire de deux termes géométriques :\n$$ u_n = 3 \\times \\left(\\frac{1}{2}\\right)^n + 5 \\times \\left(-\\frac{2}{7}\\right)^n $$\nÉtudions la nature des deux séries géométriques composantes :\n<ul>\n  <li>$\\sum_{n=0}^{+\\infty} \\left(\\frac{1}{2}\\right)^n$ est une série géométrique de raison $q_1 = \\frac{1}{2}$. Comme $|q_1| = \\frac{1}{2} < 1$, elle converge.</li>\n  <li>$\\sum_{n=0}^{+\\infty} \\left(-\\frac{2}{7}\\right)^n$ est une série géométrique de raison $q_2 = -\\frac{2}{7}$. Comme $|q_2| = \\frac{2}{7} < 1$, elle converge.</li>\n</ul>\nPuisque deux séries convergent, toute combinaison linéaire de ces séries converge également (linéarité de l'espace des séries convergentes).\nLa série $\\sum u_n$ est donc <strong>convergente</strong>."
            },
            {
              "title": "Étape 2 : Calcul Explicite de la Somme",
              "content": "<p>Par linéarité de la somme :\n$$ S = 3 \\sum_{n=0}^{+\\infty} \\left(\\frac{1}{2}\\right)^n + 5 \\sum_{n=0}^{+\\infty} \\left(-\\frac{2}{7}\\right)^n $$\nAppliquons la formule de la somme géométrique $\\frac{1}{1-q}$ à chacune des deux sommes :\n$$ \\sum_{n=0}^{+\\infty} \\left(\\frac{1}{2}\\right)^n = \\frac{1}{1 - \\frac{1}{2}} = \\frac{1}{\\frac{1}{2}} = 2 $$\n$$ \\sum_{n=0}^{+\\infty} \\left(-\\frac{2}{7}\\right)^n = \\frac{1}{1 - \\left(-\\frac{2}{7}\\right)} = \\frac{1}{1 + \\frac{2}{7}} = \\frac{1}{\\frac{9}{7}} = \\frac{7}{9} $$\nSubstituons dans $S$ :\n$$ S = 3(2) + 5\\left(\\frac{7}{9}\\right) = 6 + \\frac{35}{9} = \\frac{54 + 35}{9} = \\frac{89}{9} \\quad \\blacksquare $$"
            }
          ]
        },
        {
          "id": "s2_ex8",
          "name": "TD 1 • Ex 8 : Séries Logarithmiques de Bertrand",
          "subtitle": "∑ 1/(n ln n) ve ∑ 1/(n (ln n)²) Serilerinin Karşılaştırılması",
          "tag": "TD 1",
          "concepts": [
            "series_riemann_bertrand"
          ],
          "enonce": "<strong>TD 1 • Exercice 8 :</strong><br>\nOn considère les deux séries suivantes :\n$$ S_A = \\sum_{n=2}^{+\\infty} \\frac{1}{n \\ln n} \\qquad \\text{et} \\qquad S_B = \\sum_{n=2}^{+\\infty} \\frac{1}{n (\\ln n)^2} $$\n(1) Montrer que leurs termes généraux tendent vers 0 plus vite que $\\frac{1}{n}$.<br>\n(2) À l'aide du critère intégral (en posant la substitution $t = \\ln x$), étudier la nature de chacune de ces séries.",
          "hint": "$\\frac{1/(n \\ln n)}{1/n} = \\frac{1}{\\ln n} \\to 0$. İntegral testinde $\\int \\frac{dx}{x (\\ln x)^\\alpha} = \\int \\frac{dt}{t^\\alpha}$ dönüşümü uygulanır. $\\alpha = 1$ için integral $\\ln(\\ln x) \\to \\infty$ (ıraksak), $\\alpha = 2$ için $-1/\\ln x \\to 0$ (yakınsak).",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Vitesse de Convergence du Terme Général vers 0",
              "content": "<p>Comparons le terme général $u_n = \\frac{1}{n \\ln n}$ avec $\\frac{1}{n}$ :\n$$ \\frac{u_n}{\\frac{1}{n}} = \\frac{\\frac{1}{n \\ln n}}{\\frac{1}{n}} = \\frac{1}{\\ln n} $$\nComme $\\lim_{n \\to +\\infty} \\ln n = +\\infty$, nous avons :\n$$ \\lim_{n \\to +\\infty} \\frac{u_n}{1/n} = 0 \\implies u_n = o\\left(\\frac{1}{n}\\right) $$\nDe même pour la seconde série avec $v_n = \\frac{1}{n (\\ln n)^2}$ :\n$$ \\frac{v_n}{\\frac{1}{n}} = \\frac{1}{(\\ln n)^2} \\xrightarrow[n \\to +\\infty]{} 0 \\implies v_n = o\\left(\\frac{1}{n}\\right) $$\nLes termes généraux tendent donc tous deux vers 0 strictement plus vite que $\\frac{1}{n}$."
            },
            {
              "title": "Étape 2 : Nature de la Série S_A par Critère Intégral",
              "content": "<p>Pour $S_A$, considérons la fonction $f(x) = \\frac{1}{x \\ln x}$ définie sur $[2, +\\infty[$.\n$f$ est continue, positive et strictement décroissante.\nÉtudions l'intégrale impropre $\\int_2^{+\\infty} \\frac{dx}{x \\ln x}$ :\nPosons le changement de variable $t = \\ln x$, avec $dt = \\frac{dx}{x}$ :\n$$ \\int_2^M \\frac{dx}{x \\ln x} = \\int_{\\ln 2}^{\\ln M} \\frac{dt}{t} = [\\ln t]_{\\ln 2}^{\\ln M} = \\ln(\\ln M) - \\ln(\\ln 2) $$\nLorsque $M \\to +\\infty$, $\\ln(\\ln M) \\to +\\infty$.\nL'intégrale impropre diverge vers $+\\infty$.\nD'après le critère intégral, la série $S_A = \\sum_{n=2}^{+\\infty} \\frac{1}{n \\ln n}$ <strong>diverge</strong>."
            },
            {
              "title": "Étape 3 : Nature de la Série S_B par Critère Intégral",
              "content": "<p>Pour $S_B$, considérons $g(x) = \\frac{1}{x (\\ln x)^2}$ sur $[2, +\\infty[$.\nAvec le même changement de variable $t = \\ln x$, $dt = \\frac{dx}{x}$ :\n$$ \\int_2^M \\frac{dx}{x (\\ln x)^2} = \\int_{\\ln 2}^{\\ln M} \\frac{dt}{t^2} = \\left[ -\\frac{1}{t} \\right]_{\\ln 2}^{\\ln M} = \\frac{1}{\\ln 2} - \\frac{1}{\\ln M} $$\nLorsque $M \\to +\\infty$, $\\frac{1}{\\ln M} \\to 0$.\nL'intégrale impropre converge vers la valeur finie $\\frac{1}{\\ln 2}$.\nPar le critère intégral, la série $S_B = \\sum_{n=2}^{+\\infty} \\frac{1}{n (\\ln n)^2}$ <strong>converge</strong>. ■"
            }
          ]
        },
        {
          "id": "s2_ex9",
          "name": "TD 1 • Ex 9 : Application Géométrique — Le Flocon de Koch",
          "subtitle": "Fraktal Kar Tanesi Alan Serisi (A_n ve Limit A = 8/5)",
          "tag": "TD 1",
          "concepts": [
            "series_riemann_bertrand",
            "series_telescopiques_absolue"
          ],
          "enonce": "<strong>TD 1 • Exercice 9 :</strong><br>\nOn part d'un triangle équilatéral d'aire $1$ ($A_0 = 1$).<br>\nÀ la première étape, on ajoute 3 triangles équilatéraux, chacun d'aire $\\frac{1}{9}$.<br>\nÀ chaque nouvelle étape, le nombre de triangles ajoutés est multiplié par $4$ et l'aire de chacun de ces triangles est divisée par $9$. On note $A_n$ l'aire totale obtenue après $n$ étapes.<br>\n(1) Calculer $A_1$, $A_2$ et $A_3$.<br>\n(2) Montrer que pour tout $n \\ge 1$ :\n$$ A_n = 1 + \\frac{1}{3} \\sum_{k=0}^{n-1} \\left(\\frac{4}{9}\\right)^k $$\n(3) Calculer $\\lim_{n \\to +\\infty} A_n$.",
          "hint": "$k$'ıncı adımda eklenen üçgen sayısı $3 \\cdot 4^{k-1}$, her birinin alanı $(1/9)^k$. Eklenen alan $3 \\cdot 4^{k-1} (1/9)^k = \\frac{1}{3} (4/9)^{k-1}$. Geometrik seri toplamından alan $8/5$ çıkar.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Calcul des Premiers Termes A₁, A₂ et A₃",
              "content": "<p>Initialement, $A_0 = 1$.\n<ul>\n  <li><strong>Étape 1 :</strong> On ajoute 3 triangles d'aire $\\frac{1}{9}$ :\n  $$ A_1 = A_0 + 3 \\times \\frac{1}{9} = 1 + \\frac{3}{9} = 1 + \\frac{1}{3} = \\frac{4}{3} \\approx 1.333 $$</li>\n  <li><strong>Étape 2 :</strong> On ajoute $3 \\times 4 = 12$ triangles d'aire $\\frac{1}{9^2} = \\frac{1}{81}$ :\n  $$ A_2 = A_1 + 12 \\times \\frac{1}{81} = \\frac{4}{3} + \\frac{4}{27} = \\frac{36 + 4}{27} = \\frac{40}{27} \\approx 1.481 $$</li>\n  <li><strong>Étape 3 :</strong> On ajoute $12 \\times 4 = 48$ triangles d'aire $\\frac{1}{9^3} = \\frac{1}{729}$ :\n  $$ A_3 = A_2 + 48 \\times \\frac{1}{729} = \\frac{40}{27} + \\frac{16}{243} = \\frac{360 + 16}{243} = \\frac{376}{243} \\approx 1.547 $$</li>\n</ul>"
            },
            {
              "title": "Étape 2 : Établissement de la Formule Générale A_n",
              "content": "<p>À chaque étape $j \\ge 1$ :\n<ul>\n  <li>Nombre de triangles ajoutés : $N_j = 3 \\times 4^{j-1}$.</li>\n  <li>Aire d'un petit triangle : $a_j = \\left(\\frac{1}{9}\\right)^j$.</li>\n</ul>\nL'aire totale ajoutée à l'étape $j$ est :\n$$ \\Delta A_j = N_j \\times a_j = 3 \\times 4^{j-1} \\times \\frac{1}{9^j} = 3 \\times \\frac{4^{j-1}}{9 \\times 9^{j-1}} = \\frac{3}{9} \\times \\left(\\frac{4}{9}\\right)^{j-1} = \\frac{1}{3} \\left(\\frac{4}{9}\\right)^{j-1} $$\nL'aire totale après $n$ étapes est la somme cumulée :\n$$ A_n = A_0 + \\sum_{j=1}^n \\Delta A_j = 1 + \\sum_{j=1}^n \\frac{1}{3} \\left(\\frac{4}{9}\\right)^{j-1} $$\nEn effectuant le changement d'indice $k = j - 1$ :\n$$ A_n = 1 + \\frac{1}{3} \\sum_{k=0}^{n-1} \\left(\\frac{4}{9}\\right)^k \\quad \\blacksquare $$"
            },
            {
              "title": "Étape 3 : Calcul de l'Aire Limite Quand n → +∞",
              "content": "<p>Puisque la raison géométrique $q = \\frac{4}{9}$ vérifie $|q| < 1$, la série géométrique converge :\n$$ \\lim_{n \\to +\\infty} \\sum_{k=0}^{n-1} \\left(\\frac{4}{9}\\right)^k = \\sum_{k=0}^{+\\infty} \\left(\\frac{4}{9}\\right)^k = \\frac{1}{1 - \\frac{4}{9}} = \\frac{1}{\\frac{5}{9}} = \\frac{9}{5} $$\nCalculons maintenant la limite de l'aire $A_n$ :\n$$ \\lim_{n \\to +\\infty} A_n = 1 + \\frac{1}{3} \\times \\frac{9}{5} = 1 + \\frac{3}{5} = \\frac{8}{5} = 1.6 $$\n<em>Interprétation fractale :</em> Le flocon de Koch a un périmètre infini ($P_n \\to +\\infty$), mais il enferme une aire finie égale à $\\frac{8}{5} = 1.6$ fois l'aire du triangle initial ! ■"
            }
          ]
        }
      ],
      "breadcrumb": "MAT201 Seriler",
      "concepts": [
        "series_telescopiques_absolue",
        "series_riemann_bertrand"
      ],
      "theoryPages": [
        {
          "title": "1. Seri Tanımı & Zorunlu Şart (Divergence Grossière)",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 1 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">Sayısal Seriler, Kısmi Toplamlar ve Zorunlu Şart</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Sonsuz sayıda terimi toplama fikri analizde limit kavramı üzerinden tanımlanır. Bir serinin yakınsaklığı, sonlu terimlerin toplamından oluşan kısmi toplamlar dizisinin davranışına bağlıdır.\n</p>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Tanım: Sayısal Seri ve Kısmi Toplamlar Dizisi ($S_N$)</div>\n  <div class=\"theory-box-body\">\n    <p>$(u_n)_{n\\ge 0}$ bir reel sayı dizisi olsun. $\\sum_{n=0}^{+\\infty} u_n$ serisinin yakınsaklığı, <strong>kısmi toplamlar dizisi</strong> $S_N = \\sum_{n=0}^N u_n$ üzerinden tanımlanır:</p>\n    $$ \\sum_{n=0}^{+\\infty} u_n = \\lim_{N\\to+\\infty} S_N = \\lim_{N\\to+\\infty} \\sum_{n=0}^N u_n $$\n    <p>Eğer bu limit sonlu bir $S \\in \\mathbb{R}$ sayısı ise seri <strong>yakınsaktır (convergente)</strong> ve toplamı $S$'dir. Limit sonsuzsa veya yoksa seri <strong>ıraksaktır (divergente)</strong>.</p>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">0. REFLEKS: Zorunlu Şart (Condition Nécessaire / Divergence Grossière)</div>\n  <div class=\"theory-box-body\">\n    $$ \\sum u_n \\text{ converge} \\implies \\lim_{n\\to+\\infty} u_n = 0 $$\n    <p><strong>Karşıt Ters (Contraposée) :</strong> Genel terim $0$'a gitmiyorsa seri <strong>DOĞRUDAN IRAKSAKTIR</strong>:</p>\n    $$ \\lim_{n\\to+\\infty} u_n \\neq 0 \\implies \\sum u_n \\text{ diverge grossièrement (başka teste bakılmaz!).} $$\n    <p><em>Tuzak:</em> $\\lim u_n = 0$ olması serinin yakınsak olduğunu <strong>kanıtlamaz</strong>! (Örn: Harmonik seri $\\sum 1/n$ için $1/n \\to 0$ fakat seri sonsuza ıraksar).</p>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Temel Referans: Geometrik Seri (Série Géométrique)</div>\n  <div class=\"theory-box-body\">\n    $$ \\sum_{n=0}^{+\\infty} q^n \\text{ converge} \\iff |q| < 1 $$\n    <p>Yakınsak olduğunda toplam formülü: $S = \\frac{1}{1-q}$ (ilk terim $q^0 = 1$ için). İlk terim $u_{n_0}$ ise $S = \\frac{u_{n_0}}{1-q}$.</p>\n  </div>\n</div>\n"
        },
        {
          "title": "2. Teleskopik Seriler & Toplam Hesabı (Télescopage)",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">ANALİTİK TOPLAM YÖNTEMLERİ</span>\n  <h2 class=\"theory-title\">Teleskopik Açılım &amp; Basit Kesirlere Ayırma</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Teleskopik Seri İlkesi</div>\n  <div class=\"theory-box-body\">\n    <p>Genel terim $u_n = v_n - v_{n+1}$ biçiminde yazılabiliyorsa, ardışık terimler birbirini sadeleştirir:</p>\n    $$ S_N = \\sum_{n=0}^N (v_n - v_{n+1}) = (v_0 - v_1) + (v_1 - v_2) + \\dots + (v_N - v_{N+1}) = v_0 - v_{N+1} $$\n    <p>Böylece seri ancak ve ancak $(v_N)$ dizisi sonlu bir $\\ell$ limitine yakınsıyorsa yakınsar, ve serinin toplamı $S = v_0 - \\ell$ olur.</p>\n  </div>\n</div>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Klasik Teleskopik Sınav Arketipi: Basit Kesirlere Ayırma</div>\n  <div class=\"theory-box-body\">\n    <p>Rasyonel ifadelerde payda çarpanlarına ayrılarak parçalanır:</p>\n    $$ \\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1} \\implies S_N = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{N} - \\frac{1}{N+1}\\right) = 1 - \\frac{1}{N+1} $$\n    $$ \\sum_{n=1}^{+\\infty} \\frac{1}{n(n+1)} = \\lim_{N\\to+\\infty} \\left(1 - \\frac{1}{N+1}\\right) = 1. $$\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 1 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">Sayısal Seriler, Kısmi Toplamlar ve Zorunlu Şart</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Sonsuz sayıda terimi toplama fikri analizde limit kavramı üzerinden tanımlanır. Bir serinin yakınsaklığı, sonlu terimlerin toplamından oluşan kısmi toplamlar dizisinin davranışına bağlıdır.\n</p>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Tanım: Sayısal Seri ve Kısmi Toplamlar Dizisi ($S_N$)</div>\n  <div class=\"theory-box-body\">\n    <p>$(u_n)_{n\\ge 0}$ bir reel sayı dizisi olsun. $\\sum_{n=0}^{+\\infty} u_n$ serisinin yakınsaklığı, <strong>kısmi toplamlar dizisi</strong> $S_N = \\sum_{n=0}^N u_n$ üzerinden tanımlanır:</p>\n    $$ \\sum_{n=0}^{+\\infty} u_n = \\lim_{N\\to+\\infty} S_N = \\lim_{N\\to+\\infty} \\sum_{n=0}^N u_n $$\n    <p>Eğer bu limit sonlu bir $S \\in \\mathbb{R}$ sayısı ise seri <strong>yakınsaktır (convergente)</strong> ve toplamı $S$'dir. Limit sonsuzsa veya yoksa seri <strong>ıraksaktır (divergente)</strong>.</p>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">0. REFLEKS: Zorunlu Şart (Condition Nécessaire / Divergence Grossière)</div>\n  <div class=\"theory-box-body\">\n    $$ \\sum u_n \\text{ converge} \\implies \\lim_{n\\to+\\infty} u_n = 0 $$\n    <p><strong>Karşıt Ters (Contraposée) :</strong> Genel terim $0$'a gitmiyorsa seri <strong>DOĞRUDAN IRAKSAKTIR</strong>:</p>\n    $$ \\lim_{n\\to+\\infty} u_n \\neq 0 \\implies \\sum u_n \\text{ diverge grossièrement (başka teste bakılmaz!).} $$\n    <p><em>Tuzak:</em> $\\lim u_n = 0$ olması serinin yakınsak olduğunu <strong>kanıtlamaz</strong>! (Örn: Harmonik seri $\\sum 1/n$ için $1/n \\to 0$ fakat seri sonsuza ıraksar).</p>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Temel Referans: Geometrik Seri (Série Géométrique)</div>\n  <div class=\"theory-box-body\">\n    $$ \\sum_{n=0}^{+\\infty} q^n \\text{ converge} \\iff |q| < 1 $$\n    <p>Yakınsak olduğunda toplam formülü: $S = \\frac{1}{1-q}$ (ilk terim $q^0 = 1$ için). İlk terim $u_{n_0}$ ise $S = \\frac{u_{n_0}}{1-q}$.</p>\n  </div>\n</div>\n\n<hr style='margin: 36px 0; border: none; border-top: 1px dashed var(--border-subtle);'>\n\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">ANALİTİK TOPLAM YÖNTEMLERİ</span>\n  <h2 class=\"theory-title\">Teleskopik Açılım &amp; Basit Kesirlere Ayırma</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Teleskopik Seri İlkesi</div>\n  <div class=\"theory-box-body\">\n    <p>Genel terim $u_n = v_n - v_{n+1}$ biçiminde yazılabiliyorsa, ardışık terimler birbirini sadeleştirir:</p>\n    $$ S_N = \\sum_{n=0}^N (v_n - v_{n+1}) = (v_0 - v_1) + (v_1 - v_2) + \\dots + (v_N - v_{N+1}) = v_0 - v_{N+1} $$\n    <p>Böylece seri ancak ve ancak $(v_N)$ dizisi sonlu bir $\\ell$ limitine yakınsıyorsa yakınsar, ve serinin toplamı $S = v_0 - \\ell$ olur.</p>\n  </div>\n</div>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Klasik Teleskopik Sınav Arketipi: Basit Kesirlere Ayırma</div>\n  <div class=\"theory-box-body\">\n    <p>Rasyonel ifadelerde payda çarpanlarına ayrılarak parçalanır:</p>\n    $$ \\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1} \\implies S_N = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{N} - \\frac{1}{N+1}\\right) = 1 - \\frac{1}{N+1} $$\n    $$ \\sum_{n=1}^{+\\infty} \\frac{1}{n(n+1)} = \\lim_{N\\to+\\infty} \\left(1 - \\frac{1}{N+1}\\right) = 1. $$\n  </div>\n</div>\n"
    },
    "seriler_mod3": {
      "id": "seriler_mod3",
      "title": "Modül 3: TD 3 - Séries à Termes Positifs (Pozitif Terimli Seriler)",
      "shortTitle": "TD-3: Pozitif Terimli Seriler",
      "badge": "TD 3",
      "description": "Galatasaray Üniversitesi MAT201 TD 3 çalışma föyündeki 7 sorunun eksiksiz çözümü: Karşılaştırma testi, asimptotik denklik, Riemann serileri, Cauchy integral kriteri, d'Alembert oran testi ve büyüme hızları hiyerarşisi.",
      "exercises": [
        {
          "id": "s3_ex1",
          "name": "TD 3 • Ex 1 : Critère de Comparaison",
          "subtitle": "Eşlenik ile Çarpma ve Riemann Karşılaştırması",
          "tag": "TD 3",
          "concepts": [
            "series_riemann_bertrand"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Hatırlatma (Rappel) : Eşlenik ile Çarpma & Karşılaştırma Testi</div><div class=\"theory-box-body\">\n<strong>Quantité Conjuguée :</strong> $\\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}$.<br>\n<strong>Critère de Comparaison :</strong> Soient $\\sum u_n$ et $\\sum v_n$ deux séries à termes positifs telles que $0 \\le u_n \\le v_n$ à partir d'un certain rang. Si $\\sum v_n$ converge, alors $\\sum u_n$ converge.\n</div></div>\n<strong>TD 3 • Exercice 1 :</strong><br>\nÉtudier la nature de la série :\n$$ \\sum_{n \\ge 1} \\left( \\sqrt{n^3+5} - \\sqrt{n^3+2} \\right) $$\nRationaliser le terme général et le comparer à une série de Riemann.",
          "hint": "Köklü ifadelerin farkında eşlenik çarpımı yap: $\\frac{(n^3+5) - (n^3+2)}{\\sqrt{n^3+5} + \\sqrt{n^3+2}} = \\frac{3}{\\sqrt{n^3+5} + \\sqrt{n^3+2}}$. Paydadaki baskın terim $n^{3/2}$ olduğu için ifade $\\frac{3}{2n^{3/2}}$ ile eşdeğerdir.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Rationalisation par la Quantité Conjuguée",
              "content": "<p>Le terme général est $u_n = \\sqrt{n^3+5} - \\sqrt{n^3+2}$.\nMultiplions et divisons par l'expression conjuguée $(\\sqrt{n^3+5} + \\sqrt{n^3+2}) > 0$ :\n$$ u_n = \\frac{(\\sqrt{n^3+5} - \\sqrt{n^3+2})(\\sqrt{n^3+5} + \\sqrt{n^3+2})}{\\sqrt{n^3+5} + \\sqrt{n^3+2}} $$\nEn utilisant l'identité remarquable $(a-b)(a+b) = a^2 - b^2$ :\n$$ u_n = \\frac{(n^3+5) - (n^3+2)}{\\sqrt{n^3+5} + \\sqrt{n^3+2}} = \\frac{3}{\\sqrt{n^3+5} + \\sqrt{n^3+2}} $$\nLe terme général est strictement positif pour tout $n \\ge 1$ : c'est bien une série à termes positifs."
            },
            {
              "title": "Étape 2 : Équivalent Asymptotique et Comparaison à Riemann",
              "content": "<p>Cherchons un équivalent du dénominateur quand $n \\to +\\infty$ :\n$$ \\sqrt{n^3+5} = \\sqrt{n^3 \\left(1 + \\frac{5}{n^3}\\right)} = n^{3/2} \\sqrt{1 + \\frac{5}{n^3}} \\sim n^{3/2} $$\n$$ \\sqrt{n^3+2} = \\sqrt{n^3 \\left(1 + \\frac{2}{n^3}\\right)} = n^{3/2} \\sqrt{1 + \\frac{2}{n^3}} \\sim n^{3/2} $$\nPar addition d'équivalents de même signe :\n$$ \\sqrt{n^3+5} + \\sqrt{n^3+2} \\sim 2 n^{3/2} $$\nPar conséquent, le terme général vérifie :\n$$ u_n \\sim \\frac{3}{2 n^{3/2}} \\quad \\text{quand } n \\to +\\infty $$\nOr, la série $\\sum_{n \\ge 1} \\frac{1}{n^{3/2}}$ est une <strong>série de Riemann</strong> avec le paramètre :\n$$ \\alpha = \\frac{3}{2} > 1 $$\nElle est donc <strong>convergente</strong>.\nD'après le théorème de comparaison par équivalents pour les séries à termes strictement positifs, la série $\\sum_{n \\ge 1} u_n$ est de même nature : <strong>elle converge</strong>. ■"
            }
          ]
        },
        {
          "id": "s3_ex2",
          "name": "TD 3 • Ex 2 : Comparaison par Équivalents",
          "subtitle": "Rasyonel ve Köklü İfadelerde Baskın Terim Eşdeğerliği",
          "tag": "TD 3",
          "concepts": [
            "series_riemann_bertrand"
          ],
          "enonce": "<strong>TD 3 • Exercice 2 :</strong><br>\nÉtudier la nature des séries suivantes. Dans chaque cas, déterminer un équivalent simple du terme général et comparer avec une série de Riemann :\n$$ (1) \\quad \\sum_{n \\ge 1} \\frac{3n^2+2n+1}{n^4+1} \\qquad (2) \\quad \\sum_{n \\ge 1} \\frac{1}{\\sqrt{n^2+3n}} $$",
          "hint": "Polinom oranlarında $n \\to +\\infty$ iken sadece en yüksek dereceli terimler kalır. (1) için $3n^2/n^4 = 3/n^2$ (Riemann $\\alpha=2>1$, yakınsar). (2) için $1/\\sqrt{n^2} = 1/n$ (harmonik seri, ıraksar).",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Analyse de la Série (1)",
              "content": "<p>Soit $u_n = \\frac{3n^2+2n+1}{n^4+1}$. C'est une fraction rationnelle positive pour tout $n \\ge 1$.\nAu voisinage de $+\\infty$, un polynôme est équivalent à son monôme de plus haut degré :\n$$ 3n^2 + 2n + 1 \\sim 3n^2 \\quad \\text{et} \\quad n^4 + 1 \\sim n^4 $$\nPar quotient d'équivalents :\n$$ u_n \\sim \\frac{3n^2}{n^4} = \\frac{3}{n^2} $$\nLa série $\\sum_{n \\ge 1} \\frac{1}{n^2}$ est une série de Riemann avec $\\alpha = 2 > 1$, donc convergente.\nPar le critère d'équivalence pour les séries à termes positifs, la série $\\sum_{n \\ge 1} \\frac{3n^2+2n+1}{n^4+1}$ <strong>converge</strong>."
            },
            {
              "title": "Étape 2 : Analyse de la Série (2)",
              "content": "<p>Soit $v_n = \\frac{1}{\\sqrt{n^2+3n}}$. C'est un terme positif pour tout $n \\ge 1$.\nFactorisons par le terme dominant $n^2$ sous la racine :\n$$ \\sqrt{n^2+3n} = \\sqrt{n^2 \\left(1 + \\frac{3}{n}\\right)} = n \\sqrt{1 + \\frac{3}{n}} \\sim n $$\nPar conséquent :\n$$ v_n \\sim \\frac{1}{n} \\quad \\text{quand } n \\to +\\infty $$\nLa série $\\sum_{n \\ge 1} \\frac{1}{n}$ est la série harmonique (série de Riemann avec $\\alpha = 1 \\le 1$), qui est divergente.\nPar le critère d'équivalence, la série $\\sum_{n \\ge 1} \\frac{1}{\\sqrt{n^2+3n}}$ <strong>diverge</strong>. ■"
            }
          ]
        },
        {
          "id": "s3_ex3",
          "name": "TD 3 • Ex 3 : Séries de Riemann",
          "subtitle": "Riemann Parametresi ve n^{(n+1)/n} Tuzağı",
          "tag": "TD 3",
          "concepts": [
            "series_riemann_bertrand"
          ],
          "enonce": "<strong>TD 3 • Exercice 3 :</strong><br>\n(1) Déterminer la nature de la série :\n$$ \\sum_{n \\ge 1} \\frac{1}{n^{3/4}} $$\n(2) Étudier la série suivante en remarquant que $\\frac{1}{n^{(n+1)/n}} = \\frac{1}{n} \\cdot \\frac{1}{n^{1/n}}$ :\n$$ \\sum_{n \\ge 1} \\frac{1}{n^{(n+1)/n}} $$",
          "hint": "Riemann serisi $\\sum 1/n^\\alpha$ ancak ve ancak $\\alpha > 1$ ise yakınsar. $n^{1/n} = e^{\\frac{\\ln n}{n}} \\to e^0 = 1$ olduğu için $n^{(n+1)/n} \\sim n$ olur.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (1) — Série de Riemann Usuelle",
              "content": "<p>La série $\\sum_{n \\ge 1} \\frac{1}{n^{3/4}}$ est une série de Riemann de la forme $\\sum \\frac{1}{n^\\alpha}$ avec :\n$$ \\alpha = \\frac{3}{4} $$\nD'après le théorème fondamental de Riemann :\n$$ \\sum \\frac{1}{n^\\alpha} \\text{ converge } \\iff \\alpha > 1 $$\nPuisque $\\alpha = \\frac{3}{4} \\le 1$, la série $\\sum_{n \\ge 1} \\frac{1}{n^{3/4}}$ <strong>diverge</strong>."
            },
            {
              "title": "Étape 2 : Partie (2) — Analyse de la Série n^{(n+1)/n}",
              "content": "<p>Décomposons l'exposant :\n$$ \\frac{n+1}{n} = 1 + \\frac{1}{n} \\implies n^{(n+1)/n} = n^{1 + \\frac{1}{n}} = n^1 \\cdot n^{1/n} = n \\cdot n^{1/n} $$\nLe terme général est donc :\n$$ u_n = \\frac{1}{n^{(n+1)/n}} = \\frac{1}{n} \\times \\frac{1}{n^{1/n}} $$\nÉtudions la limite de $n^{1/n}$ quand $n \\to +\\infty$ :\n$$ n^{1/n} = \\exp\\left(\\frac{1}{n} \\ln n\\right) = \\exp\\left(\\frac{\\ln n}{n}\\right) $$\nPar croissances comparées, $\\lim_{n \\to +\\infty} \\frac{\\ln n}{n} = 0$. Par continuité de l'exponentielle :\n$$ \\lim_{n \\to +\\infty} n^{1/n} = e^0 = 1 \\implies \\lim_{n \\to +\\infty} \\frac{1}{n^{1/n}} = 1 $$\nIl en résulte l'équivalent fondamental :\n$$ u_n \\sim \\frac{1}{n} \\quad \\text{quand } n \\to +\\infty $$\nComme la série harmonique $\\sum_{n \\ge 1} \\frac{1}{n}$ diverge, par le critère d'équivalence des séries à termes positifs, la série $\\sum_{n \\ge 1} \\frac{1}{n^{(n+1)/n}}$ <strong>diverge</strong>. ■"
            }
          ]
        },
        {
          "id": "s3_ex4",
          "name": "TD 3 • Ex 4 : Critère Intégral",
          "subtitle": "İntegral Testi ve Bertrand Serisi İspatı (∑ 1 / (n (ln n)^α))",
          "tag": "TD 3",
          "concepts": [
            "series_riemann_bertrand"
          ],
          "enonce": "<strong>TD 3 • Exercice 4 :</strong><br>\nPour $\\alpha \\in \\mathbb{R}$, on considère la série :\n$$ \\sum_{n \\ge 2} \\frac{1}{n (\\ln n)^\\alpha} $$\n(1) On pose $f(x) = \\frac{1}{x (\\ln x)^\\alpha}$. Montrer que pour tout $\\alpha > 0$, la fonction $f$ est positive et décroissante sur $[2, +\\infty[$.<br>\n(2) À l'aide du changement de variable $t = \\ln x$, étudier l'intégrale impropre :\n$$ \\int_2^{+\\infty} \\frac{dx}{x (\\ln x)^\\alpha} $$\n(3) En déduire que la série $\\sum_{n \\ge 2} \\frac{1}{n (\\ln n)^\\alpha}$ converge si et seulement si $\\alpha > 1$.",
          "hint": "İntegral kriteri için $f$ pozitif, sürekli ve azalan olmalıdır. $t = \\ln x$ dönüşümüyle integral $\\int \\frac{dt}{t^\\alpha}$ Riemann integraline dönüşür ve ancak $\\alpha > 1$ ise yakınsar.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Étude des Hypothèses du Critère Intégral",
              "content": "<p>Soit $f(x) = \\frac{1}{x (\\ln x)^\\alpha}$ pour $x \\in [2, +\\infty[$.\nPour tout $x \\ge 2$, $x > 0$ et $\\ln x \\ge \\ln 2 > 0$. Donc $f(x) > 0$ : la fonction est <strong>strictement positive</strong> et continue sur $[2, +\\infty[$.\nPour $\\alpha > 0$, la fonction $x \\mapsto x$ est strictement croissante et positive, et la fonction $x \\mapsto (\\ln x)^\\alpha$ est strictement croissante et positive.\nLe dénominateur $g(x) = x (\\ln x)^\\alpha$ est donc le produit de deux fonctions strictement positives et strictement croissantes : il est <strong>strictement croissant</strong>.\nPar passage à l'inverse, $f(x) = \\frac{1}{g(x)}$ est <strong>strictement décroissante</strong> sur $[2, +\\infty[$.\nToutes les hypothèses du critère intégral de Cauchy sont vérifiées."
            },
            {
              "title": "Étape 2 : Calcul de l'Intégrale par Substitution",
              "content": "<p>Étudions pour $M > 2$ l'intégrale :\n$$ I(M) = \\int_2^M \\frac{dx}{x (\\ln x)^\\alpha} $$\nEffectuons le changement de variable $t = \\ln x$, d'où $dt = \\frac{dx}{x}$.\nLes bornes deviennent : pour $x = 2$, $t = \\ln 2$, et pour $x = M$, $t = \\ln M$.\nL'intégrale se réécrit :\n$$ I(M) = \\int_{\\ln 2}^{\\ln M} \\frac{dt}{t^\\alpha} $$\nDeux cas se présentent :\n<ul>\n  <li><strong>Si $\\alpha = 1$ :</strong>\n  $$ I(M) = [\\ln t]_{\\ln 2}^{\\ln M} = \\ln(\\ln M) - \\ln(\\ln 2) \\xrightarrow[M \\to +\\infty]{} +\\infty $$\n  L'intégrale diverge.</li>\n  <li><strong>Si $\\alpha \\ne 1$ :</strong>\n  $$ I(M) = \\left[ \\frac{t^{1-\\alpha}}{1-\\alpha} \\right]_{\\ln 2}^{\\ln M} = \\frac{(\\ln M)^{1-\\alpha} - (\\ln 2)^{1-\\alpha}}{1-\\alpha} $$\n  Lorsque $M \\to +\\infty$, $\\ln M \\to +\\infty$ :\n  - Si $1 - \\alpha > 0 \\iff \\alpha < 1$, alors $(\\ln M)^{1-\\alpha} \\to +\\infty$ : l'intégrale diverge.\n  - Si $1 - \\alpha < 0 \\iff \\alpha > 1$, alors $(\\ln M)^{1-\\alpha} \\to 0$ : l'intégrale converge vers $\\frac{(\\ln 2)^{1-\\alpha}}{\\alpha - 1}$.</li>\n</ul>"
            },
            {
              "title": "Étape 3 : Conclusion par le Critère Intégral",
              "content": "<p>D'après le critère intégral, la série $\\sum_{n \\ge 2} f(n)$ et l'intégrale impropre $\\int_2^{+\\infty} f(x) dx$ sont de même nature.\nPar conséquent :\n$$ \\sum_{n \\ge 2} \\frac{1}{n (\\ln n)^\\alpha} \\text{ converge } \\iff \\alpha > 1 \\quad \\blacksquare $$\n<em>Remarque :</em> Si $\\alpha \\le 0$, alors $\\frac{1}{n (\\ln n)^\\alpha} \\ge \\frac{1}{n}$, et la série diverge par comparaison directe avec la série harmonique."
            }
          ]
        },
        {
          "id": "s3_ex5",
          "name": "TD 3 • Ex 5 : Critère de d'Alembert",
          "subtitle": "Faktöriyel ve nⁿ Terimlerinde Oran Testi (lim (1+1/n)ⁿ = e)",
          "tag": "TD 3",
          "concepts": [
            "theoreme_dalembert"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Hatırlatma (Rappel) : D'Alembert Kriteri (Règle du Quotient)</div><div class=\"theory-box-body\">\nSoit $\\sum u_n$ une série à termes strictement positifs. On calcule $L = \\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n}$ :\n<ul>\n  <li>$L < 1 \\implies$ la série <strong>converge</strong>.</li>\n  <li>$L > 1 \\implies$ la série <strong>diverge</strong>.</li>\n  <li>$L = 1 \\implies$ <strong>cas douteux</strong> (le test ne permet pas de conclure).</li>\n</ul>\nRappel fondamental : $\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n = e \\approx 2.718$.\n</div></div>\n<strong>TD 3 • Exercice 5 :</strong><br>\nÉtudier la nature des séries suivantes :\n$$ (1) \\quad \\sum_{n \\ge 1} \\frac{n!}{n^n} \\qquad (2) \\quad \\sum_{n \\ge 1} \\frac{2^n n!}{n^n} $$",
          "hint": "Faktöriyel sadeleşmesi: $(n+1)! / n! = n+1$. Paydada $(n+1)^{n+1} = (n+1)(n+1)^n$. $(n/(n+1))^n = 1 / (1 + 1/n)^n \\to 1/e$.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Analyse de la Série (1) avec d'Alembert",
              "content": "<p>Soit $u_n = \\frac{n!}{n^n}$. C'est une série à termes strictement positifs pour tout $n \\ge 1$.\nCalculons le quotient de d'Alembert $\\frac{u_{n+1}}{u_n}$ :\n$$ \\frac{u_{n+1}}{u_n} = \\frac{\\frac{(n+1)!}{(n+1)^{n+1}}}{\\frac{n!}{n^n}} = \\frac{(n+1)!}{(n+1)^{n+1}} \\times \\frac{n^n}{n!} $$\nSimplifions la factorielle $(n+1)! = (n+1) n!$ et la puissance $(n+1)^{n+1} = (n+1)(n+1)^n$ :\n$$ \\frac{u_{n+1}}{u_n} = \\frac{(n+1) \\cdot n! \\cdot n^n}{(n+1) \\cdot (n+1)^n \\cdot n!} = \\frac{n^n}{(n+1)^n} = \\left(\\frac{n}{n+1}\\right)^n $$\nInversons pour faire apparaître la forme usuelle :\n$$ \\frac{u_{n+1}}{u_n} = \\frac{1}{\\left(\\frac{n+1}{n}\\right)^n} = \\frac{1}{\\left(1 + \\frac{1}{n}\\right)^n} $$\nPassons à la limite quand $n \\to +\\infty$ :\n$$ \\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n} = \\frac{1}{e} $$\nPuisque $e \\approx 2.718 > 1$, nous avons :\n$$ L = \\frac{1}{e} < 1 $$\nD'après le critère de d'Alembert, la série $\\sum_{n \\ge 1} \\frac{n!}{n^n}$ <strong>converge</strong>."
            },
            {
              "title": "Étape 2 : Analyse de la Série (2) avec d'Alembert",
              "content": "<p>Soit $v_n = \\frac{2^n n!}{n^n}$.\nCalculons le rapport $\\frac{v_{n+1}}{v_n}$ :\n$$ \\frac{v_{n+1}}{v_n} = \\frac{2^{n+1} (n+1)!}{(n+1)^{n+1}} \\times \\frac{n^n}{2^n n!} = \\frac{2 \\cdot 2^n \\cdot (n+1) \\cdot n! \\cdot n^n}{2^n \\cdot n! \\cdot (n+1) \\cdot (n+1)^n} = 2 \\times \\left(\\frac{n}{n+1}\\right)^n $$\nEn utilisant la même transformation que ci-dessus :\n$$ \\frac{v_{n+1}}{v_n} = \\frac{2}{\\left(1 + \\frac{1}{n}\\right)^n} $$\nCalculons la limite quand $n \\to +\\infty$ :\n$$ \\lim_{n \\to +\\infty} \\frac{v_{n+1}}{v_n} = \\frac{2}{e} $$\nComparons $2$ et $e$ : comme $e \\approx 2.71828$, on a $2 < e$, d'où :\n$$ L = \\frac{2}{e} \\approx 0.736 < 1 $$\nPuisque $L < 1$, d'après le critère de d'Alembert, la série $\\sum_{n \\ge 1} \\frac{2^n n!}{n^n}$ <strong>converge</strong>. ■"
            }
          ]
        },
        {
          "id": "s3_ex6",
          "name": "TD 3 • Ex 6 : Choix d'un Critère Adapté",
          "subtitle": "Kriter Seçimi (ln n / n^{3/2} ve n^{1+1/ln n} Tuzağı)",
          "tag": "TD 3",
          "concepts": [
            "series_riemann_bertrand"
          ],
          "enonce": "<strong>TD 3 • Exercice 6 :</strong><br>\nÉtudier la nature des séries suivantes en choisissant dans chaque cas un critère adapté. Justifier le choix du critère :\n$$ (1) \\quad \\sum_{n \\ge 2} \\frac{\\ln n}{n^{3/2}} \\qquad (2) \\quad \\sum_{n \\ge 2} \\frac{1}{n^{1+1/\\ln n}} $$\n<em>Indication pour (1) :</em> on pourra utiliser le fait que pour $n$ suffisamment grand, $\\ln n \\le n^{1/4}$.",
          "hint": "Birinci seri için $\\ln n \\le n^{1/4}$ üst sınırını kullan: $\\frac{\\ln n}{n^{3/2}} \\le \\frac{n^{1/4}}{n^{3/2}} = \\frac{1}{n^{5/4}}$ (Riemann $\\alpha=5/4>1$, yakınsak). İkinci seride $n^{1/\\ln n} = e^{\\ln(n)/\\ln(n)} = e$ olduğunu fark et!",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Analyse de la Série (1) par Majoration",
              "content": "<p>Soit $u_n = \\frac{\\ln n}{n^{3/2}}$ pour $n \\ge 2$.\nC'est une série à termes strictement positifs.\nPar croissances comparées, $\\lim_{n \\to +\\infty} \\frac{\\ln n}{n^{1/4}} = 0$. Il existe donc un rang $N_0$ tel que pour tout $n \\ge N_0$ :\n$$ \\ln n \\le n^{1/4} $$\nMajorer le terme général pour $n \\ge N_0$ :\n$$ 0 < u_n = \\frac{\\ln n}{n^{3/2}} \\le \\frac{n^{1/4}}{n^{3/2}} = \\frac{1}{n^{3/2 - 1/4}} = \\frac{1}{n^{5/4}} $$\nOr la série $\\sum_{n \\ge 2} \\frac{1}{n^{5/4}}$ est une <strong>série de Riemann</strong> d'exposant :\n$$ \\alpha = \\frac{5}{4} = 1.25 > 1 $$\nElle est donc convergente.\nPar le <strong>critère de comparaison</strong> des séries à termes positifs, la série $\\sum_{n \\ge 2} \\frac{\\ln n}{n^{3/2}}$ <strong>converge</strong>."
            },
            {
              "title": "Étape 2 : Analyse de la Série (2) — La Simplification Cachée",
              "content": "<p>Soit $v_n = \\frac{1}{n^{1+1/\\ln n}}$ pour $n \\ge 2$.\nDécomposons le dénominateur à l'aide des propriétés des puissances :\n$$ n^{1 + \\frac{1}{\\ln n}} = n^1 \\cdot n^{\\frac{1}{\\ln n}} = n \\cdot n^{\\frac{1}{\\ln n}} $$\nTransformons le terme $n^{\\frac{1}{\\ln n}}$ sous forme exponentielle :\n$$ n^{\\frac{1}{\\ln n}} = \\exp\\left( \\frac{1}{\\ln n} \\times \\ln n \\right) = \\exp(1) = e $$\nCette quantité est <strong>exactement constante et égale au nombre d'Euler $e$ pour tout $n \\ge 2$</strong> !\nPar conséquent, le terme général se simplifie de manière spectaculaire :\n$$ v_n = \\frac{1}{n \\cdot e} = \\frac{1}{e} \\times \\frac{1}{n} $$\nLa série s'écrit donc :\n$$ \\sum_{n \\ge 2} v_n = \\frac{1}{e} \\sum_{n \\ge 2} \\frac{1}{n} $$\nComme la série harmonique $\\sum_{n \\ge 2} \\frac{1}{n}$ diverge vers $+\\infty$ et que $\\frac{1}{e} > 0$, la série $\\sum_{n \\ge 2} \\frac{1}{n^{1+1/\\ln n}}$ <strong>diverge</strong>. ■"
            }
          ]
        },
        {
          "id": "s3_ex7",
          "name": "TD 3 • Ex 7 : Vitesses de Croissance",
          "subtitle": "Büyüme Hızları ve d'Alembert (nᵖ / aⁿ ve aⁿ / n!)",
          "tag": "TD 3",
          "concepts": [
            "theoreme_dalembert"
          ],
          "enonce": "<strong>TD 3 • Exercice 7 :</strong><br>\nSoient $a > 1$ et $p > 0$.<br>\n(1) À l'aide du critère de d'Alembert, étudier la convergence des séries :\n$$ \\sum_{n \\ge 1} \\frac{n^p}{a^n} \\qquad \\text{et} \\qquad \\sum_{n \\ge 1} \\frac{a^n}{n!} $$\n(2) En déduire que $\\lim_{n \\to +\\infty} \\frac{n^p}{a^n} = 0$ et $\\lim_{n \\to +\\infty} \\frac{a^n}{n!} = 0$. Interpréter ces résultats en termes de vitesses de croissance.",
          "hint": "Eğer bir seri yakınsaksa, genel terimi kesinlikle sıfıra gitmek zorundadır ($u_n \\to 0$). D'Alembert testi ile yakınsaklık kanıtlandıktan sonra genel terimin limiti bedavadan 0 çıkar.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Convergence de ∑ nᵖ / aⁿ par d'Alembert",
              "content": "<p>Soit $u_n = \\frac{n^p}{a^n}$ avec $a > 1$ et $p > 0$. C'est une série à termes strictement positifs.\nCalculons le rapport de d'Alembert :\n$$ \\frac{u_{n+1}}{u_n} = \\frac{(n+1)^p}{a^{n+1}} \\times \\frac{a^n}{n^p} = \\left(\\frac{n+1}{n}\\right)^p \\times \\frac{a^n}{a \\cdot a^n} = \\left(1 + \\frac{1}{n}\\right)^p \\times \\frac{1}{a} $$\nPassons à la limite quand $n \\to +\\infty$ :\n$$ \\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^p = 1^p = 1 \\implies \\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n} = \\frac{1}{a} $$\nPuisque $a > 1$, nous avons $L = \\frac{1}{a} < 1$.\nD'après le critère de d'Alembert, la série $\\sum_{n \\ge 1} \\frac{n^p}{a^n}$ <strong>converge</strong>."
            },
            {
              "title": "Étape 2 : Convergence de ∑ aⁿ / n! par d'Alembert",
              "content": "<p>Soit $v_n = \\frac{a^n}{n!}$.\nCalculons le rapport de d'Alembert :\n$$ \\frac{v_{n+1}}{v_n} = \\frac{a^{n+1}}{(n+1)!} \\times \\frac{n!}{a^n} = \\frac{a \\cdot a^n \\cdot n!}{(n+1) \\cdot n! \\cdot a^n} = \\frac{a}{n+1} $$\nPassons à la limite quand $n \\to +\\infty$ :\n$$ \\lim_{n \\to +\\infty} \\frac{v_{n+1}}{v_n} = \\lim_{n \\to +\\infty} \\frac{a}{n+1} = 0 $$\nPuisque $L = 0 < 1$, d'après le critère de d'Alembert, la série $\\sum_{n \\ge 1} \\frac{a^n}{n!}$ <strong>converge</strong>."
            },
            {
              "title": "Étape 3 : Déduction des Limites et Hiérarchie Asymptotique",
              "content": "<p><strong>Théorème (Condition nécessaire) :</strong> Si une série converge, alors son terme général tend nécessairement vers 0.\nPuisque les séries $\\sum \\frac{n^p}{a^n}$ et $\\sum \\frac{a^n}{n!}$ convergent, nous concluons immédiatement :\n$$ \\lim_{n \\to +\\infty} \\frac{n^p}{a^n} = 0 \\quad \\text{et} \\quad \\lim_{n \\to +\\infty} \\frac{a^n}{n!} = 0 $$\n<p><strong>Interprétation en termes de vitesses de croissance :</strong>\nCes deux limites établissent rigoureusement la hiérarchie fondamentale des croissances comparées à l'infini :\n<ul>\n  <li>L'exponentielle $a^n$ ($a > 1$) croît strictement plus vite que toute puissance polynomiale $n^p$ : $n^p = o(a^n)$.</li>\n  <li>La factorielle $n!$ croît strictement plus vite que toute suite exponentielle géométrique $a^n$ : $a^n = o(n!)$.</li>\n</ul>\nEn résumé : $\\ln n \\ll n^p \\ll a^n \\ll n! \\ll n^n$. ■"
            }
          ]
        },
        {
          "id": "s3_quiz1_q1",
          "name": "Quiz 1 (22 Octobre 2026) • Question 1",
          "subtitle": "Parametreli Köklü Seri Yakınsaklığı (Meral Hoca Sınav Sorusu)",
          "tag": "Quiz 1",
          "concepts": [
            "series_riemann_bertrand",
            "series_equivalence_asymptotique"
          ],
          "enonce": "<strong>Quiz 1 • Question 1 (Galatasaray Üniversitesi 22 Octobre 2026) :</strong><br>Soit $\\alpha \\in \\mathbb{R}$. Étudier, suivant les valeurs de $\\alpha$, la nature de la série numérique :$$\\sum_{n \\ge 1} \\left(\\sqrt{n^2 + n^\\alpha} - n\\right)$$Justifier votre réponse.",
          "hint": "Köklü ifadede farkı gidermek için eşlenik çarpımı ($a - b = \\frac{a^2-b^2}{a+b}$) uygulayın: $u_n = \\frac{n^{\\alpha-1}}{\\sqrt{1+n^{\\alpha-2}} + 1}$. Paydadaki $n^{\\alpha-2}$ teriminin davranışına göre $\\alpha < 2$, $\\alpha = 2$ ve $\\alpha > 2$ durumlarını ayrı ayrı inceleyin.",
          "solTitle": "Ayrıntılı Resmi Sınav Çözümü (Meral Hoca Copie d'Examen)",
          "steps": [
            {
              "title": "Étape 1 : Expression Conjuguée et Factorisation",
              "content": "<p>Posons pour tout $n \\ge 1$ :<br>$$u_n = \\sqrt{n^2 + n^\\alpha} - n$$<br>En multipliant et en divisant par la quantité conjuguée $\\sqrt{n^2 + n^\\alpha} + n$ :<br>$$u_n = \\frac{(n^2 + n^\\alpha) - n^2}{\\sqrt{n^2 + n^\\alpha} + n} = \\frac{n^\\alpha}{n\\left(\\sqrt{1 + n^{\\alpha-2}} + 1\\right)} = \\frac{n^{\\alpha-1}}{\\sqrt{1 + n^{\\alpha-2}} + 1}$$<br>La nature de la suite $(\\sqrt{1+n^{\\alpha-2}})$ dépend du signe de l'exposant $\\alpha - 2$. Distinguons trois cas fondamentaux.</p>"
            },
            {
              "title": "Étape 2 : Cas 1 (α < 2) • Équivalent et Séries de Riemann",
              "content": "<p>Si $\\alpha < 2$, alors $\\alpha - 2 < 0$, d'où $n^{\\alpha-2} \\to 0$ lorsque $n \\to +\\infty$.<br>Le dénominateur tend donc vers $\\sqrt{1+0} + 1 = 2$. On en déduit l'équivalent asymptotique :<br>$$u_n \\sim \\frac{n^{\\alpha-1}}{2} = \\frac{1}{2 n^{1-\\alpha}}$$<br>Puisque $u_n > 0$, le <strong>critère d'équivalence</strong> pour les séries à termes positifs assure que $\\sum u_n$ est de même nature que la série de Riemann :<br>$$\\sum_{n \\ge 1} \\frac{1}{n^{1-\\alpha}}$$<br>D'après le théorème de Riemann, cette série converge si et seulement si son exposant est strictement supérieur à $1$ :<br>$$1 - \\alpha > 1 \\iff \\alpha < 0$$<br>Ainsi, pour $\\alpha < 0$, la série <strong>converge</strong>. Pour $0 \\le \\alpha < 2$, la série <strong>diverge</strong>.</p>"
            },
            {
              "title": "Étape 3 : Cas 2 (α = 2) • Divergence Grossière",
              "content": "<p>Pour $\\alpha = 2$ :<br>$$u_n = \\sqrt{n^2 + n^2} - n = \\sqrt{2n^2} - n = n(\\sqrt{2} - 1)$$<br>Comme $\\sqrt{2} - 1 > 0$, on a $\\lim_{n \\to +\\infty} u_n = +\\infty \\neq 0$.<br>Le terme général ne tend pas vers zéro : la série <strong>diverge grossièrement</strong>.</p>"
            },
            {
              "title": "Étape 4 : Cas 3 (α > 2) • Divergence Grossière",
              "content": "<p>Pour $\\alpha > 2$, on a $\\alpha - 2 > 0$, donc $n^{\\alpha-2} \\to +\\infty$. Par conséquent :<br>$$\\sqrt{1 + n^{\\alpha-2}} \\sim \\sqrt{n^{\\alpha-2}} = n^{(\\alpha-2)/2} = n^{\\alpha/2 - 1}$$<br>Ainsi :<br>$$u_n \\sim \\frac{n^{\\alpha-1}}{n^{\\alpha/2 - 1}} = n^{\\alpha - 1 - (\\alpha/2 - 1)} = n^{\\alpha/2}$$<br>Puisque $\\alpha/2 > 1 > 0$, on a $\\lim_{n \\to +\\infty} u_n = +\\infty \\neq 0$.<br>Le terme général ne tend pas vers zéro : la série <strong>diverge grossièrement</strong>.</p>"
            },
            {
              "title": "Étape 5 : Synthèse & Méthodes Alternatives (Meral Hoca)",
              "content": "<p><strong>Conclusion Générale :</strong><br>La série $\\sum_{n \\ge 1} \\left(\\sqrt{n^2 + n^\\alpha} - n\\right)$ <strong>converge si et seulement si $\\alpha < 0$</strong>.<br><br><div class=\"theory-box tip\"><div class=\"theory-box-title\">Meral Hoca'nın Resmi Çözüm Notundaki 2 Alternatif Yöntem</div><div class=\"theory-box-body\">• <strong>Méthode 2 (Comparaison directe) :</strong> Pour $\\alpha < 0$, comme $\\sqrt{1+n^{\\alpha-2}}+1 \\ge 2$, on a directement $0 < u_n \\le \\frac{1}{2n^{1-\\alpha}}$, d'où la convergence par comparaison à Riemann.<br>• <strong>Méthode 3 (Monotonie par rapport à $\\alpha$) :</strong> Pour tout $n \\ge 1$, la fonction $f_n(\\alpha) = \\sqrt{n^2+n^\\alpha}-n$ vérifie $f_n'(\\alpha) = \\frac{n^\\alpha \\ln n}{2\\sqrt{n^2+n^\\alpha}} \\ge 0$, donc $f_n$ est croissante en $\\alpha$. Pour $\\alpha \\ge 0$, $f_n(\\alpha) \\ge f_n(0) = \\sqrt{n^2+1}-n \\sim \\frac{1}{2n}$ (diverge) ; pour $\\alpha < 0$, $f_n(\\alpha) \\le \\frac{1}{2} n^{\\alpha-1}$ (converge).</div></div></p>"
            }
          ]
        }
      ],
      "breadcrumb": "MAT201 Seriler",
      "concepts": [
        "series_riemann_bertrand",
        "theoreme_dalembert",
        "critere_cauchy_racine",
        "equivalence_series_positives"
      ],
      "theoryPages": [
        {
          "title": "1. Karşılaştırma & Asimptotik Eşdeğerlik (Équivalents)",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 3 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">Pozitif Terimli Serilerde Karşılaştırma ve Asimptotik Eşdeğerlik</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Terimleri negatif olmayan serilerde ($u_n \\ge 0$), kısmi toplamlar dizisi $S_N$ daima artandır. Bu nedenle pozitif terimli bir seri ya sonlu bir sayıya yakınsar ya da $+\\infty$'a ıraksar.\n</p>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Eşitsizlik ile Karşılaştırma Teoremi (Critère de Comparaison)</div>\n  <div class=\"theory-box-body\">\n    <p>Tüm $n$ için $0 \\le u_n \\le v_n$ olsun:</p>\n    <ul>\n      <li>$\\sum v_n$ yakınsıyorsa $\\implies \\sum u_n$ de yakınsar (büyük olan yakınsarsa küçük olan da yakınsar).</li>\n      <li>$\\sum u_n$ ıraksıyorsa $\\implies \\sum v_n$ de ıraksar (küçük olan sonsuza giderse büyük olan da gider).</li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Asimptotik Eşdeğerlik Testi (Comparaison par Équivalents $\\sim$)</div>\n  <div class=\"theory-box-body\">\n    <p>$u_n > 0$ ve $v_n > 0$ olsun. Eğer $\\lim_{n\\to\\infty} \\frac{u_n}{v_n} = 1$ ise $u_n \\sim v_n$ yazılır.</p>\n    $$ u_n \\sim v_n \\implies \\sum u_n \\text{ ve } \\sum v_n \\text{ AYNI KARAKTERDEDİR.} $$\n    <p><strong>Vizede En Sık Kullanılan Eşdeğerlikler ($x_n \\to 0$ iken):</strong></p>\n    $$ \\sin(x_n) \\sim x_n, \\quad \\ln(1 + x_n) \\sim x_n, \\quad e^{x_n} - 1 \\sim x_n, \\quad 1 - \\cos(x_n) \\sim \\frac{x_n^2}{2} $$\n    <p><em>Örnek:</em> $\\sin(1/n) \\sim 1/n$. Harmonik seri $\\sum 1/n$ ıraksak olduğundan $\\sum \\sin(1/n)$ de ıraksar!</p>\n  </div>\n</div>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Temel Referans: Riemann Serileri ($\\sum \\frac{1}{n^\\alpha}$)</div>\n  <div class=\"theory-box-body\">\n    $$ \\sum_{n=1}^{+\\infty} \\frac{1}{n^\\alpha} \\text{ converge} \\iff \\alpha > 1 $$\n    <p>$\\alpha \\le 1$ için seri $+\\infty$'a ıraksar ($\\alpha = 1$ klasik harmonik seridir).</p>\n  </div>\n</div>\n"
        },
        {
          "title": "2. D'Alembert & Cauchy Kök Testleri",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">ORAN VE KÖK KRİTERLERİ</span>\n  <h2 class=\"theory-title\">D'Alembert &amp; Cauchy Kök Testleri</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">D'Alembert Oran Testi (Règle de d'Alembert)</div>\n  <div class=\"theory-box-body\">\n    <p>$u_n > 0$ olmak üzere limit hesaplanır: $\\ell = \\lim_{n\\to+\\infty} \\frac{u_{n+1}}{u_n}$.</p>\n    <ul>\n      <li>$\\ell < 1 \\implies \\sum u_n$ <strong>kesinlikle yakınsaktır</strong>.</li>\n      <li>$\\ell > 1 \\implies \\sum u_n$ <strong>kesinlikle ıraksaktır</strong> (genel terim $u_n \\to +\\infty$).</li>\n      <li>$\\ell = 1 \\implies$ <strong>TEST ŞÜPHELİDİR (İflas eder!)</strong>. Karşılaştırma veya Riemann aranmalıdır.</li>\n    </ul>\n    <p><strong>Sınav Kuralı:</strong> İfadede <em>faktöriyel ($n!$)</em> veya <em>üstel terim ($a^n$)</em> görüyorsanız doğrudan D'Alembert uygulanır.</p>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Cauchy Kök Testi (Règle de la Racine de Cauchy)</div>\n  <div class=\"theory-box-body\">\n    <p>$u_n \\ge 0$ olmak üzere: $\\ell = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\lim_{n\\to+\\infty} (u_n)^{1/n}$.</p>\n    <ul>\n      <li>$\\ell < 1 \\implies$ Yakınsak.</li>\n      <li>$\\ell > 1 \\implies$ Iraksak.</li>\n      <li>$\\ell = 1 \\implies$ Kararsız.</li>\n    </ul>\n    <p><strong>Sınav Kuralı:</strong> İfadenin tamamı $(\\dots)^n$ biçiminde $n$. kuvvete sahipse Cauchy Kök Testi uygulanır.</p>\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 3 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">Pozitif Terimli Serilerde Karşılaştırma ve Asimptotik Eşdeğerlik</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Terimleri negatif olmayan serilerde ($u_n \\ge 0$), kısmi toplamlar dizisi $S_N$ daima artandır. Bu nedenle pozitif terimli bir seri ya sonlu bir sayıya yakınsar ya da $+\\infty$'a ıraksar.\n</p>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Eşitsizlik ile Karşılaştırma Teoremi (Critère de Comparaison)</div>\n  <div class=\"theory-box-body\">\n    <p>Tüm $n$ için $0 \\le u_n \\le v_n$ olsun:</p>\n    <ul>\n      <li>$\\sum v_n$ yakınsıyorsa $\\implies \\sum u_n$ de yakınsar (büyük olan yakınsarsa küçük olan da yakınsar).</li>\n      <li>$\\sum u_n$ ıraksıyorsa $\\implies \\sum v_n$ de ıraksar (küçük olan sonsuza giderse büyük olan da gider).</li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Asimptotik Eşdeğerlik Testi (Comparaison par Équivalents $\\sim$)</div>\n  <div class=\"theory-box-body\">\n    <p>$u_n > 0$ ve $v_n > 0$ olsun. Eğer $\\lim_{n\\to\\infty} \\frac{u_n}{v_n} = 1$ ise $u_n \\sim v_n$ yazılır.</p>\n    $$ u_n \\sim v_n \\implies \\sum u_n \\text{ ve } \\sum v_n \\text{ AYNI KARAKTERDEDİR.} $$\n    <p><strong>Vizede En Sık Kullanılan Eşdeğerlikler ($x_n \\to 0$ iken):</strong></p>\n    $$ \\sin(x_n) \\sim x_n, \\quad \\ln(1 + x_n) \\sim x_n, \\quad e^{x_n} - 1 \\sim x_n, \\quad 1 - \\cos(x_n) \\sim \\frac{x_n^2}{2} $$\n    <p><em>Örnek:</em> $\\sin(1/n) \\sim 1/n$. Harmonik seri $\\sum 1/n$ ıraksak olduğundan $\\sum \\sin(1/n)$ de ıraksar!</p>\n  </div>\n</div>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Temel Referans: Riemann Serileri ($\\sum \\frac{1}{n^\\alpha}$)</div>\n  <div class=\"theory-box-body\">\n    $$ \\sum_{n=1}^{+\\infty} \\frac{1}{n^\\alpha} \\text{ converge} \\iff \\alpha > 1 $$\n    <p>$\\alpha \\le 1$ için seri $+\\infty$'a ıraksar ($\\alpha = 1$ klasik harmonik seridir).</p>\n  </div>\n</div>\n\n<hr style='margin: 36px 0; border: none; border-top: 1px dashed var(--border-subtle);'>\n\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">ORAN VE KÖK KRİTERLERİ</span>\n  <h2 class=\"theory-title\">D'Alembert &amp; Cauchy Kök Testleri</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">D'Alembert Oran Testi (Règle de d'Alembert)</div>\n  <div class=\"theory-box-body\">\n    <p>$u_n > 0$ olmak üzere limit hesaplanır: $\\ell = \\lim_{n\\to+\\infty} \\frac{u_{n+1}}{u_n}$.</p>\n    <ul>\n      <li>$\\ell < 1 \\implies \\sum u_n$ <strong>kesinlikle yakınsaktır</strong>.</li>\n      <li>$\\ell > 1 \\implies \\sum u_n$ <strong>kesinlikle ıraksaktır</strong> (genel terim $u_n \\to +\\infty$).</li>\n      <li>$\\ell = 1 \\implies$ <strong>TEST ŞÜPHELİDİR (İflas eder!)</strong>. Karşılaştırma veya Riemann aranmalıdır.</li>\n    </ul>\n    <p><strong>Sınav Kuralı:</strong> İfadede <em>faktöriyel ($n!$)</em> veya <em>üstel terim ($a^n$)</em> görüyorsanız doğrudan D'Alembert uygulanır.</p>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Cauchy Kök Testi (Règle de la Racine de Cauchy)</div>\n  <div class=\"theory-box-body\">\n    <p>$u_n \\ge 0$ olmak üzere: $\\ell = \\lim_{n\\to+\\infty} \\sqrt[n]{u_n} = \\lim_{n\\to+\\infty} (u_n)^{1/n}$.</p>\n    <ul>\n      <li>$\\ell < 1 \\implies$ Yakınsak.</li>\n      <li>$\\ell > 1 \\implies$ Iraksak.</li>\n      <li>$\\ell = 1 \\implies$ Kararsız.</li>\n    </ul>\n    <p><strong>Sınav Kuralı:</strong> İfadenin tamamı $(\\dots)^n$ biçiminde $n$. kuvvete sahipse Cauchy Kök Testi uygulanır.</p>\n  </div>\n</div>\n"
    },
    "seriler_mod4": {
      "id": "seriler_mod4",
      "title": "Modül 4: TD 4 - Séries Alternées & Critère de Cauchy (Alterne Seriler)",
      "shortTitle": "TD-4: Alterne Seriler & Cauchy",
      "badge": "TD 4",
      "description": "Galatasaray Üniversitesi MAT201 TD 4 çalışma föyündeki 5 sorunun eksiksiz çözümü: Mutlak yakınsaklık, Leibniz alterne seri kriteri, trigonometrik alterne seriler, Cauchy kök testi ve pozitif/negatif parça ayrışımı.",
      "exercises": [
        {
          "id": "s4_ex1",
          "name": "TD 4 • Ex 1 : Convergence Absolue",
          "subtitle": "Alterne Dizi Tanımı ve Mutlak Yakınsaklık (sin n / n² Tuzağı)",
          "tag": "TD 4",
          "concepts": [
            "series_telescopiques_absolue",
            "series_riemann_bertrand"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Hatırlatma (Rappel) : Mutlak Yakınsaklık (Convergence Absolue)</div><div class=\"theory-box-body\">\nUne série réelle $\\sum u_n$ est dite <strong>absolument convergente</strong> si la série des valeurs absolues $\\sum |u_n|$ converge.\n<strong>Théorème fondamental :</strong> Toute série absolument convergente est convergente dans $\\mathbb{R}$.\n$$ \\sum |u_n| \\text{ converge } \\implies \\sum u_n \\text{ converge} $$\n</div></div>\n<strong>TD 4 • Exercice 1 :</strong><br>\nOn considère les trois séries suivantes :\n$$ S_1 = \\sum_{n \\ge 1} \\frac{\\sin n}{n^2}, \\qquad S_2 = \\sum_{n \\ge 1} \\frac{(-1)^n (2 + \\cos n)}{n^2}, \\qquad S_3 = \\sum_{n \\ge 1} \\frac{(-1)^n}{n^2} $$\n(1) Lesquelles de ces séries sont alternées ?<br>\n(2) Étudier la convergence absolue de chacune de ces séries.<br>\n(3) En déduire leur convergence.",
          "hint": "Alterne seri her adımda kesinlikle işaret değiştirmelidir ($(-1)^n a_n, a_n > 0$). $\\sin n$ alternatif işaretli DEĞİLDİR (çünkü $\\sin 1 > 0, \\sin 2 > 0, \\sin 3 > 0$). Mutlak yakınsaklık için $|\\sin n| \\le 1$ ve $|2+\\cos n| \\le 3$ eşitsizliklerini kullan.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (1) — Identification Rigoureuse des Séries Alternées",
              "content": "<p>Par définition, une série réelle $\\sum u_n$ est <strong>alternée</strong> si ses termes sont alternativement strictement positifs et strictement négatifs, c'est-à-dire si elle peut s'écrire sous la forme $\\sum (-1)^n a_n$ ou $\\sum (-1)^{n+1} a_n$ avec $a_n > 0$ pour tout $n$.\nExaminons chacune des trois séries :\n<ul>\n  <li><strong>Série $S_3 = \\sum \\frac{(-1)^n}{n^2}$ :</strong>\n  Le terme s'écrit $(-1)^n a_n$ avec $a_n = \\frac{1}{n^2} > 0$. Elle est <strong>clairement alternée</strong> (+, -, +, -, ...).</li>\n  <li><strong>Série $S_2 = \\sum \\frac{(-1)^n (2 + \\cos n)}{n^2}$ :</strong>\n  Pour tout $n$, on a $-1 \\le \\cos n \\le 1$, donc $2 + \\cos n \\ge 2 - 1 = 1 > 0$.\n  Par suite, $a_n = \\frac{2 + \\cos n}{n^2}$ est <em>strictement positif pour tout $n \\ge 1$</em>.\n  Le signe de chaque terme est donc uniquement et strictement déterminé par $(-1)^n$.\n  La série $S_2$ est <strong>alternée</strong>.</li>\n  <li><strong>Série $S_1 = \\sum \\frac{\\sin n}{n^2}$ :</strong>\n  Calculons le signe de $\\sin n$ pour les premiers entiers en radians :\n  $\\sin(1) \\approx +0.841 > 0$, $\\sin(2) \\approx +0.909 > 0$, $\\sin(3) \\approx +0.141 > 0$, $\\sin(4) \\approx -0.757 < 0$.\n  Les trois premiers termes sont tous strictement positifs ! La suite des signes est $(+, +, +, -, -, -, +, \\dots)$.\n  La série $S_1$ <strong>N'EST PAS une série alternée</strong>.</li>\n</ul>"
            },
            {
              "title": "Étape 2 : Partie (2) — Étude de la Convergence Absolue",
              "content": "<p>Étudions la série des valeurs absolues $\\sum |u_n|$ pour chacune des trois séries :\n<ul>\n  <li><strong>Pour $S_1$ :</strong>\n  $|u_n| = \\left|\\frac{\\sin n}{n^2}\\right| = \\frac{|\\sin n|}{n^2} \\le \\frac{1}{n^2}$.\n  La série $\\sum \\frac{1}{n^2}$ est une série de Riemann convergente ($\\alpha = 2 > 1$).\n  Par comparaison de séries à termes positifs, $\\sum |u_n|$ converge.\n  $S_1$ est donc <strong>absolument convergente</strong>.</li>\n  <li><strong>Pour $S_2$ :</strong>\n  $|u_n| = \\left|\\frac{(-1)^n (2 + \\cos n)}{n^2}\\right| = \\frac{|2 + \\cos n|}{n^2} \\le \\frac{2 + |\\cos n|}{n^2} \\le \\frac{3}{n^2}$.\n  Comme $\\sum \\frac{3}{n^2} = 3 \\sum \\frac{1}{n^2}$ converge, par comparaison, $\\sum |u_n|$ converge.\n  $S_2$ est donc <strong>absolument convergente</strong>.</li>\n  <li><strong>Pour $S_3$ :</strong>\n  $|u_n| = \\left|\\frac{(-1)^n}{n^2}\\right| = \\frac{1}{n^2}$.\n  C'est exactement la série de Riemann avec $\\alpha = 2 > 1$, donc convergente.\n  $S_3$ est donc <strong>absolument convergente</strong>.</li>\n</ul>"
            },
            {
              "title": "Étape 3 : Partie (3) — Déduction de la Convergence",
              "content": "<p><strong>Théorème :</strong> Toute série absolument convergente est convergente dans $\\mathbb{R}$.\nPuisque les trois séries $S_1$, $S_2$ et $S_3$ sont absolument convergentes, nous concluons immédiatement :\n$$ \\text{Les trois séries } S_1, \\; S_2 \\; \\text{ et } S_3 \\text{ sont toutes les trois } \\mathbf{convergentes} \\text{ dans } \\mathbb{R}. \\quad \\blacksquare $$"
            }
          ]
        },
        {
          "id": "s4_ex2",
          "name": "TD 4 • Ex 2 : Critère de Leibniz",
          "subtitle": "Alterne Seri Testi ve Şartlı Yakınsaklık (Semi-Convergence)",
          "tag": "TD 4",
          "concepts": [
            "critere_leibniz_series",
            "series_riemann_bertrand"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Hatırlatma (Rappel) : Leibniz Kriteri (Théorème Spécial des Séries Alternées)</div><div class=\"theory-box-body\">\nSoit la série alternée $\\sum (-1)^{n+1} a_n$ (ou $\\sum (-1)^n a_n$) avec $a_n > 0$. Si :\n<ol>\n  <li>La suite $(a_n)$ est <strong>décroissante</strong> ($a_{n+1} \\le a_n$ pour tout $n$),</li>\n  <li>$\\lim_{n \\to +\\infty} a_n = 0$,</li>\n</ol>\nalors la série $\\sum (-1)^{n+1} a_n$ <strong>converge</strong>.\n</div></div>\n<strong>TD 4 • Exercice 2 :</strong><br>\nÉtudier la nature des deux séries suivantes. Pour chacune :\n(1) Vérifier les hypothèses du critère de Leibniz.<br>\n(2) En déduire la convergence, et déterminer si la convergence est absolue ou conditionnelle :\n$$ (a) \\quad \\sum_{n \\ge 1} \\frac{(-1)^{n+1}}{\\sqrt{n}} \\qquad (b) \\quad \\sum_{n \\ge 1} \\frac{(-1)^{n+1} n}{n^2 + 1} $$",
          "hint": "Azalanlığı göstermek için (a)'da doğrudan payda artışına bak ($n+1 > n \\implies \\sqrt{n+1} > \\sqrt{n}$). (b)'de ise $f(x) = \\frac{x}{x^2+1}$ fonksiyonunun türevini al: $f'(x) = \\frac{1-x^2}{(x^2+1)^2} \\le 0$ ($x \\ge 1$).",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Analyse Complète de la Série (a)",
              "content": "<p>Soit $u_n = \\frac{(-1)^{n+1}}{\\sqrt{n}} = (-1)^{n+1} a_n$ avec $a_n = \\frac{1}{\\sqrt{n}}$.\nVérifions les hypothèses de Leibniz :\n<ul>\n  <li><strong>Positivité :</strong> Pour tout $n \\ge 1$, $a_n = \\frac{1}{\\sqrt{n}} > 0$.</li>\n  <li><strong>Décroissance :</strong> Pour tout $n \\ge 1$, $n+1 > n \\implies \\sqrt{n+1} > \\sqrt{n} \\implies \\frac{1}{\\sqrt{n+1}} < \\frac{1}{\\sqrt{n}} \\implies a_{n+1} < a_n$. La suite $(a_n)$ est strictement décroissante.</li>\n  <li><strong>Limite nulle :</strong> $\\lim_{n \\to +\\infty} a_n = \\lim_{n \\to +\\infty} \\frac{1}{\\sqrt{n}} = 0$.</li>\n</ul>\nToutes les hypothèses du critère de Leibniz sont satisfaites : <strong>la série converge</strong>.\n<p><strong>Étude de la convergence absolue :</strong>\n$|u_n| = \\frac{1}{\\sqrt{n}} = \\frac{1}{n^{1/2}}$.\nC'est une série de Riemann avec $\\alpha = \\frac{1}{2} \\le 1$, donc <strong>divergente</strong>.\nLa série ne converge pas absolument. Elle est <strong>semi-convergente (conditionnellement convergente)</strong>."
            },
            {
              "title": "Étape 2 : Analyse Complète de la Série (b)",
              "content": "<p>Soit $v_n = \\frac{(-1)^{n+1} n}{n^2 + 1} = (-1)^{n+1} b_n$ avec $b_n = \\frac{n}{n^2 + 1}$.\nVérifions les hypothèses de Leibniz :\n<ul>\n  <li><strong>Positivité :</strong> Pour tout $n \\ge 1$, $b_n = \\frac{n}{n^2 + 1} > 0$.</li>\n  <li><strong>Décroissance par étude de fonction :</strong>\n  Considérons la fonction associée $f(x) = \\frac{x}{x^2 + 1}$ sur $[1, +\\infty[$.\n  $f$ est dérivable et :\n  $$ f'(x) = \\frac{1 \\cdot (x^2 + 1) - x \\cdot (2x)}{(x^2 + 1)^2} = \\frac{x^2 + 1 - 2x^2}{(x^2 + 1)^2} = \\frac{1 - x^2}{(x^2 + 1)^2} $$\n  Pour tout $x \\ge 1$, $x^2 \\ge 1 \\implies 1 - x^2 \\le 0 \\implies f'(x) \\le 0$.\n  La fonction $f$ est décroissante sur $[1, +\\infty[$, ce qui implique que la suite $(b_n) = (f(n))$ est <strong>strictement décroissante à partir du rang 1</strong>.</li>\n  <li><strong>Limite nulle :</strong> $\\lim_{n \\to +\\infty} b_n = \\lim_{n \\to +\\infty} \\frac{n}{n^2 + 1} = \\lim_{n \\to +\\infty} \\frac{1}{n} = 0$.</li>\n</ul>\nD'après le critère de Leibniz, <strong>la série converge</strong>.\n<p><strong>Étude de la convergence absolue :</strong>\n$|v_n| = \\frac{n}{n^2 + 1} \\sim \\frac{n}{n^2} = \\frac{1}{n}$.\nLa série harmonique $\\sum \\frac{1}{n}$ diverge. Par le critère d'équivalence des séries à termes positifs, $\\sum |v_n|$ diverge.\nLa série converge conditionnellement : elle est <strong>semi-convergente</strong>. ■"
            }
          ]
        },
        {
          "id": "s4_ex3",
          "name": "TD 4 • Ex 3 : Reconnaître une Série Alternée",
          "subtitle": "Trigonometrik Alterne Seri İndirgemesi (∑ sin(nπ/2) / (n+1))",
          "tag": "TD 4",
          "concepts": [
            "critere_leibniz_series"
          ],
          "enonce": "<strong>TD 4 • Exercice 3 :</strong><br>\nOn considère la série numérique :\n$$ \\sum_{n \\ge 0} \\frac{\\sin(n\\pi/2)}{n+1} $$\n(1) Calculer $\\sin(n\\pi/2)$ pour $n = 0, 1, 2, 3, 4, 5, 6, 7$.<br>\n(2) Montrer que les termes d'indice pair sont tous nuls.<br>\n(3) Montrer que pour $n = 2k + 1$, on a $\\sin((2k+1)\\pi/2) = (-1)^k$.<br>\n(4) En déduire que la série peut s'écrire sous la forme :\n$$ \\sum_{k \\ge 0} \\frac{(-1)^k}{2k + 2} $$\n(5) Montrer que cette série converge.<br>\n(6) La convergence est-elle absolue ? Justifier.",
          "hint": "Çift indislerde $\\sin(k\\pi) = 0$ olduğu için terimler düşer. Tek indislerde $\\sin(k\\pi + \\pi/2) = (-1)^k$ kalır. Yeni seriye Leibniz testi uygulanır.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Parties (1), (2) et (3) — Analyse Périodique de sin(nπ/2)",
              "content": "<p><strong>(1) Calcul des valeurs pour $n = 0, \\dots, 7$ :</strong>\n$$ n=0 : \\sin(0) = 0 $$\n$$ n=1 : \\sin(\\pi/2) = 1 $$\n$$ n=2 : \\sin(\\pi) = 0 $$\n$$ n=3 : \\sin(3\\pi/2) = -1 $$\n$$ n=4 : \\sin(2\\pi) = 0 $$\n$$ n=5 : \\sin(5\\pi/2) = 1 $$\n$$ n=6 : \\sin(3\\pi) = 0 $$\n$$ n=7 : \\sin(7\\pi/2) = -1 $$\nLa suite $(\\sin(n\\pi/2))$ est périodique de période 4, avec le motif $(0, 1, 0, -1, 0, 1, 0, -1, \\dots)$.\n<p><strong>(2) Annulation des termes pairs :</strong>\nSoit $n$ un entier pair, c'est-à-dire $n = 2m$ avec $m \\in \\mathbb{N}$.\n$$ \\sin\\left(\\frac{2m\\pi}{2}\\right) = \\sin(m\\pi) = 0 $$\nTous les termes d'indice pair sont rigoureusement nuls.\n<p><strong>(3) Formule pour les termes impairs :</strong>\nSoit $n$ un entier impair, c'est-à-dire $n = 2k + 1$ avec $k \\in \\mathbb{N}$.\n$$ \\sin\\left(\\frac{(2k+1)\\pi}{2}\\right) = \\sin\\left(k\\pi + \\frac{\\pi}{2}\\right) = \\sin(k\\pi)\\cos\\left(\\frac{\\pi}{2}\\right) + \\cos(k\\pi)\\sin\\left(\\frac{\\pi}{2}\\right) $$\nComme $\\sin(k\\pi) = 0$, $\\sin(\\pi/2) = 1$ et $\\cos(k\\pi) = (-1)^k$ :\n$$ \\sin\\left(\\frac{(2k+1)\\pi}{2}\\right) = (-1)^k \\times 1 = (-1)^k $$"
            },
            {
              "title": "Étape 2 : Partie (4) — Réécriture de la Série",
              "content": "<p>Puisque tous les termes pairs sont nuls, la série se réduit à la somme de ses termes d'indice impair $n = 2k + 1$ pour $k \\ge 0$.\nPour $n = 2k + 1$, le dénominateur devient :\n$$ n + 1 = (2k + 1) + 1 = 2k + 2 $$\nEn substituant le numérateur $(-1)^k$ et le dénominateur $2k+2$ :\n$$ \\sum_{n=0}^{+\\infty} \\frac{\\sin(n\\pi/2)}{n+1} = \\sum_{k=0}^{+\\infty} \\frac{(-1)^k}{2k+2} \\quad \\blacksquare $$"
            },
            {
              "title": "Étape 3 : Parties (5) et (6) — Convergence et Convergence Absolue",
              "content": "<p><strong>(5) Convergence par Leibniz :</strong>\nLa série s'écrit $\\sum_{k=0}^{+\\infty} (-1)^k c_k$ avec $c_k = \\frac{1}{2k+2}$.\n- $c_k > 0$ pour tout $k \\ge 0$.\n- La suite $(c_k)$ est strictement décroissante car $2(k+1)+2 = 2k+4 > 2k+2 \\implies c_{k+1} < c_k$.\n- $\\lim_{k \\to +\\infty} c_k = \\lim_{k \\to +\\infty} \\frac{1}{2k+2} = 0$.\nD'après le critère de Leibniz, <strong>la série converge</strong>.\n<p><strong>(6) Étude de la convergence absolue :</strong>\nConsidérons la série des valeurs absolues :\n$$ \\sum_{k=0}^{+\\infty} |u_k| = \\sum_{k=0}^{+\\infty} \\frac{1}{2k+2} = \\frac{1}{2} \\sum_{k=0}^{+\\infty} \\frac{1}{k+1} = \\frac{1}{2} \\sum_{j=1}^{+\\infty} \\frac{1}{j} $$\nC'est exactement la moitié de la série harmonique, qui diverge vers $+\\infty$.\nLa convergence <strong>N'EST PAS absolue</strong> : la série est semi-convergente. ■"
            }
          ]
        },
        {
          "id": "s4_ex4",
          "name": "TD 4 • Ex 4 : Critère de Cauchy (Règle de la Racine n-ième)",
          "subtitle": "Kök Testi ve n. Kuvvet İfadeleri (lim (1-2/n)ⁿ = e⁻²)",
          "tag": "TD 4",
          "concepts": [
            "critere_cauchy_racine"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Hatırlatma (Rappel) : Cauchy Kök Testi (Règle de la Racine n-ième)</div><div class=\"theory-box-body\">\nSoit $\\sum u_n$ une série réelle. On calcule la limite de la racine $n$-ième :\n$$ L = \\lim_{n \\to +\\infty} \\sqrt[n]{|u_n|} = \\lim_{n \\to +\\infty} |u_n|^{1/n} $$\n<ul>\n  <li>$L < 1 \\implies$ la série converge absolument (et donc converge).</li>\n  <li>$L > 1 \\implies$ la série diverge grossièrement ($|u_n| \\to +\\infty$).</li>\n  <li>$L = 1 \\implies$ cas douteux (le test ne permet pas de conclure).</li>\n</ul>\nFormule utile : $\\lim_{n \\to +\\infty} \\left(1 + \\frac{x}{n}\\right)^n = e^x$.\n</div></div>\n<strong>TD 4 • Exercice 4 :</strong><br>\nÉtudier la nature des trois séries suivantes. Pour chacune : (1) calculer $\\sqrt[n]{|u_n|}$, (2) déterminer sa limite et conclure :\n$$ (a) \\quad \\sum_{n \\ge 1} \\left( \\frac{2n+1}{3n+2} \\right)^n \\qquad (b) \\quad \\sum_{n \\ge 3} \\left( 1 - \\frac{2}{n} \\right)^{n^2} \\qquad (c) \\quad \\sum_{n \\ge 1} \\left( \\frac{n^2-2}{3n^2} \\right)^n $$",
          "hint": "(b) şıkkında $\\sqrt[n]{(1-2/n)^{n^2}} = (1-2/n)^{n^2/n} = (1-2/n)^n$. Bu limit $e^{-2} = 1/e^2 < 1$ verir.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Analyse de la Série (a)",
              "content": "<p>Soit $u_n = \\left(\\frac{2n+1}{3n+2}\\right)^n$. C'est un terme strictement positif pour $n \\ge 1$.\n(1) Calcul de la racine $n$-ième :\n$$ \\sqrt[n]{|u_n|} = \\left( \\left(\\frac{2n+1}{3n+2}\\right)^n \\right)^{1/n} = \\frac{2n+1}{3n+2} $$\n(2) Limite et conclusion :\nFactorisons par le terme dominant $n$ au numérateur et au dénominateur :\n$$ \\lim_{n \\to +\\infty} \\sqrt[n]{|u_n|} = \\lim_{n \\to +\\infty} \\frac{2 + \\frac{1}{n}}{3 + \\frac{2}{n}} = \\frac{2}{3} $$\nPuisque la limite vérifie $L = \\frac{2}{3} < 1$, d'après le critère de Cauchy, la série $\\sum_{n \\ge 1} \\left(\\frac{2n+1}{3n+2}\\right)^n$ <strong>converge absolument</strong>."
            },
            {
              "title": "Étape 2 : Analyse de la Série (b)",
              "content": "<p>Soit $v_n = \\left(1 - \\frac{2}{n}\\right)^{n^2}$ pour $n \\ge 3$.\nComme $n \\ge 3$, $1 - \\frac{2}{n} \\ge 1 - \\frac{2}{3} = \\frac{1}{3} > 0$, le terme est positif.\n(1) Calcul de la racine $n$-ième :\n$$ \\sqrt[n]{|v_n|} = \\left( \\left(1 - \\frac{2}{n}\\right)^{n^2} \\right)^{1/n} = \\left(1 - \\frac{2}{n}\\right)^{\\frac{n^2}{n}} = \\left(1 - \\frac{2}{n}\\right)^n $$\n(2) Limite et conclusion :\nEn utilisant la limite classique fondamentale $\\lim_{n \\to +\\infty} \\left(1 + \\frac{x}{n}\\right)^n = e^x$ avec $x = -2$ :\n$$ \\lim_{n \\to +\\infty} \\sqrt[n]{|v_n|} = \\lim_{n \\to +\\infty} \\left(1 - \\frac{2}{n}\\right)^n = e^{-2} = \\frac{1}{e^2} $$\nPuisque $e \\approx 2.718$, $e^2 \\approx 7.389$, d'où :\n$$ L = \\frac{1}{e^2} \\approx 0.135 < 1 $$\nComme $L < 1$, d'après le critère de Cauchy, la série $\\sum_{n \\ge 3} \\left(1 - \\frac{2}{n}\\right)^{n^2}$ <strong>converge absolument</strong>."
            },
            {
              "title": "Étape 3 : Analyse de la Série (c)",
              "content": "<p>Soit $w_n = \\left(\\frac{n^2-2}{3n^2}\\right)^n$ pour $n \\ge 1$.\n(1) Calcul de la racine $n$-ième :\n$$ \\sqrt[n]{|w_n|} = \\frac{n^2 - 2}{3n^2} = \\frac{1}{3} - \\frac{2}{3n^2} $$\n(2) Limite et conclusion :\n$$ \\lim_{n \\to +\\infty} \\sqrt[n]{|w_n|} = \\lim_{n \\to +\\infty} \\left(\\frac{1}{3} - \\frac{2}{3n^2}\\right) = \\frac{1}{3} $$\nPuisque $L = \\frac{1}{3} < 1$, d'après le critère de Cauchy, la série $\\sum_{n \\ge 1} \\left(\\frac{n^2-2}{3n^2}\\right)^n$ <strong>converge absolument</strong>. ■"
            }
          ]
        },
        {
          "id": "s4_ex5",
          "name": "TD 4 • Ex 5 : Propriétés de la Convergence Absolue",
          "subtitle": "Pozitif ve Negatif Parçalar (u_n = u_n⁺ - u_n⁻ ve Lineerlik)",
          "tag": "TD 4",
          "concepts": [
            "series_telescopiques_absolue"
          ],
          "enonce": "<strong>TD 4 • Exercice 5 :</strong><br>\nSoit $\\sum_{n \\ge 0} u_n$ une série réelle absolument convergente. On définit la partie positive et la partie négative par :\n$$ u_n^+ = \\max(u_n, 0) \\qquad \\text{et} \\qquad u_n^- = \\max(-u_n, 0) $$\n(1) Montrer que $u_n = u_n^+ - u_n^-$ et $|u_n| = u_n^+ + u_n^-$.<br>\n(2) Montrer que $0 \\le u_n^+ \\le |u_n|$ et $0 \\le u_n^- \\le |u_n|$.<br>\n(3) En déduire que les séries à termes positifs $\\sum u_n^+$ et $\\sum u_n^-$ convergent.<br>\n(4) Montrer que $\\sum_{n \\ge 0} u_n = \\sum_{n \\ge 0} u_n^+ - \\sum_{n \\ge 0} u_n^-$. Pourquoi ce résultat est-il faux pour les séries semi-convergentes ?",
          "hint": "$u_n \\ge 0$ ve $u_n < 0$ durumlarını ayrı ayrı yaz. Pozitif serilerde karşılaştırma testiyle $\\sum u_n^+ \\le \\sum |u_n| < \\infty$ olur.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (1) — Relations Algébriques Fondamentales",
              "content": "<p>Analysons les deux cas selon le signe de $u_n$ :\n<ul>\n  <li><strong>Premier cas : $u_n \\ge 0$</strong><br>\n  Alors $u_n^+ = \\max(u_n, 0) = u_n$ et $u_n^- = \\max(-u_n, 0) = 0$ (car $-u_n \\le 0$).<br>\n  Calculons :\n  $$ u_n^+ - u_n^- = u_n - 0 = u_n $$\n  $$ u_n^+ + u_n^- = u_n + 0 = u_n = |u_n| $$</li>\n  <li><strong>Deuxième cas : $u_n < 0$</strong><br>\n  Alors $u_n^+ = \\max(u_n, 0) = 0$ et $u_n^- = \\max(-u_n, 0) = -u_n = |u_n| > 0$.<br>\n  Calculons :\n  $$ u_n^+ - u_n^- = 0 - (-u_n) = u_n $$\n  $$ u_n^+ + u_n^- = 0 + (-u_n) = |u_n| $$</li>\n</ul>\nDans tous les cas, nous avons démontré les deux identités :\n$$ u_n = u_n^+ - u_n^- \\quad \\text{et} \\quad |u_n| = u_n^+ + u_n^- \\quad \\blacksquare $$"
            },
            {
              "title": "Étape 2 : Partie (2) & (3) — Encadrement et Convergence des Séries Positives",
              "content": "<p><strong>(2) Encadrements :</strong>\nPar définition du maximum avec $0$, on a immédiatement $u_n^+ \\ge 0$ et $u_n^- \\ge 0$.\nDe plus, d'après l'égalité $|u_n| = u_n^+ + u_n^-$ avec $u_n^\\pm \\ge 0$, il est clair que :\n$$ 0 \\le u_n^+ \\le |u_n| \\quad \\text{et} \\quad 0 \\le u_n^- \\le |u_n| $$\n<p><strong>(3) Convergence des séries :</strong>\nPar hypothèse, la série $\\sum_{n \\ge 0} u_n$ est absolument convergente, ce qui signifie que la série à termes positifs $\\sum_{n \\ge 0} |u_n|$ converge.\nPuisque $0 \\le u_n^+ \\le |u_n|$ et $0 \\le u_n^- \\le |u_n|$, par le critère de comparaison des séries à termes positifs :\n$$ \\text{Les deux séries à termes positifs } \\sum_{n \\ge 0} u_n^+ \\; \\text{ et } \\; \\sum_{n \\ge 0} u_n^- \\; \\mathbf{convergent}. $$"
            },
            {
              "title": "Étape 3 : Partie (4) — Linéarité de la Somme et Piège des Séries Semi-Convergentes",
              "content": "<p>Puisque $\\sum u_n^+$ et $\\sum u_n^-$ sont deux séries convergentes dans $\\mathbb{R}$, par linéarité de l'opérateur somme :\n$$ \\sum_{n \\ge 0} u_n = \\sum_{n \\ge 0} (u_n^+ - u_n^-) = \\sum_{n \\ge 0} u_n^+ - \\sum_{n \\ge 0} u_n^- \\quad \\blacksquare $$\n<div class=\"theory-box tip\"><div class=\"theory-box-title\">Neden Şartlı Yakınsak (Semi-Convergente) Serilerde Bu Eşitlik Geçersizdir?</div><div class=\"theory-box-body\">\nEğer seri mutlak yakınsak değil de sadece şartlı yakınsak ise (örneğin $\\sum \\frac{(-1)^n}{n}$), hem pozitif parçaların toplamı hem de negatif parçaların toplamı $+\\infty$'a ıraksar :\n$$ \\sum_{n \\ge 1} u_n^+ = +\\infty \\quad \\text{et} \\quad \\sum_{n \\ge 1} u_n^- = +\\infty $$\nBu durumda $\\sum u_n^+ - \\sum u_n^- = +\\infty - \\infty$ tanımsızlığı (forme indéterminée) ortaya çıkar !\nİşte bu yüzden <em>Riemann Yeniden Düzenleme Teoremi (Théorème de réarrangement de Riemann)</em> geçerlidir: Şartlı yakınsak bir serinin terimlerinin sırasını değiştirerek toplamı İSTEDİĞİMİZ HERHANGİ BİR REEL SAYIYA eşitleyebiliriz!\n</div></div>"
            }
          ]
        },
        {
          "id": "s4_quiz1_q2",
          "name": "Quiz 1 (22 Octobre 2026) • Question 2",
          "subtitle": "Alterne Seri & Büyük Leibniz Tuzağı (Meral Hoca Sınav Sorusu)",
          "tag": "Quiz 1",
          "concepts": [
            "critere_leibniz_series",
            "series_alternes_absolue"
          ],
          "enonce": "<strong>Quiz 1 • Question 2 (Galatasaray Üniversitesi 22 Octobre 2026) :</strong><br>Étudier la convergence de la série numérique :$$\\sum_{n \\ge 2} \\frac{(-1)^n n}{n^2 + (-1)^n}$$Préciser si cette série converge absolument ou conditionnellement. Justifier votre réponse.",
          "hint": "⚠️ <strong>DİKKAT (BÜYÜK SINAV TUZAĞI) :</strong> $a_n = \\frac{n}{n^2+(-1)^n}$ dizisi monoton azalan DEĞİLDİR ($a_{2k} < a_{2k+1}$). Leibniz kriterini doğrudan uygulayamazsınız! Doğru yöntem: $\\frac{(-1)^n n}{n^2+(-1)^n} = \\frac{(-1)^n}{n} - \\frac{1}{n(n^2+(-1)^n)}$ şeklinde asimptotik açılım (décomposition) yapmaktır.",
          "solTitle": "Ayrıntılı Resmi Sınav Çözümü (Meral Hoca Copie d'Examen)",
          "steps": [
            {
              "title": "Étape 1 : Pourquoi le Critère de Leibniz Échoue Directement (Le Piège !)",
              "content": "<p>Posons pour $n \\ge 2$ :<br>$$a_n = \\frac{n}{n^2 + (-1)^n}$$<br>On a bien $a_n > 0$ et $\\lim_{n\\to+\\infty} a_n = 0$.<br>Cependant, <strong>vérifions si la suite $(a_n)$ est décroissante</strong>. Calculons pour tout $k \\ge 1$ :<br>$$a_{2k} = \\frac{2k}{(2k)^2 + 1} = \\frac{2k}{4k^2+1}, \\quad a_{2k+1} = \\frac{2k+1}{(2k+1)^2 - 1} = \\frac{2k+1}{4k(k+1)}$$<br>Calculons la différence $a_{2k} - a_{2k+1}$ :<br>$$a_{2k} - a_{2k+1} = \\frac{2k \\cdot 4k(k+1) - (2k+1)(4k^2+1)}{4k(k+1)(4k^2+1)} = \\frac{8k^3+8k^2 - (8k^3+4k^2+2k+1)}{4k(k+1)(4k^2+1)} = -\\frac{8k^2+6k+1}{4k(k+1)(4k^2+1)} < 0$$<br>On a donc $a_{2k} < a_{2k+1}$ : <strong>la suite $(a_n)$ n'est pas décroissante</strong> !<br><span style=\"color: #f43f5e; font-weight: 700;\">Le critère de Leibniz ne peut donc PAS être appliqué directement à cette série.</span></p>"
            },
            {
              "title": "Étape 2 : Décomposition Algébrique Asymptotique (Méthode Officielle)",
              "content": "<p>Effectuons une décomposition du terme général en faisant apparaître le terme harmonique alterné :<br>$$\\frac{(-1)^n n}{n^2 + (-1)^n} - \\frac{(-1)^n}{n} = \\frac{(-1)^n n^2 - (-1)^n(n^2 + (-1)^n)}{n(n^2 + (-1)^n)} = \\frac{-(-1)^{2n}}{n(n^2 + (-1)^n)} = -\\frac{1}{n(n^2 + (-1)^n)}$$<br>On obtient l'identité exacte fondamentale :<br>$$\\frac{(-1)^n n}{n^2 + (-1)^n} = \\frac{(-1)^n}{n} - \\frac{1}{n(n^2 + (-1)^n)}$$</p>"
            },
            {
              "title": "Étape 3 : Convergence des Deux Séries Composantes",
              "content": "<p>Étudions séparément la nature des deux séries :<br>1. La série $\\sum_{n \\ge 2} \\frac{(-1)^n}{n}$ converge d'après le critère spécial des séries alternées (CSSA / Leibniz), car la suite $\\frac{1}{n}$ est positive, strictement décroissante et tend vers $0$.<br>2. Pour la seconde série, le terme général $v_n = \\frac{1}{n(n^2+(-1)^n)}$ est strictement positif pour $n \\ge 2$, et vérifie :<br>$$v_n \\sim \\frac{1}{n^3}$$<br>La série de Riemann $\\sum \\frac{1}{n^3}$ converge car son exposant $3 > 1$. Par le critère d'équivalence des séries à termes positifs, la série $\\sum v_n$ <strong>converge absolument</strong>.<br><br>Comme somme de deux séries convergentes, la série proposée $\\sum_{n \\ge 2} \\frac{(-1)^n n}{n^2 + (-1)^n}$ <strong>converge</strong>.</p>"
            },
            {
              "title": "Étape 4 : Étude de la Convergence Absolue",
              "content": "<p>Étudions maintenant la série des valeurs absolues :<br>$$|u_n| = \\left|\\frac{(-1)^n n}{n^2 + (-1)^n}\\right| = \\frac{n}{n^2 + (-1)^n} \\sim \\frac{n}{n^2} = \\frac{1}{n}$$<br>Puisque $|u_n| > 0$ et $\\frac{1}{n} > 0$, par équivalence avec la série harmonique divergente $\\sum \\frac{1}{n}$, la série des valeurs absolues $\\sum |u_n|$ <strong>diverge</strong>.</p>"
            },
            {
              "title": "Étape 5 : Conclusion Finale & Rédaction",
              "content": "<p><strong>Conclusion :</strong><br>La série $\\sum_{n \\ge 2} \\frac{(-1)^n n}{n^2 + (-1)^n}$ converge mais ne converge pas absolument.<br>Elle est donc <strong>conditionnellement convergente (semi-convergente)</strong>.<br><br><div class=\"theory-box alert\"><div class=\"theory-box-title\">Sınav Kağıdına Yazılacak Altın Cümle (Copie d'Examen)</div><div class=\"theory-box-body\"><em>« La suite $(a_n)$ n'étant pas monotone ($a_{2k} < a_{2k+1}$), le critère de Leibniz ne s'applique pas directement. Par décomposition asymptotique, $u_n = \\frac{(-1)^n}{n} - \\frac{1}{n^3+o(n^3)}$. La première converge par Leibniz et la seconde converge absolument par Riemann ($\\alpha=3>1$). Enfin, $|u_n| \\sim 1/n$ montre que la convergence est purement conditionnelle. »</em></div></div></p>"
            }
          ]
        }
      ],
      "breadcrumb": "MAT201 Seriler",
      "concepts": [
        "critere_leibniz_series",
        "series_telescopiques_absolue",
        "suites_adjacentes_cauchy"
      ],
      "theoryPages": [
        {
          "title": "1. Mutlak Yakınsaklık vs Şartlı Yakınsaklık",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 4 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">İşareti Değişen Seriler &amp; Yakınsaklık Türleri</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Terimleri pozitif veya negatif olabilen serilerde mutlak değer alınarak inceleme yapılır. Bu ayrım analizin en temel kavramlarından olan mutlak yakınsaklık ve şartlı yakınsaklığı doğurur.\n</p>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Mutlak Yakınsaklık (Convergence Absolue)</div>\n  <div class=\"theory-box-body\">\n    <p>Eğer terimlerin mutlak değerlerinden oluşan $\\sum |u_n|$ serisi yakınsak ise, $\\sum u_n$ serisine <strong>mutlak yakınsaktır</strong> denir.</p>\n    <div style=\"margin-top: 10px; padding: 10px 14px; border-left: 3px solid var(--accent-indigo); background: var(--bg-card); border-radius: 4px;\">\n      <strong>Teorem:</strong> Mutlak yakınsak her seri yakınsaktır:\n      $$ \\sum |u_n| \\text{ converge} \\implies \\sum u_n \\text{ converge.} $$\n    </div>\n  </div>\n</div>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Şartlı Yakınsaklık (Semi-convergence)</div>\n  <div class=\"theory-box-body\">\n    <p>Eğer $\\sum u_n$ serisi yakınsak, fakat mutlak değer serisi $\\sum |u_n|$ ıraksak ise, bu seriye <strong>şartlı yakınsak (semi-convergente)</strong> denir.</p>\n    <p><strong>Klasik Örnek:</strong> Alterne harmonik seri $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{n}$ şartlı yakınsaktır. Çünkü kendisi $\\ln 2$'ye yakınsar ama $|u_n| = 1/n$ harmonik serisi ıraksar.</p>\n  </div>\n</div>\n"
        },
        {
          "title": "2. Leibniz Alterne Seri Testi & Kalan Terim",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">ALTERNE SERİ TESTİ</span>\n  <h2 class=\"theory-title\">Leibniz Kriteri &amp; Kalan Terim Tahmini</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Leibniz Kriteri (Critère Spécial des Séries Alternées - CSSA)</div>\n  <div class=\"theory-box-body\">\n    <p>Bir $\\sum (-1)^n a_n$ veya $\\sum (-1)^{n-1} a_n$ serisinde $a_n \\ge 0$ olsun. Eğer:</p>\n    <ol>\n      <li>$(a_n)$ dizisi monoton <strong>azalan</strong> ise ($\\forall n, \\; a_{n+1} \\le a_n$),</li>\n      <li>Genel terimin limiti sıfır ise ($\\lim_{n\\to+\\infty} a_n = 0$),</li>\n    </ol>\n    <p>o zaman $\\sum (-1)^n a_n$ serisi <strong>yakınsaktır</strong>.</p>\n  </div>\n</div>\n\n<div class=\"theory-box tip\">\n  <div class=\"theory-box-title\">Kalan Terim Eşitsizliği (Majoration du Reste)</div>\n  <div class=\"theory-box-body\">\n    <p>Leibniz kriterini sağlayan bir seride kalan terim $R_N = \\sum_{n=N+1}^{+\\infty} (-1)^n a_n$, ilk ihmal edilen terim ile sınırlandırılır:</p>\n    $$ |R_N| \\le a_{N+1} $$\n    <p>Bu eşitsizlik serinin toplamına yapılacak yaklaşımlarda hata payını doğrudan verir.</p>\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 4 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">İşareti Değişen Seriler &amp; Yakınsaklık Türleri</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Terimleri pozitif veya negatif olabilen serilerde mutlak değer alınarak inceleme yapılır. Bu ayrım analizin en temel kavramlarından olan mutlak yakınsaklık ve şartlı yakınsaklığı doğurur.\n</p>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Mutlak Yakınsaklık (Convergence Absolue)</div>\n  <div class=\"theory-box-body\">\n    <p>Eğer terimlerin mutlak değerlerinden oluşan $\\sum |u_n|$ serisi yakınsak ise, $\\sum u_n$ serisine <strong>mutlak yakınsaktır</strong> denir.</p>\n    <div style=\"margin-top: 10px; padding: 10px 14px; border-left: 3px solid var(--accent-indigo); background: var(--bg-card); border-radius: 4px;\">\n      <strong>Teorem:</strong> Mutlak yakınsak her seri yakınsaktır:\n      $$ \\sum |u_n| \\text{ converge} \\implies \\sum u_n \\text{ converge.} $$\n    </div>\n  </div>\n</div>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Şartlı Yakınsaklık (Semi-convergence)</div>\n  <div class=\"theory-box-body\">\n    <p>Eğer $\\sum u_n$ serisi yakınsak, fakat mutlak değer serisi $\\sum |u_n|$ ıraksak ise, bu seriye <strong>şartlı yakınsak (semi-convergente)</strong> denir.</p>\n    <p><strong>Klasik Örnek:</strong> Alterne harmonik seri $\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1}}{n}$ şartlı yakınsaktır. Çünkü kendisi $\\ln 2$'ye yakınsar ama $|u_n| = 1/n$ harmonik serisi ıraksar.</p>\n  </div>\n</div>\n\n<hr style='margin: 36px 0; border: none; border-top: 1px dashed var(--border-subtle);'>\n\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">ALTERNE SERİ TESTİ</span>\n  <h2 class=\"theory-title\">Leibniz Kriteri &amp; Kalan Terim Tahmini</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Leibniz Kriteri (Critère Spécial des Séries Alternées - CSSA)</div>\n  <div class=\"theory-box-body\">\n    <p>Bir $\\sum (-1)^n a_n$ veya $\\sum (-1)^{n-1} a_n$ serisinde $a_n \\ge 0$ olsun. Eğer:</p>\n    <ol>\n      <li>$(a_n)$ dizisi monoton <strong>azalan</strong> ise ($\\forall n, \\; a_{n+1} \\le a_n$),</li>\n      <li>Genel terimin limiti sıfır ise ($\\lim_{n\\to+\\infty} a_n = 0$),</li>\n    </ol>\n    <p>o zaman $\\sum (-1)^n a_n$ serisi <strong>yakınsaktır</strong>.</p>\n  </div>\n</div>\n\n<div class=\"theory-box tip\">\n  <div class=\"theory-box-title\">Kalan Terim Eşitsizliği (Majoration du Reste)</div>\n  <div class=\"theory-box-body\">\n    <p>Leibniz kriterini sağlayan bir seride kalan terim $R_N = \\sum_{n=N+1}^{+\\infty} (-1)^n a_n$, ilk ihmal edilen terim ile sınırlandırılır:</p>\n    $$ |R_N| \\le a_{N+1} $$\n    <p>Bu eşitsizlik serinin toplamına yapılacak yaklaşımlarda hata payını doğrudan verir.</p>\n  </div>\n</div>\n"
    },
    "seriler_mod5": {
      "id": "seriler_mod5",
      "title": "Modül 5: TD 5 - Sommes de Séries & Suites de Fonctions (Fonksiyon Dizileri I)",
      "shortTitle": "TD-5: Fonksiyon Dizileri I",
      "badge": "TD 5",
      "description": "Galatasaray Üniversitesi MAT201 TD 5 çalışma föyündeki 6 sorunun eksiksiz çözümü: Seri toplamı tuzağı, şartlı/mutlak yakınsak kombinasyonları, f_n(x)=x^n ve x^n(1-x) fonksiyon dizileri, suite test teknikleri ve kompakt segment teoremi.",
      "exercises": [
        {
          "id": "s5_ex1",
          "name": "TD 5 • Ex 1 : Somme de Deux Séries",
          "subtitle": "İki Serinin Toplamı ve Terim Terim Toplama Tuzağı",
          "tag": "TD 5",
          "concepts": [
            "series_telescopiques_absolue",
            "critere_leibniz_series"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Çok Önemli Teorem ve Uyarı : Seri Toplamında Lineerlik Sınırları</div><div class=\"theory-box-body\">\nSi deux séries $\\sum u_n$ et $\\sum v_n$ convergent, alors leur somme $\\sum (u_n + v_n)$ converge.<br>\n<strong>Mais attention :</strong> Si les termes tendent vers 0, on NE PEUT PAS en déduire que leur somme converge ! De plus, la somme d'une série convergente et d'une série divergente est <em>toujours strictement divergente</em>.\n</div></div>\n<strong>TD 5 • Exercice 1 :</strong><br>\nOn pose, pour tout entier $n \\ge 1$ :\n$$ u_n = \\frac{(-1)^n}{\\sqrt{n}} \\qquad \\text{et} \\qquad v_n = -\\frac{(-1)^n}{\\sqrt{n}} + \\frac{1}{n} $$\n(1) Montrer que la série $\\sum u_n$ converge conditionnellement.<br>\n(2) Étudier la convergence de la série $\\sum v_n$.<br>\n(3) Étudier la convergence de la série $\\sum (u_n + v_n)$.<br>\n(4) Que montre cet exemple sur l'addition de deux séries dont les termes généraux tendent vers zéro ?",
          "hint": "$u_n$ Leibniz ile yakınsar ama $|u_n| = 1/\\sqrt{n}$ Riemann $\\alpha = 1/2 \\le 1$ ile ıraksar. $v_n = -u_n + 1/n$ olduğundan $u_n + v_n = 1/n$ harmonik serisi kalır!",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (1) — Convergence Conditionnelle de ∑ u_n",
              "content": "<p>Le terme général est $u_n = (-1)^n a_n$ avec $a_n = \\frac{1}{\\sqrt{n}}$.\n<ul>\n  <li>$a_n > 0$ pour tout $n \\ge 1$.</li>\n  <li>$(a_n)$ est strictement décroissante car $n+1 > n \\implies \\frac{1}{\\sqrt{n+1}} < \\frac{1}{\\sqrt{n}}$.</li>\n  <li>$\\lim_{n \\to +\\infty} a_n = \\lim_{n \\to +\\infty} \\frac{1}{\\sqrt{n}} = 0$.</li>\n</ul>\nD'après le critère de Leibniz, la série $\\sum u_n$ <strong>converge</strong>.\n<p>Étudions la convergence absolue :\n$$ |u_n| = \\frac{1}{\\sqrt{n}} = \\frac{1}{n^{1/2}} $$\nC'est une série de Riemann avec $\\alpha = \\frac{1}{2} \\le 1$, donc divergente.\nLa série $\\sum u_n$ n'est pas absolument convergente : elle <strong>converge conditionnellement (semi-convergente)</strong>."
            },
            {
              "title": "Étape 2 : Partie (2) — Divergence de la Série ∑ v_n",
              "content": "<p>Exprimons la relation entre $u_n$ et $v_n$ :\n$$ v_n = -u_n + \\frac{1}{n} \\iff \\frac{1}{n} = u_n + v_n $$\nRaisonner par l'absurde : supposons que la série $\\sum v_n$ converge.\nPuisque la série $\\sum u_n$ converge (étape 1), la somme de ces deux séries convergentes $\\sum (u_n + v_n)$ devrait converger par linéarité.\nOr :\n$$ u_n + v_n = \\frac{(-1)^n}{\\sqrt{n}} + \\left(-\\frac{(-1)^n}{\\sqrt{n}} + \\frac{1}{n}\\right) = \\frac{1}{n} $$\nLa série $\\sum (u_n + v_n) = \\sum \\frac{1}{n}$ est la série harmonique, qui diverge vers $+\\infty$.\nContradiction majeure !\nPar conséquent, la série $\\sum v_n$ <strong>est nécessairement divergente</strong>."
            },
            {
              "title": "Étape 3 : Partie (3) & (4) — Analyse de ∑ (u_n + v_n) & Enseignement Fondamental",
              "content": "<p><strong>(3) Convergence de $\\sum (u_n + v_n)$ :</strong>\nComme calculé à l'étape 2, $u_n + v_n = \\frac{1}{n}$ pour tout $n \\ge 1$.\nLa série $\\sum (u_n + v_n) = \\sum_{n=1}^{+\\infty} \\frac{1}{n}$ est la série harmonique, elle <strong>diverge vers $+\\infty$</strong>.\n<p><strong>(4) Enseignement de cet exemple :</strong>\nCet exemple met en garde contre deux pièges classiques de l'analyse :\n<ol>\n  <li>Bien que $\\lim_{n \\to +\\infty} u_n = 0$ et $\\lim_{n \\to +\\infty} v_n = 0$, la série somme $\\sum (u_n + v_n)$ diverge ! Avoir des termes tendant vers zéro ne suffit jamais.</li>\n  <li>L'addition d'une série convergente ($\\sum u_n$) et d'une série divergente ($\\sum v_n$) donne TOUJOURS une série divergente ($\\sum (u_n + v_n)$). ■</li>\n</ol>"
            }
          ]
        },
        {
          "id": "s5_ex2",
          "name": "TD 5 • Ex 2 : Convergence Absolue / Conditionnelle",
          "subtitle": "Mutlak ve Şartlı Yakınsak Serilerin Kombinasyonu",
          "tag": "TD 5",
          "concepts": [
            "series_telescopiques_absolue",
            "critere_leibniz_series"
          ],
          "enonce": "<strong>TD 5 • Exercice 2 :</strong><br>\nÉtudier la nature des séries suivantes. Lorsqu'une série converge, préciser si sa convergence est absolue ou conditionnelle :\n$$ (a) \\quad \\sum_{n \\ge 1} \\frac{(-1)^n}{3n-2} $$\n$$ (b) \\quad \\sum_{n \\ge 1} \\left( \\frac{(-1)^n}{n} + \\frac{1}{n^2} \\right) $$\n$$ (c) \\quad \\sum_{n \\ge 1} \\left( \\frac{(-1)^n}{n} + \\frac{(-1)^{n+1}}{n+2} + \\frac{1}{n^2} \\right) $$\n(1) Étudier séparément les séries intervenant dans les expressions (b) et (c).<br>\n(2) Peut-on obtenir une série absolument convergente en additionnant deux séries conditionnellement convergentes ?",
          "hint": "(a) Leibniz ile yakınsar, harmonik denklikle şartlı. (b) Şartlı + Mutlak = Şartlı. (c) $\\frac{(-1)^n}{n} + \\frac{(-1)^{n+1}}{n+2} = (-1)^n (\\frac{1}{n} - \\frac{1}{n+2}) = \\frac{2(-1)^n}{n(n+2)} = O(1/n^2)$. İki şartlı serinin toplamı MUTLAK yakınsak bir seri üretebilir!",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Étude de la Série (a)",
              "content": "<p>Soit $u_n = \\frac{(-1)^n}{3n-2}$.\n- C'est une série alternée avec $a_n = \\frac{1}{3n-2} > 0$.\n- La suite $(a_n)$ est strictement décroissante : $3(n+1)-2 = 3n+1 > 3n-2 \\implies a_{n+1} < a_n$.\n- $\\lim_{n \\to +\\infty} a_n = 0$.\nD'après le critère de Leibniz, la série converge.\n<p>Pour la convergence absolue :\n$$ |u_n| = \\frac{1}{3n-2} \\sim \\frac{1}{3n} $$\nComme la série $\\frac{1}{3} \\sum \\frac{1}{n}$ diverge (harmonique), par équivalence des séries positives, $\\sum |u_n|$ diverge.\nLa série (a) est donc <strong>conditionnellement convergente (semi-convergente)</strong>."
            },
            {
              "title": "Étape 2 : Étude de la Série (b)",
              "content": "<p>Le terme général est $v_n = \\frac{(-1)^n}{n} + \\frac{1}{n^2}$.\nC'est la somme de deux séries :\n<ul>\n  <li>$\\sum \\frac{(-1)^n}{n}$ converge d'après le critère de Leibniz (semi-convergente).</li>\n  <li>$\\sum \\frac{1}{n^2}$ converge d'après la règle des séries de Riemann ($\\alpha = 2 > 1$, absolument convergente).</li>\n</ul>\nPar linéarité de la somme des séries convergentes, la série $\\sum v_n$ converge.\n<p>Convergence absolue : pour tout $n \\ge 2$ :\n$$ |v_n| = \\left| \\frac{(-1)^n}{n} + \\frac{1}{n^2} \\right| \\ge \\frac{1}{n} - \\frac{1}{n^2} $$\nComme $\\sum \\frac{1}{n}$ diverge et $\\sum \\frac{1}{n^2}$ converge, la série minorante $\\sum \\left(\\frac{1}{n} - \\frac{1}{n^2}\\right)$ diverge vers $+\\infty$.\nPar comparaison, $\\sum |v_n|$ diverge.\nLa série (b) est donc <strong>conditionnellement convergente</strong>."
            },
            {
              "title": "Étape 3 : Étude de la Série (c) & Partie (1)",
              "content": "<p>Regroupons les deux premiers termes du terme général :\n$$ w_n = \\left( \\frac{(-1)^n}{n} + \\frac{(-1)^{n+1}}{n+2} \\right) + \\frac{1}{n^2} $$\nComme $(-1)^{n+1} = -(-1)^n$, nous pouvons factoriser par $(-1)^n$ :\n$$ \\frac{(-1)^n}{n} + \\frac{(-1)^{n+1}}{n+2} = (-1)^n \\left( \\frac{1}{n} - \\frac{1}{n+2} \\right) = (-1)^n \\frac{(n+2) - n}{n(n+2)} = \\frac{2(-1)^n}{n(n+2)} $$\nLe terme général $w_n$ s'écrit donc :\n$$ w_n = \\frac{2(-1)^n}{n(n+2)} + \\frac{1}{n^2} $$\nMajorer la valeur absolue pour tout $n \\ge 1$ :\n$$ |w_n| \\le \\frac{2}{n(n+2)} + \\frac{1}{n^2} \\le \\frac{2}{n^2} + \\frac{1}{n^2} = \\frac{3}{n^2} $$\nComme $\\sum \\frac{3}{n^2} = 3 \\sum \\frac{1}{n^2}$ est une série de Riemann convergente ($\\alpha = 2 > 1$), par comparaison de séries positives :\nLa série des valeurs absolues $\\sum |w_n|$ <strong>converge</strong>.\nLa série (c) est donc <strong>ABSOLUMENT CONVERGENTE</strong> !"
            },
            {
              "title": "Étape 4 : Partie (2) — Somme de Deux Séries Semi-Convergentes",
              "content": "<p><strong>OUI, absolument !</strong>\nOn peut parfaitement obtenir une série absolument convergente en additionnant deux séries conditionnellement convergentes.\nL'exemple (c) en est la démonstration éclatante :\n<ul>\n  <li>$S_A = \\sum_{n \\ge 1} \\frac{(-1)^n}{n}$ est conditionnellement convergente.</li>\n  <li>$S_B = \\sum_{n \\ge 1} \\frac{(-1)^{n+1}}{n+2}$ est conditionnellement convergente.</li>\n</ul>\nPourtant, leur somme $S_A + S_B = \\sum_{n \\ge 1} \\frac{2(-1)^n}{n(n+2)}$ a un terme général en $O\\left(\\frac{1}{n^2}\\right)$, ce qui rend la série <strong>absolument convergente</strong> ! (Leurs parties divergentes harmoniques d'ordre $1/n$ se sont exactement compensées et annulées). ■"
            }
          ]
        },
        {
          "id": "s5_ex3",
          "name": "TD 5 • Ex 3 : Convergence Simple / Uniforme de f_n(x) = xⁿ",
          "subtitle": "Tanım Kümesinin Düzgün Yakınsaklığa Etkisi ([0, 1], [0, 1[ ve [0, a])",
          "tag": "TD 5",
          "concepts": [
            "convergence_uniforme_sup"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Hatırlatma (Rappel) : Basit ve Düzgün Yakınsaklık (Convergence Simple & Uniforme)</div><div class=\"theory-box-body\">\nSoit $(f_n)$ une suite de fonctions définies sur $D$.\n<ul>\n  <li><strong>Convergence simple :</strong> Pour chaque $x \\in D$ fixé, la suite numérique $(f_n(x))$ converge vers $f(x)$.</li>\n  <li><strong>Convergence uniforme :</strong> $\\|f_n - f\\|_\\infty = \\sup_{x \\in D} |f_n(x) - f(x)| \\xrightarrow[n \\to +\\infty]{} 0$.</li>\n  <li><strong>Théorème de continuité :</strong> Si chaque $f_n$ est continue sur $D$ et si $(f_n)$ converge uniformément vers $f$ sur $D$, alors la limite $f$ est <strong>continue</strong> sur $D$.</li>\n</ul>\n</div></div>\n<strong>TD 5 • Exercice 3 :</strong><br>\nPour $n \\ge 1$, on considère la fonction $f_n : [0, 1] \\to \\mathbb{R}$ définie par $f_n(x) = x^n$.<br>\n(1) Déterminer la limite simple $f$ de la suite $(f_n)$ sur $[0, 1]$.<br>\n(2) La convergence est-elle uniforme sur $[0, 1]$ ? Justifier par le théorème de continuité.<br>\n(3) Soit $a \\in ]0, 1[$. Montrer que $(f_n)$ converge uniformément vers 0 sur $[0, a]$.<br>\n(4) La suite $(f_n)$ converge-t-elle uniformément vers 0 sur $[0, 1[$ ? Calculer $\\sup_{x \\in [0, 1[} |f_n(x) - f(x)|$.<br>\n(5) Comparer les résultats obtenus sur $[0, 1]$, $[0, 1[$ et $[0, a]$. Que peut-on en conclure sur le rôle du domaine dans la convergence uniforme ?",
          "hint": "Limit fonksiyonu $x=1$'de 1, diğer her yerde 0'dır (süreksiz). Süreksizlik tek başına $[0, 1]$'de düzgün yakınsaklığı çürütür. $[0, 1[$ aralığında ise fonksiyon 0'dır ama $\\sup x^n = 1 \\not\\to 0$.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (1) — Calcul de la Limite Simple",
              "content": "<p>Soit $x \\in [0, 1]$ fixé :\n<ul>\n  <li>Si $x \\in [0, 1[$, alors $|x| < 1$, donc la suite géométrique vérifie $\\lim_{n \\to +\\infty} x^n = 0$.</li>\n  <li>Si $x = 1$, alors pour tout $n \\ge 1$, $f_n(1) = 1^n = 1$, donc $\\lim_{n \\to +\\infty} f_n(1) = 1$.</li>\n</ul>\nLa suite $(f_n)$ converge donc simplement sur $[0, 1]$ vers la fonction discontinue $f$ définie par :\n$$ f(x) = \\begin{cases} 0 & \\text{si } x \\in [0, 1[ \\\\ 1 & \\text{si } x = 1 \\end{cases} $$"
            },
            {
              "title": "Étape 2 : Partie (2) — Réfutation de la Convergence Uniforme sur [0, 1]",
              "content": "<p>Raisonnons par le <strong>théorème de continuité de la limite uniforme</strong> :\n- Pour tout $n \\ge 1$, la fonction $f_n : x \\mapsto x^n$ est une fonction polynomiale, donc continue sur $[0, 1]$.\n- La fonction limite simple $f$ présente une discontinuité en $x = 1$ :\n$$ \\lim_{x \\to 1^-} f(x) = 0 \\ne f(1) = 1 $$\nSi la convergence était uniforme sur $[0, 1]$, la fonction limite $f$ devrait obligatoirement être continue sur $[0, 1]$.\nPar contraposée du théorème de continuité, <strong>la suite $(f_n)$ NE CONVERGE PAS uniformément vers $f$ sur $[0, 1]$</strong>."
            },
            {
              "title": "Étape 3 : Partie (3) — Convergence Uniforme sur le Compact [0, a]",
              "content": "<p>Soit $a \\in ]0, 1[$ fixé.\nSur le sous-ensemble $[0, a]$, la fonction limite simple est $f(x) = 0$.\nCalculons la norme de la convergence uniforme :\n$$ \\|f_n - f\\|_{\\infty, [0, a]} = \\sup_{x \\in [0, a]} |x^n - 0| = \\sup_{x \\in [0, a]} x^n $$\nPuisque la fonction $x \\mapsto x^n$ est strictement croissante et positive sur $[0, a]$, son supremum est atteint au bord supérieur $x = a$ :\n$$ \\sup_{x \\in [0, a]} x^n = a^n $$\nComme $0 \\le a < 1$, la suite géométrique $a^n$ tend vers 0 quand $n \\to +\\infty$ :\n$$ \\lim_{n \\to +\\infty} \\|f_n - f\\|_{\\infty, [0, a]} = \\lim_{n \\to +\\infty} a^n = 0 $$\nPar conséquent, la suite $(f_n)$ <strong>converge uniformément vers 0 sur $[0, a]$</strong>."
            },
            {
              "title": "Étape 4 : Partie (4) — Non-Convergence Uniforme sur [0, 1[",
              "content": "<p>Sur l'intervalle ouvert à droite $[0, 1[$, la fonction limite simple est $f(x) = 0$ (qui est cette fois continue !).\nCalculons la borne supérieure de l'écart sur $[0, 1[$ :\n$$ \\|f_n - f\\|_{\\infty, [0, 1[} = \\sup_{x \\in [0, 1[} |x^n - 0| = \\sup_{x \\in [0, 1[} x^n = \\lim_{x \\to 1^-} x^n = 1 $$\nLa quantité $\\|f_n - f\\|_\\infty = 1$ est strictement constante pour tout entier $n \\ge 1$ !\nElle ne tend pas vers 0 :\n$$ \\lim_{n \\to +\\infty} \\|f_n - f\\|_{\\infty, [0, 1[} = 1 \\ne 0 $$\nLa suite $(f_n)$ <strong>ne converge pas uniformément vers 0 sur $[0, 1[$</strong>."
            },
            {
              "title": "Étape 5 : Partie (5) — Rôle Fondamental du Domaine",
              "content": "<p><strong>Synthèse pédagogique sur le rôle du domaine :</strong>\n<ul>\n  <li>Sur $[0, 1]$, le blocage vient de la discontinuité de la limite au point $x = 1$.</li>\n  <li>Sur $[0, 1[$, bien que la limite soit continue ($f=0$), la convergence n'est pas uniforme car la borne supérieure 'glisse' vers 1 près de la frontière ouverte ($x \\to 1^-$).</li>\n  <li>Sur $[0, a]$ avec $a < 1$, on s'éloigne strictement de la frontière pathologique : le supremum est bloqué à $a^n \\to 0$, restaurant la convergence uniforme.</li>\n</ul>\n<strong>Règle d'or :</strong> La convergence uniforme dépend intrinsèquement de la géométrie et de la compacité du domaine d'étude. ■"
            }
          ]
        },
        {
          "id": "s5_ex4",
          "name": "TD 5 • Ex 4 : Convergence Simple / Uniforme de f_n(x) = xⁿ(1-x)",
          "subtitle": "Sınır Etkisinin Düzenlenmesi ve Düzgün Yakınsaklık Kurtarımı",
          "tag": "TD 5",
          "concepts": [
            "convergence_uniforme_sup"
          ],
          "enonce": "<strong>TD 5 • Exercice 4 :</strong><br>\nPour $n \\ge 1$, on considère la fonction $f_n : [0, 1] \\to \\mathbb{R}$ définie par :\n$$ f_n(x) = x^n (1 - x) $$\n(1) Déterminer la limite simple de la suite $(f_n)$ sur $[0, 1]$.<br>\n(2) En utilisant l'identité algébrique $1 - x^{n+1} = (1 - x)(1 + x + x^2 + \\dots + x^n)$, montrer que pour tout $x \\in [0, 1]$ :\n$$ 0 \\le f_n(x) \\le \\frac{1}{n+1} $$\n(3) En déduire que la suite $(f_n)$ converge uniformément vers 0 sur $[0, 1]$.<br>\n(4) Comparer ce résultat avec celui obtenu à l'exercice précédent pour $g_n(x) = x^n$.",
          "hint": "Cebirsel özdeşlikte $x \\in [0, 1]$ için her terim $x^k \\ge x^n$ olduğundan parantez içi $(n+1)x^n$'den büyüktür. Böylece $(1-x)(n+1)x^n \\le 1-x^{n+1} \\le 1 \\implies f_n(x) \\le \\frac{1}{n+1}$. Supremum $1/(n+1) \\to 0$.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (1) — Limite Simple sur [0, 1]",
              "content": "<p>Soit $x \\in [0, 1]$ fixé :\n<ul>\n  <li>Si $x \\in [0, 1[$, alors $\\lim_{n \\to +\\infty} x^n = 0$, donc $\\lim_{n \\to +\\infty} f_n(x) = 0 \\times (1-x) = 0$.</li>\n  <li>Si $x = 1$, alors pour tout $n \\ge 1$, $1 - x = 1 - 1 = 0$, donc $f_n(1) = 1^n \\times 0 = 0$.</li>\n</ul>\nDans tous les cas, la limite simple est la fonction identiquement nulle :\n$$ f(x) = 0 \\quad \\text{pour tout } x \\in [0, 1] $$"
            },
            {
              "title": "Étape 2 : Partie (2) — Majoration Algébrique Fondamentale",
              "content": "<p>Pour tout $x \\in [0, 1]$, on a $x^n \\ge 0$ et $1-x \\ge 0$, donc $f_n(x) \\ge 0$.\nRappelons l'identité de factorisation :\n$$ 1 - x^{n+1} = (1 - x)(1 + x + x^2 + \\dots + x^n) $$\nPour tout $x \\in [0, 1]$ et pour tout entier $k \\in \\{0, 1, \\dots, n\\}$, puisque $k \\le n$, on a :\n$$ x^k \\ge x^n $$\nPar conséquent, la somme des $n+1$ termes vérifie :\n$$ 1 + x + x^2 + \\dots + x^n = \\sum_{k=0}^n x^k \\ge \\sum_{k=0}^n x^n = (n+1) x^n $$\nMultiplions cette inégalité par $(1-x) \\ge 0$ :\n$$ 1 - x^{n+1} \\ge (1 - x) (n+1) x^n = (n+1) f_n(x) $$\nD'autre part, comme $x \\in [0, 1]$, $x^{n+1} \\ge 0 \\implies 1 - x^{n+1} \\le 1$.\nNous obtenons ainsi la chaîne d'inégalités :\n$$ (n+1) f_n(x) \\le 1 - x^{n+1} \\le 1 \\implies f_n(x) \\le \\frac{1}{n+1} $$\nD'où l'encadrement uniforme valable pour tout $x \\in [0, 1]$ :\n$$ 0 \\le f_n(x) \\le \\frac{1}{n+1} \\quad \\blacksquare $$"
            },
            {
              "title": "Étape 3 : Partie (3) — Déduction de la Convergence Uniforme",
              "content": "<p>Puisque la majoration obtenue à l'étape 2 est <em>totalement indépendante de $x$</em> sur tout le segment $[0, 1]$ :\n$$ \\sup_{x \\in [0, 1]} |f_n(x) - 0| \\le \\frac{1}{n+1} $$\nPassons à la limite quand $n \\to +\\infty$ :\n$$ \\lim_{n \\to +\\infty} \\sup_{x \\in [0, 1]} |f_n(x) - f(x)| \\le \\lim_{n \\to +\\infty} \\frac{1}{n+1} = 0 $$\nPar conséquent, <strong>la suite $(f_n)$ converge uniformément vers la fonction nulle sur $[0, 1]$</strong>."
            },
            {
              "title": "Étape 4 : Partie (4) — Comparaison avec g_n(x) = xⁿ",
              "content": "<p>Pour $g_n(x) = x^n$, la convergence n'était pas uniforme sur $[0, 1]$ car les courbes se redressaient abruptement vers 1 au voisinage immédiat de $x = 1$.\nIci, la présence du facteur régulateur $(1 - x)$ <strong>force la fonction à s'annuler exactement en $x = 1$</strong> pour tout $n$.\nCe facteur amortit l'élévation près de 1 et rabat le pic vers 0 avec une hauteur maximale d'au plus $\\frac{1}{n+1} \\to 0$.\nCela montre comment un facteur géométrique d'écrasement au bord peut transformer une convergence non uniforme en une <strong>convergence uniforme parfaite sur le compact tout entier</strong>. ■"
            }
          ]
        },
        {
          "id": "s5_ex5",
          "name": "TD 5 • Ex 5 : Suites Tests pour la Non-Convergence Uniforme",
          "subtitle": "Test Dizisi (Suite Test) ile Düzgün Yakınsaklığın Çürütülmesi",
          "tag": "TD 5",
          "concepts": [
            "convergence_uniforme_sup"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Sınav Metodu : Suite Test ile Düzgün Yakınsaklığı Çürütme</div><div class=\"theory-box-body\">\nPour montrer qu'une suite de fonctions $(f_n)$ <strong>ne converge pas uniformément</strong> vers $f$ sur $D$, il suffit de trouver une suite de points $(x_n)_{n \\ge 1}$ du domaine $D$ telle que :\n$$ |f_n(x_n) - f(x_n)| \\not\\xrightarrow[n \\to +\\infty]{} 0 $$\n</div></div>\n<strong>TD 5 • Exercice 5 :</strong><br>\nPour chacune des suites de fonctions suivantes : (1) déterminer la limite simple, (2) étudier la convergence uniforme, (3) lorsque la convergence n'est pas uniforme, trouver une suite $(x_n)$ de points du domaine prouvant la non-uniformité :\n$$ (a) \\quad f_n(x) = \\frac{x}{n}, \\quad x \\in [0, 1] \\qquad (b) \\quad f_n(x) = \\frac{x}{n}, \\quad x \\in [0, +\\infty[ $$\n$$ (c) \\quad f_n(x) = \\frac{x^n}{1+x^n}, \\quad x \\in [0, 1] \\qquad (d) \\quad f_n(x) = \\frac{nx}{1+n^2 x^2}, \\quad x \\in [0, 1] $$",
          "hint": "(a) $[0, 1]$ kapalı ve sınırlı olduğundan $\\sup = 1/n \\to 0$ (düzgün). (b) Sınırsız kümede $x_n = n$ alırsak $f_n(n) = 1 \\not\\to 0$. (c) Discontinuité en 1. (d) Tepe noktası türevle $x_n = 1/n \\implies f_n(1/n) = 1/2 \\not\\to 0$.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Cas (a) — f_n(x) = x/n sur [0, 1]",
              "content": "<p><strong>(1) Limite simple :</strong> Pour chaque $x \\in [0, 1]$ fixé, $\\lim_{n \\to +\\infty} \\frac{x}{n} = 0$. Donc la limite simple est $f(x) = 0$.\n<p><strong>(2) Convergence uniforme :</strong>\n$$ \\|f_n - f\\|_\\infty = \\sup_{x \\in [0, 1]} \\left| \\frac{x}{n} - 0 \\right| = \\sup_{x \\in [0, 1]} \\frac{x}{n} = \\frac{1}{n} $$\nPuisque $\\lim_{n \\to +\\infty} \\frac{1}{n} = 0$, la suite $(f_n)$ <strong>converge uniformément</strong> vers 0 sur $[0, 1]$."
            },
            {
              "title": "Étape 2 : Cas (b) — f_n(x) = x/n sur [0, +∞[",
              "content": "<p><strong>(1) Limite simple :</strong> Pour tout $x \\in [0, +\\infty[$ fixé, $\\lim_{n \\to +\\infty} \\frac{x}{n} = 0$. La limite simple est toujours $f(x) = 0$.\n<p><strong>(2) Non-convergence uniforme :</strong>\n$$ \\sup_{x \\in [0, +\\infty[} \\frac{x}{n} = +\\infty \\ne 0 $$\n<p><strong>(3) Suite test explicite :</strong>\nPosons la suite de points $x_n = n \\in [0, +\\infty[$.\nCalculons la valeur :\n$$ |f_n(x_n) - f(x_n)| = f_n(n) = \\frac{n}{n} = 1 $$\nComme $\\lim_{n \\to +\\infty} 1 = 1 \\ne 0$, la suite $(f_n)$ <strong>ne converge pas uniformément</strong> vers 0 sur $[0, +\\infty[$."
            },
            {
              "title": "Étape 3 : Cas (c) — f_n(x) = xⁿ / (1 + xⁿ) sur [0, 1]",
              "content": "<p><strong>(1) Limite simple :</strong>\n- Si $x \\in [0, 1[$, $x^n \\to 0$, d'où $f_n(x) = \\frac{x^n}{1+x^n} \\to \\frac{0}{1+0} = 0$.\n- Si $x = 1$, $f_n(1) = \\frac{1}{1+1} = \\frac{1}{2}$.\nLa limite simple est discontinue en $x=1$ ($f(x)=0$ sur $[0, 1[$ et $f(1)=1/2$).\n<p><strong>(2) Non-convergence uniforme :</strong>\nChaque $f_n$ est continue, mais $f$ est discontinue en 1. Donc la convergence n'est pas uniforme.\n<p><strong>(3) Suite test explicite :</strong>\nCherchons $x_n \\in [0, 1[$ tel que $x_n^n = 1/2$, soit $x_n = (1/2)^{1/n} \\in [0, 1[$.\nPuisque $x_n < 1$, on a $f(x_n) = 0$. Alors :\n$$ |f_n(x_n) - f(x_n)| = \\frac{1/2}{1 + 1/2} = \\frac{1/2}{3/2} = \\frac{1}{3} $$\nComme $\\lim_{n \\to +\\infty} \\frac{1}{3} = \\frac{1}{3} \\ne 0$, la convergence n'est pas uniforme."
            },
            {
              "title": "Étape 4 : Cas (d) — f_n(x) = nx / (1 + n² x²) sur [0, 1]",
              "content": "<p><strong>(1) Limite simple :</strong>\n- Pour $x = 0$ : $f_n(0) = 0 \\to 0$.\n- Pour $x \\in ]0, 1]$ : $f_n(x) = \\frac{nx}{1 + n^2 x^2} \\sim \\frac{nx}{n^2 x^2} = \\frac{1}{nx} \\xrightarrow[n \\to +\\infty]{} 0$.\nLa limite simple est $f(x) = 0$ sur tout $[0, 1]$ (fonction continue !).\n<p><strong>(2) & (3) Non-convergence uniforme & Suite test :</strong>\nÉtudions le maximum de $f_n$ en dérivant :\n$$ f_n'(x) = \\frac{n(1 + n^2 x^2) - nx(2n^2 x)}{(1 + n^2 x^2)^2} = \\frac{n(1 - n^2 x^2)}{(1 + n^2 x^2)^2} $$\nLa dérivée s'annule sur $[0, 1]$ au point $x_n = \\frac{1}{n} \\in [0, 1]$.\nPosons cette suite test $x_n = \\frac{1}{n}$ :\n$$ |f_n(x_n) - f(x_n)| = f_n\\left(\\frac{1}{n}\\right) = \\frac{n \\times \\frac{1}{n}}{1 + n^2 \\times \\frac{1}{n^2}} = \\frac{1}{1 + 1} = \\frac{1}{2} $$\nLa quantité reste bloquée à $\\frac{1}{2}$ pour tout $n \\ge 1$ !\n$$ \\sup_{x \\in [0, 1]} |f_n(x) - 0| = \\frac{1}{2} \\xrightarrow[n \\to +\\infty]{} \\frac{1}{2} \\ne 0 $$\nLa suite $(f_n)$ <strong>ne converge pas uniformément</strong> sur $[0, 1]$ (phénomène de bosse glissante). ■"
            }
          ]
        },
        {
          "id": "s5_ex6",
          "name": "TD 5 • Ex 6 : Questions de Réflexion sur les Domaines",
          "subtitle": "Alt Kümeler ve Kompakt Segmentlerde Düzgün Yakınsaklık",
          "tag": "TD 5",
          "concepts": [
            "convergence_uniforme_sup"
          ],
          "enonce": "<strong>TD 5 • Exercice 6 :</strong><br>\nSoit $(f_n)$ une suite de fonctions qui converge uniformément vers $f$ sur un ensemble $D$.<br>\n(1) Si $A \\subset D$, la convergence de $(f_n)$ vers $f$ est-elle nécessairement uniforme sur $A$ ? Justifier rigoureusement.<br>\n(2) Supposons maintenant que $(f_n)$ converge uniformément vers $f$ sur tout segment contenu dans $D$. Peut-on en déduire que $(f_n)$ converge uniformément vers $f$ sur $D$ ?<br>\n(3) Donner un contre-exemple explicite.",
          "hint": "(1) Alt kümedeki supremum tüm kümedeki supremumdan küçük veya eşittir (doğru). (2) Parçalarda düzgün olması kümenin tamamında düzgün olmasını gerektirmez (yanlış, karşıt örnek $x^n$ veya $x/n$).",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (1) — Restriction à un Sous-Ensemble A ⊂ D",
              "content": "<p><strong>OUI, la convergence est nécessairement uniforme sur toute partie $A \\subset D$.</strong>\n<p><strong>Démonstration :</strong>\nSoit $A \\subset D$.\nPar propriété fondamentale de la borne supérieure : si $A \\subset D$, alors pour toute fonction bornée $g$, $\\sup_{x \\in A} g(x) \\le \\sup_{x \\in D} g(x)$.\nEn appliquant ceci à la fonction écart $|f_n(x) - f(x)|$ :\n$$ \\forall n \\in \\mathbb{N}, \\quad 0 \\le \\sup_{x \\in A} |f_n(x) - f(x)| \\le \\sup_{x \\in D} |f_n(x) - f(x)| $$\nPar hypothèse, $(f_n)$ converge uniformément vers $f$ sur $D$, ce qui signifie :\n$$ \\lim_{n \\to +\\infty} \\sup_{x \\in D} |f_n(x) - f(x)| = 0 $$\nD'après le théorème des gendarmes, nous obtenons immédiatement :\n$$ \\lim_{n \\to +\\infty} \\sup_{x \\in A} |f_n(x) - f(x)| = 0 $$\nLa suite $(f_n)$ converge donc uniformément vers $f$ sur la partie $A$."
            },
            {
              "title": "Étape 2 : Parties (2) et (3) — Convergence Uniforme Locale vs Globale & Contre-Exemple",
              "content": "<p><strong>(2) NON, la réciproque est FAUSSE en général.</strong>\nLe fait qu'une suite converge uniformément sur tout segment compact contenu dans $D$ n'implique absolument pas qu'elle converge uniformément sur $D$ tout entier.\n<p><strong>(3) Deux contre-exemples classiques à connaître par cœur pour l'examen :</strong>\n<ul>\n  <li><strong>Contre-exemple 1 (Domaine borné ouvert) :</strong>\n  Considérons $f_n(x) = x^n$ sur $D = [0, 1[$.\n  Tout segment inclus dans $[0, 1[$ est contenu dans un segment de la forme $[0, a]$ avec $0 < a < 1$.\n  D'après l'exercice 3, $(f_n)$ converge uniformément vers 0 sur tout $[0, a]$ car $\\sup_{[0, a]} x^n = a^n \\to 0$.\n  Pourtant, sur $D = [0, 1[$, $\\sup_{x \\in [0, 1[} x^n = 1 \\not\\to 0$ : la convergence N'EST PAS uniforme sur $D$.</li>\n  <li><strong>Contre-exemple 2 (Domaine non borné) :</strong>\n  Considérons $f_n(x) = \\frac{x}{n}$ sur $D = [0, +\\infty[$.\n  Sur tout segment $[a, b] \\subset [0, +\\infty[$, on a $\\sup_{x \\in [a, b]} \\frac{x}{n} = \\frac{b}{n} \\xrightarrow[n \\to +\\infty]{} 0$ (la convergence est uniforme sur tout segment).\n  Pourtant, sur tout $D = [0, +\\infty[$, la convergence n'est pas uniforme (exercice 5b).</li>\n</ul>\nCes contre-exemples démontrent l'importance capitale de distinguer la <em>convergence uniforme locale (sur les compacts)</em> de la <em>convergence uniforme globale</em>. ■"
            }
          ]
        }
      ],
      "breadcrumb": "MAT201 Seriler",
      "concepts": [
        "convergence_uniforme_sup",
        "continuite_uniforme"
      ],
      "theoryPages": [
        {
          "title": "1. Noktasal Yakınsaklık vs Düzgün Yakınsaklık",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 5 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">Fonksiyon Dizileri: Noktasal vs Düzgün Yakınsaklık</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Sayı dizilerinde her terim bir sayı iken, fonksiyon dizilerinde $(f_n)$ her terim bir fonksiyondur. Noktasal yakınsaklıkta $x$ sabitlenir; düzgün yakınsaklıkta ise fonksiyonun bütün tanım kümesindeki davranışı tek bir hızla kontrol edilir.\n</p>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Noktasal Yakınsaklık (Convergence Simple - CVS)</div>\n  <div class=\"theory-box-body\">\n    <p>$I$ kümesinde tanımlı $(f_n)$ dizisi için, her sabit $x \\in I$ noktasında $(f_n(x))$ sayı dizisi bir $f(x)$ değerine yakınsıyorsa $f_n \\xrightarrow{CVS} f$ denir:</p>\n    $$ \\forall x \\in I, \\quad \\lim_{n\\to+\\infty} f_n(x) = f(x) $$\n  </div>\n</div>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Düzgün Yakınsaklık (Convergence Uniforme - CVU)</div>\n  <div class=\"theory-box-body\">\n    <p>$(f_n)$ dizisinin $f$'e düzgün yakınsaması, aralarındaki farkın tüm küme üzerindeki supremumunun $0$'a gitmesidir:</p>\n    $$ \\|f_n - f\\|_{\\infty, I} = \\sup_{x\\in I} |f_n(x) - f(x)| \\xrightarrow[n\\to+\\infty]{} 0 $$\n    <p><em>Hiyerarşi:</em> Düzgün Yakınsaklık her zaman Noktasal Yakınsaklığı gerektirir ($CVU \\implies CVS$). Ancak tersi doğru değildir!</p>\n  </div>\n</div>\n"
        },
        {
          "title": "2. Sürekliliğin Korunması & Düzgün Yakınsaklığı Çürütme",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">DÜZGÜN YAKINSAKLIK TEOREMLERİ</span>\n  <h2 class=\"theory-title\">Sürekliliğin Korunması &amp; Düzgün Yakınsaklığı Çürütme</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Teorem: Sürekliliğin Korunması (Théorème de Continuité)</div>\n  <div class=\"theory-box-body\">\n    <p>Her bir $f_n$ fonksiyonu $I$ üzerinde sürekli olsun. Eğer $f_n \\xrightarrow{CVU} f$ ise, limit fonksiyonu $f$ de $I$ üzerinde <strong>kesinlikle süreklidir</strong>.</p>\n    <div style=\"margin-top: 10px; padding: 12px 14px; border-left: 3px solid #ef4444; background: var(--bg-card); border-radius: 4px;\">\n      <strong>⚠️ Sınavda CVU Çürütmenin 1 Numaralı Yolu (Karşıt Ters):</strong><br>\n      Eğer her $f_n$ sürekli iken noktasal limit $f$ <em>süreksiz</em> çıkıyorsa, yakınsaklık o aralıkta <strong>DÜZGÜN OLAMAZ (non uniforme)</strong>!\n    </div>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Suite Testi ile CVU Çürütme (Critère des Suites)</div>\n  <div class=\"theory-box-body\">\n    <p>Eğer tanım kümesinde öyle bir $(x_n)_{n\\ge 1}$ dizisi bulunabilirse ki:</p>\n    $$ |f_n(x_n) - f(x_n)| \\not\\to 0 \\quad (n\\to+\\infty) $$\n    <p>o zaman $(f_n)$ dizisi $f$'e düzgün yakınsayamaz. Bu yöntem tepe noktası kayan fonksiyonlarda standart sınav silahıdır.</p>\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 5 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">Fonksiyon Dizileri: Noktasal vs Düzgün Yakınsaklık</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Sayı dizilerinde her terim bir sayı iken, fonksiyon dizilerinde $(f_n)$ her terim bir fonksiyondur. Noktasal yakınsaklıkta $x$ sabitlenir; düzgün yakınsaklıkta ise fonksiyonun bütün tanım kümesindeki davranışı tek bir hızla kontrol edilir.\n</p>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Noktasal Yakınsaklık (Convergence Simple - CVS)</div>\n  <div class=\"theory-box-body\">\n    <p>$I$ kümesinde tanımlı $(f_n)$ dizisi için, her sabit $x \\in I$ noktasında $(f_n(x))$ sayı dizisi bir $f(x)$ değerine yakınsıyorsa $f_n \\xrightarrow{CVS} f$ denir:</p>\n    $$ \\forall x \\in I, \\quad \\lim_{n\\to+\\infty} f_n(x) = f(x) $$\n  </div>\n</div>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Düzgün Yakınsaklık (Convergence Uniforme - CVU)</div>\n  <div class=\"theory-box-body\">\n    <p>$(f_n)$ dizisinin $f$'e düzgün yakınsaması, aralarındaki farkın tüm küme üzerindeki supremumunun $0$'a gitmesidir:</p>\n    $$ \\|f_n - f\\|_{\\infty, I} = \\sup_{x\\in I} |f_n(x) - f(x)| \\xrightarrow[n\\to+\\infty]{} 0 $$\n    <p><em>Hiyerarşi:</em> Düzgün Yakınsaklık her zaman Noktasal Yakınsaklığı gerektirir ($CVU \\implies CVS$). Ancak tersi doğru değildir!</p>\n  </div>\n</div>\n\n<hr style='margin: 36px 0; border: none; border-top: 1px dashed var(--border-subtle);'>\n\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">DÜZGÜN YAKINSAKLIK TEOREMLERİ</span>\n  <h2 class=\"theory-title\">Sürekliliğin Korunması &amp; Düzgün Yakınsaklığı Çürütme</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Teorem: Sürekliliğin Korunması (Théorème de Continuité)</div>\n  <div class=\"theory-box-body\">\n    <p>Her bir $f_n$ fonksiyonu $I$ üzerinde sürekli olsun. Eğer $f_n \\xrightarrow{CVU} f$ ise, limit fonksiyonu $f$ de $I$ üzerinde <strong>kesinlikle süreklidir</strong>.</p>\n    <div style=\"margin-top: 10px; padding: 12px 14px; border-left: 3px solid #ef4444; background: var(--bg-card); border-radius: 4px;\">\n      <strong>⚠️ Sınavda CVU Çürütmenin 1 Numaralı Yolu (Karşıt Ters):</strong><br>\n      Eğer her $f_n$ sürekli iken noktasal limit $f$ <em>süreksiz</em> çıkıyorsa, yakınsaklık o aralıkta <strong>DÜZGÜN OLAMAZ (non uniforme)</strong>!\n    </div>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Suite Testi ile CVU Çürütme (Critère des Suites)</div>\n  <div class=\"theory-box-body\">\n    <p>Eğer tanım kümesinde öyle bir $(x_n)_{n\\ge 1}$ dizisi bulunabilirse ki:</p>\n    $$ |f_n(x_n) - f(x_n)| \\not\\to 0 \\quad (n\\to+\\infty) $$\n    <p>o zaman $(f_n)$ dizisi $f$'e düzgün yakınsayamaz. Bu yöntem tepe noktası kayan fonksiyonlarda standart sınav silahıdır.</p>\n  </div>\n</div>\n"
    },
    "seriler_mod6": {
      "id": "seriler_mod6",
      "title": "Modül 6: TD 6 - Suites et Séries de Fonctions (Fonksiyon Serileri & İleri Düzey)",
      "shortTitle": "TD-6: Fonksiyon Serileri",
      "badge": "TD 6",
      "description": "Galatasaray Üniversitesi MAT201 TD 6 (TD 5 suite) çalışma föyündeki 6 sorunun eksiksiz çözümü: Noktasal ve düzgün yakınsaklık, süreklilik aktarımı çelişkisi, değişken tepe noktalı diziler (1/e limiti), düzgün Cauchy kriteri, 4 fonksiyon serisi yakınsaklık türü ve 8 büyük Vrai/Faux teoremi.",
      "exercises": [
        {
          "id": "s6_ex1",
          "name": "TD 6 • Ex 1 : Convergence Simple et Uniforme",
          "subtitle": "Temel Fonksiyon Dizilerinde Noktasal ve Düzgün Yakınsaklık Analizi",
          "tag": "TD 6",
          "concepts": [
            "convergence_uniforme_sup"
          ],
          "enonce": "<strong>TD 6 • Exercice 1 :</strong><br>\nPour chacune des suites de fonctions suivantes, déterminer la limite simple, puis étudier la convergence uniforme sur le domaine indiqué :\n$$ (a) \\quad f_n(x) = \\frac{x}{1+nx}, \\quad x \\in [0, 1] $$\n$$ (b) \\quad f_n(x) = \\frac{x}{n+x}, \\quad x \\in [0, +\\infty[ $$\n$$ (c) \\quad f_n(x) = \\frac{x^2}{n+x^2}, \\quad x \\in \\mathbb{R} $$",
          "hint": "(a) $f_n'(x) > 0$ olduğu için fonksiyon artandır, maksimumu $x=1$'de alır: $\\sup = 1/(1+n) \\to 0$ (düzgün). (b) Sınırsız aralıkta $x_n = n$ suite test'i ile $\\sup \\to 1 \\ne 0$. (c) $\\mathbb{R}$'de $x_n = \\sqrt{n}$ suite test'i ile $\\sup \\to 1 \\ne 0$.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Cas a) — f_n(x) = x / (1 + nx) sur [0, 1]",
              "content": "<p><strong>Limite simple :</strong>\nSoit $x \\in [0, 1]$ fixé.\n- Si $x = 0$, $f_n(0) = 0$ pour tout $n$, donc $\\lim f_n(0) = 0$.\n- Si $x \\in ]0, 1]$, $f_n(x) \\sim \\frac{x}{nx} = \\frac{1}{n} \\xrightarrow[n \\to +\\infty]{} 0$.\nLa limite simple est la fonction identiquement nulle $f(x) = 0$ sur $[0, 1]$.\n<p><strong>Convergence uniforme :</strong>\nCalculons la dérivée de $f_n$ par rapport à $x$ :\n$$ f_n'(x) = \\frac{1 \\cdot (1 + nx) - x \\cdot n}{(1 + nx)^2} = \\frac{1}{(1 + nx)^2} > 0 $$\nLa fonction $f_n$ est strictement croissante sur $[0, 1]$. Son maximum est donc atteint en $x = 1$ :\n$$ \\sup_{x \\in [0, 1]} |f_n(x) - f(x)| = \\sup_{x \\in [0, 1]} f_n(x) = f_n(1) = \\frac{1}{1 + n} $$\nPassons à la limite :\n$$ \\lim_{n \\to +\\infty} \\sup_{x \\in [0, 1]} |f_n(x) - f(x)| = \\lim_{n \\to +\\infty} \\frac{1}{1 + n} = 0 $$\nPar conséquent, la suite $(f_n)$ <strong>converge uniformément vers 0 sur $[0, 1]$</strong>."
            },
            {
              "title": "Étape 2 : Cas b) — f_n(x) = x / (n + x) sur [0, +∞[",
              "content": "<p><strong>Limite simple :</strong>\nPour chaque $x \\in [0, +\\infty[$ fixé :\n$$ \\lim_{n \\to +\\infty} \\frac{x}{n + x} = 0 \\implies f(x) = 0 \\quad \\text{sur } [0, +\\infty[ $$\n<p><strong>Convergence uniforme :</strong>\nCalculons la borne supérieure de l'écart sur $[0, +\\infty[$ :\nLa dérivée est $f_n'(x) = \\frac{n}{(n+x)^2} > 0$, donc $f_n$ est croissante. Sa borne supérieure est atteinte à l'infini :\n$$ \\sup_{x \\in [0, +\\infty[} |f_n(x) - 0| = \\lim_{x \\to +\\infty} \\frac{x}{n + x} = 1 $$\nComme cette borne supérieure vaut $1 \\ne 0$ pour tout $n$, la convergence n'est pas uniforme.\n<p><strong>Suite test explicite :</strong>\nPosons $x_n = n \\in [0, +\\infty[$. Alors :\n$$ |f_n(x_n) - f(x_n)| = f_n(n) = \\frac{n}{n + n} = \\frac{1}{2} \\xrightarrow[n \\to +\\infty]{} \\frac{1}{2} \\ne 0 $$\nLa suite $(f_n)$ <strong>ne converge pas uniformément sur $[0, +\\infty[$</strong> (mais elle converge uniformément sur tout segment compact $[0, M]$)."
            },
            {
              "title": "Étape 3 : Cas c) — f_n(x) = x² / (n + x²) sur ℝ",
              "content": "<p><strong>Limite simple :</strong>\nPour tout $x \\in \\mathbb{R}$ fixé :\n$$ \\lim_{n \\to +\\infty} \\frac{x^2}{n + x^2} = 0 \\implies f(x) = 0 \\quad \\text{sur } \\mathbb{R} $$\n<p><strong>Convergence uniforme :</strong>\nPar symétrie ($f_n$ est paire) et croissance en $|x|$ :\n$$ \\sup_{x \\in \\mathbb{R}} \\frac{x^2}{n + x^2} = \\lim_{x \\to \\pm\\infty} \\frac{x^2}{n + x^2} = 1 \\ne 0 $$\n<p><strong>Suite test explicite :</strong>\nChoisissons la suite de points $x_n = \\sqrt{n} \\in \\mathbb{R}$.\nCalculons l'écart :\n$$ |f_n(x_n) - f(x_n)| = f_n(\\sqrt{n}) = \\frac{(\\sqrt{n})^2}{n + (\\sqrt{n})^2} = \\frac{n}{n + n} = \\frac{1}{2} $$\nPuisque $\\lim_{n \\to +\\infty} \\frac{1}{2} = \\frac{1}{2} \\ne 0$, la suite $(f_n)$ <strong>ne converge pas uniformément sur $\\mathbb{R}$</strong> (bien qu'elle converge uniformément sur tout segment borné $[-M, M]$). ■"
            }
          ]
        },
        {
          "id": "s6_ex2",
          "name": "TD 6 • Ex 2 : Convergence Uniforme et Continuité",
          "subtitle": "Süreklilik Aktarımı ve Düzgün Yakınsaklığın Reddi (f_n(x) = nx / (1+nx))",
          "tag": "TD 6",
          "concepts": [
            "convergence_uniforme_sup"
          ],
          "enonce": "<strong>TD 6 • Exercice 2 :</strong><br>\nOn considère la suite de fonctions définies sur $[0, 1]$ par :\n$$ f_n(x) = \\frac{nx}{1 + nx} $$\n(1) Déterminer la limite simple $f$ de la suite $(f_n)$ sur $[0, 1]$.<br>\n(2) La fonction $f$ est-elle continue sur $[0, 1]$ ?<br>\n(3) En déduire que la convergence n'est pas uniforme sur $[0, 1]$.<br>\n(4) Retrouver ce résultat en calculant explicitement $\\sup_{x \\in [0, 1]} |f_n(x) - f(x)|$.<br>\n(5) Montrer que la convergence est uniforme sur $[a, 1]$ pour tout $a \\in ]0, 1[$.",
          "hint": "Noktasal limit $x=0$'da 0 iken, $x > 0$ için $1$'dir. Limit fonksiyonu 0 noktasında süreksizdir! Süreklilik teoreminden $[0, 1]$'de düzgün yakınsaklık hemen çürütülür. $[a, 1]$ aralığında ise $|f_n(x) - 1| = \\frac{1}{1+nx} \\le \\frac{1}{1+na} \\to 0$.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Parties (1), (2) et (3) — Limite Simple et Continuité",
              "content": "<p><strong>(1) Limite simple sur $[0, 1]$ :</strong>\n- Pour $x = 0$ : $f_n(0) = \\frac{0}{1+0} = 0 \\xrightarrow[n \\to +\\infty]{} 0$.\n- Pour $x \\in ]0, 1]$ : factorisons par $nx$ :\n$$ f_n(x) = \\frac{nx}{nx \\left(\\frac{1}{nx} + 1\\right)} = \\frac{1}{1 + \\frac{1}{nx}} $$\nComme $x > 0$, $\\frac{1}{nx} \\xrightarrow[n \\to +\\infty]{} 0$, d'où $\\lim_{n \\to +\\infty} f_n(x) = 1$.\nLa fonction limite simple est donc :\n$$ f(x) = \\begin{cases} 0 & \\text{si } x = 0 \\\\ 1 & \\text{si } x \\in ]0, 1] \\end{cases} $$\n<p><strong>(2) Continuité de $f$ :</strong>\nLa limite à droite en 0 est $\\lim_{x \\to 0^+} f(x) = 1$, alors que la valeur en 0 est $f(0) = 0$.\nPuisque $\\lim_{x \\to 0^+} f(x) \\ne f(0)$, la fonction limite $f$ <strong>n'est pas continue en 0</strong>, donc elle n'est pas continue sur $[0, 1]$.\n<p><strong>(3) Déduction de la non-uniformité :</strong>\nPour tout $n \\ge 1$, la fonction $f_n$ est continue sur $[0, 1]$.\nD'après le <strong>théorème de continuité de la limite uniforme</strong>, si $(f_n)$ convergeait uniformément vers $f$ sur $[0, 1]$, alors $f$ serait obligatoirement continue sur $[0, 1]$.\nPuisque $f$ est discontinue, la suite $(f_n)$ <strong>NE CONVERGE PAS uniformément sur $[0, 1]$</strong>."
            },
            {
              "title": "Étape 2 : Partie (4) — Retrouver le Résultat par Calcul Direct du Supremum",
              "content": "<p>Calculons directement l'écart $|f_n(x) - f(x)|$ sur $[0, 1]$ :\n- Pour $x = 0$ : $|f_n(0) - f(0)| = |0 - 0| = 0$.\n- Pour $x \\in ]0, 1]$ :\n$$ |f_n(x) - f(x)| = \\left| \\frac{nx}{1 + nx} - 1 \\right| = \\left| \\frac{nx - (1 + nx)}{1 + nx} \\right| = \\frac{1}{1 + nx} $$\nCalculons la borne supérieure sur $[0, 1]$ :\n$$ \\sup_{x \\in [0, 1]} |f_n(x) - f(x)| = \\sup_{x \\in ]0, 1]} \\frac{1}{1 + nx} = \\lim_{x \\to 0^+} \\frac{1}{1 + nx} = \\frac{1}{1 + 0} = 1 $$\nLa quantité reste strictement égale à 1 pour tout $n \\ge 1$ :\n$$ \\lim_{n \\to +\\infty} \\sup_{x \\in [0, 1]} |f_n(x) - f(x)| = 1 \\ne 0 $$\nOn retrouve ainsi immédiatement que la convergence n'est pas uniforme sur $[0, 1]$."
            },
            {
              "title": "Étape 3 : Partie (5) — Convergence Uniforme sur [a, 1] (a > 0)",
              "content": "<p>Soit $a \\in ]0, 1[$ fixé.\nSur l'intervalle $[a, 1]$, la limite simple est $f(x) = 1$.\nPour tout $x \\in [a, 1]$, on a $x \\ge a > 0$, donc $1 + nx \\ge 1 + na$.\nPar passage à l'inverse :\n$$ |f_n(x) - f(x)| = \\frac{1}{1 + nx} \\le \\frac{1}{1 + na} $$\nCette majoration est totalement indépendante de $x \\in [a, 1]$.\nPrenons le supremum sur $[a, 1]$ :\n$$ \\sup_{x \\in [a, 1]} |f_n(x) - f(x)| \\le \\frac{1}{1 + na} $$\nPuisque $a > 0$, quand $n \\to +\\infty$ :\n$$ \\lim_{n \\to +\\infty} \\frac{1}{1 + na} = 0 $$\nPar conséquent, la suite $(f_n)$ <strong>converge uniformément vers 1 sur $[a, 1]$</strong> pour tout $a \\in ]0, 1[$. ■"
            }
          ]
        },
        {
          "id": "s6_ex3",
          "name": "TD 6 • Ex 3 : Suite de Fonctions à Maximum Variable",
          "subtitle": "Türevle Tepe Noktası Analizi (f_n(x) = nx(1-x)ⁿ ve Supremum Limiti 1/e)",
          "tag": "TD 6",
          "concepts": [
            "convergence_uniforme_sup"
          ],
          "enonce": "<strong>TD 6 • Exercice 3 :</strong><br>\nPour tout $n \\ge 1$, on pose :\n$$ f_n(x) = n x (1 - x)^n, \\qquad x \\in [0, 1] $$\n(1) Déterminer la limite simple de la suite $(f_n)$ sur $[0, 1]$.<br>\n(2) Étudier les variations de $f_n$ et déterminer son maximum sur $[0, 1]$.<br>\n(3) La convergence est-elle uniforme sur $[0, 1]$ ?<br>\n(4) Montrer que la convergence est uniforme sur $[a, 1]$ pour tout $a \\in ]0, 1[$.",
          "hint": "Türev: $f_n'(x) = n(1-x)^{n-1}(1 - (n+1)x)$. Tepe noktası $x_n = \\frac{1}{n+1}$ noktasındadır. Maksimum değer $M_n = \\frac{n}{n+1}(1 - \\frac{1}{n+1})^n \\to 1/e \\ne 0$. Supremum sıfıra gitmediği için $[0, 1]$'de düzgün yakınsak DEĞİLDİR!",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (1) — Limite Simple sur [0, 1]",
              "content": "<p>Soit $x \\in [0, 1]$ fixé :\n- Si $x = 0$, $f_n(0) = n \\times 0 \\times 1^n = 0 \\to 0$.\n- Si $x = 1$, $f_n(1) = n \\times 1 \\times 0^n = 0 \\to 0$.\n- Si $x \\in ]0, 1[$, posons $q = 1 - x$. Puisque $x \\in ]0, 1[$, on a $0 < q < 1$.\nPar croissances comparées, une suite exponentielle de base strictement inférieure à 1 l'emporte sur toute puissance polynomiale :\n$$ \\lim_{n \\to +\\infty} n q^n = 0 \\implies \\lim_{n \\to +\\infty} n x (1 - x)^n = 0 $$\nAinsi, la limite simple est la fonction nulle sur tout $[0, 1]$ :\n$$ f(x) = 0 \\quad \\text{pour tout } x \\in [0, 1] $$"
            },
            {
              "title": "Étape 2 : Partie (2) — Variations et Calcul du Maximum",
              "content": "<p>Pour tout $n \\ge 1$, la fonction $f_n$ est dérivable sur $[0, 1]$.\nCalculons sa dérivée $f_n'(x)$ à l'aide de la règle du produit :\n$$ f_n'(x) = n \\left[ 1 \\cdot (1 - x)^n + x \\cdot n(1 - x)^{n-1}(-1) \\right] = n (1 - x)^{n-1} \\left[ (1 - x) - n x \\right] $$\n$$ f_n'(x) = n (1 - x)^{n-1} [1 - (n + 1)x] $$\nÉtudions le signe de $f_n'(x)$ sur $[0, 1]$ :\nPour $x \\in [0, 1[$, $n(1-x)^{n-1} > 0$. Le signe de la dérivée est donc celui de $1 - (n+1)x$ :\n$$ f_n'(x) = 0 \\iff x = x_n = \\frac{1}{n + 1} \\in [0, 1] $$\n- Pour $x \\in [0, x_n]$, $f_n'(x) \\ge 0$ ($f_n$ est croissante).\n- Pour $x \\in [x_n, 1]$, $f_n'(x) \\le 0$ ($f_n$ est décroissante).\nLe maximum de $f_n$ sur $[0, 1]$ est donc atteint en $x_n = \\frac{1}{n+1}$ :\n$$ M_n = f_n(x_n) = n \\left(\\frac{1}{n + 1}\\right) \\left(1 - \\frac{1}{n + 1}\\right)^n = \\frac{n}{n + 1} \\left(1 - \\frac{1}{n + 1}\\right)^n $$"
            },
            {
              "title": "Étape 3 : Partie (3) — Étude de la Convergence Uniforme sur [0, 1]",
              "content": "<p>Calculons la limite du maximum $M_n$ quand $n \\to +\\infty$ :\n$$ \\lim_{n \\to +\\infty} \\frac{n}{n + 1} = 1 $$\nUtilisons la limite fondamentale usuelle $\\lim_{n \\to +\\infty} \\left(1 - \\frac{1}{n+1}\\right)^n = e^{-1} = \\frac{1}{e}$ :\nEn effet :\n$$ \\left(1 - \\frac{1}{n+1}\\right)^n = \\exp\\left( n \\ln\\left(1 - \\frac{1}{n+1}\\right) \\right) \\sim \\exp\\left( n \\left(-\\frac{1}{n+1}\\right) \\right) \\xrightarrow[n \\to +\\infty]{} e^{-1} = \\frac{1}{e} $$\nPar produit de limites :\n$$ \\lim_{n \\to +\\infty} \\sup_{x \\in [0, 1]} |f_n(x) - f(x)| = \\lim_{n \\to +\\infty} M_n = 1 \\times \\frac{1}{e} = \\frac{1}{e} \\approx 0.368 $$\nPuisque la borne supérieure tend vers $\\frac{1}{e} \\ne 0$, <strong>la suite $(f_n)$ NE CONVERGE PAS uniformément sur $[0, 1]$</strong>."
            },
            {
              "title": "Étape 4 : Partie (4) — Convergence Uniforme sur [a, 1] (a > 0)",
              "content": "<p>Soit $a \\in ]0, 1[$ fixé.\nPuisque le point de maximum $x_n = \\frac{1}{n+1} \\to 0$, il existe un entier $N_0 \\in \\mathbb{N}$ tel que pour tout $n \\ge N_0$ :\n$$ x_n = \\frac{1}{n+1} < a $$\nPar conséquent, pour tout $n \\ge N_0$, la fonction $f_n$ est <strong>strictement décroissante sur l'intervalle $[a, 1]$</strong> !\nSon maximum sur $[a, 1]$ est donc atteint au bord gauche $x = a$ :\n$$ \\sup_{x \\in [a, 1]} |f_n(x) - 0| = f_n(a) = n a (1 - a)^n $$\nPuisque $a \\in ]0, 1[$, on a $0 < 1 - a < 1$. Par croissances comparées :\n$$ \\lim_{n \\to +\\infty} n a (1 - a)^n = 0 $$\nAinsi :\n$$ \\lim_{n \\to +\\infty} \\sup_{x \\in [a, 1]} |f_n(x) - 0| = 0 $$\nLa suite $(f_n)$ <strong>converge uniformément vers 0 sur $[a, 1]$</strong> pour tout $a \\in ]0, 1[$. ■"
            }
          ]
        },
        {
          "id": "s6_ex4",
          "name": "TD 6 • Ex 4 : Critère de Cauchy Uniforme",
          "subtitle": "Düzgün Cauchy Kriteri ve Fonksiyon Serileri Yakınsaklığı",
          "tag": "TD 6",
          "concepts": [
            "critere_cauchy_racine",
            "convergence_uniforme_sup"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Hatırlatma (Rappel) : Düzgün Cauchy Kriteri (Critère de Cauchy Uniforme)</div><div class=\"theory-box-body\">\nUne suite de fonctions $(f_n)$ converge uniformément sur $D$ si et seulement si elle est uniformément de Cauchy sur $D$, c'est-à-dire :\n$$ \\forall \\varepsilon > 0, \\quad \\exists N \\in \\mathbb{N}, \\quad \\forall m > n \\ge N, \\quad \\sup_{x \\in D} |f_m(x) - f_n(x)| < \\varepsilon $$\n</div></div>\n<strong>TD 6 • Exercice 4 :</strong><br>\n(1) Soit $(f_n)$ une suite de fonctions définies sur un ensemble non-vide $D$. Montrer que la condition $\\sup_{x \\in D} |f_{n+1}(x) - f_n(x)| \\xrightarrow[n \\to +\\infty]{} 0$ <strong>ne suffit pas</strong> à garantir que $(f_n)$ est uniformément de Cauchy sur $D$.<br>\n(2) Pour $n \\ge 1$, on considère la suite de fonctions définies sur $[0, 1]$ par :\n$$ f_n(x) = \\sum_{k=1}^n \\frac{x^k}{k^2} $$\nMontrer, à l'aide du critère de Cauchy uniforme, que $(f_n)$ converge uniformément sur $[0, 1]$ sans chercher à déterminer sa limite.<br>\n(3) On considère la série de fonctions $\\sum_{n=1}^{+\\infty} \\frac{x^n}{n}$ avec $x \\in [0, 1[$. Montrer, à l'aide du critère de Cauchy uniforme, que cette série ne converge pas uniformément sur $[0, 1[$.",
          "hint": "(1) Harmonik serinin kısmi toplamlarını düşün: $H_n = \\sum_{k=1}^n 1/k$. $|H_{n+1}-H_n| = 1/(n+1) \\to 0$, ama $H_{2n}-H_n \\ge 1/2 \\not\\to 0$. (2) Riemann serisi kalıntısıyla sınırla: $\\sum_{k=n+1}^m x^k/k^2 \\le \\sum_{k=n+1}^\\infty 1/k^2 \\to 0$.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Partie (1) — Insuffisance de la Condition |f_{n+1} - f_n| → 0",
              "content": "<p>Considérons la suite de fonctions constantes sur $D$ définie par les sommes partielles de la série harmonique :\n$$ f_n(x) = \\sum_{k=1}^n \\frac{1}{k} = H_n \\quad \\text{pour tout } x \\in D $$\nCalculons la différence entre deux termes consécutifs :\n$$ |f_{n+1}(x) - f_n(x)| = H_{n+1} - H_n = \\frac{1}{n+1} $$\nEn passant à la borne supérieure sur $D$ :\n$$ \\sup_{x \\in D} |f_{n+1}(x) - f_n(x)| = \\frac{1}{n+1} \\xrightarrow[n \\to +\\infty]{} 0 $$\nLa condition proposée est donc parfaitement satisfaite.\nPourtant, choisissons $m = 2n$. Alors pour tout $x \\in D$ :\n$$ |f_{2n}(x) - f_n(x)| = \\sum_{k=n+1}^{2n} \\frac{1}{k} \\ge \\sum_{k=n+1}^{2n} \\frac{1}{2n} = n \\times \\frac{1}{2n} = \\frac{1}{2} $$\nEn passant au supremum :\n$$ \\sup_{x \\in D} |f_{2n}(x) - f_n(x)| \\ge \\frac{1}{2} \\quad \\text{pour tout } n \\ge 1 $$\nPour $\\varepsilon = \\frac{1}{4} > 0$, il est impossible de rendre cette quantité inférieure à $\\varepsilon$ pour $n$ grand.\nLa suite $(f_n)$ n'est donc <strong>pas uniformément de Cauchy</strong> (elle diverge même vers $+\\infty$).\nLa condition $\\sup |f_{n+1}-f_n| \\to 0$ est donc <strong>absolument insuffisante</strong>."
            },
            {
              "title": "Étape 2 : Partie (2) — Convergence Uniforme par Cauchy de ∑ xᵏ / k² sur [0, 1]",
              "content": "<p>Soient $m, n \\in \\mathbb{N}$ deux entiers avec $m > n \\ge 1$.\nPour tout $x \\in [0, 1]$, calculons l'écart entre les sommes partielles :\n$$ |f_m(x) - f_n(x)| = \\left| \\sum_{k=n+1}^m \\frac{x^k}{k^2} \\right| = \\sum_{k=n+1}^m \\frac{x^k}{k^2} $$\nPuisque $x \\in [0, 1]$, on a $0 \\le x^k \\le 1^k = 1$ pour tout $k \\ge 1$.\nMajorer terme à terme :\n$$ |f_m(x) - f_n(x)| \\le \\sum_{k=n+1}^m \\frac{1}{k^2} \\le \\sum_{k=n+1}^{+\\infty} \\frac{1}{k^2} $$\nCette majoration est <em>totalement indépendante de $x \\in [0, 1]$</em>. Prenons le supremum sur $[0, 1]$ :\n$$ \\sup_{x \\in [0, 1]} |f_m(x) - f_n(x)| \\le \\sum_{k=n+1}^{+\\infty} \\frac{1}{k^2} = R_n $$\nOr, la série numérique $\\sum_{k=1}^{+\\infty} \\frac{1}{k^2}$ est une série de Riemann convergente ($\\alpha = 2 > 1$).\nPar propriété du reste d'une série numérique convergente :\n$$ \\lim_{n \\to +\\infty} R_n = \\lim_{n \\to +\\infty} \\sum_{k=n+1}^{+\\infty} \\frac{1}{k^2} = 0 $$\nAinsi, pour tout $\\varepsilon > 0$, il existe $N \\in \\mathbb{N}$ tel que pour tout $n \\ge N$, $R_n < \\varepsilon$.\nAlors pour tous $m > n \\ge N$ :\n$$ \\sup_{x \\in [0, 1]} |f_m(x) - f_n(x)| \\le R_n < \\varepsilon $$\nLa suite $(f_n)$ est <strong>uniformément de Cauchy sur $[0, 1]$</strong>.\nD'après le critère de Cauchy uniforme, <strong>la suite $(f_n)$ converge uniformément sur $[0, 1]$</strong>."
            },
            {
              "title": "Étape 3 : Partie (3) — Non-Convergence Uniforme de ∑ xⁿ / n sur [0, 1[",
              "content": "<p>Notons $S_n(x) = \\sum_{k=1}^n \\frac{x^k}{k}$ les sommes partielles de la série sur $D = [0, 1[$.\nChoisissons $m = 2n$. Pour tout $x \\in [0, 1[$ :\n$$ S_{2n}(x) - S_n(x) = \\sum_{k=n+1}^{2n} \\frac{x^k}{k} $$\nPuisque tous les termes sont positifs, calculons la borne supérieure sur $[0, 1[$ en faisant tendre $x \\to 1^-$ :\n$$ \\sup_{x \\in [0, 1[} |S_{2n}(x) - S_n(x)| = \\lim_{x \\to 1^-} \\sum_{k=n+1}^{2n} \\frac{x^k}{k} = \\sum_{k=n+1}^{2n} \\frac{1}{k} $$\nMinorer cette somme finie :\n$$ \\sum_{k=n+1}^{2n} \\frac{1}{k} \\ge \\sum_{k=n+1}^{2n} \\frac{1}{2n} = n \\times \\frac{1}{2n} = \\frac{1}{2} $$\nPar conséquent, pour tout entier $n \\ge 1$ :\n$$ \\sup_{x \\in [0, 1[} |S_{2n}(x) - S_n(x)| \\ge \\frac{1}{2} $$\nPour $\\varepsilon = \\frac{1}{4} > 0$, il n'existe aucun rang $N$ à partir duquel le supremum serait strictement inférieur à $\\varepsilon$.\nLa suite des sommes partielles n'est pas uniformément de Cauchy sur $[0, 1[$.\nPar le critère de Cauchy uniforme, la série $\\sum_{n=1}^{+\\infty} \\frac{x^n}{n}$ <strong>NE CONVERGE PAS uniformément sur $[0, 1[$</strong>. ■"
            }
          ]
        },
        {
          "id": "s6_ex5",
          "name": "TD 6 • Ex 5 : Séries de Fonctions (Convergence Simple, Absolue, Uniforme et Normale)",
          "subtitle": "Fonksiyon Serilerinde 4 Yakınsaklık Türü ve Reste Théorème Kanıtı",
          "tag": "TD 6",
          "concepts": [
            "convergence_uniforme_sup",
            "critere_weierstrass"
          ],
          "enonce": "<div class=\"theory-box thm\"><div class=\"theory-box-title\">Hatırlatma (Rappel) : Fonksiyon Serilerinde Yakınsaklık Hiyerarşisi</div><div class=\"theory-box-body\">\n$$ \\text{Convergence Normale (Weierstrass)} \\implies \\text{Convergence Uniforme} \\implies \\text{Convergence Simple} $$\n$$ \\text{Convergence Normale} \\implies \\text{Convergence Absolue} \\implies \\text{Convergence Simple} $$\n<strong>Théorème du Reste :</strong> $\\sum f_n$ converge uniformément sur $D$ vers $S \\iff \\lim_{N \\to +\\infty} \\sup_{x \\in D} |R_N(x)| = 0$.\n</div></div>\n<strong>TD 6 • Exercice 5 :</strong><br>\nÉtudier la convergence simple, absolue, uniforme et normale des séries suivantes sur les domaines indiqués :\n$$ (a) \\quad \\sum_{n=1}^{+\\infty} \\frac{\\sin(nx)}{n^2}, \\quad x \\in \\mathbb{R} $$\n$$ (b) \\quad \\sum_{n=1}^{+\\infty} \\frac{(-1)^n x}{n}, \\quad x \\in [0, 1] $$\n$$ (c) \\quad \\sum_{n=1}^{+\\infty} \\frac{x}{(1+nx)(1+(n+1)x)}, \\quad x \\in [0, +\\infty[ $$\n<strong>Question Théorique :</strong> Soit $\\sum_{n=1}^{+\\infty} f_n$ convergeant simplement sur $D$, de somme $S$. On note $R_N(x) = S(x) - \\sum_{n=1}^N f_n(x)$. Montrer que la série converge uniformément sur $D$ si et seulement si $\\sup_{x \\in D} |R_N(x)| \\xrightarrow[N \\to +\\infty]{} 0$.",
          "hint": "(a) $|\\sin(nx)| \\le 1$ ile $M_n = 1/n^2$ Weierstrass testinden Normal yakınsar. (b) Leibniz ile düzgün yakınsar ama $\\sum 1/n$ ıraksadığı için normal yakınsamaz! (c) Teleskopik açılım yap: $S_N(x) = \\frac{1}{1+x} - \\frac{1}{1+(N+1)x}$. $S(0)=0$ ve $S(x)=1/(1+x)$ süreksizdir, dolayısıyla düzgün yakınsamaz.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Série (a) — ∑ sin(nx) / n² sur ℝ",
              "content": "<p>Soit $u_n(x) = \\frac{\\sin(nx)}{n^2}$ pour tout $x \\in \\mathbb{R}$.\nCalculons la norme infinie de $u_n$ sur $\\mathbb{R}$ :\n$$ \\|u_n\\|_{\\infty, \\mathbb{R}} = \\sup_{x \\in \\mathbb{R}} \\left| \\frac{\\sin(nx)}{n^2} \\right| = \\frac{\\sup_{x \\in \\mathbb{R}} |\\sin(nx)|}{n^2} = \\frac{1}{n^2} $$\nLa série numérique majorante $\\sum_{n=1}^{+\\infty} \\frac{1}{n^2}$ est une série de Riemann convergente ($\\alpha = 2 > 1$).\nD'après le <strong>critère de Weierstrass (M-test)</strong>, la série $\\sum u_n$ est <strong>normalement convergente</strong> sur $\\mathbb{R}$.\nPar implications fondamentales :\n- Elle est <strong>uniformément convergente</strong> sur $\\mathbb{R}$.\n- Elle est <strong>absolument convergente</strong> en tout point de $\\mathbb{R}$.\n- Elle est <strong>simplement convergente</strong> sur $\\mathbb{R}$.\nDe plus, sa somme $S(x)$ est une fonction continue et $2\\pi$-périodique sur $\\mathbb{R}$."
            },
            {
              "title": "Étape 2 : Série (b) — ∑ (-1)ⁿ x / n sur [0, 1]",
              "content": "<p>Soit $u_n(x) = \\frac{(-1)^n x}{n}$ pour $x \\in [0, 1]$.\n<ul>\n  <li><strong>Convergence simple :</strong>\n  Pour $x = 0$, $u_n(0) = 0$ pour tout $n$, la somme vaut 0.\n  Pour $x \\in ]0, 1]$, c'est une série alternée avec $a_n(x) = \\frac{x}{n} > 0$, strictement décroissante et tendant vers 0. Par Leibniz, la série converge simplement sur $[0, 1]$.</li>\n  <li><strong>Convergence uniforme via le reste alterné :</strong>\n  D'après le théorème des séries alternées, l'erreur commise en approchant la somme par la somme partielle $S_N(x)$ est majorée par la valeur absolue du premier terme négligé :\n  $$ |R_N(x)| = \\left| S(x) - S_N(x) \\right| \\le |u_{N+1}(x)| = \\frac{x}{N+1} $$\n  En passant à la borne supérieure sur $[0, 1]$ :\n  $$ \\sup_{x \\in [0, 1]} |R_N(x)| \\le \\sup_{x \\in [0, 1]} \\frac{x}{N+1} = \\frac{1}{N+1} \\xrightarrow[N \\to +\\infty]{} 0 $$\n  La série converge donc <strong>UNIFORMÉMENT sur $[0, 1]$</strong>.</li>\n  <li><strong>Convergence absolue :</strong>\n  Pour $x \\in ]0, 1]$, $\\sum |u_n(x)| = x \\sum \\frac{1}{n} = +\\infty$ (série harmonique). La série ne converge absolument qu'en $x = 0$.</li>\n  <li><strong>Convergence normale :</strong>\n  $\\|u_n\\|_{\\infty, [0, 1]} = \\sup_{x \\in [0, 1]} \\frac{x}{n} = \\frac{1}{n}$. Comme $\\sum \\frac{1}{n} = +\\infty$, la série <strong>NE CONVERGE PAS normalement sur $[0, 1]$</strong>.\n  <em>(C'est l'archétype d'une série uniformément convergente mais non normalement convergente !)</em></li>\n</ul>"
            },
            {
              "title": "Étape 3 : Série (c) — Télescopage et Rupture de Continuité",
              "content": "<p>Soit $u_n(x) = \\frac{x}{(1+nx)(1+(n+1)x)}$ sur $[0, +\\infty[$.\nDécomposons en éléments simples :\n$$ \\frac{1}{1+nx} - \\frac{1}{1+(n+1)x} = \\frac{(1+(n+1)x) - (1+nx)}{(1+nx)(1+(n+1)x)} = \\frac{x}{(1+nx)(1+(n+1)x)} = u_n(x) $$\nCalculons la somme partielle $S_N(x)$ par télescopage :\n$$ S_N(x) = \\sum_{n=1}^N \\left( \\frac{1}{1+nx} - \\frac{1}{1+(n+1)x} \\right) = \\frac{1}{1+x} - \\frac{1}{1+(N+1)x} $$\nCalculons la somme $S(x) = \\lim_{N \\to +\\infty} S_N(x)$ :\n- Si $x = 0$, $S_N(0) = 0$ pour tout $N$, donc $S(0) = 0$.\n- Si $x > 0$, $\\lim_{N \\to +\\infty} \\frac{1}{1+(N+1)x} = 0$, donc $S(x) = \\frac{1}{1+x}$.\nLa fonction somme $S$ est discontinue en $x = 0$ car $\\lim_{x \\to 0^+} S(x) = 1 \\ne S(0) = 0$.\nChaque terme $u_n$ étant continu sur $[0, +\\infty[$, si la convergence était uniforme, la somme $S$ serait continue.\nPar contraposée, la série <strong>NE CONVERGE PAS uniformément sur $[0, +\\infty[$</strong>."
            },
            {
              "title": "Étape 4 : Démonstration du Théorème Fondamental du Reste",
              "content": "<p><strong>Démonstration de l'équivalence :</strong>\nPar définition, la série de fonctions $\\sum_{n=1}^{+\\infty} f_n$ converge uniformément sur $D$ vers sa somme $S$ si et seulement si la suite de ses sommes partielles $(S_N)_{N \\ge 1}$ converge uniformément vers $S$ sur $D$.\nPar définition de la convergence uniforme d'une suite de fonctions :\n$$ (S_N) \\text{ converge uniformément vers } S \\text{ sur } D \\iff \\lim_{N \\to +\\infty} \\sup_{x \\in D} |S(x) - S_N(x)| = 0 $$\nOr, le reste d'ordre $N$ est par définition $R_N(x) = S(x) - S_N(x)$.\nEn substituant cette égalité :\n$$ \\lim_{N \\to +\\infty} \\sup_{x \\in D} |R_N(x)| = 0 $$\nL'équivalence est ainsi rigoureusement démontrée. ■"
            }
          ]
        },
        {
          "id": "s6_ex6",
          "name": "TD 6 • Ex 6 : 8 Propositions Fondamentales Vrai ou Faux",
          "subtitle": "Meral Hoca'nın Sınav Arşivi: 8 Büyük Teorem, İspatlar ve Karşıt Örnekler",
          "tag": "TD 6",
          "concepts": [
            "convergence_uniforme_sup",
            "critere_weierstrass"
          ],
          "enonce": "<strong>TD 6 • Exercice 6 (Vrai ou Faux) :</strong><br>\nPour chacune des affirmations suivantes, déterminer si elle est vraie ou fausse. Justifier toute réponse affirmative par une démonstration et toute réponse négative par un contre-exemple explicite :<br>\n(1) Si une suite de fonctions continues converge simplement alors sa limite est continue.<br>\n(2) Si une suite de fonctions converge simplement vers une fonction continue alors la convergence est uniforme.<br>\n(3) Si une suite de fonctions converge uniformément sur tout segment de $]0, 1[$ alors elle converge uniformément sur $]0, 1[$.<br>\n(4) Si une suite de fonctions converge uniformément sur $D$ alors elle converge uniformément sur toute partie $A \\subset D$.<br>\n(5) Si une série de fonctions converge absolument en tout point de $D$ alors elle converge uniformément sur $D$.<br>\n(6) Si une série de fonctions converge normalement sur $D$ alors elle converge uniformément sur $D$.<br>\n(7) Si une série de fonctions converge uniformément sur $D$ alors elle converge normalement sur $D$.<br>\n(8) Si une série $\\sum f_n$ converge uniformément sur $D$ alors la suite $(f_n)$ converge uniformément vers zéro sur $D$.",
          "hint": "Bu 8 soru Galatasaray Üniversitesi MAT201 vize ve finallerinin klasik doğru/yanlış havuzudur. Her yanlış için klasik bir karşıt örnek ($x^n$, $\\frac{nx}{1+n^2x^2}$, $\\sum \\frac{(-1)^n x}{n}$) ezberlenmelidir.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Proposition 1 — Fonctions Continues et Limite Simple",
              "content": "<p><strong>Proposition 1 : « Si une suite de fonctions continues converge simplement alors sa limite est continue. »</strong><br>\n<span style=\"color: #ef4444; font-weight: 700; font-size: 1.1rem;\">FAUX</span>\n<p><strong>Contre-exemple classique :</strong>\nPosons $f_n(x) = x^n$ sur le segment $[0, 1]$.\nChaque fonction $f_n$ est polynomiale, donc continue sur $[0, 1]$.\nPourtant, sa limite simple est la fonction $f$ définie par :\n$$ f(x) = \\begin{cases} 0 & \\text{si } x \\in [0, 1[ \\\\ 1 & \\text{si } x = 1 \\end{cases} $$\nCette fonction $f$ est discontinue en 1 car $\\lim_{x \\to 1^-} f(x) = 0 \\ne f(1) = 1$.\n<em>Remarque :</em> Pour garantir la continuité de la limite, la convergence UNIFORME est indispensable."
            },
            {
              "title": "Étape 2 : Proposition 2 — Limite Continue et Convergence Uniforme",
              "content": "<p><strong>Proposition 2 : « Si une suite de fonctions converge simplement vers une fonction continue alors la convergence est uniforme. »</strong><br>\n<span style=\"color: #ef4444; font-weight: 700; font-size: 1.1rem;\">FAUX</span>\n<p><strong>Contre-exemple :</strong>\nConsidérons $f_n(x) = \\frac{nx}{1 + n^2 x^2}$ sur $[0, 1]$.\nLa limite simple est la fonction nulle $f(x) = 0$ pour tout $x \\in [0, 1]$, qui est parfaitement continue sur tout $[0, 1]$.\nCependant, en $x_n = \\frac{1}{n} \\in [0, 1]$ :\n$$ f_n(x_n) = \\frac{1}{1 + 1} = \\frac{1}{2} \\implies \\sup_{x \\in [0, 1]} |f_n(x) - f(x)| \\ge \\frac{1}{2} $$\nLe supremum ne tend pas vers 0, donc la convergence n'est pas uniforme."
            },
            {
              "title": "Étape 3 : Proposition 3 — Convergence Uniforme Locale vs Globale",
              "content": "<p><strong>Proposition 3 : « Si une suite de fonctions converge uniformément sur tout segment de $]0, 1[$ alors elle converge uniformément sur $]0, 1[$. »</strong><br>\n<span style=\"color: #ef4444; font-weight: 700; font-size: 1.1rem;\">FAUX</span>\n<p><strong>Contre-exemple :</strong>\nConsidérons $f_n(x) = x^n$ sur $]0, 1[$.\nSur tout segment compact $[a, b] \\subset ]0, 1[$, on a $0 < a \\le b < 1$.\nAlors $\\sup_{x \\in [a, b]} |x^n| = b^n \\xrightarrow[n \\to +\\infty]{} 0$, donc $(f_n)$ converge uniformément sur tout segment.\nPourtant, sur tout l'intervalle $]0, 1[$ :\n$$ \\sup_{x \\in ]0, 1[} x^n = \\lim_{x \\to 1^-} x^n = 1 \\not\\to 0 $$\nLa convergence n'est donc pas uniforme sur $]0, 1[$. (Convergence compacte n'implique pas convergence globale)."
            },
            {
              "title": "Étape 4 : Proposition 4 — Restriction à une Partie A ⊂ D",
              "content": "<p><strong>Proposition 4 : « Si une suite de fonctions converge uniformément sur $D$ alors elle converge uniformément sur toute partie $A \\subset D$. »</strong><br>\n<span style=\"color: #10b981; font-weight: 700; font-size: 1.1rem;\">VRAI</span>\n<p><strong>Démonstration :</strong>\nSoit $A \\subset D$.\nPour tout $n \\in \\mathbb{N}$, par définition de la borne supérieure :\n$$ 0 \\le \\sup_{x \\in A} |f_n(x) - f(x)| \\le \\sup_{x \\in D} |f_n(x) - f(x)| $$\nPar hypothèse, le majorant $\\sup_{x \\in D} |f_n(x) - f(x)|$ tend vers 0 quand $n \\to +\\infty$.\nD'après le théorème des gendarmes, $\\lim_{n \\to +\\infty} \\sup_{x \\in A} |f_n(x) - f(x)| = 0$.\nLa convergence est donc bien uniforme sur $A$."
            },
            {
              "title": "Étape 5 : Proposition 5 — Convergence Absolue Ponctuelle vs Uniforme",
              "content": "<p><strong>Proposition 5 : « Si une série de fonctions converge absolument en tout point de $D$ alors elle converge uniformément sur $D$. »</strong><br>\n<span style=\"color: #ef4444; font-weight: 700; font-size: 1.1rem;\">FAUX</span>\n<p><strong>Contre-exemple :</strong>\nConsidérons la série géométrique $\\sum_{n=0}^{+\\infty} x^n$ sur $D = [0, 1[$.\nPour chaque $x \\in [0, 1[$ fixé, $|x^n| = x^n$ et la série géométrique converge absolument vers $\\frac{1}{1-x}$.\nCependant, le reste d'ordre $N$ est :\n$$ R_N(x) = \\sum_{n=N+1}^{+\\infty} x^n = \\frac{x^{N+1}}{1 - x} $$\nEn faisant tendre $x \\to 1^-$, $\\lim_{x \\to 1^-} \\frac{x^{N+1}}{1 - x} = +\\infty$.\nAinsi, $\\sup_{x \\in [0, 1[} |R_N(x)| = +\\infty \\ne 0$.\nLa série ne converge pas uniformément sur $[0, 1[$."
            },
            {
              "title": "Étape 6 : Proposition 6 — Convergence Normale Implique Convergence Uniforme",
              "content": "<p><strong>Proposition 6 : « Si une série de fonctions converge normalement sur $D$ alors elle converge uniformément sur $D$. »</strong><br>\n<span style=\"color: #10b981; font-weight: 700; font-size: 1.1rem;\">VRAI</span>\n<p><strong>Démonstration :</strong>\nPar définition de la convergence normale, $\\|f_n\\|_\\infty = \\sup_{x \\in D} |f_n(x)| \\le M_n$ où $\\sum M_n$ est une série numérique convergente.\nSoient $m > n$. Pour tout $x \\in D$ :\n$$ |S_m(x) - S_n(x)| = \\left| \\sum_{k=n+1}^m f_k(x) \\right| \\le \\sum_{k=n+1}^m |f_k(x)| \\le \\sum_{k=n+1}^m M_k \\le \\sum_{k=n+1}^{+\\infty} M_k $$\nEn passant au supremum sur $D$ :\n$$ \\sup_{x \\in D} |S_m(x) - S_n(x)| \\le \\sum_{k=n+1}^{+\\infty} M_k \\xrightarrow[n \\to +\\infty]{} 0 $$\nD'après le critère de Cauchy uniforme, la suite des sommes partielles converge uniformément sur $D$."
            },
            {
              "title": "Étape 7 : Proposition 7 — Réciproque de la Convergence Normale",
              "content": "<p><strong>Proposition 7 : « Si une série de fonctions converge uniformément sur $D$ alors elle converge normalement sur $D$. »</strong><br>\n<span style=\"color: #ef4444; font-weight: 700; font-size: 1.1rem;\">FAUX</span>\n<p><strong>Contre-exemple :</strong>\nConsidérons la série $\\sum_{n=1}^{+\\infty} \\frac{(-1)^n x}{n}$ sur $[0, 1]$ (Exercice 5b).\n- Elle converge uniformément sur $[0, 1]$ car par le critère des séries alternées, $\\sup_{x \\in [0, 1]} |R_N(x)| \\le \\frac{1}{N+1} \\to 0$.\n- Pourtant, $\\|u_n\\|_{\\infty, [0, 1]} = \\sup_{x \\in [0, 1]} \\frac{x}{n} = \\frac{1}{n}$.\nComme la série numérique $\\sum \\frac{1}{n}$ diverge (série harmonique), la série <strong>ne converge pas normalement sur $[0, 1]$</strong>."
            },
            {
              "title": "Étape 8 : Proposition 8 — Condition Nécessaire de Convergence Uniforme d'une Série",
              "content": "<p><strong>Proposition 8 : « Si une série $\\sum f_n$ converge uniformément sur $D$ alors la suite $(f_n)$ converge uniformément vers zéro sur $D$. »</strong><br>\n<span style=\"color: #10b981; font-weight: 700; font-size: 1.1rem;\">VRAI</span>\n<p><strong>Démonstration :</strong>\nSoit $S_n = \\sum_{k=1}^n f_k$ la suite des sommes partielles.\nPar hypothèse, la série converge uniformément vers sa somme $S$ sur $D$, ce qui signifie que $\\sup_{x \\in D} |S_n(x) - S(x)| \\xrightarrow[n \\to +\\infty]{} 0$.\nExprimons le terme général $f_n$ comme la différence de deux sommes partielles consécutives :\n$$ f_n(x) = S_n(x) - S_{n-1}(x) = (S_n(x) - S(x)) - (S_{n-1}(x) - S(x)) $$\nPar l'inégalité triangulaire :\n$$ |f_n(x)| \\le |S_n(x) - S(x)| + |S_{n-1}(x) - S(x)| $$\nEn passant à la borne supérieure sur $D$ :\n$$ \\sup_{x \\in D} |f_n(x)| \\le \\sup_{x \\in D} |S_n(x) - S(x)| + \\sup_{x \\in D} |S_{n-1}(x) - S(x)| $$\nQuand $n \\to +\\infty$, les deux termes de droite tendent vers 0.\nPar le théorème des gendarmes :\n$$ \\lim_{n \\to +\\infty} \\sup_{x \\in D} |f_n(x)| = 0 $$\nLa suite de fonctions $(f_n)$ converge donc bien <strong>uniformément vers zéro sur $D$</strong>. ■"
            }
          ]
        }
      ],
      "breadcrumb": "MAT201 Seriler",
      "concepts": [
        "critere_weierstrass",
        "convergence_uniforme_sup",
        "series_riemann_bertrand"
      ],
      "theoryPages": [
        {
          "title": "1. Fonksiyon Serilerinde Normal Yakınsaklık (CVN)",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 6 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">Fonksiyon Serileri ve Normal Yakınsaklık (CVN)</h2>\n</div>\n\n<p class=\"theory-prose\">\n  $\\sum f_n(x)$ fonksiyon serilerinde kısmi toplamlar fonksiyonu $S_N(x) = \\sum_{n=0}^N f_n(x)$ incelenir. Normal yakınsaklık, fonksiyon serilerini incelemenin en güçlü ve en pratik aracıdır.\n</p>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Normal Yakınsaklık Tanımı (Convergence Normale - CVN)</div>\n  <div class=\"theory-box-body\">\n    <p>Bir $\\sum f_n$ fonksiyon serisinin $I$ kümesinde normal yakınsak olması, supremum normlarının serisinin yakınsak olmasıdır:</p>\n    $$ \\sum_{n=0}^{+\\infty} \\|f_n\\|_{\\infty, I} < +\\infty \\quad \\text{burada } \\|f_n\\|_{\\infty, I} = \\sup_{x\\in I} |f_n(x)| $$\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Weierstrass M-Testi ve Temel Yakınsaklık Hiyerarşisi</div>\n  <div class=\"theory-box-body\">\n    <p>Eğer $\\forall x \\in I, \\; |f_n(x)| \\le M_n$ olacak şekilde pozitif bir $(M_n)$ reel sayı dizisi bulunabilir ve $\\sum M_n < +\\infty$ ise seri $I$ üzerinde <strong>normal yakınsaktır</strong>.</p>\n    <div style=\"margin-top: 10px; padding: 12px 14px; border-left: 3px solid var(--accent-emerald); background: var(--bg-card); border-radius: 4px;\">\n      <strong>🏆 Altın İmplikasyon Zinciri:</strong>\n      $$ \\text{Convergence Normale (CVN)} \\implies \\text{Convergence Uniforme (CVU)} \\implies \\text{Convergence Simple (CVS)} $$\n      $$ \\text{Convergence Normale (CVN)} \\implies \\text{Convergence Absolue (CVA)} $$\n    </div>\n  </div>\n</div>\n"
        },
        {
          "title": "2. Toplamın Sürekliliği & Terim Terime İşlemler",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">LİMİT VE İŞLEM GEÇİŞLERİ</span>\n  <h2 class=\"theory-title\">Toplam Fonksiyonunun Sürekliliği, İntegrali ve Türevi</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Toplamın Sürekliliği ve Terim Terime İşlemler</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Süreklilik :</strong> Her $f_n$ sürekli ve $\\sum f_n$ serisi $I$ üzerinde düzgün (veya normal) yakınsak ise, toplam fonksiyonu $S(x) = \\sum_{n=0}^{+\\infty} f_n(x)$ de $I$ üzerinde süreklidir.</li>\n      <li><strong>İntegral :</strong> $\\sum f_n$, $[a,b]$ kapalı aralığında düzgün yakınsak ise limit ile integral yer değiştirir:\n      $$ \\int_a^b \\left( \\sum_{n=0}^{+\\infty} f_n(x) \\right) dx = \\sum_{n=0}^{+\\infty} \\int_a^b f_n(x) dx. $$</li>\n      <li><strong>Türev :</strong> $\\sum f_n(x_0)$ yakınsak ve türevler serisi $\\sum f_n'(x)$ <strong>düzgün yakınsak</strong> ise toplam türevlenebilir ve:\n      $$ \\left( \\sum_{n=0}^{+\\infty} f_n(x) \\right)' = \\sum_{n=0}^{+\\infty} f_n'(x). $$</li>\n    </ul>\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 6 TEMEL DERS NOTU</span>\n  <h2 class=\"theory-title\">Fonksiyon Serileri ve Normal Yakınsaklık (CVN)</h2>\n</div>\n\n<p class=\"theory-prose\">\n  $\\sum f_n(x)$ fonksiyon serilerinde kısmi toplamlar fonksiyonu $S_N(x) = \\sum_{n=0}^N f_n(x)$ incelenir. Normal yakınsaklık, fonksiyon serilerini incelemenin en güçlü ve en pratik aracıdır.\n</p>\n\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">Normal Yakınsaklık Tanımı (Convergence Normale - CVN)</div>\n  <div class=\"theory-box-body\">\n    <p>Bir $\\sum f_n$ fonksiyon serisinin $I$ kümesinde normal yakınsak olması, supremum normlarının serisinin yakınsak olmasıdır:</p>\n    $$ \\sum_{n=0}^{+\\infty} \\|f_n\\|_{\\infty, I} < +\\infty \\quad \\text{burada } \\|f_n\\|_{\\infty, I} = \\sup_{x\\in I} |f_n(x)| $$\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Weierstrass M-Testi ve Temel Yakınsaklık Hiyerarşisi</div>\n  <div class=\"theory-box-body\">\n    <p>Eğer $\\forall x \\in I, \\; |f_n(x)| \\le M_n$ olacak şekilde pozitif bir $(M_n)$ reel sayı dizisi bulunabilir ve $\\sum M_n < +\\infty$ ise seri $I$ üzerinde <strong>normal yakınsaktır</strong>.</p>\n    <div style=\"margin-top: 10px; padding: 12px 14px; border-left: 3px solid var(--accent-emerald); background: var(--bg-card); border-radius: 4px;\">\n      <strong>🏆 Altın İmplikasyon Zinciri:</strong>\n      $$ \\text{Convergence Normale (CVN)} \\implies \\text{Convergence Uniforme (CVU)} \\implies \\text{Convergence Simple (CVS)} $$\n      $$ \\text{Convergence Normale (CVN)} \\implies \\text{Convergence Absolue (CVA)} $$\n    </div>\n  </div>\n</div>\n\n<hr style='margin: 36px 0; border: none; border-top: 1px dashed var(--border-subtle);'>\n\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">LİMİT VE İŞLEM GEÇİŞLERİ</span>\n  <h2 class=\"theory-title\">Toplam Fonksiyonunun Sürekliliği, İntegrali ve Türevi</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Toplamın Sürekliliği ve Terim Terime İşlemler</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Süreklilik :</strong> Her $f_n$ sürekli ve $\\sum f_n$ serisi $I$ üzerinde düzgün (veya normal) yakınsak ise, toplam fonksiyonu $S(x) = \\sum_{n=0}^{+\\infty} f_n(x)$ de $I$ üzerinde süreklidir.</li>\n      <li><strong>İntegral :</strong> $\\sum f_n$, $[a,b]$ kapalı aralığında düzgün yakınsak ise limit ile integral yer değiştirir:\n      $$ \\int_a^b \\left( \\sum_{n=0}^{+\\infty} f_n(x) \\right) dx = \\sum_{n=0}^{+\\infty} \\int_a^b f_n(x) dx. $$</li>\n      <li><strong>Türev :</strong> $\\sum f_n(x_0)$ yakınsak ve türevler serisi $\\sum f_n'(x)$ <strong>düzgün yakınsak</strong> ise toplam türevlenebilir ve:\n      $$ \\left( \\sum_{n=0}^{+\\infty} f_n(x) \\right)' = \\sum_{n=0}^{+\\infty} f_n'(x). $$</li>\n    </ul>\n  </div>\n</div>\n"
    },
    "seriler_mod7": {
      "id": "seriler_mod7",
      "title": "Modül 7: TD 7 - Propriétés des Séries de Fonctions (Süreklilik, Türev & İntegral)",
      "shortTitle": "TD-7: Seri Özellikleri & Türev",
      "badge": "TD 7",
      "description": "Galatasaray Üniversitesi MAT201 TD 7 çalışma föyündeki tüm 6 exercice ve sentez soruları: Convergence normale et continuité, dérivation terme à terme, intégration sur un segment, contre-exemples de Weierstrass.",
      "breadcrumb": "MAT201 Seriler > TD 7",
      "concepts": [
        "critere_weierstrass",
        "series_riemann_bertrand",
        "convergence_uniforme_sup"
      ],
      "exercises": [
        {
          "id": "s7_ex1",
          "name": "TD 7 • Ex 1 : Convergence Normale et Continuité",
          "subtitle": "Kosinüs Fonksiyon Serisi ve Süreklilik (∑ cos(nx)/n²)",
          "tag": "TD 7",
          "concepts": [
            "critere_weierstrass",
            "series_riemann_bertrand",
            "convergence_uniforme_sup"
          ],
          "enonce": "<strong>TD 7 • Exercice 1 (Convergence normale et continuité) :</strong><br>On considère la série de fonctions :$$S(x) = \\sum_{n=1}^{+\\infty} \\frac{\\cos(nx)}{n^2}, \\quad x \\in \\mathbb{R}$$(1) Montrer que cette série converge normalement sur $\\mathbb{R}$.<br>(2) En déduire que sa somme $S(x)$ est continue sur $\\mathbb{R}$.<br>(3) Calculer les dérivées des fonctions $f_n(x) = \\frac{\\cos(nx)}{n^2}$. Étudier la convergence de la série des dérivées au point $x = \\pi/2$.<br>(4) Peut-on appliquer directement le théorème de dérivation terme à terme sur $\\mathbb{R}$ ? Justifier.",
          "hint": "(1) $|\\cos(nx)| \\le 1$ ile $M_n = 1/n^2$ majorasyonu kurun. (2) Her $f_n$ sürekli ve CVN (dolayısıyla CVU) olduğu için toplam $S(x)$ süreklidir. (3) $f_n'(x) = -\\sin(nx)/n$. $\\sin(n\\pi/2)$ periyodunu inceleyip Leibniz kriterine bağlayın. (4) Türev serisinin normu $\\|f_n'\\|_\\infty = 1/n$ olup $\\sum 1/n = +\\infty$ olduğundan normal yakınsaklık türevde doğrudan sağlanmaz.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : (1) Convergence Normale sur ℝ",
              "content": "<p>Pour tout $x \\in \\mathbb{R}$ et tout $n \\ge 1$ :<br>$$|f_n(x)| = \\left|\\frac{\\cos(nx)}{n^2}\\right| = \\frac{|\\cos(nx)|}{n^2} \\le \\frac{1}{n^2}$$<br>Comme cette majoration est indépendante de $x$, la norme infinie vérifie :<br>$$\\|f_n\\|_{\\infty, \\mathbb{R}} = \\sup_{x \\in \\mathbb{R}} |f_n(x)| \\le \\frac{1}{n^2}$$<br>La série numérique $\\sum_{n \\ge 1} \\frac{1}{n^2}$ est une série de Riemann convergente ($\\alpha = 2 > 1$).<br>Par le critère de Weierstrass, la série de fonctions $\\sum f_n$ <strong>converge normalement sur $\\mathbb{R}$</strong>.</p>"
            },
            {
              "title": "Étape 2 : (2) Continuité de la Somme S sur ℝ",
              "content": "<p>Pour tout $n \\ge 1$, la fonction $f_n : x \\mapsto \\frac{\\cos(nx)}{n^2}$ est continue sur $\\mathbb{R}$.<br>Puisque la série $\\sum f_n$ converge normalement sur $\\mathbb{R}$, elle y converge uniformément.<br>D'après le <strong>théorème de continuité de la somme</strong> d'une série de fonctions uniformément convergente, la fonction somme :<br>$$S : x \\mapsto \\sum_{n=1}^{+\\infty} \\frac{\\cos(nx)}{n^2}$$<br>est <strong>continue sur $\\mathbb{R}$</strong>.</p>"
            },
            {
              "title": "Étape 3 : (3) Dérivées et Convergence en x = π/2",
              "content": "<p>Pour tout $n \\ge 1$, $f_n$ est de classe $C^1$ sur $\\mathbb{R}$ et sa dérivée vaut :<br>$$f_n'(x) = -\\frac{n \\sin(nx)}{n^2} = -\\frac{\\sin(nx)}{n}$$<br>Évaluons en $x = \\frac{\\pi}{2}$ :<br>$$f_n'\\left(\\frac{\\pi}{2}\\right) = -\\frac{\\sin(n\\pi/2)}{n}$$<br>• Pour $n = 2k$ (pair) : $\\sin(k\\pi) = 0$, donc $f_{2k}'(\\pi/2) = 0$.<br>• Pour $n = 2k+1$ (impair) : $\\sin((2k+1)\\pi/2) = (-1)^k$, d'où :<br>$$f_{2k+1}'\\left(\\frac{\\pi}{2}\\right) = -\\frac{(-1)^k}{2k+1}$$<br>La série des dérivées en $x = \\pi/2$ se réduit à $-\\sum_{k=0}^{+\\infty} \\frac{(-1)^k}{2k+1}$, qui est une série alternée.<br>Comme la suite $\\frac{1}{2k+1}$ est positive, décroissante et tend vers 0, elle <strong>converge</strong> d'après le critère de Leibniz (sa somme vaut $-\\pi/4$).</p>"
            },
            {
              "title": "Étape 4 : (4) Analyse de la Dérivation Terme à Terme sur ℝ",
              "content": "<p>Sur $\\mathbb{R}$ tout entier, $\\|f_n'\\|_{\\infty, \\mathbb{R}} = \\sup_{x\\in\\mathbb{R}} \\left|\\frac{\\sin(nx)}{n}\\right| = \\frac{1}{n}$.<br>Comme $\\sum \\frac{1}{n} = +\\infty$, la série des dérivées **ne converge pas normalement sur $\\mathbb{R}$**.<br>On ne peut donc <strong>pas appliquer directement</strong> le théorème de dérivation terme à terme via la convergence normale sur $\\mathbb{R}$. Il faudrait étudier plus finement la convergence uniforme de $\\sum f_n'$ (qui est en réalité non uniforme au voisinage de $0$).</p>"
            }
          ]
        },
        {
          "id": "s7_ex2",
          "name": "TD 7 • Ex 2 : Dérivation Terme à Terme (Classe C¹)",
          "subtitle": "Logaritma Fonksiyon Serisi & C¹ Regülerliği (∑ ln(1 + x²/n²))",
          "tag": "TD 7",
          "concepts": [
            "critere_weierstrass",
            "series_riemann_bertrand"
          ],
          "enonce": "<strong>TD 7 • Exercice 2 (Dérivation terme à terme) :</strong><br>Pour tout $n \\ge 1$, on définit $f_n(x) = \\ln\\left(1 + \\frac{x^2}{n^2}\\right)$ pour $x \\in \\mathbb{R}$. On considère :$$f(x) = \\sum_{n=1}^{+\\infty} f_n(x)$$(1) Montrer que la série $\\sum f_n$ converge normalement sur tout segment de $\\mathbb{R}$.<br>(2) En déduire que $f$ est bien définie et continue sur $\\mathbb{R}$.<br>(3) Calculer $f_n'(x)$.<br>(4) Montrer que la série $\\sum f_n'$ converge normalement sur tout segment de $\\mathbb{R}$.<br>(5) En déduire que $f$ est de classe $C^1$ sur $\\mathbb{R}$ et exprimer $f'(x)$.<br>(6) La série $\\sum f_n$ converge-t-elle normalement sur $\\mathbb{R}$ ?",
          "hint": "Herhangi bir $[-A, A]$ kapalı aralığında $\\ln(1+u) \\le u$ eşitsizliğini kullanarak majorasyon kurun. Türev serisi için $|f_n'(x)| = \\frac{2|x|}{n^2+x^2} \\le \\frac{2A}{n^2}$ yazın. Segmentler üzerinde $C^1$ olmak tüm $\\mathbb{R}$ üzerinde $C^1$ olmaktır.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : (1) et (2) Convergence Normale Locale & Continuité",
              "content": "<p>Soit $A > 0$ et considérons le segment $[-A, A]$. Pour tout $x \\in [-A, A]$ et tout $n \\ge 1$, on a $0 \\le \\frac{x^2}{n^2} \\le \\frac{A^2}{n^2}$.<br>En utilisant l'inégalité classique $\\ln(1+u) \\le u$ pour $u \\ge 0$ :<br>$$0 \\le f_n(x) = \\ln\\left(1 + \\frac{x^2}{n^2}\\right) \\le \\frac{x^2}{n^2} \\le \\frac{A^2}{n^2}$$<br>D'où $\\|f_n\\|_{\\infty, [-A, A]} \\le \\frac{A^2}{n^2}$. Puisque $\\sum \\frac{1}{n^2}$ converge, $\\sum f_n$ <strong>converge normalement sur tout segment $[-A, A]$</strong>.<br>Puisque chaque $f_n$ est continue sur $\\mathbb{R}$, $f$ est <strong>bien définie et continue sur $\\mathbb{R}$</strong>.</p>"
            },
            {
              "title": "Étape 2 : (3) et (4) Calcul et Majoration des Dérivées",
              "content": "<p>Pour tout $n \\ge 1$, $f_n$ est dérivable sur $\\mathbb{R}$ et :<br>$$f_n'(x) = \\frac{\\frac{2x}{n^2}}{1 + \\frac{x^2}{n^2}} = \\frac{2x}{n^2 + x^2}$$<br>Sur un segment $[-A, A]$, pour tout $x \\in [-A, A]$ :<br>$$|f_n'(x)| = \\frac{2|x|}{n^2+x^2} \\le \\frac{2A}{n^2}$$<br>D'où $\\|f_n'\\|_{\\infty, [-A, A]} \\le \\frac{2A}{n^2}$.<br>Comme $\\sum \\frac{1}{n^2}$ converge, la série des dérivées $\\sum f_n'$ <strong>converge normalement sur tout segment de $\\mathbb{R}$</strong>.</p>"
            },
            {
              "title": "Étape 3 : (5) Classe C¹ sur ℝ et Expression de f'(x)",
              "content": "<p>D'après le <strong>théorème de dérivation terme à terme</strong> sur tout segment compact $[-A, A]$ :<br>1. $\\sum f_n(0) = 0$ converge.<br>2. Les fonctions $f_n$ sont de classe $C^1$ sur $[-A, A]$.<br>3. La série $\\sum f_n'$ converge uniformément (car normalement) sur $[-A, A]$.<br>Par conséquent, $f$ est de classe $C^1$ sur tout segment $[-A, A]$, donc <strong>$f$ est de classe $C^1$ sur $\\mathbb{R}$</strong>, et :<br>$$f'(x) = \\sum_{n=1}^{+\\infty} \\frac{2x}{n^2 + x^2}$$</p>"
            },
            {
              "title": "Étape 4 : (6) Non-Convergence Normale sur ℝ Tout Entier",
              "content": "<p>Sur $\\mathbb{R}$ non borné :<br>$$\\|f_n\\|_{\\infty, \\mathbb{R}} = \\sup_{x \\in \\mathbb{R}} \\ln\\left(1 + \\frac{x^2}{n^2}\\right) = \\lim_{x \\to +\\infty} \\ln\\left(1 + \\frac{x^2}{n^2}\\right) = +\\infty$$<br>Le terme général n'est même pas borné sur $\\mathbb{R}$ !<br>La série $\\sum f_n$ **ne converge donc pas normalement sur $\\mathbb{R}$** (elle converge seulement localement normalement sur les compacts).</p>"
            }
          ]
        },
        {
          "id": "s7_ex3",
          "name": "TD 7 • Ex 3 : Série Alternée de Fonctions & Classe C¹",
          "subtitle": "Kalan Terim Majorasyonu ile CVU (∑ (-1)ⁿ / (n(1+nx)))",
          "tag": "TD 7",
          "concepts": [
            "critere_leibniz_series",
            "convergence_uniforme_sup"
          ],
          "enonce": "<strong>TD 7 • Exercice 3 :</strong><br>Pour tout $n \\ge 1$ et $x \\ge 0$, on pose $f_n(x) = \\frac{(-1)^n}{n(1+nx)}$ et $f(x) = \\sum_{n=1}^{+\\infty} f_n(x)$.<br>(1) Montrer que pour tout $x \\ge 0$, la suite $u_n(x) = \\frac{1}{n(1+nx)}$ est décroissante et tend vers 0.<br>(2) Montrer que $\\sup_{x \\ge 0} u_n(x) \\to 0$.<br>(3) En utilisant la majoration du reste d'une série alternée, montrer que $\\sum f_n$ converge uniformément sur $[0, +\\infty[$.<br>(4) En déduire que $f$ est continue sur $[0, +\\infty[$.<br>(5) Déterminer $\\lim_{x \\to +\\infty} f(x)$.<br>(6) Montrer que $\\sum f_n'$ converge normalement sur tout intervalle $[a, +\\infty[$ avec $a > 0$.<br>(7) En déduire que $f$ est de classe $C^1$ sur $]0, +\\infty[$ et exprimer $f'(x)$.",
          "hint": "Alterne serilerde düzgün yakınsaklık için en güçlü silah kalan terim teoremidir: $|R_n(x)| \\le u_{n+1}(x)$. $u_{n+1}(x) \\le \\frac{1}{n+1}$ olduğu için üst sınır $x$'ten tamamen bağımsızdır ve sıfıra gider. Bu da $[0, +\\infty[$ üzerinde düzgün yakınsaklığı anında verir.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : (1), (2) et (3) Majoration du Reste et CVU",
              "content": "<p>Pour tout $x \\ge 0$ fixé, la suite $n \\mapsto n(1+nx) = n + n^2 x$ est strictement croissante et tend vers $+\\infty$, donc $u_n(x) = \\frac{1}{n(1+nx)}$ est positive, décroissante et tend vers $0$.<br>De plus, pour tout $x \\ge 0$, $u_n(x) \\le u_n(0) = \\frac{1}{n}$, donc $\\sup_{x \\ge 0} u_n(x) = \\frac{1}{n} \\to 0$.<br>D'après le critère de Leibniz, la série alternée converge pour tout $x \\ge 0$, et son reste d'ordre $n$ vérifie :<br>$$\\forall x \\ge 0, \\quad |R_n(x)| \\le u_{n+1}(x) \\le \\frac{1}{n+1}$$<br>Par passage au supremum sur $[0, +\\infty[$ :<br>$$\\|R_n\\|_{\\infty, [0, +\\infty[} = \\sup_{x \\ge 0} |R_n(x)| \\le \\frac{1}{n+1} \\xrightarrow[n \\to +\\infty]{} 0$$<br>La série $\\sum f_n$ <strong>converge uniformément sur $[0, +\\infty[$</strong>.</p>"
            },
            {
              "title": "Étape 2 : (4) et (5) Continuité et Limite en +∞",
              "content": "<p>Chaque $f_n$ est continue sur $[0, +\\infty[$ et la série y converge uniformément, donc $f$ est <strong>continue sur $[0, +\\infty[$</strong>.<br>Pour la limite en $+\\infty$ : pour tout $n \\ge 1$, $\\lim_{x \\to +\\infty} f_n(x) = 0$.<br>Comme la série converge uniformément sur $[0, +\\infty[$, le <strong>théorème de la double limite</strong> autorise l'interversion de la limite et de la somme :<br>$$\\lim_{x \\to +\\infty} f(x) = \\sum_{n=1}^{+\\infty} \\lim_{x \\to +\\infty} f_n(x) = \\sum_{n=1}^{+\\infty} 0 = 0$$</p>"
            },
            {
              "title": "Étape 3 : (6) et (7) Dérivation et Classe C¹ sur ]0, +∞[",
              "content": "<p>Pour tout $n \\ge 1$, $f_n$ est dérivable sur $]0, +\\infty[$ :<br>$$f_n'(x) = \\frac{(-1)^n \\cdot (-n)}{n^2(1+nx)^2} = \\frac{(-1)^{n+1}}{(1+nx)^2}$$<br>Soit $a > 0$. Pour tout $x \\ge a$ :<br>$$|f_n'(x)| = \\frac{1}{(1+nx)^2} \\le \\frac{1}{(1+na)^2} \\le \\frac{1}{a^2 n^2}$$<br>Comme $\\sum \\frac{1}{n^2}$ converge, la série $\\sum f_n'$ <strong>converge normalement sur $[a, +\\infty[$</strong> pour tout $a > 0$.<br>Par théorème de dérivation terme à terme, $f$ est de classe $C^1$ sur tout $[a, +\\infty[$ ($a>0$), donc <strong>$f$ est de classe $C^1$ sur $]0, +\\infty[$</strong>, avec :<br>$$f'(x) = \\sum_{n=1}^{+\\infty} \\frac{(-1)^{n+1}}{(1+nx)^2}$$</p>"
            }
          ]
        },
        {
          "id": "s7_ex4",
          "name": "TD 7 • Ex 4 : Intégration Terme à Terme sur un Segment",
          "subtitle": "Kompakt Aralıkta İntegral ve Toplamın Yer Değiştirmesi",
          "tag": "TD 7",
          "concepts": [
            "critere_weierstrass",
            "series_riemann_bertrand"
          ],
          "enonce": "<strong>TD 7 • Exercice 4 (Intégration terme à terme sur un segment) :</strong><br>On considère la fonction définie sur $[-1, 0]$ par :$$f(x) = 1 + \\sum_{n=1}^{+\\infty} \\frac{e^{nx}}{n^3+1}$$(1) Montrer que la série converge normalement sur $[-1, 0]$.<br>(2) En déduire que $f$ est continue sur $[-1, 0]$.<br>(3) Justifier que l'on peut intégrer la série terme à terme sur $[-1, 0]$.<br>(4) Calculer $\\int_{-1}^0 e^{nx} dx$.<br>(5) En déduire une expression de $\\int_{-1}^0 f(x) dx$ sous forme d'une série numérique convergente.",
          "hint": "Segment $[-1, 0]$ üzerinde $x \\le 0$ olduğundan $e^{nx} \\le e^0 = 1$ olur. Bu sayede $\\frac{1}{n^3}$ ile düzgün üst sınır elde edilir. Kompakt segmentte düzgün yakınsaklık terim terime integral almayı garanti eder.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : (1) et (2) Convergence Normale et Continuité sur [-1, 0]",
              "content": "<p>Pour tout $x \\in [-1, 0]$ et $n \\ge 1$, la fonction exponentielle étant croissante :<br>$$0 < e^{nx} \\le e^{0} = 1$$<br>D'où pour tout $x \\in [-1, 0]$ :<br>$$\\left|\\frac{e^{nx}}{n^3+1}\\right| \\le \\frac{1}{n^3+1} \\le \\frac{1}{n^3}$$<br>Comme $\\sum \\frac{1}{n^3}$ est une série de Riemann convergente ($\\alpha = 3 > 1$), la série $\\sum \\frac{e^{nx}}{n^3+1}$ <strong>converge normalement sur $[-1, 0]$</strong>.<br>Puisque chaque fonction est continue, $f$ est <strong>continue sur $[-1, 0]$</strong>.</p>"
            },
            {
              "title": "Étape 2 : (3), (4) et (5) Intégration Terme à Terme",
              "content": "<p>La série convergeant uniformément (car normalement) sur le segment borné $[-1, 0]$, le <strong>théorème d'intégration terme à terme</strong> s'applique :<br>$$\\int_{-1}^0 f(x) dx = \\int_{-1}^0 1 dx + \\sum_{n=1}^{+\\infty} \\frac{1}{n^3+1} \\int_{-1}^0 e^{nx} dx$$<br>Calculons l'intégrale élémentaire :<br>$$\\int_{-1}^0 e^{nx} dx = \\left[\\frac{e^{nx}}{n}\\right]_{-1}^0 = \\frac{1 - e^{-n}}{n}$$<br>Puisque $\\int_{-1}^0 1 dx = 1$, on en déduit l'expression finale :<br>$$\\int_{-1}^0 f(x) dx = 1 + \\sum_{n=1}^{+\\infty} \\frac{1 - e^{-n}}{n(n^3+1)}$$<br>Cette série numérique converge car son terme général vérifie $\\frac{1-e^{-n}}{n(n^3+1)} \\sim \\frac{1}{n^4}$ (Riemann $\\alpha=4>1$).</p>"
            }
          ]
        },
        {
          "id": "s7_ex5",
          "name": "TD 7 • Ex 5 : La CVU Ne Suffit Pas pour Dériver Terme à Terme",
          "subtitle": "Klasik Karşıt Örnek : ∑ sin(nx)/n² Sürekli ama 0'da Türevsizdir",
          "tag": "TD 7",
          "concepts": [
            "critere_weierstrass",
            "theoreme_point_fixe"
          ],
          "enonce": "<strong>TD 7 • Exercice 5 (La convergence uniforme ne suffit pas pour dériver) :</strong><br>On considère la série de fonctions $S(x) = \\sum_{n=1}^{+\\infty} \\frac{\\sin(nx)}{n^2}$ pour $x \\in \\mathbb{R}$.<br>(1) Montrer que cette série converge normalement sur $\\mathbb{R}$ et que sa somme $S$ est continue.<br>(2) Calculer les dérivées $f_n'(x)$ et étudier la série $\\sum f_n'(x)$ en $x = 0$.<br>(3) Peut-on appliquer le théorème de dérivation terme à terme sur $\\mathbb{R}$ ?<br>(4) Montrer que $S$ n'est pas dérivable en $0$. Que montre cet exemple fondamental ?",
          "hint": "(1) $|\\sin(nx)| \\le 1 \\implies M_n = 1/n^2$. (2) $f_n'(0) = 1/n$, $\\sum 1/n = +\\infty$ ıraksar! (4) Terim terime türev teoreminin şartı $\\sum f_n'$ serisinin düzgün yakınsamasıdır; bu şart sağlanmazsa toplam fonksiyonu türevlenebilir bile olmayabilir.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : (1) et (2) Convergence Normale et Divergence des Dérivées en 0",
              "content": "<p>Pour tout $x \\in \\mathbb{R}$, $|f_n(x)| = \\left|\\frac{\\sin(nx)}{n^2}\\right| \\le \\frac{1}{n^2}$. Comme $\\sum \\frac{1}{n^2} < \\infty$, la série converge normalement (et uniformément) sur $\\mathbb{R}$, et sa somme $S$ est continue.<br>Les dérivées valent $f_n'(x) = \\frac{\\cos(nx)}{n}$. En $x = 0$ :<br>$$\\sum_{n=1}^{+\\infty} f_n'(0) = \\sum_{n=1}^{+\\infty} \\frac{\\cos(0)}{n} = \\sum_{n=1}^{+\\infty} \\frac{1}{n} = +\\infty$$<br>La série des dérivées diverge grossièrement en $0$ vers $+\\infty$.</p>"
            },
            {
              "title": "Étape 2 : (3) et (4) Non-Dérivabilité en 0 & Portée Théorique",
              "content": "<p>Le théorème de dérivation terme à terme exige la convergence uniforme de la série des dérivées $\\sum f_n'$. Comme elle diverge en $0$, l'hypothèse n'est pas vérifiée.<br>L'exercice démontre par encadrement (analytique) que le taux d'accroissement $\\frac{S(x)-S(0)}{x} = \\frac{S(x)}{x} \\ge \\frac{2}{\\pi} \\sum_{n=1}^{\\lfloor \\pi/(2x) \\rfloor} \\frac{1}{n} - o(1) \\xrightarrow[x \\to 0^+]{} +\\infty$.<br>Par conséquent, <strong>$S$ n'est pas dérivable en $0$</strong>.<br><br><div class=\"theory-box alert\"><div class=\"theory-box-title\">Matematiksel Ders (Meral Hoca Sentez)</div><div class=\"theory-box-body\">Cet exemple prouve que <strong>la convergence uniforme d'une série de fonctions régulières ne garantit absolument pas la dérivabilité de sa somme</strong>. Pour dériver terme à terme, c'est impérativement la série des DÉRIVÉES $\\sum f_n'$ qui doit converger uniformément !</div></div></p>"
            }
          ]
        },
        {
          "id": "s7_ex6",
          "name": "TD 7 • Ex 6 : Convergence Normale et Intégrale Impropre",
          "subtitle": "Genişletilmiş İntegral & Sınırda Normal Yakınsaklık Yetersizliği",
          "tag": "TD 7",
          "concepts": [
            "critere_weierstrass"
          ],
          "enonce": "<strong>TD 7 • Exercice 6 (Convergence normale et intégrale impropre) :</strong><br>Pour $n \\ge 1$, on pose $f_n(x) = e^{-nx^2}$ avec $x > 0$ et $f(x) = \\sum_{n=1}^{+\\infty} f_n(x)$.<br>(1) Montrer que la série converge normalement sur $[a, +\\infty[$ pour tout $a > 0$.<br>(2) En déduire que $f$ est continue sur $]0, +\\infty[$.<br>(3) Montrer que pour tout $x > 0$, $f(x) = \\frac{1}{e^{x^2}-1}$.<br>(4) Étudier la convergence de l'intégrale impropre $\\int_0^{+\\infty} f(x) dx$.",
          "hint": "(1) $[a, +\\infty[$ üzerinde $e^{-nx^2} \\le (e^{-a^2})^n$ geometrik seri ile majoran kurun. (3) Geometrik seri toplam formülü $\\sum_{n=1}^\\infty q^n = \\frac{q}{1-q} = \\frac{1}{q^{-1}-1}$. (4) $x \\to 0^+$ iken $e^{x^2}-1 \\sim x^2 \\implies f(x) \\sim 1/x^2$, integrali 0 civarında ıraksar!",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : (1) et (2) CVN sur [a, +∞[ et Continuité sur ]0, +∞[",
              "content": "<p>Soit $a > 0$. Pour tout $x \\ge a$, on a $x^2 \\ge a^2$, d'où :<br>$$0 < f_n(x) = e^{-nx^2} \\le e^{-na^2} = (e^{-a^2})^n$$<br>Comme $a > 0$, la raison géométrique vérifie $q = e^{-a^2} \\in ]0, 1[$.<br>La série géométrique $\\sum q^n$ converge, donc $\\sum f_n$ <strong>converge normalement sur $[a, +\\infty[$</strong> pour tout $a > 0$.<br>Chaque $f_n$ étant continue, $f$ est <strong>continue sur tout $[a, +\\infty[$</strong>, donc continue sur $]0, +\\infty[$.</p>"
            },
            {
              "title": "Étape 2 : (3) Somme Géométrique Explicite",
              "content": "<p>Pour tout $x > 0$, posons $q = e^{-x^2} < 1$. Il s'agit d'une série géométrique débutant à $n=1$ :<br>$$f(x) = \\sum_{n=1}^{+\\infty} (e^{-x^2})^n = \\frac{e^{-x^2}}{1 - e^{-x^2}} = \\frac{1}{e^{x^2} - 1}$$</p>"
            },
            {
              "title": "Étape 3 : (4) Divergence de l'Intégrale Impropre en 0",
              "content": "<p>Étudions le comportement de $f(x)$ au voisinage de $0^+$ :<br>$$e^{x^2} - 1 \\sim x^2 \\implies f(x) \\sim \\frac{1}{x^2}$$<br>D'après les intégrales de Riemann, $\\int_0^1 \\frac{1}{x^2} dx$ diverge car l'exposant $2 \\ge 1$.<br>Par le critère d'équivalence pour les fonctions positives, <strong>l'intégrale impropre $\\int_0^{+\\infty} f(x) dx$ diverge en $0$</strong>.<br><br><strong>Morale :</strong> La convergence normale sur tout intervalle compact $[a, A] \\subset ]0, +\\infty[$ ne suffit absolument pas pour intervertir série et intégrale sur un intervalle non borné ou non fermé !</p>"
            }
          ]
        },
        {
          "id": "s7_ex7",
          "name": "TD 7 • Questions de Synthèse : Les 5 Théorèmes Clés",
          "subtitle": "Sınav Redaksiyonu İçin 5 Altın Teorem ve Karşıt Örnekler",
          "tag": "Synthèse",
          "concepts": [
            "critere_weierstrass",
            "convergence_uniforme_sup"
          ],
          "enonce": "<strong>TD 7 • Questions de synthèse (Examen Oral & Vize) :</strong><br>(1) La convergence simple d'une série de fonctions continues garantit-elle la continuité de sa somme ? Justifier avec un contre-exemple.<br>(2) La convergence normale implique-t-elle la convergence uniforme ? La réciproque est-elle vraie ?<br>(3) Quelles hypothèses permettent de dériver une série de fonctions terme à terme ?<br>(4) Pourquoi la convergence uniforme permet-elle d'intégrer terme à terme sur un segment, mais ne suffit-elle pas pour dériver terme à terme ?<br>(5) Quelle différence fondamentale faut-il faire entre l'intégration sur un segment et l'intégration sur un intervalle non borné ?",
          "hint": "Bu 5 soru, Meral Hoca'nın vize ve finallerde 'Justifier votre réponse' dediği tüm teorik gerekçelerin temelidir.",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Synthèse 1 : CV Simple et Continuité (Contre-exemple)",
              "content": "<p><strong>Non.</strong> La convergence simple ne préserve pas la continuité.<br><em>Contre-exemple classique :</em> $\\sum_{n=1}^{+\\infty} \\frac{x}{(1+nx)(1+(n+1)x)}$ sur $[0, 1]$. Chaque terme est continu, mais la somme simple vaut $S(x) = \\frac{1}{1+x}$ pour $x > 0$ et $S(0) = 0$. $\\lim_{x\\to 0^+} S(x) = 1 \\neq S(0)$, donc $S$ est discontinue en $0$.</p>"
            },
            {
              "title": "Synthèse 2 : CV Normale vs CV Uniforme",
              "content": "<p><strong>Oui</strong>, la convergence normale implique toujours la convergence uniforme (car $\\|R_n\\|_\\infty \\le \\sum_{k=n+1}^\\infty \\|u_k\\|_\\infty \\to 0$).<br><strong>La réciproque est FAUSSE.</strong><br><em>Contre-exemple classique :</em> $u_n(x) = \\frac{(-1)^n}{n}$ sur $\\mathbb{R}$. La série converge uniformément d'après Leibniz (reste $\\le \\frac{1}{n+1}$), mais $\\|u_n\\|_\\infty = \\frac{1}{n}$ et $\\sum \\frac{1}{n} = +\\infty$ (ne converge pas normalement).</p>"
            },
            {
              "title": "Synthèse 3 : Théorème de Dérivation Terme à Terme",
              "content": "<p>Pour affirmer que $S = \\sum u_n$ est de classe $C^1$ et $S' = \\sum u_n'$, il faut 3 hypothèses :<br>1. Chaque $u_n$ est de classe $C^1$ sur l'intervalle $I$.<br>2. Il existe au moins un point $x_0 \\in I$ tel que la série $\\sum u_n(x_0)$ converge.<br>3. La série des dérivées $\\sum u_n'$ converge <strong>uniformément</strong> sur tout segment de $I$.</p>"
            },
            {
              "title": "Synthèse 4 & 5 : Intégration sur Segment vs Intervalle Non Borné",
              "content": "<p>• <strong>Sur un segment $[a, b]$</strong>, l'intégration est une opération linéaire continue par rapport à la norme uniforme (car $\\|\\int f\\| \\le (b-a)\\|f\\|_\\infty$). Donc la convergence uniforme suffit pour échanger $\\int$ et $\\sum$.<br>• <strong>La dérivation</strong> n'est pas continue pour la norme uniforme (une fonction peut être arbitrairement proche de 0 tout en oscillant à très grande vitesse avec une dérivée énorme, ex: $\\frac{\\sin(n^2 x)}{n}$). C'est pourquoi il faut la CVU des DÉRIVÉES.<br>• <strong>Sur un intervalle non borné $[a, +\\infty[$</strong>, la longueur du domaine est infinie : la convergence uniforme ne garantit plus la convergence des intégrales (problème d'intégrabilité à l'infini). Il faut le théorème de convergence dominée ou l'intégration des séries à termes positifs.</p>"
            }
          ]
        },
        {
          "id": "s7_ex8",
          "name": "TD 7 • Ex 8 : Séries de Taylor & Asymptotique",
          "title": "TD 7 • Ex 8 : Séries de Taylor, Formule de Taylor-Lagrange & Asymptotique",
          "subtitle": "Fonksiyonların Taylor Serisine Açılımı, Kalan Tahmini ve Vizedeki Asimptotik Yaklaşım",
          "tag": "Vize Kilit Arketipi",
          "enonce": "<p>Soit $f : I \\to \\mathbb{R}$ une fonction indéfiniment dérivable ($C^\\infty$) sur un intervalle $I$ contenant 0.<br>\n(1) Rappeler la <strong>formule de Taylor avec reste de Lagrange</strong> à l'ordre $n$ en 0 : exprimer $f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!} x^k + R_n(x)$ et préciser la forme exacte du reste $R_n(x)$.<br>\n(2) Montrer que pour tout $x \\in \\mathbb{R}$, la fonction exponentielle $x \\mapsto e^x$ est égale à la somme de sa série de Taylor $\\sum_{n=0}^{+\\infty} \\frac{x^n}{n!}$. Justifier que la convergence est <strong>uniforme sur tout segment compact $[-A, A]$</strong> avec $A > 0$.<br>\n(3) Écrire le développement en série de Taylor en 0 des fonctions usuelles : $\\cos(x)$, $\\sin(x)$, $\\frac{1}{1-x}$ sur $]-1, 1[$, et $\\ln(1+x)$ sur $]-1, 1]$.<br>\n(4) <strong>Application directe au Quiz / Examen :</strong> À l'aide du développement asymptotique issu de Taylor $\\frac{1}{1+u} = 1 - u + O(u^2)$, étudier la nature et la convergence absolue de la série :\n$$ \\sum_{n=2}^{+\\infty} \\frac{(-1)^n n}{n^2 + (-1)^n} $$</p>",
          "hint": "1) Reste de Lagrange: $R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!} x^{n+1}$. 2) Exponentielle pour $x \\in [-A, A]$ : majorer $|f^{(n+1)}(c)| = e^c \\le e^A$ et utiliser $\\lim \\frac{A^{n+1}}{(n+1)!} = 0$. 4) Factoriser par $n^2$ au dénominateur et poser $u = \\frac{(-1)^n}{n^2}$.",
          "solution": "Voir les 4 étapes détaillées.",
          "steps": [
            {
              "title": "Étape 1 : Formule de Taylor-Lagrange et Reste",
              "content": "<p>Pour toute fonction $f \\in C^{n+1}(I)$ et pour tout $x \\in I$, il existe un réel $c$ strictement compris entre 0 et $x$ tel que :\n$$ f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!} x^k + R_n(x) \\quad \\text{avec} \\quad R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!} x^{n+1} $$\n<p>Le polynôme $T_n(x) = \\sum_{k=0}^n \\frac{f^{(k)}(0)}{k!} x^k$ est le polynôme de Taylor d'ordre $n$ de $f$ en 0.<br>\nSi pour tout $x \\in I$, on a $\\lim_{n \\to +\\infty} R_n(x) = 0$, la suite des sommes partielles $(T_n(x))$ converge vers $f(x)$, ce qui signifie que $f$ est développable en <strong>série de Taylor</strong> sur $I$ :\n$$ f(x) = \\sum_{n=0}^{+\\infty} \\frac{f^{(n)}(0)}{n!} x^n $$"
            },
            {
              "title": "Étape 2 : Série de Taylor de l'Exponentielle et CVU sur tout Compact",
              "content": "<p>Considérons $f(x) = e^x$. Pour tout entier $k \\ge 0$, on a $f^{(k)}(x) = e^x$, donc $f^{(k)}(0) = 1$.<br>\nD'après la formule de Taylor-Lagrange à l'ordre $n$, pour tout $x \\in \\mathbb{R}$, il existe $c$ entre 0 et $x$ tel que :\n$$ e^x = \\sum_{k=0}^n \\frac{x^k}{k!} + \\frac{e^c}{(n+1)!} x^{n+1} $$\nSoit $A > 0$ un réel fixé et soit $x \\in [-A, A]$. Comme $c$ est compris entre 0 et $x$, on a $c \\le |x| \\le A$, donc $e^c \\le e^A$.<br>\nPar conséquent, on a la majoration uniforme sur $[-A, A]$ :\n$$ \\left| e^x - \\sum_{k=0}^n \\frac{x^k}{k!} \\right| = \\frac{e^c}{(n+1)!} |x|^{n+1} \\le \\frac{e^A}{(n+1)!} A^{n+1} $$\nOr, par croissance comparée (terme général d'une série convergente d'Alembert), on sait que :\n$$ \\lim_{n \\to +\\infty} \\frac{A^{n+1}}{(n+1)!} = 0 $$\nAinsi, $\\sup_{x \\in [-A, A]} \\left| e^x - \\sum_{k=0}^n \\frac{x^k}{k!} \\right| \\xrightarrow[n \\to +\\infty]{} 0$.<br>\n<strong>Conclusion :</strong> La série de Taylor $\\sum_{n=0}^{+\\infty} \\frac{x^n}{n!}$ converge simplement vers $e^x$ sur $\\mathbb{R}$, et la convergence est <strong>uniforme sur tout segment compact $[-A, A]$</strong>."
            },
            {
              "title": "Étape 3 : Tableau des Séries de Taylor Usuelles",
              "content": "<p>Les séries de Taylor usuelles à connaître par cœur pour l'examen sont :\n<ul>\n    <li><strong>Exponentielle :</strong> $e^x = \\sum_{n=0}^{+\\infty} \\frac{x^n}{n!} = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + \\cdots$ sur $\\mathbb{R}$ (CVU sur tout compact).</li>\n    <li><strong>Cosinus :</strong> $\\cos(x) = \\sum_{n=0}^{+\\infty} (-1)^n \\frac{x^{2n}}{(2n)!} = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\cdots$ sur $\\mathbb{R}$.</li>\n    <li><strong>Sinus :</strong> $\\sin(x) = \\sum_{n=0}^{+\\infty} (-1)^n \\frac{x^{2n+1}}{(2n+1)!} = x - \\frac{x^3}{6} + \\frac{x^5}{120} - \\cdots$ sur $\\mathbb{R}$.</li>\n    <li><strong>Série géométrique :</strong> $\\frac{1}{1-x} = \\sum_{n=0}^{+\\infty} x^n = 1 + x + x^2 + x^3 + \\cdots$ sur $]-1, 1[$.</li>\n    <li><strong>Logarithme :</strong> $\\ln(1+x) = \\sum_{n=1}^{+\\infty} (-1)^{n-1} \\frac{x^n}{n} = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$ sur $]-1, 1]$.</li>\n</ul>"
            },
            {
              "title": "Étape 4 : Application Quiz / Vize — Décomposition Asymptotique",
              "content": "<p>Étudions la convergence de la série $\\sum_{n \\ge 2} u_n$ avec $u_n = \\frac{(-1)^n n}{n^2 + (-1)^n}$ :<br>\n1) <strong>Factorisation :</strong>\n$$ u_n = \\frac{(-1)^n n}{n^2 \\left(1 + \\frac{(-1)^n}{n^2}\\right)} = \\frac{(-1)^n}{n} \\cdot \\frac{1}{1 + \\frac{(-1)^n}{n^2}} $$\n2) <strong>Développement de Taylor :</strong> Posons $v_n = \\frac{(-1)^n}{n^2}$. Comme $v_n \\xrightarrow[n \\to +\\infty]{} 0$, on utilise le développement de Taylor de $\\frac{1}{1+v} = 1 - v + O(v^2)$ :\n$$ \\frac{1}{1 + \\frac{(-1)^n}{n^2}} = 1 - \\frac{(-1)^n}{n^2} + O\\left(\\frac{1}{n^4}\\right) $$\n3) <strong>Décomposition de $u_n$ :</strong>\n$$ u_n = \\frac{(-1)^n}{n} \\left(1 - \\frac{(-1)^n}{n^2} + O\\left(\\frac{1}{n^4}\\right)\\right) = \\frac{(-1)^n}{n} - \\frac{(-1)^{2n}}{n^3} + O\\left(\\frac{1}{n^5}\\right) = \\frac{(-1)^n}{n} - \\frac{1}{n^3} + O\\left(\\frac{1}{n^5}\\right) $$\n4) <strong>Analyse des termes :</strong>\n<ul>\n    <li>$\\sum_{n \\ge 2} \\frac{(-1)^n}{n}$ converge d'après le critère spécial des séries alternées (Leibniz : $\\frac{1}{n} \\ge 0$, décroissante, tend vers 0).</li>\n    <li>$\\sum_{n \\ge 2} \\frac{1}{n^3}$ converge absolument (série de Riemann avec exposant $\\alpha = 3 > 1$).</li>\n    <li>Le reste $O(1/n^5)$ est absolument convergent par comparaison avec $\\sum 1/n^5$.</li>\n</ul>\nPar linéarité de la somme, la série $\\sum u_n$ est la somme de séries convergentes, donc elle <strong>converge</strong>.<br>\n5) <strong>Convergence absolue :</strong>\n$$ |u_n| = \\frac{n}{n^2 + (-1)^n} \\sim \\frac{1}{n} $$\nComme $\\sum \\frac{1}{n}$ est la série harmonique divergente, la série $\\sum |u_n|$ diverge.<br>\n<strong>Conclusion Finale :</strong> La série $\\sum_{n=2}^{+\\infty} \\frac{(-1)^n n}{n^2 + (-1)^n}$ est <strong>conditionnellement convergente (semi-convergente)</strong>."
            }
          ]
        }
      ],
      "theoryPages": [
        {
          "title": "1. Fonksiyon Serilerinde Süreklilik ve Çift Limit Teoremi",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 7 • FONKSİYON SERİLERİNİN ÖZELLİKLERİ</span>\n  <h2 class=\"theory-title\">Toplam Fonksiyonunun Sürekliliği &amp; Çift Limit Teoremi</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Bir fonksiyon serisi $\\sum u_n(x)$ verildiğinde her terim $u_n$ sürekli bir fonksiyon olsa bile, serinin toplamı olan $S(x)$ noktasal yakınsaklık altında süreksiz olabilir! Toplamın sürekli olmasını garanti eden altın kural <strong>Düzgün Yakınsaklıktır (Convergence Uniforme)</strong>.\n</p>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Théorème de Continuité de la Somme</div>\n  <div class=\"theory-box-body\">\n    Soit $\\sum u_n$ une série de fonctions définies sur un intervalle $I$. Si :\n    <ol>\n      <li>Pour tout $n \\ge 0$, la fonction $u_n$ est continue sur $I$.</li>\n      <li>La série $\\sum u_n$ <strong>converge uniformément</strong> (ou localement uniformément) sur $I$.</li>\n    </ol>\n    Alors la somme $S(x) = \\sum_{n=0}^{+\\infty} u_n(x)$ est <strong>continue sur $I$</strong>.\n  </div>\n</div>\n\n<div class=\"theory-box prop\">\n  <div class=\"theory-box-title\">Théorème de la Double Limite (Interversion Limite-Somme)</div>\n  <div class=\"theory-box-body\">\n    Si $\\sum u_n$ converge uniformément sur $I$ et si pour chaque $n$, $\\lim_{x \\to x_0} u_n(x) = \\ell_n$, alors :\n    $$ \\lim_{x \\to x_0} \\sum_{n=0}^{+\\infty} u_n(x) = \\sum_{n=0}^{+\\infty} \\lim_{x \\to x_0} u_n(x) = \\sum_{n=0}^{+\\infty} \\ell_n $$\n  </div>\n</div>\n"
        },
        {
          "title": "2. Terim Terime Türev Alma Teoremi (Dérivation Terme à Terme)",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 7 • REGÜLERLİK &amp; TÜREV</span>\n  <h2 class=\"theory-title\">Terim Terime Türev ve C¹ Sınıfı Fonksiyonlar</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Sınavlarda yapılan en büyük hata, serinin kendisi düzgün yakınsadığı için doğrudan türevini almaktır. <strong>Türev alma işlemi düzgün yakınsaklığı korumaz!</strong>\n</p>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⚠️ Büyük Sınav Kuralı: Türev İçin Türev Serisi Düzgün Yakınsamalıdır!</div>\n  <div class=\"theory-box-body\">\n    Soit $I$ un intervalle de $\\mathbb{R}$. Pour pouvoir affirmer que $S(x) = \\sum u_n(x)$ est dérivable et que $S'(x) = \\sum u_n'(x)$, il faut vérifier les 3 conditions :\n    <ol>\n      <li>Chaque fonction $u_n$ est de classe $C^1$ sur $I$.</li>\n      <li>Il existe $x_0 \\in I$ tel que la série numérique $\\sum u_n(x_0)$ converge.</li>\n      <li>La série des dérivées $\\sum u_n'$ <strong>converge uniformément</strong> sur tout segment compact de $I$.</li>\n    </ol>\n  </div>\n</div>\n"
        },
        {
          "title": "3. Terim Terime İntegral Alma (Intégration Terme à Terme)",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 7 • İNTEGRAL</span>\n  <h2 class=\"theory-title\">Segment Üzerinde İntegral ve Serinin Yer Değiştirmesi</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Théorème d'Intégration sur un Segment Compact [a, b]</div>\n  <div class=\"theory-box-body\">\n    Si les $u_n$ sont continues sur $[a, b]$ et si la série $\\sum u_n$ <strong>converge uniformément</strong> sur $[a, b]$, alors :\n    $$ \\int_a^b \\left(\\sum_{n=0}^{+\\infty} u_n(x)\\right) dx = \\sum_{n=0}^{+\\infty} \\left(\\int_a^b u_n(x) dx\\right) $$\n    <p><em>Not :</em> Bu teorem $[a, +\\infty[$ gibi sınırlandırılmamış aralıklarda doğrudan uygulanamaz!</p>\n  </div>\n</div>\n"
        },
        {
          "title": "4. Séries de Taylor & Formule de Taylor-Lagrange (Vize Sınırı)",
          "html": "\n        <div class=\"theory-article\">\n            <h3>4. Séries de Taylor & Formule de Taylor-Lagrange</h3>\n            <p>Galatasaray Üniversitesi MAT201 vize sınavının bittiği kesin sınır <strong>Séries de Taylor</strong> konusudur. (<em>Dikkat:</em> Bir sonraki konu olan <em>Séries Entières / Kuvvet Serileri</em> vizeye <u>dahil değildir</u>).</p>\n            \n            <div class=\"callout-box info\" style=\"margin: 16px 0; padding: 14px 18px; background: rgba(59, 130, 246, 0.08); border-left: 4px solid var(--accent-blue); border-radius: 8px;\">\n                <strong>📌 Théorème de Taylor-Lagrange :</strong><br>\n                Soit $f : I \\to \\mathbb{R}$ une fonction de classe $C^{n+1}$ sur un intervalle $I$ contenant $a$. Pour tout $x \\in I$, il existe un réel $c$ strictement compris entre $a$ et $x$ tel que :\n                $$ f(x) = \\sum_{k=0}^n \\frac{f^{(k)}(a)}{k!} (x-a)^k + \\frac{f^{(n+1)}(c)}{(n+1)!} (x-a)^{n+1} $$\n                Le terme $R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!} (x-a)^{n+1}$ est le <strong>reste de Lagrange</strong>.\n            </div>\n\n            <h4>Série de Taylor & Convergence Vers la Fonction</h4>\n            <p>Si la fonction $f$ est de classe $C^\\infty$ et si pour tout $x$ dans un intervalle $I$, le reste vérifie $\\lim_{n \\to +\\infty} R_n(x) = 0$, alors la fonction est somme de sa <strong>série de Taylor</strong> :</p>\n            $$ f(x) = \\sum_{n=0}^{+\\infty} \\frac{f^{(n)}(a)}{n!} (x-a)^n $$\n\n            <div class=\"callout-box warning\" style=\"margin: 16px 0; padding: 14px 18px; background: rgba(245, 158, 11, 0.08); border-left: 4px solid var(--accent-amber); border-radius: 8px;\">\n                <strong>⚡ Sınavda En Çok Kullanılan Temel Taylor Açılımları ($a = 0$) :</strong>\n                <ul>\n                    <li>$e^x = \\sum_{n=0}^{+\\infty} \\frac{x^n}{n!} = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots$ &nbsp; $(\\forall x \\in \\mathbb{R})$</li>\n                    <li>$\\cos(x) = \\sum_{n=0}^{+\\infty} (-1)^n \\frac{x^{2n}}{(2n)!} = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\cdots$ &nbsp; $(\\forall x \\in \\mathbb{R})$</li>\n                    <li>$\\sin(x) = \\sum_{n=0}^{+\\infty} (-1)^n \\frac{x^{2n+1}}{(2n+1)!} = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\cdots$ &nbsp; $(\\forall x \\in \\mathbb{R})$</li>\n                    <li>$\\frac{1}{1-x} = \\sum_{n=0}^{+\\infty} x^n = 1 + x + x^2 + \\cdots$ &nbsp; $(|x| < 1)$</li>\n                    <li>$\\ln(1+x) = \\sum_{n=1}^{+\\infty} (-1)^{n-1} \\frac{x^n}{n} = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\cdots$ &nbsp; $(x \\in ]-1, 1])$</li>\n                </ul>\n            </div>\n\n            <h4>Taylor Formülünün Seriler Sınavındaki 1 Numaralı Rolü: Asimptotik Ayrıştırma</h4>\n            <p>Vize ve quizlerde genel teriminde $(-1)^n$ bulunan rasyonel serilerde Leibniz kriteri doğrudan uygulanamaz çünkü terimler kesin monoton azalmaz (Quiz Soru 2). Bu durumlarda $\\frac{1}{1+u} = 1 - u + O(u^2)$ Taylor açılımı yapılarak seri iki parçaya ayrılır: 1) Leibniz ile yakınsayan alterne kısım, 2) Riemann ile mutlak yakınsayan $O(1/n^2)$ veya $1/n^3$ kısmı!</p>\n        </div>\n    "
        }
      ],
      "theoryContent": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 7 • FONKSİYON SERİLERİNİN ÖZELLİKLERİ</span>\n  <h2 class=\"theory-title\">Toplam Fonksiyonunun Sürekliliği &amp; Çift Limit Teoremi</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Bir fonksiyon serisi $\\sum u_n(x)$ verildiğinde her terim $u_n$ sürekli bir fonksiyon olsa bile, serinin toplamı olan $S(x)$ noktasal yakınsaklık altında süreksiz olabilir! Toplamın sürekli olmasını garanti eden altın kural <strong>Düzgün Yakınsaklıktır (Convergence Uniforme)</strong>.\n</p>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Théorème de Continuité de la Somme</div>\n  <div class=\"theory-box-body\">\n    Soit $\\sum u_n$ une série de fonctions définies sur un intervalle $I$. Si :\n    <ol>\n      <li>Pour tout $n \\ge 0$, la fonction $u_n$ est continue sur $I$.</li>\n      <li>La série $\\sum u_n$ <strong>converge uniformément</strong> (ou localement uniformément) sur $I$.</li>\n    </ol>\n    Alors la somme $S(x) = \\sum_{n=0}^{+\\infty} u_n(x)$ est <strong>continue sur $I$</strong>.\n  </div>\n</div>\n\n<div class=\"theory-box prop\">\n  <div class=\"theory-box-title\">Théorème de la Double Limite (Interversion Limite-Somme)</div>\n  <div class=\"theory-box-body\">\n    Si $\\sum u_n$ converge uniformément sur $I$ et si pour chaque $n$, $\\lim_{x \\to x_0} u_n(x) = \\ell_n$, alors :\n    $$ \\lim_{x \\to x_0} \\sum_{n=0}^{+\\infty} u_n(x) = \\sum_{n=0}^{+\\infty} \\lim_{x \\to x_0} u_n(x) = \\sum_{n=0}^{+\\infty} \\ell_n $$\n  </div>\n</div>\n\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 7 • REGÜLERLİK &amp; TÜREV</span>\n  <h2 class=\"theory-title\">Terim Terime Türev ve C¹ Sınıfı Fonksiyonlar</h2>\n</div>\n\n<p class=\"theory-prose\">\n  Sınavlarda yapılan en büyük hata, serinin kendisi düzgün yakınsadığı için doğrudan türevini almaktır. <strong>Türev alma işlemi düzgün yakınsaklığı korumaz!</strong>\n</p>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⚠️ Büyük Sınav Kuralı: Türev İçin Türev Serisi Düzgün Yakınsamalıdır!</div>\n  <div class=\"theory-box-body\">\n    Soit $I$ un intervalle de $\\mathbb{R}$. Pour pouvoir affirmer que $S(x) = \\sum u_n(x)$ est dérivable et que $S'(x) = \\sum u_n'(x)$, il faut vérifier les 3 conditions :\n    <ol>\n      <li>Chaque fonction $u_n$ est de classe $C^1$ sur $I$.</li>\n      <li>Il existe $x_0 \\in I$ tel que la série numérique $\\sum u_n(x_0)$ converge.</li>\n      <li>La série des dérivées $\\sum u_n'$ <strong>converge uniformément</strong> sur tout segment compact de $I$.</li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">TD 7 • İNTEGRAL</span>\n  <h2 class=\"theory-title\">Segment Üzerinde İntegral ve Serinin Yer Değiştirmesi</h2>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Théorème d'Intégration sur un Segment Compact [a, b]</div>\n  <div class=\"theory-box-body\">\n    Si les $u_n$ sont continues sur $[a, b]$ et si la série $\\sum u_n$ <strong>converge uniformément</strong> sur $[a, b]$, alors :\n    $$ \\int_a^b \\left(\\sum_{n=0}^{+\\infty} u_n(x)\\right) dx = \\sum_{n=0}^{+\\infty} \\left(\\int_a^b u_n(x) dx\\right) $$\n    <p><em>Not :</em> Bu teorem $[a, +\\infty[$ gibi sınırlandırılmamış aralıklarda doğrudan uygulanamaz!</p>\n  </div>\n</div>\n"
    },
    "seriler_mod8": {
      "id": "seriler_mod8",
      "title": "Modül 8: Vize Master, Karar Ağaçları & Quiz Arşivi",
      "shortTitle": "Vize Master & Karar Ağaçları",
      "badge": "Vize Master",
      "description": "Galatasaray Üniversitesi MAT201 Seriler & Analiz vize sınavında çıkabilecek 8 temel soru arketipi, adım adım karar ağaçları ve garanti puan kazandıran sınav çözümleri.",
      "exercises": [
        {
          "id": "s8_ex1",
          "name": "Arketip Tip 1",
          "subtitle": "Alterne Seri ve Şartlı Yakınsaklık (Leibniz Testi)",
          "hint": "Önce $|u_n| = 1/n^{1/2}$ Riemann serisiyle mutlak yakınsaklığı inceleyin, ardından <span class=\"term-link\" onclick=\"openConceptModal('critere_leibniz_series')\">Leibniz</span> kriterinin iki şartını doğrulayın.",
          "steps": [
            {
              "title": "Étape 1 : Étude de la convergence absolue",
              "content": "Posons $u_n = \\frac{(-1)^n}{\\sqrt{n}}$. En valeur absolue, $|u_n| = \\frac{1}{n^{1/2}}$ est le terme général d'une <span class=\"term-link\" onclick=\"openConceptModal('series_riemann_bertrand')\">série de Riemann</span> avec $\\alpha = \\frac{1}{2} \\le 1$. La série $\\sum |u_n|$ <strong>diverge</strong> : la série n'est donc pas <span class=\"term-link\" onclick=\"openConceptModal('series_telescopiques_absolue')\">absolument convergente</span>."
            },
            {
              "title": "Étape 2 : Application du critère spécial des séries alternées (Leibniz)",
              "content": "On a $u_n = (-1)^n a_n$ avec $a_n = \\frac{1}{\\sqrt{n}} > 0$. La suite $(a_n)$ est strictement décroissante (car $n \\mapsto \\sqrt{n}$ est croissante) et $\\lim_{n \\to +\\infty} a_n = 0$. D'après le <span class=\"term-link\" onclick=\"openConceptModal('critere_leibniz_series')\">critère de Leibniz</span>, la série $\\sum u_n$ <strong>converge</strong>. Elle est donc <strong><span class=\"term-link\" onclick=\"openConceptModal('series_telescopiques_absolue')\">semi-convergente</span> (conditionnellement convergente)</strong>."
            }
          ],
          "enonce": "Étudier la <span class=\"term-link\" onclick=\"openConceptModal('convergence_uniforme_sup')\">convergence simple</span> et la <span class=\"term-link\" onclick=\"openConceptModal('series_telescopiques_absolue')\">convergence absolue</span> de la série numérique $\\sum_{n \\ge 1} \\frac{(-1)^n}{\\sqrt{n}}$.",
          "tag": "Master Vize",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "solution": "<strong>Étape 1 : Étude de la <span class=\"term-link\" onclick=\"openConceptModal('series_telescopiques_absolue')\">convergence absolue</span></strong><br>Posons $u_n = \\frac{(-1)^n}{\\sqrt{n}}$. En valeur absolue, $|u_n| = \\frac{1}{n^{1/2}}$ est le terme général d'une <span class=\"term-link\" onclick=\"openConceptModal('series_riemann_bertrand')\">série de Riemann</span> avec $\\alpha = \\frac{1}{2} \\le 1$. La série $\\sum |u_n|$ <strong>diverge</strong> : la série n'est donc pas absolument convergente.<br><br><strong>Étape 2 : Application du <span class=\"term-link\" onclick=\"openConceptModal('critere_leibniz_series')\">critère spécial des séries alternées</span> (Leibniz)</strong><br>On a $u_n = (-1)^n a_n$ avec $a_n = \\frac{1}{\\sqrt{n}} > 0$. La suite $(a_n)$ est strictement décroissante (car $n \\mapsto \\sqrt{n}$ est croissante) et $\\lim_{n \\to +\\infty} a_n = 0$. D'après le critère de Leibniz, la série $\\sum u_n$ <strong>converge</strong>. Elle est donc <strong>semi-convergente (conditionnellement convergente)</strong>.",
          "concepts": [
            "series_telescopiques_absolue",
            "convergence_uniforme_sup",
            "critere_leibniz_series",
            "series_riemann_bertrand"
          ]
        },
        {
          "id": "s8_ex2",
          "name": "Arketip Tip 2",
          "subtitle": "D'Alembert Oran Testi (Faktöriyel ve Üstel İfadeler)",
          "hint": "$u_{n+1}/u_n$ oranını sadeleştirip $\\lim (1 + 1/n)^n = e$ limitini kullanın.",
          "steps": [
            {
              "title": "Étape 1 : Calcul et simplification du quotient u_{n+1} / u_n",
              "content": "Pour tout $n \\ge 1$, $u_n > 0$. Formons le rapport de <span class=\"term-link\" onclick=\"openConceptModal('theoreme_dalembert')\">d'Alembert</span> :\n$$\\frac{u_{n+1}}{u_n} = \\frac{2^{n+1}(n+1)!}{(n+1)^{n+1}} \\times \\frac{n^n}{2^n n!} = 2\\left(\\frac{n}{n+1}\\right)^n = \\frac{2}{\\left(1 + \\frac{1}{n}\\right)^n}$$"
            },
            {
              "title": "Étape 2 : Passage à la limite et conclusion",
              "content": "Puisque $\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n = e \\approx 2{,}718 > 2$, on obtient :\n$$L = \\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n} = \\frac{2}{e} < 1$$\nD'après le <span class=\"term-link\" onclick=\"openConceptModal('theoreme_dalembert')\">critère de d'Alembert</span>, la série $\\sum u_n$ <strong>converge</strong>."
            }
          ],
          "enonce": "Étudier la nature de la série à <span class=\"term-link\" onclick=\"openConceptModal('series_riemann_bertrand')\">termes positifs</span> $\\sum_{n \\ge 1} \\frac{2^n n!}{n^n}$.",
          "tag": "Master Vize",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "solution": "<strong>Étape 1 : Calcul et simplification du quotient u_{n+1} / u_n</strong><br>Pour tout $n \\ge 1$, $u_n > 0$. Formons le rapport de <span class=\"term-link\" onclick=\"openConceptModal('theoreme_dalembert')\">d'Alembert</span> :\n$$\\frac{u_{n+1}}{u_n} = \\frac{2^{n+1}(n+1)!}{(n+1)^{n+1}} \\times \\frac{n^n}{2^n n!} = 2\\left(\\frac{n}{n+1}\\right)^n = \\frac{2}{\\left(1 + \\frac{1}{n}\\right)^n}$$<br><br><strong>Étape 2 : Passage à la limite et conclusion</strong><br>Puisque $\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n = e \\approx 2{,}718 > 2$, on obtient :\n$$L = \\lim_{n \\to +\\infty} \\frac{u_{n+1}}{u_n} = \\frac{2}{e} < 1$$\nD'après le critère de d'Alembert, la série $\\sum u_n$ <strong>converge</strong>.",
          "concepts": [
            "series_riemann_bertrand",
            "theoreme_dalembert",
            "convergence_uniforme_sup"
          ]
        },
        {
          "id": "s8_ex3",
          "name": "Arketip Tip 3",
          "subtitle": "Cauchy Kök Testi (n. Kuvvet İfadeleri)",
          "hint": "$n^2$ kuvvetinden kurtulmak için $\\sqrt[n]{u_n}$ kök testini uygulayın.",
          "steps": [
            {
              "title": "Étape 1 : Application de la racine n-ième",
              "content": "Pour $n \\ge 3$, $u_n > 0$. Calculons $\\sqrt[n]{u_n}$ :\n$$\\sqrt[n]{u_n} = \\left[\\left(1 - \\frac{2}{n}\\right)^{n^2}\\right]^{1/n} = \\left(1 - \\frac{2}{n}\\right)^n$$"
            },
            {
              "title": "Étape 2 : Limite classique et conclusion de Cauchy",
              "content": "D'après la limite usuelle $\\lim_{n\\to+\\infty}(1 + \\frac{x}{n})^n = e^x$ pour $x = -2$ :\n$$L = \\lim_{n \\to +\\infty} \\sqrt[n]{u_n} = e^{-2} = \\frac{1}{e^2} < 1$$\nPar le <span class=\"term-link\" onclick=\"openConceptModal('critere_cauchy_racine')\">critère de Cauchy</span>, la série <strong>converge</strong>."
            }
          ],
          "enonce": "Étudier la nature de la série $\\sum_{n \\ge 3} \\left(1 - \\frac{2}{n}\\right)^{n^2}$.",
          "tag": "Master Vize",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "solution": "<strong>Étape 1 : Application de la <span class=\"term-link\" onclick=\"openConceptModal('critere_cauchy_racine')\">racine n-ième</span></strong><br>Pour $n \\ge 3$, $u_n > 0$. Calculons $\\sqrt[n]{u_n}$ :\n$$\\sqrt[n]{u_n} = \\left[\\left(1 - \\frac{2}{n}\\right)^{n^2}\\right]^{1/n} = \\left(1 - \\frac{2}{n}\\right)^n$$<br><br><strong>Étape 2 : Limite classique et conclusion de Cauchy</strong><br>D'après la limite usuelle $\\lim_{n\\to+\\infty}(1 + \\frac{x}{n})^n = e^x$ pour $x = -2$ :\n$$L = \\lim_{n \\to +\\infty} \\sqrt[n]{u_n} = e^{-2} = \\frac{1}{e^2} < 1$$\nPar le critère de Cauchy, la série <strong>converge</strong>.",
          "concepts": [
            "critere_cauchy_racine",
            "series_riemann_bertrand",
            "convergence_uniforme_sup"
          ]
        },
        {
          "id": "s8_ex4",
          "name": "Arketip Tip 4",
          "subtitle": "Dizilerde Cauchy Tanımı (ε - N İspatı)",
          "hint": "Üçgen eşitsizliği ile $|1/n - 1/m| \\le 1/n + 1/m \\le 2/N$ üst sınırını kurun.",
          "steps": [
            {
              "title": "Étape 1 : Majoration de |u_n - u_m| pour m, n ≥ N",
              "content": "Soit $\\epsilon > 0$. Pour tous entiers $m, n \\ge N \\ge 1$, on a :\n$$|u_n - u_m| = \\left|\\frac{1}{n} - \\frac{1}{m}\\right| \\le \\frac{1}{n} + \\frac{1}{m} \\le \\frac{1}{N} + \\frac{1}{N} = \\frac{2}{N}$$"
            },
            {
              "title": "Étape 2 : Choix du rang N et conclusion",
              "content": "Choisissons un entier $N > \\frac{2}{\\epsilon}$ (c'est-à-dire $N = \\lfloor \\frac{2}{\\epsilon} \\rfloor + 1$). Alors pour tous $m, n \\ge N$, $|u_n - u_m| < \\epsilon$. La suite $(1/n)$ est donc bien une <strong><span class=\"term-link\" onclick=\"openConceptModal('suites_adjacentes_cauchy')\">suite de Cauchy</span></strong>."
            }
          ],
          "enonce": "Montrer directement à l'aide de la définition ($\\epsilon - N$) que la suite $u_n = \\frac{1}{n}$ ($n \\ge 1$) est une <span class=\"term-link\" onclick=\"openConceptModal('suites_adjacentes_cauchy')\">suite de Cauchy</span>.",
          "tag": "Master Vize",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "solution": "<strong>Étape 1 : Majoration de |u_n - u_m| pour m, n ≥ N</strong><br>Soit $\\epsilon > 0$. Pour tous entiers $m, n \\ge N \\ge 1$, on a :\n$$|u_n - u_m| = \\left|\\frac{1}{n} - \\frac{1}{m}\\right| \\le \\frac{1}{n} + \\frac{1}{m} \\le \\frac{1}{N} + \\frac{1}{N} = \\frac{2}{N}$$<br><br><strong>Étape 2 : Choix du rang N et conclusion</strong><br>Choisissons un entier $N > \\frac{2}{\\epsilon}$ (c'est-à-dire $N = \\lfloor \\frac{2}{\\epsilon} \\rfloor + 1$). Alors pour tous $m, n \\ge N$, $|u_n - u_m| < \\epsilon$. La suite $(1/n)$ est donc bien une <strong><span class=\"term-link\" onclick=\"openConceptModal('suites_adjacentes_cauchy')\">suite de Cauchy</span></strong>.",
          "concepts": [
            "suites_adjacentes_cauchy",
            "series_riemann_bertrand",
            "convergence_uniforme_sup"
          ]
        },
        {
          "id": "s8_ex5",
          "name": "Arketip Tip 5",
          "subtitle": "Süreksizlik ile Düzgün Yakınsaklığı Çürütme",
          "hint": "$x=0$ ve $x \\in ]0, 1]$ için noktasal limiti ayrı ayrı hesaplayın, ardından $x=0$ noktasındaki süreksizliği kullanın.",
          "steps": [
            {
              "title": "Étape 1 : Détermination de la limite simple f(x)",
              "content": "Pour $x = 0$, $f_n(0) = 0 \\to 0$. Pour $x \\in ]0, 1]$, $f_n(x) = \\frac{1}{1 + \\frac{1}{nx}} \\xrightarrow[n\\to+\\infty]{} 1$. La suite $(f_n)$ converge donc simplement sur $[0, 1]$ vers la fonction $f$ définie par $f(0) = 0$ et $f(x) = 1$ sur $]0, 1]$."
            },
            {
              "title": "Étape 2 : Réfutation de la convergence uniforme par continuité",
              "content": "Chaque fonction $f_n$ est continue sur $[0, 1]$, mais la limite simple $f$ est discontinue en $x = 0$ (car $\\lim_{x\\to 0^+} f(x) = 1 \\neq f(0) = 0$). Par contraposée du théorème de continuité sous <span class=\"term-link\" onclick=\"openConceptModal('convergence_uniforme_sup')\">convergence uniforme</span>, $(f_n)$ <strong>ne converge pas uniformément</strong> sur $[0, 1]$."
            }
          ],
          "enonce": "Soit $f_n(x) = \\frac{nx}{1+nx}$ définie sur $[0, 1]$. Étudier la <span class=\"term-link\" onclick=\"openConceptModal('convergence_uniforme_sup')\">convergence simple</span> et la convergence uniforme de la suite $(f_n)$.",
          "tag": "Master Vize",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "solution": "<strong>Étape 1 : Détermination de la limite simple f(x)</strong><br>Pour $x = 0$, $f_n(0) = 0 \\to 0$. Pour $x \\in ]0, 1]$, $f_n(x) = \\frac{1}{1 + \\frac{1}{nx}} \\xrightarrow[n\\to+\\infty]{} 1$. La suite $(f_n)$ converge donc simplement sur $[0, 1]$ vers la fonction $f$ définie par $f(0) = 0$ et $f(x) = 1$ sur $]0, 1]$.<br><br><strong>Étape 2 : Réfutation de la <span class=\"term-link\" onclick=\"openConceptModal('convergence_uniforme_sup')\">convergence uniforme</span> par continuité</strong><br>Chaque fonction $f_n$ est continue sur $[0, 1]$, mais la limite simple $f$ est discontinue en $x = 0$ (car $\\lim_{x\\to 0^+} f(x) = 1 \\neq f(0) = 0$). Par contraposée du théorème de continuité sous convergence uniforme, $(f_n)$ <strong>ne converge pas uniformément</strong> sur $[0, 1]$.",
          "concepts": [
            "convergence_uniforme_sup",
            "series_riemann_bertrand",
            "critere_weierstrass"
          ]
        },
        {
          "id": "s8_ex6",
          "name": "Arketip Tip 6",
          "subtitle": "Türevle Tepe Noktası (Supremum) ve Suite Test Bulma",
          "hint": "Noktasal limit $f(x)=0$ sürekli olduğu için $f_n'(x)=0$ denklemini çözerek maksimum noktasını ($x_n = 1/n$) bulun.",
          "steps": [
            {
              "title": "Étape 1 : Limite simple sur [0, 1]",
              "content": "Pour $x = 0$, $f_n(0) = 0$. Pour $x \\in ]0, 1]$, $f_n(x) \\sim \\frac{nx}{n^2 x^2} = \\frac{1}{nx} \\to 0$. La limite simple est donc la fonction nulle $f(x) = 0$ (qui est continue sur $[0, 1]$)."
            },
            {
              "title": "Étape 2 : Calcul de la norme infinie par dérivation",
              "content": "Sur $[0, 1]$, $f_n'(x) = \\frac{n(1 - n^2 x^2)}{(1+n^2 x^2)^2}$, qui s'annule en $x_n = \\frac{1}{n} \\in [0, 1]$. Le maximum vaut :\n$$\\|f_n - 0\\|_{\\infty, [0,1]} = f_n\\left(\\frac{1}{n}\\right) = \\frac{1}{1+1} = \\frac{1}{2} \\not\\to 0$$\nLa convergence <strong>n'est donc pas uniforme</strong> sur $[0, 1]$."
            }
          ],
          "enonce": "Soit $f_n(x) = \\frac{nx}{1+n^2 x^2}$ sur $[0, 1]$. Étudier la <span class=\"term-link\" onclick=\"openConceptModal('convergence_uniforme_sup')\">convergence simple</span> et uniforme de $(f_n)$ sur $[0, 1]$.",
          "tag": "Master Vize",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "solution": "<strong>Étape 1 : Limite simple sur [0, 1]</strong><br>Pour $x = 0$, $f_n(0) = 0$. Pour $x \\in ]0, 1]$, $f_n(x) \\sim \\frac{nx}{n^2 x^2} = \\frac{1}{nx} \\to 0$. La limite simple est donc la fonction nulle $f(x) = 0$ (qui est continue sur $[0, 1]$).<br><br><strong>Étape 2 : Calcul de la norme infinie par dérivation</strong><br>Sur $[0, 1]$, $f_n'(x) = \\frac{n(1 - n^2 x^2)}{(1+n^2 x^2)^2}$, qui s'annule en $x_n = \\frac{1}{n} \\in [0, 1]$. Le maximum vaut :\n$$\\|f_n - 0\\|_{\\infty, [0,1]} = f_n\\left(\\frac{1}{n}\\right) = \\frac{1}{1+1} = \\frac{1}{2} \\not\\to 0$$\nLa convergence <strong>n'est donc pas uniforme</strong> sur $[0, 1]$.",
          "concepts": [
            "convergence_uniforme_sup",
            "series_riemann_bertrand",
            "critere_weierstrass"
          ]
        },
        {
          "id": "s8_ex7",
          "name": "Arketip Tip 7",
          "subtitle": "Weierstrass M-Testi ve Normal Yakınsaklık",
          "hint": "$|\\sin(nx)| \\le 1$ eşitsizliği ile $x$'ten bağımsız $M_n = 1/n^2$ üst sınırını kurun.",
          "steps": [
            {
              "title": "Étape 1 : Majoration uniforme sur ℝ",
              "content": "Pour tout $x \\in \\mathbb{R}$ et tout $n \\ge 1$, on a $\\left|\\frac{\\sin(nx)}{n^2}\\right| \\le \\frac{1}{n^2}$, d'où $\\|u_n\\|_{\\infty, \\mathbb{R}} \\le \\frac{1}{n^2} = M_n$."
            },
            {
              "title": "Étape 2 : Critère de Weierstrass et chaîne d'implications",
              "content": "La série numérique $\\sum \\frac{1}{n^2}$ est une <span class=\"term-link\" onclick=\"openConceptModal('series_riemann_bertrand')\">série de Riemann</span> convergente ($\\alpha = 2 > 1$). Par le <span class=\"term-link\" onclick=\"openConceptModal('critere_weierstrass')\">critère de Weierstrass</span>, $\\sum u_n$ <strong>converge normalement</strong> sur $\\mathbb{R}$, ce qui implique sa convergence <strong>uniforme, absolue et simple</strong> sur $\\mathbb{R}$."
            }
          ],
          "enonce": "Étudier la <span class=\"term-link\" onclick=\"openConceptModal('critere_weierstrass')\">convergence normale</span>, uniforme, absolue et simple de la série de fonctions $\\sum_{n \\ge 1} \\frac{\\sin(nx)}{n^2}$ sur $\\mathbb{R}$.",
          "tag": "Master Vize",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "solution": "<strong>Étape 1 : Majoration uniforme sur ℝ</strong><br>Pour tout $x \\in \\mathbb{R}$ et tout $n \\ge 1$, on a $\\left|\\frac{\\sin(nx)}{n^2}\\right| \\le \\frac{1}{n^2}$, d'où $\\|u_n\\|_{\\infty, \\mathbb{R}} \\le \\frac{1}{n^2} = M_n$.<br><br><strong>Étape 2 : <span class=\"term-link\" onclick=\"openConceptModal('critere_weierstrass')\">Critère de Weierstrass</span> et chaîne d'implications</strong><br>La série numérique $\\sum \\frac{1}{n^2}$ est une <span class=\"term-link\" onclick=\"openConceptModal('series_riemann_bertrand')\">série de Riemann</span> convergente ($\\alpha = 2 > 1$). Par le critère de Weierstrass, $\\sum u_n$ <strong>converge normalement</strong> sur $\\mathbb{R}$, ce qui implique sa convergence <strong>uniforme, absolue et simple</strong> sur $\\mathbb{R}$.",
          "concepts": [
            "critere_weierstrass",
            "series_riemann_bertrand",
            "convergence_uniforme_sup"
          ]
        },
        {
          "id": "s8_ex8",
          "name": "Arketip Tip 8",
          "subtitle": "Teleskopik Fonksiyon Serisi ve Toplam Sürekliliği",
          "hint": "Genel terimi $\\frac{1}{1+nx} - \\frac{1}{1+(n+1)x}$ şeklinde basit kesirlere ayırarak kısmi toplam $S_N(x)$'i hesaplayın.",
          "steps": [
            {
              "title": "Étape 1 : Décomposition télescopique et somme partielle S_N(x)",
              "content": "On remarque que $u_n(x) = \\frac{1}{1+nx} - \\frac{1}{1+(n+1)x}$. Par <span class=\"term-link\" onclick=\"openConceptModal('series_telescopiques_absolue')\">télescopage</span> :\n$$S_N(x) = \\sum_{n=1}^N u_n(x) = \\frac{1}{1+x} - \\frac{1}{1+(N+1)x}$$"
            },
            {
              "title": "Étape 2 : Somme simple S(x) et non-convergence uniforme",
              "content": "Pour $x = 0$, $S_N(0) = 0 \\to S(0) = 0$. Pour $x > 0$, $S_N(x) \\to S(x) = \\frac{1}{1+x}$. Comme $\\lim_{x\\to 0^+} S(x) = 1 \\neq S(0) = 0$, la somme $S$ est discontinue en $0$ alors que chaque $u_n$ est continue : la série <strong>ne converge pas uniformément</strong> sur $[0, +\\infty[$."
            }
          ],
          "enonce": "Calculer la somme simple et étudier la <span class=\"term-link\" onclick=\"openConceptModal('convergence_uniforme_sup')\">convergence uniforme</span> de la série $\\sum_{n=1}^{+\\infty} \\frac{x}{(1+nx)(1+(n+1)x)}$ sur $[0, +\\infty[$.",
          "tag": "Master Vize",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "solution": "<strong>Étape 1 : Décomposition télescopique et <span class=\"term-link\" onclick=\"openConceptModal('series_telescopiques_absolue')\">somme partielle</span> S_N(x)</strong><br>On remarque que $u_n(x) = \\frac{1}{1+nx} - \\frac{1}{1+(n+1)x}$. Par télescopage :\n$$S_N(x) = \\sum_{n=1}^N u_n(x) = \\frac{1}{1+x} - \\frac{1}{1+(N+1)x}$$<br><br><strong>Étape 2 : Somme simple S(x) et non-<span class=\"term-link\" onclick=\"openConceptModal('convergence_uniforme_sup')\">convergence uniforme</span></strong><br>Pour $x = 0$, $S_N(0) = 0 \\to S(0) = 0$. Pour $x > 0$, $S_N(x) \\to S(x) = \\frac{1}{1+x}$. Comme $\\lim_{x\\to 0^+} S(x) = 1 \\neq S(0) = 0$, la somme $S$ est discontinue en $0$ alors que chaque $u_n$ est continue : la série <strong>ne converge pas uniformément</strong> sur $[0, +\\infty[$.",
          "concepts": [
            "convergence_uniforme_sup",
            "series_telescopiques_absolue",
            "series_riemann_bertrand"
          ]
        }
      ],
      "breadcrumb": "MAT201 Seriler",
      "concepts": [
        "theoreme_dalembert",
        "critere_cauchy_racine",
        "critere_leibniz_series",
        "critere_weierstrass",
        "theoreme_point_fixe"
      ],
      "theoryPages": [
        {
          "title": "1. 🚀 Vize Hızlı Çalışma Rotası (12 Kritik Soru)",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">VİZE MASTER &amp; HIZLI ÇALIŞMA ROTASI</span>\n  <h2 class=\"theory-title\">🚀 MAT201 Vize Express Çalışma Rotası (12 Kritik Soru Arketipi)</h2>\n</div>\n\n<p class=\"theory-prose\" style=\"font-size: 1.05rem; line-height: 1.7;\">\n  Başka sınavların da varken 60 sorunun hepsiyle vakit kaybetmek zorunda değilsin! Aşağıdaki rota, Galatasaray Üniversitesi MAT201 vize sınavlarında çıkan soruların <strong>%90'ını oluşturan 12 temel sınav arketipini</strong> kapsar. Her TD föyünden sadece bu soruları çözüp mantığını kavra, ardından hemen bir sonraki konuya geç:\n</p>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">1. Aşama: TD 0 (Diziler) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 11 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 7 (Sıkıştırma Teoremi / Théorème des Gendarmes):</strong> Sandviç eşitsizliği kurma ve trigonometrik/faktöriyel terimleri sıfıra sıkıştırma şablonu.<br>\n    • <strong>Soru 13 ($u_{n+1} = \\sqrt{2+u_n}$ Sabit Nokta &amp; Monotonluk):</strong> Fransız ekolünün 3 adımlı vazgeçilmez sorusu: Sınırlılık $\\to$ Monotonluk $\\to$ $L = f(L)$ Sabit nokta denklemi.\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod1', 's1_ex7')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 0 • Soru 7'yi Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod1', 's1_ex13')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 0 • Soru 13'ü Çöz ➔</button>\n  </div>\n</div>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">2. Aşama: TD 1 (Sayısal Seriler Giriş) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 7 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 3 (Zorunlu Şart / Divergence Grossière):</strong> Sınavda bir seriye başlarken 0. refleks: $\\lim u_n \\neq 0$ ise doğrudan <em>ıraksak</em> yazıp tam puan alırsın.<br>\n    • <strong>Soru 6 (Teleskopik Seri Toplamı):</strong> Kesirlere ayırarak kısmi toplam dizisi $S_N$ oluşturma ve limit alarak net toplamı bulma.\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod2', 's2_ex3')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 1 • Soru 3'ü Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod2', 's2_ex6')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 1 • Soru 6'yı Çöz ➔</button>\n  </div>\n</div>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">3. Aşama: TD 3 (Pozitif Terimli Seriler) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 5 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 2 (Asimptotik Eşdeğerlik $\\sin(1/n)$ &amp; Riemann):</strong> $\\sin(1/n) \\sim 1/n$ ve polinom derecelerini sadeleştirip Riemann serisine bağlama.<br>\n    • <strong>Soru 5 (D'Alembert Oran Testi $\\frac{n!}{n^n}$):</strong> Pay veya paydada faktöriyel ($n!$) veya üstel ($a^n$) gördüğün an D'Alembert $\\frac{u_{n+1}}{u_n}$ testi uygula.\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod3', 's3_ex2')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 3 • Soru 2'yi Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod3', 's3_ex5')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 3 • Soru 5'i Çöz ➔</button>\n  </div>\n</div>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">4. Aşama: TD 4 (Alterne Seriler) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 3 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 2 (Leibniz Kriteri CSSA):</strong> $(-1)^n$ içeren serilerde 3 şartı (pozitiflik, azalanlık, limit sıfır) sınav kağıdına yazma disiplini.<br>\n    • <strong>Soru 1 (Mutlak Yakınsaklık vs Şartlı Yakınsaklık):</strong> $\\sum |u_n|$ ıraksar ama $\\sum u_n$ Leibniz ile yakınsar $\\implies$ \"Semi-convergente\".\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod4', 's4_ex2')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 4 • Soru 2'yi Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod4', 's4_ex1')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 4 • Soru 1'i Çöz ➔</button>\n  </div>\n</div>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">5. Aşama: TD 5 (Fonksiyon Dizileri) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 4 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 3 ($f_n(x) = x^n$ Süreksizlik ile CVU Çürütme):</strong> $f_n$ fonksiyonları sürekli, noktasal limit $f$ süreksiz $\\implies$ Yakınsaklık $[0, 1]$ üzerinde DÜZGÜN DEĞİLDİR (Théorème de Continuité).<br>\n    • <strong>Soru 5 (Suite Testi $x_n = 1 - 1/n$):</strong> Tepe noktası dizisi oluşturarak $\\|f_n - f\\|_\\infty \\not\\to 0$ olduğunu kanıtlama.\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod5', 's5_ex3')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 5 • Soru 3'ü Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod5', 's5_ex5')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 5 • Soru 5'i Çöz ➔</button>\n  </div>\n</div>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">6. Aşama: TD 6 (Fonksiyon Serileri) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 4 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 5 (Weierstrass M-Testi / Convergence Normale):</strong> $|f_n(x)| \\le M_n$ ve $\\sum M_n < \\infty \\implies$ seri normal yakınsar, dolayısıyla düzgün yakınsar.<br>\n    • <strong>Soru 2 (Süreklilik ve Terim Terime Türev):</strong> Düzgün yakınsaklık sayesinde limit ile türev/integral işlemlerinin yer değiştirmesi.\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod6', 's6_ex5')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 6 • Soru 5'i Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod6', 's6_ex2')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 6 • Soru 2'yi Çöz ➔</button>\n  </div>\n</div>\n"
        },
        {
          "title": "2. Sayısal & Fonksiyon Serileri Sınav Karar Ağacı",
          "html": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">SINAV ALGORİTMASI</span>\n  <h2 class=\"theory-title\">Sayısal &amp; Fonksiyon Serileri Hızlı Karar Ağacı</h2>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">Adım 0: Genel Terim Testi (Refleks)</div>\n  <div class=\"theory-box-body\">\n    $$ \\lim_{n\\to\\infty} u_n \\neq 0 \\implies \\sum u_n \\text{ DIVERGE GROSSIÈREMENT (İşlem bitti!)} $$\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Pozitif Terimli Seriler İçin Karar Matrisi ($u_n \\ge 0$)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Faktöriyel ($n!$) veya Üstel ($a^n$) varsa $\\implies$ D'ALEMBERT ORAN TESTİ :</strong><br>\n      $\\lim \\frac{u_{n+1}}{u_n} = L$. ($L < 1$ CV, $L > 1$ DV).</li>\n      <li><strong>Parantezin tamamında $n$. kuvvet varsa $\\implies$ CAUCHY KÖK TESTİ :</strong><br>\n      $\\lim \\sqrt[n]{u_n} = L$. ($L < 1$ CV, $L > 1$ DV).</li>\n      <li><strong>Rasyonel veya köklü ifadeler varsa $\\implies$ ASİMPTOTİK EŞDEĞERLİK ($\\sim$) :</strong><br>\n      Pay ve paydanın en baskın terimleri alınarak $u_n \\sim \\frac{c}{n^\\alpha}$ bulunur ve Riemann serisiyle kıyaslanır.</li>\n      <li><strong>İçinde $\\ln n$ olan terimler varsa $\\implies$ BERTRAND SERİSİ / İNTEGRAL :</strong><br>\n      $\\sum \\frac{1}{n^\\alpha (\\ln n)^\\beta}$ formuna sokulur.</li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">İşareti Değişen / Alterne Seriler İçin Karar Matrisi ($(-1)^n a_n$)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>1. Hamle (Mutlak Değer):</strong> $\\sum |u_n| = \\sum a_n$ incelenir. Eğer yakınsarsa seri <strong>mutlak yakınsaktır</strong> (CV absolue).</li>\n      <li><strong>2. Hamle (Leibniz Kriteri):</strong> Eğer $\\sum |u_n|$ ıraksıyorsa, $a_n \\ge 0$, azalan ve $a_n \\to 0$ şartları kontrol edilir. Sağlanıyorsa seri <strong>şartlı yakınsaktır</strong> (Semi-convergente).</li>\n    </ol>\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">VİZE MASTER &amp; HIZLI ÇALIŞMA ROTASI</span>\n  <h2 class=\"theory-title\">🚀 MAT201 Vize Express Çalışma Rotası (12 Kritik Soru Arketipi)</h2>\n</div>\n\n<p class=\"theory-prose\" style=\"font-size: 1.05rem; line-height: 1.7;\">\n  Başka sınavların da varken 60 sorunun hepsiyle vakit kaybetmek zorunda değilsin! Aşağıdaki rota, Galatasaray Üniversitesi MAT201 vize sınavlarında çıkan soruların <strong>%90'ını oluşturan 12 temel sınav arketipini</strong> kapsar. Her TD föyünden sadece bu soruları çözüp mantığını kavra, ardından hemen bir sonraki konuya geç:\n</p>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">1. Aşama: TD 0 (Diziler) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 11 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 7 (Sıkıştırma Teoremi / Théorème des Gendarmes):</strong> Sandviç eşitsizliği kurma ve trigonometrik/faktöriyel terimleri sıfıra sıkıştırma şablonu.<br>\n    • <strong>Soru 13 ($u_{n+1} = \\sqrt{2+u_n}$ Sabit Nokta &amp; Monotonluk):</strong> Fransız ekolünün 3 adımlı vazgeçilmez sorusu: Sınırlılık $\\to$ Monotonluk $\\to$ $L = f(L)$ Sabit nokta denklemi.\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod1', 's1_ex7')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 0 • Soru 7'yi Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod1', 's1_ex13')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 0 • Soru 13'ü Çöz ➔</button>\n  </div>\n</div>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">2. Aşama: TD 1 (Sayısal Seriler Giriş) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 7 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 3 (Zorunlu Şart / Divergence Grossière):</strong> Sınavda bir seriye başlarken 0. refleks: $\\lim u_n \\neq 0$ ise doğrudan <em>ıraksak</em> yazıp tam puan alırsın.<br>\n    • <strong>Soru 6 (Teleskopik Seri Toplamı):</strong> Kesirlere ayırarak kısmi toplam dizisi $S_N$ oluşturma ve limit alarak net toplamı bulma.\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod2', 's2_ex3')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 1 • Soru 3'ü Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod2', 's2_ex6')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 1 • Soru 6'yı Çöz ➔</button>\n  </div>\n</div>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">3. Aşama: TD 3 (Pozitif Terimli Seriler) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 5 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 2 (Asimptotik Eşdeğerlik $\\sin(1/n)$ &amp; Riemann):</strong> $\\sin(1/n) \\sim 1/n$ ve polinom derecelerini sadeleştirip Riemann serisine bağlama.<br>\n    • <strong>Soru 5 (D'Alembert Oran Testi $\\frac{n!}{n^n}$):</strong> Pay veya paydada faktöriyel ($n!$) veya üstel ($a^n$) gördüğün an D'Alembert $\\frac{u_{n+1}}{u_n}$ testi uygula.\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod3', 's3_ex2')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 3 • Soru 2'yi Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod3', 's3_ex5')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 3 • Soru 5'i Çöz ➔</button>\n  </div>\n</div>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">4. Aşama: TD 4 (Alterne Seriler) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 3 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 2 (Leibniz Kriteri CSSA):</strong> $(-1)^n$ içeren serilerde 3 şartı (pozitiflik, azalanlık, limit sıfır) sınav kağıdına yazma disiplini.<br>\n    • <strong>Soru 1 (Mutlak Yakınsaklık vs Şartlı Yakınsaklık):</strong> $\\sum |u_n|$ ıraksar ama $\\sum u_n$ Leibniz ile yakınsar $\\implies$ \"Semi-convergente\".\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod4', 's4_ex2')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 4 • Soru 2'yi Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod4', 's4_ex1')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 4 • Soru 1'i Çöz ➔</button>\n  </div>\n</div>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">5. Aşama: TD 5 (Fonksiyon Dizileri) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 4 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 3 ($f_n(x) = x^n$ Süreksizlik ile CVU Çürütme):</strong> $f_n$ fonksiyonları sürekli, noktasal limit $f$ süreksiz $\\implies$ Yakınsaklık $[0, 1]$ üzerinde DÜZGÜN DEĞİLDİR (Théorème de Continuité).<br>\n    • <strong>Soru 5 (Suite Testi $x_n = 1 - 1/n$):</strong> Tepe noktası dizisi oluşturarak $\\|f_n - f\\|_\\infty \\not\\to 0$ olduğunu kanıtlama.\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod5', 's5_ex3')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 5 • Soru 3'ü Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod5', 's5_ex5')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 5 • Soru 5'i Çöz ➔</button>\n  </div>\n</div>\n\n<div class=\"study-roadmap-card\" style=\"background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px; padding: 20px; margin-bottom: 22px;\">\n  <div style=\"display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 10px; margin-bottom: 14px;\">\n    <strong style=\"color: var(--accent-blue); font-size: 1.1rem;\">6. Aşama: TD 6 (Fonksiyon Serileri) • Sadece 2 Soru</strong>\n    <span style=\"font-size: 0.85rem; color: var(--text-muted);\">Diğer 4 soruyu atla!</span>\n  </div>\n  <p style=\"margin-bottom: 12px; color: var(--text-main); font-size: 0.95rem;\">\n    • <strong>Soru 5 (Weierstrass M-Testi / Convergence Normale):</strong> $|f_n(x)| \\le M_n$ ve $\\sum M_n < \\infty \\implies$ seri normal yakınsar, dolayısıyla düzgün yakınsar.<br>\n    • <strong>Soru 2 (Süreklilik ve Terim Terime Türev):</strong> Düzgün yakınsaklık sayesinde limit ile türev/integral işlemlerinin yer değiştirmesi.\n  </p>\n  <div style=\"display: flex; gap: 10px; flex-wrap: wrap;\">\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod6', 's6_ex5')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 6 • Soru 5'i Çöz ➔</button>\n    <button class=\"btn-stepper primary\" onclick=\"jumpToExercise('seriler_mod6', 's6_ex2')\" style=\"font-size: 0.85rem; padding: 6px 14px;\">TD 6 • Soru 2'yi Çöz ➔</button>\n  </div>\n</div>\n\n<hr style='margin: 36px 0; border: none; border-top: 1px dashed var(--border-subtle);'>\n\n<div class=\"theory-chapter-header\">\n  <span class=\"theory-kicker\">SINAV ALGORİTMASI</span>\n  <h2 class=\"theory-title\">Sayısal &amp; Fonksiyon Serileri Hızlı Karar Ağacı</h2>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">Adım 0: Genel Terim Testi (Refleks)</div>\n  <div class=\"theory-box-body\">\n    $$ \\lim_{n\\to\\infty} u_n \\neq 0 \\implies \\sum u_n \\text{ DIVERGE GROSSIÈREMENT (İşlem bitti!)} $$\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Pozitif Terimli Seriler İçin Karar Matrisi ($u_n \\ge 0$)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Faktöriyel ($n!$) veya Üstel ($a^n$) varsa $\\implies$ D'ALEMBERT ORAN TESTİ :</strong><br>\n      $\\lim \\frac{u_{n+1}}{u_n} = L$. ($L < 1$ CV, $L > 1$ DV).</li>\n      <li><strong>Parantezin tamamında $n$. kuvvet varsa $\\implies$ CAUCHY KÖK TESTİ :</strong><br>\n      $\\lim \\sqrt[n]{u_n} = L$. ($L < 1$ CV, $L > 1$ DV).</li>\n      <li><strong>Rasyonel veya köklü ifadeler varsa $\\implies$ ASİMPTOTİK EŞDEĞERLİK ($\\sim$) :</strong><br>\n      Pay ve paydanın en baskın terimleri alınarak $u_n \\sim \\frac{c}{n^\\alpha}$ bulunur ve Riemann serisiyle kıyaslanır.</li>\n      <li><strong>İçinde $\\ln n$ olan terimler varsa $\\implies$ BERTRAND SERİSİ / İNTEGRAL :</strong><br>\n      $\\sum \\frac{1}{n^\\alpha (\\ln n)^\\beta}$ formuna sokulur.</li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">İşareti Değişen / Alterne Seriler İçin Karar Matrisi ($(-1)^n a_n$)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>1. Hamle (Mutlak Değer):</strong> $\\sum |u_n| = \\sum a_n$ incelenir. Eğer yakınsarsa seri <strong>mutlak yakınsaktır</strong> (CV absolue).</li>\n      <li><strong>2. Hamle (Leibniz Kriteri):</strong> Eğer $\\sum |u_n|$ ıraksıyorsa, $a_n \\ge 0$, azalan ve $a_n \\to 0$ şartları kontrol edilir. Sağlanıyorsa seri <strong>şartlı yakınsaktır</strong> (Semi-convergente).</li>\n    </ol>\n  </div>\n</div>\n"
    },
    "seriler_mod9": {
      "id": "seriler_mod9",
      "title": "Modül 9: TD 10 - Séries Entières II (Kuvvet Serileri İleri Teknikler)",
      "shortTitle": "TD-10: Séries Entières II",
      "badge": "TD 10",
      "breadcrumb": "MAT201 > Modül 9 > TD 10 (Séries Entières II)",
      "description": "TD 10 (18 Kasım) tam çözümleri: Cauchy çarpımı ile binom özdeşliği, Fibonacci üreteç fonksiyonu, f(x)²=f(x²) fonksiyonel denklemi, laküner seri ∑ n! x^{n²}, Bessel tipi diferansiyel denklem ve F_p(x) integral temsilleri.",
      "concepts": [
        "rayon_convergence_entieres",
        "produit_cauchy_entieres"
      ],
      "theoryPages": [
        {
          "title": "1. Kuvvet Serilerinde Yarıçap, Cauchy Çarpımı & Üreteç Fonksiyonlar",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(16,185,129,0.10), rgba(37,99,235,0.08)); border-left: 4px solid var(--accent-emerald); border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">TD 10 : Séries Entières II (Kuvvet Serileri İleri Uygulamalar)</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">Cauchy çarpımı, üreteç fonksiyonlar, diferansiyel denklemler ve Abel sürekliliği.</p>\n</div>\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Kuvvet Serileri 4 Temel Aracı (TD 10 Özeti)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Yakınsaklık Yarıçapı ($R$):</strong> D'Alembert kuralı ($|a_{n+1}/a_n| \\to L \\implies R = 1/L$) veya laküner serilerde ($\\sum n! x^{n^2}$) doğrudan $|u_n(x)| = n! |x|^{n^2}$ teriminin sınırlılığı / $0$'a gidişi (Lemme d'Abel) kullanılır.</li>\n      <li><strong>Cauchy Çarpımı:</strong> $A(x) = \\sum a_n x^n$ ve $B(x) = \\sum b_n x^n$ için $|x| < \\min(R_A, R_B)$ bölgesinde $A(x)B(x) = \\sum c_n x^n$, burada $c_n = \\sum_{k=0}^n a_k b_{n-k}$.</li>\n      <li><strong>Katsayıların Tekliği (Unicité du DSE):</strong> İki kuvvet serisi $0$'ın bir komşuluğunda eşitse tüm katsayıları birebir eşittir ($\\forall n, \\; a_n = b_n$).</li>\n      <li><strong>Diferansiyel Denklem Yöntemi:</strong> $]-R, R[$ üzerinde terim terim sonsuz kez türev alınabilir; $f, f', f''$ toplamlarını aynı $x^n$ kuvvetinde toplayarak katsayılar arası özyineleme bağıntısı kurulur.</li>\n    </ol>\n  </div>\n</div>\n"
        },
        {
          "title": "2. Laküner Seriler, Sınırda Yakınsaklık & Abel Radyal Teoremi",
          "html": "\n<div class=\"theory-box prop\">\n  <div class=\"theory-box-title\">Sınır Noktalarında Süreklilik (Prolongement Continu — Ex 4 &amp; Ex 6)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Her kompakt $[-r, r] \\subset ]-R, R[$ üzerinde:</strong> Kuvvet serisi <strong>daima normal yakınsaktır</strong> $\\implies$ $]-R, R[$ üzerinde $C^\\infty$'dur.</li>\n      <li><strong>Tüm $[0, R[$ üzerinde düzgün yakınsaklık:</strong> Eğer $f(x) \\to +\\infty$ ($x \\to R^-$) ise $[0, R[$ üzerinde CVU <strong>olamaz</strong> (çünkü kısmi toplamlar sınırlı iken limit fonksiyon sınırsızdır — Ex 4).</li>\n      <li><strong>Uç noktalarda ($x = \\pm 1$) süreklilik (Ex 6):</strong> $p \\ge 2$ için $\\sum \\frac{1}{(2n+1)^p}$ yakınsak olduğundan $[-1, 1]$'de <strong>normal yakınsaklık</strong> vardır. $p = 1$ için ise $[-1, 1]$'de normal yakınsaklık yoktur, ancak $x = \\pm 1$'de Leibniz ile yakınsar ve <strong>Abel Radyal Teoremi</strong> (veya $F_1(x) = \\arctan x$) gereği $[-1, 1]$'e sürekli uzanır!</li>\n    </ul>\n  </div>\n</div>\n"
        }
      ],
      "exercises": [
        {
          "id": "s10_ex1",
          "name": "TD 10 • Ex 1 : Produit de Cauchy & Identité ∑ C(2k,k) C(2n-2k,n-k) = 4ⁿ",
          "subtitle": "Merkezî binom katsayılarının kuvvet serisi A(x) = 1/√(1-4x)",
          "tag": "TD 10",
          "concepts": [
            "rayon_convergence_entieres",
            "produit_cauchy_entieres"
          ],
          "enonce": "<p><strong>TD 10 • Exercice 1 :</strong> On considère $A(x) = \\sum_{n=0}^{+\\infty} \\binom{2n}{n} x^n$.<br>(1) Déterminer le rayon de convergence $R$ de $A$.<br>(2) Montrer que le coefficient de $x^n$ dans $A(x)^2$ est $c_n = \\sum_{k=0}^n \\binom{2k}{k}\\binom{2n-2k}{n-k}$.<br>(3) En utilisant une relation entre deux coefficients consécutifs de $A$, montrer que $A(x)^2 = \\frac{1}{1-4x}$ pour $|x| < \\frac{1}{4}$.<br>(4) En déduire $\\sum_{k=0}^n \\binom{2k}{k}\\binom{2n-2k}{n-k} = 4^n$.</p>",
          "hint": "a_{n+1}/a_n = (2n+2)(2n+1)/(n+1)² = 2(2n+1)/(n+1) → 4 ⇒ R = 1/4. Ayrıca (n+1)a_{n+1} = (4n+2)a_n bağıntısı A(x) için (1-4x)A'(x) = 2A(x) diferansiyel denklemini verir!",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Rayon de Convergence (R = 1/4)",
              "content": "<p>Posons $a_n = \\binom{2n}{n} = \\frac{(2n)!}{(n!)^2} > 0$. Par la règle de d'Alembert :$$\\frac{a_{n+1}}{a_n} = \\frac{(2n+2)!}{((n+1)!)^2} \\cdot \\frac{(n!)^2}{(2n)!} = \\frac{(2n+2)(2n+1)}{(n+1)^2} = \\frac{2(2n+1)}{n+1} \\xrightarrow[n\\to+\\infty]{} 4$$Donc le rayon de convergence est $\\mathbf{R = \\frac{1}{4}}$.</p>"
            },
            {
              "title": "Étape 2 : Produit de Cauchy & Équation Différentielle pour A(x)",
              "content": "<p>Pour $|x| < \\frac{1}{4}$, la série converge absolument. Par le produit de Cauchy : $A(x)^2 = \\sum_{n=0}^\\infty c_n x^n$ avec $c_n = \\sum_{k=0}^n a_k a_{n-k} = \\sum_{k=0}^n \\binom{2k}{k}\\binom{2n-2k}{n-k}$.<br>D'après l'étape 1, $(n+1)a_{n+1} = (4n+2)a_n$ pour tout $n \\ge 0$. Multiplions par $x^n$ et sommons sur $n \\ge 0$ :$$\\sum_{n=0}^\\infty (n+1)a_{n+1} x^n = 4x \\sum_{n=0}^\\infty n a_n x^{n-1} + 2 \\sum_{n=0}^\\infty a_n x^n \\implies A'(x) = 4x A'(x) + 2A(x)$$$(1 - 4x)A'(x) - 2A(x) = 0$$Calculons la dérivée de $h(x) = (1-4x)A(x)^2$ sur $]-1/4, 1/4[$ :$$h'(x) = -4A(x)^2 + 2(1-4x)A(x)A'(x) = 2A(x)\\big[(1-4x)A'(x) - 2A(x)\\big] = 0$$Donc $h$ est constante ! Or $h(0) = 1 \\cdot A(0)^2 = 1^2 = 1$, d'où $(1-4x)A(x)^2 = 1$, soit $\\mathbf{A(x)^2 = \\frac{1}{1-4x}}$.</p>"
            },
            {
              "title": "Étape 3 : Unicité du DSE et Identité Combinatoire",
              "content": "<p>Pour $|x| < \\frac{1}{4}$, on connaît le développement géométrique :$$\\frac{1}{1-4x} = \\sum_{n=0}^{+\\infty} (4x)^n = \\sum_{n=0}^{+\\infty} 4^n x^n$$Par unicité du développement en série entière de $A(x)^2 = \\frac{1}{1-4x}$ sur $]-1/4, 1/4[$, on identifie les coefficients de $x^n$ :$$\\mathbf{\\sum_{k=0}^n \\binom{2k}{k}\\binom{2n-2k}{n-k} = 4^n} \\quad \\blacksquare$$</p>"
            }
          ]
        },
        {
          "id": "s10_ex2",
          "name": "TD 10 • Ex 2 : Série Génératrice de Fibonacci & Formule de Binet",
          "subtitle": "f(x) = x / (1 - x - x²), R = 1/φ = (√5-1)/2 ve Binet formülü",
          "tag": "TD 10",
          "concepts": [
            "rayon_convergence_entieres"
          ],
          "enonce": "<p><strong>TD 10 • Exercice 2 :</strong> Soit $(F_n)_{n\\ge 0}$ définie par $F_0 = 0, F_1 = 1, F_{n+2} = F_{n+1} + F_n$, et $f(x) = \\sum_{n=0}^\\infty F_n x^n$.<br>(1) Montrer que $R > 0$.<br>(2) Établir $(1 - x - x^2)f(x) = x$.<br>(3) En déduire $f(x)$.<br>(4) Déterminer le rayon de convergence exact $R$.<br>(5) Retrouver la formule explicite de $F_n$ (formule de Binet).</p>",
          "hint": "Tümevarımla F_n ≤ 2^n göstererek R ≥ 1/2 > 0 bul. Sonra 1 - x - x² = (1 - φx)(1 - ψx) çarpanlarına ayırıp basit kesirlere böl!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : Positivité du Rayon (R > 0)",
              "content": "<p>Montrons par récurrence forte que $0 \\le F_n \\le 2^n$ pour tout $n \\ge 0$ : vrai pour $n=0$ ($0 \\le 1$) et $n=1$ ($1 \\le 2$). Si vrai jusqu'au rang $n+1$, alors $F_{n+2} = F_{n+1} + F_n \\le 2^{n+1} + 2^n < 2^{n+2}$. Comme $\\sum 2^n x^n$ a pour rayon $1/2$, par comparaison $\\mathbf{R \\ge \\frac{1}{2} > 0}$.</p>"
            },
            {
              "title": "Étape 2 : Équation Algébrique & Expression de f(x)",
              "content": "<p>Pour $|x| < R$, multiplions $F_{n+2} = F_{n+1} + F_n$ par $x^{n+2}$ et sommons sur $n \\ge 0$ :$$\\sum_{n=0}^\\infty F_{n+2} x^{n+2} = x \\sum_{n=0}^\\infty F_{n+1} x^{n+1} + x^2 \\sum_{n=0}^\\infty F_n x^n$$Or $\\sum_{n=0}^\\infty F_{n+2} x^{n+2} = f(x) - F_0 - F_1 x = f(x) - x$ et $\\sum_{n=0}^\\infty F_{n+1} x^{n+1} = f(x) - F_0 = f(x)$. D'où :$$f(x) - x = x f(x) + x^2 f(x) \\implies \\mathbf{(1 - x - x^2)f(x) = x} \\implies \\mathbf{f(x) = \\frac{x}{1 - x - x^2}}$$</p>"
            },
            {
              "title": "Étape 3 : Décomposition en Éléments Simples, Rayon Exact & Formule de Binet",
              "content": "<p>Posons $\\varphi = \\frac{1+\\sqrt{5}}{2}$ et $\\psi = \\frac{1-\\sqrt{5}}{2}$ ($\\varphi + \\psi = 1$, $\\varphi\\psi = -1$, $\\varphi - \\psi = \\sqrt{5}$). Alors $1 - x - x^2 = (1 - \\varphi x)(1 - \\psi x)$, et :$$f(x) = \\frac{1}{\\sqrt{5}}\\left(\\frac{1}{1 - \\varphi x} - \\frac{1}{1 - \\psi x}\\right) = \\frac{1}{\\sqrt{5}}\\sum_{n=0}^{+\\infty} (\\varphi^n - \\psi^n) x^n$$valable pour $|x| < \\min\\left(\\frac{1}{|\\varphi|}, \\frac{1}{|\\psi|}\\right) = \\frac{1}{\\varphi}$.<br>• <strong>Formule explicite (unicité du DSE) :</strong> $\\mathbf{F_n = \\frac{\\varphi^n - \\psi^n}{\\sqrt{5}} = \\frac{1}{\\sqrt{5}}\\left[\\left(\\frac{1+\\sqrt{5}}{2}\\right)^n - \\left(\\frac{1-\\sqrt{5}}{2}\\right)^n\\right]}$.<br>• <strong>Rayon exact :</strong> Comme $|\\psi| < 1 < \\varphi$, $F_n \\sim \\frac{\\varphi^n}{\\sqrt{5}} \\implies \\frac{F_{n+1}}{F_n} \\to \\varphi \\implies \\mathbf{R = \\frac{1}{\\varphi} = \\frac{\\sqrt{5}-1}{2}}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s10_ex3",
          "name": "TD 10 • Ex 3 : Équation Fonctionnelle f(x)² = f(x²)",
          "subtitle": "Katsayıların tekliği ile tüm çözümlerin bulunması: 0 ve xᵐ",
          "tag": "TD 10",
          "concepts": [
            "rayon_convergence_entieres",
            "produit_cauchy_entieres"
          ],
          "enonce": "<p><strong>TD 10 • Exercice 3 :</strong> Soit $f(x) = \\sum_{n=0}^\\infty a_n x^n$ de rayon $R > 0$ telle que $f(x)^2 = f(x^2)$ au voisinage de $0$.<br>(1) Montrer que $a_0 \\in \\{0, 1\\}$.<br>(2) Si $a_0 = 1$, montrer que $f \\equiv 1$.<br>(3) Si $a_0 = 0$ et $f \\not\\equiv 0$, soit $m = \\min\\{n \\ge 1 : a_n \\neq 0\\}$. Montrer que $a_m = 1$.<br>(4) Déterminer toutes les solutions.</p>",
          "hint": "a_0 = 1 iken en küçük k ≥ 1, a_k ≠ 0 varsayıp x^k katsayısını kıyasla: 2a_0 a_k = a_{k/2} veya 0 → çelişki! a_0 = 0 iken f(x) = x^m g(x) yazıp g(0)=1 durumuna indirge!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : Valeur de a₀ & Cas a₀ = 1",
              "content": "<p>(1) En $x = 0$ : $f(0)^2 = f(0) \\implies a_0^2 = a_0 \\implies a_0(a_0 - 1) = 0 \\implies \\mathbf{a_0 \\in \\{0, 1\\}}$.<br>(2) Supposons $a_0 = 1$ et par l'absurde $f \\not\\equiv 1$. Soit $k \\ge 1$ le plus petit entier tel que $a_k \\neq 0$. Alors $f(x) = 1 + a_k x^k + o(x^k)$, donc :$$f(x)^2 = 1 + 2a_k x^k + o(x^k) \\qquad \\text{tandis que} \\qquad f(x^2) = 1 + a_k x^{2k} + o(x^{2k})$$Comme $k < 2k$, l'identification du coefficient de $x^k$ donne $2a_k = 0 \\implies a_k = 0$, contradiction ! Donc $\\mathbf{f \\equiv 1}$.</p>"
            },
            {
              "title": "Étape 2 : Cas a₀ = 0 et Toutes les Solutions",
              "content": "<p>(3) Si $a_0 = 0$ et $f \\not\\equiv 0$, écrivons $f(x) = x^m g(x)$ avec $g(x) = \\sum_{j=0}^\\infty a_{m+j} x^j$ de rayon $R > 0$ et $g(0) = a_m \\neq 0$.<br>L'équation $f(x)^2 = f(x^2)$ devient $x^{2m} g(x)^2 = (x^2)^m g(x^2) = x^{2m} g(x^2)$. Pour $x \\neq 0$ proche de $0$, on simplifie par $x^{2m}$ : $g(x)^2 = g(x^2)$ (et par continuité en $0$ aussi).<br>Donc $g(0)^2 = g(0)$ avec $g(0) = a_m \\neq 0 \\implies \\mathbf{a_m = 1}$.<br>(4) D'après la question (2) appliquée à $g$ (qui vérifie $g(0)=1$ et $g(x)^2=g(x^2)$), on a $g \\equiv 1$, donc $f(x) = x^m$.<br><strong>Conclusion :</strong> Les solutions sont la fonction nulle $\\mathbf{f \\equiv 0}$ et les monômes $\\mathbf{f(x) = x^m}$ ($m \\in \\mathbb{N}$). $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s10_ex4",
          "name": "TD 10 • Ex 4 : Série Lacunaire ∑ n! x^{n²}",
          "subtitle": "R = 1, [-r,r]'de normal yakınsaklık, [0,1['de CVU yokluğu ve lim = +∞",
          "tag": "TD 10",
          "concepts": [
            "rayon_convergence_entieres"
          ],
          "enonce": "<p><strong>TD 10 • Exercice 4 :</strong> On considère $f(x) = \\sum_{n=1}^{+\\infty} n!\\, x^{n^2}$.<br>(1) Déterminer le rayon de convergence $R$.<br>(2) Montrer la convergence normale sur tout $[-r, r]$ ($0 < r < 1$).<br>(3) En déduire que $f$ est continue sur $]-1, 1[$.<br>(4) Montrer que $f \\in C^\\infty(]-1, 1[)$.<br>(5) Étudier la convergence uniforme sur $[0, 1[$.<br>(6) Montrer que $\\lim_{x \\to 1^-} f(x) = +\\infty$.</p>",
          "hint": "n! ≤ n^n olduğundan (n!)^{1/n²} ≤ n^{1/n} → 1, veya doğrudan |x|<1 için |u_{n+1}/u_n| = (n+1)|x|^{2n+1} → 0! [0,1['de x→1⁻ için her sonlu toplamı aşıyor ⇒ limit +∞ ve CVU olamaz!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : Rayon de Convergence (R = 1)",
              "content": "<p>Fixons $x \\in \\mathbb{R}^*$. Posons $u_n(x) = n!\\,|x|^{n^2} > 0$. Calculons le rapport :$$\\frac{u_{n+1}(x)}{u_n(x)} = \\frac{(n+1)!\\,|x|^{(n+1)^2}}{n!\\,|x|^{n^2}} = (n+1)|x|^{2n+1}$$• Si $|x| < 1$ : par croissances comparées, $(n+1)|x|^{2n+1} \\to 0 < 1 \\implies$ la série converge absolument.<br>• Si $|x| \\ge 1$ : $u_n(x) \\ge n! \\to +\\infty \\implies$ la série diverge grossièrement.<br>Donc $\\mathbf{R = 1}$.</p>"
            },
            {
              "title": "Étape 2 : Convergence Normale sur [-r, r], Continuité & Classe C^∞",
              "content": "<p>(2) Pour $0 < r < 1$ et $x \\in [-r, r]$, $|n!\\, x^{n^2}| \\le n!\\, r^{n^2} = M_n$. Comme $r < R = 1$, $\\sum M_n$ converge $\\implies$ <strong>convergence normale sur $[-r, r]$</strong>.<br>(3) Chaque terme $x \\mapsto n!\\, x^{n^2}$ est continu et la convergence est uniforme sur tout compact $[-r, r] \\subset ]-1, 1[$ $\\implies$ $f$ est continue sur $]-1, 1[$.<br>(4) Par le théorème de régularité des séries entières, $f$ est de classe $\\mathbf{C^\\infty}$ sur $]-R, R[ = ]-1, 1[$.</p>"
            },
            {
              "title": "Étape 3 : Limite en 1⁻ et Non-CVU sur [0, 1[",
              "content": "<p>(6) Pour tout $x \\in [0, 1[$ et tout entier $N \\ge 1$, tous les termes étant positifs :$$f(x) \\ge \\sum_{n=1}^N n!\\, x^{n^2}$$En faisant tendre $x \\to 1^-$, le membre de droite tend vers $\\sum_{n=1}^N n! \\ge N!$, qui peut être rendu arbitrairement grand. Donc $\\mathbf{\\lim_{x \\to 1^-} f(x) = +\\infty}$.<br>(5) <strong>Pas de CVU sur $[0, 1[$ :</strong> Si la convergence était uniforme sur $[0, 1[$, le reste $R_N(x) = \\sum_{n=N+1}^\\infty n!\\, x^{n^2}$ serait borné uniformément par un $\\varepsilon$ pour $N$ grand, donc $f = S_N + R_N$ serait bornée sur $[0, 1[$ (puisque $S_N$ est un polynôme borné sur $[0,1[$), ce qui contredit $\\lim_{x \\to 1^-} f(x) = +\\infty$. (Ou encore $\\|u_n\\|_{\\infty, [0,1[} = n! \\not\\to 0$!) $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s10_ex5",
          "name": "TD 10 • Ex 5 : Série ∑ xⁿ / (n!)² & Équation Différentielle x f'' + f' - f = 0",
          "subtitle": "R = +∞, C^∞(ℝ), diferansiyel denklem doğrulaması ve tersine katsayı bulma",
          "tag": "TD 10",
          "concepts": [
            "rayon_convergence_entieres"
          ],
          "enonce": "<p><strong>TD 10 • Exercice 5 :</strong> On considère $f(x) = \\sum_{n=0}^\\infty \\frac{x^n}{(n!)^2}$.<br>(1) Déterminer le rayon de convergence.<br>(2) Montrer que $f \\in C^\\infty(\\mathbb{R})$.<br>(3) Établir $x f''(x) + f'(x) - f(x) = 0$.<br>(4) Calculer $f(0)$ et $f'(0)$.<br>(5) Réciproquement, déterminer tous les coefficients $b_n$ d'une série entière $g(x) = \\sum_{n=0}^\\infty b_n x^n$ ($R > 0$) vérifiant $xg'' + g' - g = 0$ et $g(0) = 1$.</p>",
          "hint": "a_{n+1}/a_n = 1/(n+1)² → 0 ⇒ R = +∞. (5)'te x g'' + g' = ∑ (n+1)² b_{n+1} x^n = ∑ b_n x^n eşitliğinden b_{n+1} = b_n / (n+1)² çıkar!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : Rayon R = +∞, Régularité & Valeurs en 0",
              "content": "<p>(1) $a_n = \\frac{1}{(n!)^2} > 0$, $\\frac{a_{n+1}}{a_n} = \\frac{1}{(n+1)^2} \\to 0 \\implies \\mathbf{R = +\\infty}$.<br>(2) Comme série entière de rayon $+\\infty$, $f$ est de classe $\\mathbf{C^\\infty}$ sur $\\mathbb{R}$.<br>(4) $f(0) = a_0 = \\frac{1}{(0!)^2} = \\mathbf{1}$ et $f'(0) = a_1 = \\frac{1}{(1!)^2} = \\mathbf{1}$.</p>"
            },
            {
              "title": "Étape 2 : Vérification de l'EDO x f'' + f' - f = 0",
              "content": "<p>Pour tout $x \\in \\mathbb{R}$, par dérivation terme à terme :$$f'(x) = \\sum_{n=1}^\\infty \\frac{n}{(n!)^2} x^{n-1} = \\sum_{k=0}^\\infty \\frac{k+1}{((k+1)!)^2} x^k$$$$x f''(x) = \\sum_{n=2}^\\infty \\frac{n(n-1)}{(n!)^2} x^{n-1} = \\sum_{k=0}^\\infty \\frac{(k+1)k}{((k+1)!)^2} x^k$$En additionnant :$$x f''(x) + f'(x) = \\sum_{k=0}^\\infty \\frac{(k+1)(k+1)}{((k+1)!)^2} x^k = \\sum_{k=0}^\\infty \\frac{1}{(k!)^2} x^k = f(x)$$Donc $\\mathbf{x f''(x) + f'(x) - f(x) = 0}$ sur $\\mathbb{R}$.</p>"
            },
            {
              "title": "Étape 3 : Réciproque — Détermination de tous les b_n",
              "content": "<p>Pour $g(x) = \\sum_{n=0}^\\infty b_n x^n$ sur $]-R, R[$ :$$x g''(x) + g'(x) = \\sum_{n=0}^\\infty (n+1)n\\, b_{n+1} x^n + \\sum_{n=0}^\\infty (n+1) b_{n+1} x^n = \\sum_{n=0}^\\infty (n+1)^2 b_{n+1} x^n$$Par unicité du DSE, $xg'' + g' - g = 0 \\iff \\forall n \\ge 0, \\; (n+1)^2 b_{n+1} = b_n \\iff b_{n+1} = \\frac{b_n}{(n+1)^2}$.<br>Avec $b_0 = g(0) = 1$, par récurrence immédiate : $\\mathbf{b_n = \\frac{1}{(n!)^2}}$ (donc $g = f$!). $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s10_ex6",
          "name": "TD 10 • Ex 6 : Famille F_p(x) = ∑ (-1)ⁿ x^{2n+1} / (2n+1)^p & arctan x",
          "subtitle": "R = 1, x F_p'(x) = F_{p-1}(x), integral temsili, normal yakınsaklık ve [-1,1] sürekli uzantı",
          "tag": "TD 10",
          "concepts": [
            "rayon_convergence_entieres"
          ],
          "enonce": "<p><strong>TD 10 • Exercice 6 :</strong> Pour $p \\ge 1$, on pose $F_p(x) = \\sum_{n=0}^\\infty \\frac{(-1)^n}{(2n+1)^p} x^{2n+1}$.<br>(1) Déterminer $R$.<br>(2) Convergence normale sur $[-r, r]$ ($0<r<1$).<br>(3) Montrer que $x F_p'(x) = F_{p-1}(x)$ ($p \\ge 2$).<br>(4) En déduire $F_p(x) = \\int_0^x \\frac{F_{p-1}(t)}{t}\\,dt$ (préciser en $t=0$).<br>(5) Montrer que $F_1(x) = \\arctan x$.<br>(6) Représentations intégrales de $F_2$ et $F_3$.<br>(7) Convergence normale sur $[-1, 1]$ selon $p$.<br>(8) Prolongement continu sur $[-1, 1]$.</p>",
          "hint": "F₁'(x) = ∑ (-1)ⁿ x^{2n} = 1/(1+x²) ⇒ F₁(x) = arctan x. (7) p ≥ 2 ise ∑ 1/(2n+1)^p yakınsar (CVN); p = 1 ise ıraksar (CVN yok, ama Leibniz + Abel ile [-1,1]'de sürekli!).",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : Rayon R = 1, Relation x F_p' = F_{p-1} & Intégrale",
              "content": "<p>(1) Pour $x \\neq 0$, $\\left|\\frac{u_{n+1}(x)}{u_n(x)}\\right| = \\left(\\frac{2n+1}{2n+3}\\right)^p |x|^2 \\to |x|^2 \\implies \\mathbf{R = 1}$.<br>(2) Sur $[-r, r]$ ($0<r<1$), $|u_n(x)| \\le r^{2n+1}$ (série géométrique convergente) $\\implies$ CVN sur $[-r, r]$.<br>(3) Sur $]-1, 1[$, par dérivation terme à terme : $F_p'(x) = \\sum_{n=0}^\\infty \\frac{(-1)^n}{(2n+1)^{p-1}} x^{2n}$, d'où $\\mathbf{x F_p'(x) = \\sum_{n=0}^\\infty \\frac{(-1)^n}{(2n+1)^{p-1}} x^{2n+1} = F_{p-1}(x)}$.<br>(4) Comme $F_{p-1}(t) = t - \\frac{t^3}{3^{p-1}} + \\cdots$, le quotient $\\frac{F_{p-1}(t)}{t} = \\sum_{n=0}^\\infty \\frac{(-1)^n}{(2n+1)^{p-1}} t^{2n}$ se prolonge par continuité en $t = 0$ par la valeur $1$. Puisque $F_p(0) = 0$ et $F_p'(t) = \\frac{F_{p-1}(t)}{t}$, on obtient $\\mathbf{F_p(x) = \\int_0^x \\frac{F_{p-1}(t)}{t}\\,dt}$.</p>"
            },
            {
              "title": "Étape 2 : F₁(x) = arctan x & Représentations de F₂, F₃",
              "content": "<p>(5) Sur $]-1, 1[$, $F_1'(x) = \\sum_{n=0}^\\infty (-1)^n x^{2n} = \\frac{1}{1+x^2}$ et $F_1(0) = 0$, donc $\\mathbf{F_1(x) = \\arctan x}$.<br>(6) Par (4) :$$F_2(x) = \\int_0^x \\frac{\\arctan t}{t}\\,dt, \\qquad F_3(x) = \\int_0^x \\frac{F_2(t)}{t}\\,dt = \\int_0^x \\frac{1}{t}\\left(\\int_0^t \\frac{\\arctan u}{u}\\,du\\right)dt$$</p>"
            },
            {
              "title": "Étape 3 : Convergence Normale & Prolongement Continu sur [-1, 1]",
              "content": "<p>(7) $\\|u_n\\|_{\\infty, [-1,1]} = \\frac{1}{(2n+1)^p} \\sim \\frac{1}{2^p n^p}$ (série de Riemann) :<br>• Si $\\mathbf{p \\ge 2}$ : $\\sum \\|u_n\\|_\\infty$ converge $\\implies$ <strong>CVN sur $[-1, 1]$</strong>.<br>• Si $\\mathbf{p = 1}$ : $\\sum \\frac{1}{2n+1}$ diverge $\\implies$ <strong>pas de CVN sur $[-1, 1]$</strong>.<br>(8) Pour $p \\ge 2$, la CVN entraîne directement la continuité sur $[-1, 1]$. Pour $p = 1$, $F_1(x) = \\arctan x$ est déjà continue sur $[-1, 1]$ (et d'ailleurs la série converge en $x = \\pm 1$ par Leibniz, donc le théorème radial d'Abel confirme $F_1(\\pm 1) = \\pm \\frac{\\pi}{4}$). $\\blacksquare$</p>"
            }
          ]
        }
      ],
      "theoryContent": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(16,185,129,0.10), rgba(37,99,235,0.08)); border-left: 4px solid var(--accent-emerald); border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">TD 10 : Séries Entières II (Kuvvet Serileri İleri Uygulamalar)</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">Cauchy çarpımı, üreteç fonksiyonlar, diferansiyel denklemler ve Abel sürekliliği.</p>\n</div>\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Kuvvet Serileri 4 Temel Aracı (TD 10 Özeti)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Yakınsaklık Yarıçapı ($R$):</strong> D'Alembert kuralı ($|a_{n+1}/a_n| \\to L \\implies R = 1/L$) veya laküner serilerde ($\\sum n! x^{n^2}$) doğrudan $|u_n(x)| = n! |x|^{n^2}$ teriminin sınırlılığı / $0$'a gidişi (Lemme d'Abel) kullanılır.</li>\n      <li><strong>Cauchy Çarpımı:</strong> $A(x) = \\sum a_n x^n$ ve $B(x) = \\sum b_n x^n$ için $|x| < \\min(R_A, R_B)$ bölgesinde $A(x)B(x) = \\sum c_n x^n$, burada $c_n = \\sum_{k=0}^n a_k b_{n-k}$.</li>\n      <li><strong>Katsayıların Tekliği (Unicité du DSE):</strong> İki kuvvet serisi $0$'ın bir komşuluğunda eşitse tüm katsayıları birebir eşittir ($\\forall n, \\; a_n = b_n$).</li>\n      <li><strong>Diferansiyel Denklem Yöntemi:</strong> $]-R, R[$ üzerinde terim terim sonsuz kez türev alınabilir; $f, f', f''$ toplamlarını aynı $x^n$ kuvvetinde toplayarak katsayılar arası özyineleme bağıntısı kurulur.</li>\n    </ol>\n  </div>\n</div>\n<hr style=\"margin: 28px 0; border: none; border-top: 1px dashed var(--border-subtle);\">\n<div class=\"theory-box prop\">\n  <div class=\"theory-box-title\">Sınır Noktalarında Süreklilik (Prolongement Continu — Ex 4 &amp; Ex 6)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Her kompakt $[-r, r] \\subset ]-R, R[$ üzerinde:</strong> Kuvvet serisi <strong>daima normal yakınsaktır</strong> $\\implies$ $]-R, R[$ üzerinde $C^\\infty$'dur.</li>\n      <li><strong>Tüm $[0, R[$ üzerinde düzgün yakınsaklık:</strong> Eğer $f(x) \\to +\\infty$ ($x \\to R^-$) ise $[0, R[$ üzerinde CVU <strong>olamaz</strong> (çünkü kısmi toplamlar sınırlı iken limit fonksiyon sınırsızdır — Ex 4).</li>\n      <li><strong>Uç noktalarda ($x = \\pm 1$) süreklilik (Ex 6):</strong> $p \\ge 2$ için $\\sum \\frac{1}{(2n+1)^p}$ yakınsak olduğundan $[-1, 1]$'de <strong>normal yakınsaklık</strong> vardır. $p = 1$ için ise $[-1, 1]$'de normal yakınsaklık yoktur, ancak $x = \\pm 1$'de Leibniz ile yakınsar ve <strong>Abel Radyal Teoremi</strong> (veya $F_1(x) = \\arctan x$) gereği $[-1, 1]$'e sürekli uzanır!</li>\n    </ul>\n  </div>\n</div>\n"
    },
    "seriler_mod10": {
      "id": "seriler_mod10",
      "title": "Modül 10: TD 11 - Séries Entières & Topologie de ℝⁿ ★ QUIZ",
      "shortTitle": "TD-11: DSE & Topoloji (QUIZ)",
      "badge": "TD 11 • QUIZ",
      "breadcrumb": "MAT201 > Modül 10 > TD 11 ★ QUIZ",
      "description": "YARINKİ QUIZ KONUSU 1! TD 11 (25 Kasım) tüm 6 soru: ∑ n/(n+1) xⁿ, Cauchy çarpımı eˣ/(1+x), sin/cos/e^{x²} & ∫e^{t²}dt, norm aksiyomları ve denkliği, mesafeler, birim yuvarlar B₁ ⊂ B₂ ⊂ B∞ ve yığılma noktaları.",
      "concepts": [
        "rayon_convergence_entieres",
        "produit_cauchy_entieres",
        "normes_equivalentes_rn",
        "point_accumulation_rn"
      ],
      "theoryPages": [
        {
          "title": "1. TD 11 (Bölüm A): Kuvvet Serileri, Cauchy Çarpımı & DSE Refleksleri",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(245,158,11,0.14), rgba(16,185,129,0.10)); border-left: 4px solid #f59e0b; border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">★ QUIZ KONUSU 1 — TD 11 : Séries Entières &amp; Topologie de $\\mathbb{R}^n$</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">Ex 1–3: Kuvvet serilerinin 5 altın adımı • Ex 4–6: Normlar, Birim Yuvarlar &amp; Yığılma Noktası.</p>\n</div>\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Quiz'de Mutlaka Ezbere Bilmen Gereken 5 Temel DSE ($x \\to 0$)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li>$e^x = \\sum_{n=0}^{+\\infty} \\frac{x^n}{n!}$ ($R = +\\infty$) $\\implies e^{x^2} = \\sum_{n=0}^{+\\infty} \\frac{x^{2n}}{n!}$ ($R = +\\infty$).</li>\n      <li>$\\frac{1}{1-x} = \\sum_{n=0}^{+\\infty} x^n$ ($R = 1$), $\\quad \\frac{1}{1+x} = \\sum_{n=0}^{+\\infty} (-1)^n x^n$ ($R = 1$).</li>\n      <li>$-\\ln(1-x) = \\sum_{n=1}^{+\\infty} \\frac{x^n}{n}$ ($R = 1$), $\\quad \\ln(1+x) = \\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1} x^n}{n}$ ($R = 1$).</li>\n      <li>$\\sin x = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!}$ ($R = +\\infty$), $\\quad \\cos x = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}$ ($R = +\\infty$).</li>\n    </ul>\n  </div>\n</div>\n<div class=\"theory-box tip\">\n  <div class=\"theory-box-title\">💡 Ex 1 &amp; Ex 2 Sınav Taktikleri</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Açık Toplam Bulma (Ex 1):</strong> $\\frac{n}{n+1}$ görünce hemen <strong>$1 - \\frac{1}{n+1}$</strong> diye ayır! İlki geometrik seri ($\\frac{x}{1-x}$), ikincisi $-\\frac{\\ln(1-x)}{x} - 1$ verir!</li>\n      <li><strong>Cauchy Çarpımında Yarıçap (Ex 2):</strong> $R_{A \\cdot B} \\ge \\min(R_A, R_B)$ yalnızca <strong>alt sınırdır</strong>! Kesin eşitliği ($R = 1$) göstermek için $|c_n| \\to e^{-1} \\neq 0$ olduğunu (yani $|x|=1$'de ıraksadığını $\\implies R \\le 1$) kanıtla!</li>\n    </ol>\n  </div>\n</div>\n"
        },
        {
          "title": "2. TD 11 (Bölüm B): Normlar, Birim Yuvarlar, Yığılma Noktası & İnteraktif Arena",
          "html": "\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">$\\mathbb{R}^n$'de Norm, Mesafe, Denklik ve Yığılma Noktası (Ex 4, 5, 6)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Normun 3 Aksiyomu ($N : \\mathbb{R}^n \\to \\mathbb{R}_+$):</strong> (1) <em>Séparation:</em> $N(x)=0 \\iff x=0$, (2) <em>Homogénéité:</em> $N(\\lambda x) = |\\lambda| N(x)$, (3) <em>Inégalité triangulaire:</em> $N(x+y) \\le N(x) + N(y)$.</li>\n      <li><strong>3 Klasik Norm:</strong> $\\|x\\|_1 = \\sum_{i=1}^n |x_i|$, $\\; \\|x\\|_2 = \\sqrt{\\sum_{i=1}^n x_i^2}$, $\\; \\|x\\|_\\infty = \\max_{1\\le i\\le n} |x_i|$.</li>\n      <li><strong>Normların Denkliği:</strong> $\\exists \\alpha, \\beta > 0, \\; \\forall x \\in \\mathbb{R}^n, \\; \\alpha N_2(x) \\le N_1(x) \\le \\beta N_2(x)$. Özel olarak:\n        $$\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1 \\le n \\|x\\|_\\infty$$\n      </li>\n      <li><strong>Birim Yuvarların Ters Kapsaması (Ex 5):</strong> Norm büyüdükçe birim yuvar <strong>küçülür!</strong>\n        $$\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1 \\implies \\mathbf{B_1(0,1) \\subset B_2(0,1) \\subset B_\\infty(0,1)}$$\n      </li>\n      <li><strong>Yığılma Noktası (Point d'accumulation — Ex 6):</strong> $a \\in \\mathbb{R}^n$, $A$'nın yığılma noktasıdır $\\iff$\n        $$\\forall \\varepsilon > 0, \\qquad \\big(B(a, \\varepsilon) \\setminus \\{a\\}\\big) \\cap A \\neq \\emptyset$$\n        <em>Dikkat:</em> $a$'nın $A$ içinde olması <strong>gerekmez</strong> ($(0,0) \\notin A$ ama yığılma noktasıdır!), buna karşın $A$ içindeki izole bir nokta ($(1,-1)$) yığılma noktası <strong>değildir</strong>!\n      </li>\n    </ul>\n  </div>\n</div>\n<div class=\"gt-arena\"><div class=\"gt-arena-header\"><div class=\"gt-arena-title\">🎮 TD 11 Quiz Arenası: Canlı Norm &amp; Birim Yuvar Laboratuvarı</div><span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span></div><p class=\"gt-arena-desc\">Nokta $(x, y)$ koordinatlarını sürgülerle değiştir; kırmızı noktanın $B_1$ (baklava), $B_2$ (disk) ve $B_\\infty$ (kare) yuvarlarının hangisinde kaldığını ve $\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1 \\le 2\\|x\\|_\\infty$ zincirini canlı gör!</p>\n<div style=\"text-align:center; margin:16px 0; padding:14px; background:var(--bg-surface-elevated); border:1px solid var(--border-subtle); border-radius:10px;\">\n  <div style=\"font-size:0.88rem; font-weight:700; color:var(--text-main); margin-bottom:6px;\">$\\mathbb{R}^2$'de Birim Yuvarların Kapsaması: $B_1(0,1) \\subset B_2(0,1) \\subset B_\\infty(0,1)$</div>\n  <svg viewBox=\"0 0 260 260\" style=\"max-width:250px; width:100%; height:auto; font-family:'Inter',sans-serif;\">\n    <!-- B_inf square: [-1,1]x[-1,1] -> [50,210] -->\n    <rect x=\"50\" y=\"50\" width=\"160\" height=\"160\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/>\n    <!-- B_2 disk: r=80 -->\n    <circle cx=\"130\" cy=\"130\" r=\"80\" fill=\"rgba(37,99,235,0.14)\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <!-- B_1 diamond -->\n    <polygon points=\"130,50 210,130 130,210 50,130\" fill=\"rgba(16,185,129,0.20)\" stroke=\"#059669\" stroke-width=\"2.4\"/>\n    <!-- Axes -->\n    <line x1=\"20\" y1=\"130\" x2=\"242\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-opacity=\"0.6\"/>\n    <line x1=\"130\" y1=\"242\" x2=\"130\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-opacity=\"0.6\"/>\n    <!-- Labels -->\n    <text x=\"215\" y=\"124\" font-size=\"11\" font-weight=\"700\" fill=\"currentColor\">1</text>\n    <text x=\"135\" y=\"44\" font-size=\"11\" font-weight=\"700\" fill=\"currentColor\">1</text>\n    <text x=\"166\" y=\"66\" font-size=\"10.5\" font-weight=\"700\" fill=\"#d97706\">B∞</text>\n    <text x=\"172\" y=\"96\" font-size=\"10.5\" font-weight=\"700\" fill=\"#2563eb\">B₂</text>\n    <text x=\"137\" y=\"114\" font-size=\"10.5\" font-weight=\"700\" fill=\"#059669\">B₁</text>\n    <!-- Interactive draggable/live point -->\n    <circle id=\"ser-ball-dot\" cx=\"170\" cy=\"90\" r=\"5.5\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"1.8\"/>\n  </svg>\n</div>\n<div class=\"gt-slider-wrap\"><div class=\"gt-slider-label\"><span>x koordinatı:</span><span id=\"ser-norm-x-lbl\" style=\"font-family:'JetBrains Mono',monospace;\">0.50</span></div><input type=\"range\" id=\"ser-norm-x\" class=\"gt-slider\" min=\"-1.2\" max=\"1.2\" step=\"0.05\" value=\"0.50\" oninput=\"SerilerGame.updateNormSim()\"><div class=\"gt-slider-label\" style=\"margin-top:8px;\"><span>y koordinatı:</span><span id=\"ser-norm-y-lbl\" style=\"font-family:'JetBrains Mono',monospace;\">0.50</span></div><input type=\"range\" id=\"ser-norm-y\" class=\"gt-slider\" min=\"-1.2\" max=\"1.2\" step=\"0.05\" value=\"0.50\" oninput=\"SerilerGame.updateNormSim()\"></div><div class=\"gt-cn-metrics\"><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">‖(x,y)‖∞ (Kare)</div><div class=\"gt-cn-stat-val\" id=\"ser-ninf-val\" style=\"color:#d97706;\">0.50</div></div><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">‖(x,y)‖₂ (Öklid)</div><div class=\"gt-cn-stat-val\" id=\"ser-n2-val\" style=\"color:#2563eb;\">0.71</div></div><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">‖(x,y)‖₁ (Manhattan)</div><div class=\"gt-cn-stat-val\" id=\"ser-n1-val\" style=\"color:#059669;\">1.00</div></div></div><div id=\"ser-ball-status\" class=\"gt-feedback gt-fb-ok\" style=\"display:block;\"></div><div class=\"gt-quiz-card\"><div class=\"gt-quiz-q\">⚡ TD 11 Quiz Refleks 1: $S(x) = \\sum_{n=1}^{\\infty} \\frac{n}{n+1} x^n$ kuvvet serisinin yakınsaklık aralığı nedir?</div><div class=\"gt-btn-row\"><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'Dikkat! x = -1 noktasında genel terim |u_n| = n/(n+1) → 1 ≠ 0 olduğundan alterne seri bile kaba biçimde ıraksar!')\">[-1, 1[</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Harika! R = 1 ve her iki uçta da (x = ±1) genel terim 0\\'a gitmediği için seri ıraksar → Dom = ]-1, 1[!')\">]-1, 1[</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'x = 1 ve x = -1 noktalarının ikisinde de n/(n+1) → 1 ≠ 0!')\">[-1, 1]</button></div><div class=\"gt-feedback\"></div></div><div class=\"gt-quiz-card\"><div class=\"gt-quiz-q\">⚡ TD 11 Quiz Refleks 2: $A = \\{(1/n, (-1)^n/n) : n \\ge 1\\}$ kümesinin $(1, -1)$ noktası neden yığılma noktası DEĞİLDİR?</div><div class=\"gt-btn-row\"><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'Bir noktanın kümenin içinde olması yığılma noktası olmasına engel değildir (örneğin [0,1] içindeki her nokta yığılma noktasıdır)!')\">Çünkü (1, -1) ∈ A</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Tam isabet! n ≥ 2 için tüm noktalar u₁=(1,-1)\\'den en az 1/2 uzaktadır → B(u₁, 1/2) ∩ (A \\\\ {u₁}) = ∅ (izole nokta)!')\">Çünkü ε = 1/2 yarıçaplı yuvarda A'nın başka noktası yoktur (izole nokta)</button></div><div class=\"gt-feedback\"></div></div></div>"
        }
      ],
      "exercises": [
        {
          "id": "s11_ex1",
          "name": "TD 11 • Ex 1 : Série Entière S(x) = ∑ n/(n+1) xⁿ ★ QUIZ",
          "subtitle": "Rayon R=1, uç noktalar, C^∞, S'(x), ∫S(t)dt ve açık toplam 1/(1-x) + ln(1-x)/x",
          "tag": "TD 11 • QUIZ",
          "concepts": [
            "rayon_convergence_entieres"
          ],
          "enonce": "<p><strong>TD 11 • Exercice 1 :</strong> On considère $S(x) = \\sum_{n=1}^{+\\infty} \\frac{n}{n+1} x^n$.<br>(1) Déterminer son rayon de convergence.<br>(2) Étudier la convergence aux extrémités.<br>(3) Justifier que $S \\in C^\\infty(]-R, R[)$.<br>(4) Exprimer $S'(x)$ sous forme de série entière.<br>(5) Calculer $\\int_0^x S(t)\\,dt$ sous forme de série entière.<br>(6) Déterminer une expression explicite de $S(x)$ pour $x \\neq 0$, puis retrouver $S(0)$.</p>",
          "hint": "n/(n+1) = 1 - 1/(n+1) diye ayır! İkinci toplamı x ile çarpıp bölerek -ln(1-x) serisine benzet!",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Rayon de Convergence & Extrémités",
              "content": "<p>(1) Posons $a_n = \\frac{n}{n+1} > 0$. Par la règle de d'Alembert :$$\\frac{a_{n+1}}{a_n} = \\frac{n+1}{n+2} \\cdot \\frac{n+1}{n} = \\frac{(n+1)^2}{n(n+2)} \\xrightarrow[n\\to+\\infty]{} 1 \\implies \\mathbf{R = 1}$$(2) Aux extrémités $x = 1$ et $x = -1$ : $\\left|\\frac{n}{n+1}(\\pm 1)^n\\right| = \\frac{n}{n+1} \\xrightarrow[n\\to\\infty]{} 1 \\neq 0$. Le terme général ne tend pas vers $0$, donc la série <strong>diverge grossièrement</strong> en $x = 1$ et en $x = -1$. Domaine de convergence : $\\mathbf{]-1, 1[}$.</p>"
            },
            {
              "title": "Étape 2 : Classe C^∞, Dérivée S'(x) et Primitive ∫₀ˣ S(t) dt",
              "content": "<p>(3) D'après le théorème de régularité des séries entières, la somme $S$ est de classe $\\mathbf{C^\\infty}$ sur son intervalle ouvert de convergence $]-1, 1[$ et se dérive / s'intègre terme à terme.<br>(4) Pour tout $x \\in ]-1, 1[$ :$$S'(x) = \\sum_{n=1}^{+\\infty} \\frac{n^2}{n+1} x^{n-1} = \\sum_{k=0}^{+\\infty} \\frac{(k+1)^2}{k+2} x^k$$(5) Pour tout $x \\in ]-1, 1[$ :$$\\int_0^x S(t)\\,dt = \\sum_{n=1}^{+\\infty} \\frac{n}{n+1} \\int_0^x t^n\\,dt = \\sum_{n=1}^{+\\infty} \\frac{n}{(n+1)^2} x^{n+1}$$</p>"
            },
            {
              "title": "Étape 3 : Expression Explicite & Retour en x = 0",
              "content": "<p>(6) Pour $x \\in ]-1, 1[\\setminus\\{0\\}$, écrivons $\\frac{n}{n+1} = 1 - \\frac{1}{n+1}$ :$$S(x) = \\sum_{n=1}^{+\\infty} x^n - \\sum_{n=1}^{+\\infty} \\frac{x^n}{n+1}$$• $\\sum_{n=1}^\\infty x^n = \\frac{x}{1-x}$.<br>• $\\sum_{n=1}^\\infty \\frac{x^n}{n+1} = \\frac{1}{x} \\sum_{n=1}^\\infty \\frac{x^{n+1}}{n+1} = \\frac{1}{x}\\left(\\sum_{k=1}^\\infty \\frac{x^k}{k} - x\\right) = \\frac{1}{x}\\big(-\\ln(1-x) - x\\big) = -\\frac{\\ln(1-x)}{x} - 1$.<br>Donc :$$S(x) = \\frac{x}{1-x} + \\frac{\\ln(1-x)}{x} + 1 = \\mathbf{\\frac{1}{1-x} + \\frac{\\ln(1-x)}{x}}$$<strong>Vérification en $0$ :</strong> Par continuité de $S$ en $0$, utilisons les DL en $0$ : $\\frac{1}{1-x} = 1 + x + o(x)$ et $\\frac{\\ln(1-x)}{x} = -1 - \\frac{x}{2} + o(x)$. Ainsi $S(x) = \\frac{x}{2} + o(x) \\xrightarrow[x\\to 0]{} \\mathbf{0 = S(0)}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s11_ex2",
          "name": "TD 11 • Ex 2 : Produit de Cauchy eˣ · 1/(1+x), EDO & Rayon Exact ★ QUIZ",
          "subtitle": "c_n + c_{n-1} = 1/n!, (1+x)f' + f = eˣ ve kesin yarıçap R = 1 ispatı",
          "tag": "TD 11 • QUIZ",
          "concepts": [
            "produit_cauchy_entieres",
            "rayon_convergence_entieres"
          ],
          "enonce": "<p><strong>TD 11 • Exercice 2 :</strong> Soient $A(x) = \\sum_{n=0}^\\infty \\frac{x^n}{n!}$ et $B(x) = \\sum_{n=0}^\\infty (-1)^n x^n$.<br>(1) Rayons de convergence $R_A, R_B$.<br>(2) Par produit de Cauchy, exprimer $c_n$.<br>(3) Montrer que $\\forall n \\ge 1, \\; c_n + c_{n-1} = \\frac{1}{n!}$.<br>(4) Expression explicite de $f(x) = \\sum c_n x^n$.<br>(5) Montrer que $(1+x)f'(x) + f(x) = e^x$.<br>(6) Déterminer le rayon de convergence exact de $\\sum c_n x^n$.</p>",
          "hint": "c_n = (-1)ⁿ ∑_{k=0}^n (-1)^k/k! olduğundan |c_n| → e⁻¹ ≠ 0! Bu yüzden |x|=1'de ıraksar ve R ≤ 1 ⇒ R = 1!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : Rayons & Produit de Cauchy",
              "content": "<p>(1) $A(x) = e^x$ a pour rayon $\\mathbf{R_A = +\\infty}$ ; $B(x) = \\frac{1}{1+x}$ (série géométrique de raison $-x$) a pour rayon $\\mathbf{R_B = 1}$.<br>(2) Pour $|x| < \\min(R_A, R_B) = 1$, le produit de Cauchy $A(x)B(x) = \\sum_{n=0}^\\infty c_n x^n$ a pour coefficients :$$\\mathbf{c_n = \\sum_{k=0}^n \\frac{1}{k!}(-1)^{n-k} = (-1)^n \\sum_{k=0}^n \\frac{(-1)^k}{k!}}$$</p>"
            },
            {
              "title": "Étape 2 : Récurrence, Fonction Somme & EDO",
              "content": "<p>(3) Pour tout $n \\ge 1$ :$$c_n + c_{n-1} = \\sum_{k=0}^n \\frac{(-1)^{n-k}}{k!} + \\sum_{k=0}^{n-1} \\frac{(-1)^{n-1-k}}{k!} = \\frac{(-1)^0}{n!} + \\sum_{k=0}^{n-1} \\frac{\\overbrace{(-1)^{n-k} + (-1)^{n-1-k}}^{=\\,0}}{k!} = \\mathbf{\\frac{1}{n!}}$$(4) Sur $]-1, 1[$ : $\\mathbf{f(x) = A(x)B(x) = \\frac{e^x}{1+x}}$.<br>(5) Comme $(1+x)f(x) = e^x$ sur $]-1, 1[$, en dérivant le produit :$$\\mathbf{(1+x)f'(x) + f(x) = e^x}$$</p>"
            },
            {
              "title": "Étape 3 : Rayon de Convergence Exact (R = 1)",
              "content": "<p>(6) D'une part, par le théorème du produit de Cauchy, $R \\ge \\min(R_A, R_B) = 1$.<br>D'autre part, on reconnaît dans $|c_n|$ la somme partielle de $e^{-1}$ :$$|c_n| = \\left|\\sum_{k=0}^n \\frac{(-1)^k}{k!}\\right| \\xrightarrow[n\\to+\\infty]{} e^{-1} > 0$$Pour $x = 1$, $|c_n 1^n| = |c_n| \\to e^{-1} \\neq 0$, donc la série $\\sum c_n$ diverge grossièrement, ce qui implique $R \\le 1$.<br><strong>Conclusion :</strong> $\\mathbf{R = 1}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s11_ex3",
          "name": "TD 11 • Ex 3 : DSE de sin x, cos x, e^{x²} & Intégrale ∫₀ˣ e^{t²} dt ★ QUIZ",
          "subtitle": "Bilinen DSE'ler, terim terim türev doğrulaması ve sayısal integral yaklaşımı",
          "tag": "TD 11 • QUIZ",
          "concepts": [
            "rayon_convergence_entieres"
          ],
          "enonce": "<p><strong>TD 11 • Exercice 3 :</strong> Soient $f(x) = \\sin x$, $g(x) = \\cos x$ et $h(x) = e^{x^2}$.<br>(1) Donner leurs DSE en $0$.<br>(2) Déterminer leurs rayons de convergence.<br>(3) Retrouver terme à terme $f' = g$ et $g' = -f$.<br>(4) Exprimer $\\int_0^x e^{t^2}\\,dt$ sous forme de série entière.<br>(5) Expliquer comment cette série permet d'approcher l'intégrale numériquement.</p>",
          "hint": "e^u serisinde u = t² yaz, sonra terim terim 0'dan x'e integre et: ∑ x^{2n+1} / (n! (2n+1)).",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : DSE Usuels & Rayons (R = +∞)",
              "content": "<p>(1)–(2) Pour tout $x \\in \\mathbb{R}$ ($\\mathbf{R = +\\infty}$ pour les trois séries, vérifiable par d'Alembert) :$$\\sin x = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{(2n+1)!} x^{2n+1}, \\qquad \\cos x = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n}{(2n)!} x^{2n}, \\qquad e^{x^2} = \\sum_{n=0}^{+\\infty} \\frac{x^{2n}}{n!}$$</p>"
            },
            {
              "title": "Étape 2 : Dérivation Terme à Terme",
              "content": "<p>(3) Les séries étant de rayon $+\\infty$, on dérive terme à terme sur $\\mathbb{R}$ :$$f'(x) = \\sum_{n=0}^\\infty \\frac{(-1)^n (2n+1)}{(2n+1)!} x^{2n} = \\sum_{n=0}^\\infty \\frac{(-1)^n}{(2n)!} x^{2n} = g(x)$$$$g'(x) = \\sum_{n=1}^\\infty \\frac{(-1)^n (2n)}{(2n)!} x^{2n-1} = \\sum_{n=1}^\\infty \\frac{(-1)^n}{(2n-1)!} x^{2n-1} \\underset{k=n-1}{=} -\\sum_{k=0}^\\infty \\frac{(-1)^k}{(2k+1)!} x^{2k+1} = -f(x)$$</p>"
            },
            {
              "title": "Étape 3 : Primitive de e^{t²} & Approximation Numérique",
              "content": "<p>(4) La série $\\sum \\frac{t^{2n}}{n!}$ converge normalement sur $[0, x]$ (car $R = +\\infty$), donc on intègre terme à terme :$$\\mathbf{\\int_0^x e^{t^2}\\,dt = \\sum_{n=0}^{+\\infty} \\frac{x^{2n+1}}{n!\\,(2n+1)} \\qquad (R = +\\infty)}$$(5) <strong>Intérêt numérique :</strong> $e^{t^2}$ n'admet pas de primitive exprimable par des fonctions élémentaires. En tronquant la série au rang $N$, le polynôme $S_N(x) = \\sum_{n=0}^N \\frac{x^{2n+1}}{n!(2n+1)}$ se calcule très facilement et converge extrêmement vite grâce à $n!$ au dénominateur ; de plus, on contrôle explicitement l'erreur $|R_N(x)| \\le \\frac{|x|^{2N+3}}{(N+1)!(2N+3)} e^{x^2}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s11_ex4",
          "name": "TD 11 • Ex 4 : Normes ‖·‖₁ et ‖·‖∞ sur ℝⁿ & Équivalence ★ QUIZ",
          "subtitle": "3 norm aksiyomunun ispatı ve ‖x‖∞ ≤ ‖x‖₁ ≤ n‖x‖∞ denkliği",
          "tag": "TD 11 • QUIZ",
          "concepts": [
            "normes_equivalentes_rn"
          ],
          "enonce": "<p><strong>TD 11 • Exercice 4 :</strong> Pour $x = (x_1, \\dots, x_n) \\in \\mathbb{R}^n$, on pose $\\|x\\|_1 = \\sum_{i=1}^n |x_i|$ et $\\|x\\|_\\infty = \\max_{1\\le i\\le n} |x_i|$.<br>(1) Montrer que $\\|\\cdot\\|_1$ est une norme sur $\\mathbb{R}^n$.<br>(2) Montrer que $\\|\\cdot\\|_\\infty$ est une norme sur $\\mathbb{R}^n$.<br>(3) Montrer que $\\forall x \\in \\mathbb{R}^n, \\; \\|x\\|_\\infty \\le \\|x\\|_1 \\le n \\|x\\|_\\infty$.<br>(4) En déduire que ces deux normes sont équivalentes.</p>",
          "hint": "Her norm için tam 3 aksiyomu madde madde yaz: (i) Séparation, (ii) Homogénéité, (iii) Inégalité triangulaire!",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Preuve que ‖·‖₁ est une Norme",
              "content": "<p>Pour tous $x, y \\in \\mathbb{R}^n$ et $\\lambda \\in \\mathbb{R}$, $\\|x\\|_1 \\ge 0$ et :<br>1. <strong>Séparation :</strong> $\\|x\\|_1 = 0 \\iff \\sum_{i=1}^n |x_i| = 0 \\iff \\forall i, \\, |x_i| = 0$ (somme de termes positifs) $\\iff x = 0_{\\mathbb{R}^n}$.<br>2. <strong>Homogénéité :</strong> $\\|\\lambda x\\|_1 = \\sum_{i=1}^n |\\lambda x_i| = \\sum_{i=1}^n |\\lambda|\\,|x_i| = |\\lambda| \\|x\\|_1$.<br>3. <strong>Inégalité triangulaire :</strong> $\\|x + y\\|_1 = \\sum_{i=1}^n |x_i + y_i| \\le \\sum_{i=1}^n (|x_i| + |y_i|) = \\|x\\|_1 + \\|y\\|_1$.</p>"
            },
            {
              "title": "Étape 2 : Preuve que ‖·‖∞ est une Norme",
              "content": "<p>Pour tous $x, y \\in \\mathbb{R}^n$ et $\\lambda \\in \\mathbb{R}$, $\\|x\\|_\\infty \\ge 0$ et :<br>1. <strong>Séparation :</strong> $\\|x\\|_\\infty = 0 \\iff \\max_i |x_i| = 0 \\iff \\forall i, \\, |x_i| = 0 \\iff x = 0_{\\mathbb{R}^n}$.<br>2. <strong>Homogénéité :</strong> $\\|\\lambda x\\|_\\infty = \\max_i |\\lambda x_i| = |\\lambda| \\max_i |x_i| = |\\lambda| \\|x\\|_\\infty$.<br>3. <strong>Inégalité triangulaire :</strong> Pour tout $i \\in \\{1, \\dots, n\\}$, $|x_i + y_i| \\le |x_i| + |y_i| \\le \\|x\\|_\\infty + \\|y\\|_\\infty$. En passant au maximum sur $i$ : $\\|x + y\\|_\\infty \\le \\|x\\|_\\infty + \\|y\\|_\\infty$.</p>"
            },
            {
              "title": "Étape 3 : Double Inégalité & Équivalence des Normes",
              "content": "<p>(3) Soit $x \\in \\mathbb{R}^n$.<br>• Pour tout $j \\in \\{1, \\dots, n\\}$, $|x_j| \\le \\sum_{i=1}^n |x_i| = \\|x\\|_1$. En prenant le maximum sur $j$, on obtient $\\mathbf{\\|x\\|_\\infty \\le \\|x\\|_1}$.<br>• Pour tout $i \\in \\{1, \\dots, n\\}$, $|x_i| \\le \\|x\\|_\\infty$. En sommant ces $n$ inégalités : $\\mathbf{\\|x\\|_1 = \\sum_{i=1}^n |x_i| \\le \\sum_{i=1}^n \\|x\\|_\\infty = n \\|x\\|_\\infty}$.<br>(4) Il existe donc deux constantes strictement positives $\\alpha = 1$ et $\\beta = n$ telles que $\\forall x \\in \\mathbb{R}^n, \\; \\alpha \\|x\\|_\\infty \\le \\|x\\|_1 \\le \\beta \\|x\\|_\\infty$ : <strong>les normes $\\|\\cdot\\|_1$ et $\\|\\cdot\\|_\\infty$ sont équivalentes</strong>. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s11_ex5",
          "name": "TD 11 • Ex 5 : Distance Associée à une Norme & Boules Unités B₁ ⊂ B₂ ⊂ B∞ ★ QUIZ",
          "subtitle": "d(x,y) = N(x-y) ispatı, a=(1,2) & b=(-2,4) mesafeleri ve yuvar kapsaması",
          "tag": "TD 11 • QUIZ",
          "concepts": [
            "normes_equivalentes_rn"
          ],
          "enonce": "<p><strong>TD 11 • Exercice 5 :</strong> Soient $a = (1, 2)$ et $b = (-2, 4)$ dans $\\mathbb{R}^2$.<br>(1) Montrer que toute norme $N$ sur $\\mathbb{R}^n$ définit une distance par $d(x, y) = N(x - y)$.<br>(2) Calculer les distances entre $a$ et $b$ pour $\\|\\cdot\\|_1$, $\\|\\cdot\\|_2$ et $\\|\\cdot\\|_\\infty$.<br>(3) Dans $\\mathbb{R}^2$, montrer que $B_1(0, 1) \\subset B_2(0, 1) \\subset B_\\infty(0, 1)$.</p>",
          "hint": "a - b = (3, -2). Yuvar kapsaması için önce ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁ eşitsizliğini kanıtla (karelerini kıyasla)!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : Preuve que d(x, y) = N(x - y) est une Distance",
              "content": "<p>Pour tous $x, y, z \\in \\mathbb{R}^n$, $d(x, y) = N(x - y) \\ge 0$ et :<br>1. <strong>Séparation :</strong> $d(x, y) = 0 \\iff N(x - y) = 0 \\iff x - y = 0 \\iff x = y$.<br>2. <strong>Symétrie :</strong> $d(x, y) = N(x - y) = N(-(y - x)) = |-1| N(y - x) = N(y - x) = d(y, x)$.<br>3. <strong>Inégalité triangulaire :</strong> $d(x, z) = N(x - z) = N((x - y) + (y - z)) \\le N(x - y) + N(y - z) = d(x, y) + d(y, z)$.</p>"
            },
            {
              "title": "Étape 2 : Calcul des 3 Distances entre a = (1, 2) et b = (-2, 4)",
              "content": "<p>On calcule d'abord $a - b = (1 - (-2), \\, 2 - 4) = (3, -2)$ :<br>• $\\mathbf{d_1(a, b) = \\|a - b\\|_1 = |3| + |-2| = 5}$.<br>• $\\mathbf{d_2(a, b) = \\|a - b\\|_2 = \\sqrt{3^2 + (-2)^2} = \\sqrt{13}}$.<br>• $\\mathbf{d_\\infty(a, b) = \\|a - b\\|_\\infty = \\max(|3|, |-2|) = 3}$.<br><em>(Vérification : $3 \\le \\sqrt{13} \\approx 3.61 \\le 5$ ✓)</em></p>"
            },
            {
              "title": "Étape 3 : Inclusions des Boules Unités B₁(0,1) ⊂ B₂(0,1) ⊂ B∞(0,1)",
              "content": "<p>Montrons d'abord que pour tout $x = (x_1, x_2) \\in \\mathbb{R}^2$, $\\mathbf{\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1}$ :<br>• $x_1^2 \\le x_1^2 + x_2^2$ et $x_2^2 \\le x_1^2 + x_2^2 \\implies |x_1| \\le \\|x\\|_2$ et $|x_2| \\le \\|x\\|_2 \\implies \\|x\\|_\\infty \\le \\|x\\|_2$.<br>• $\\|x\\|_2^2 = x_1^2 + x_2^2 \\le x_1^2 + 2|x_1||x_2| + x_2^2 = (|x_1| + |x_2|)^2 = \\|x\\|_1^2 \\implies \\|x\\|_2 \\le \\|x\\|_1$.<br>Par conséquent, pour la boule unité ouverte (ou fermée) :$$x \\in B_1(0,1) \\implies \\|x\\|_1 < 1 \\implies \\|x\\|_2 < 1 \\implies x \\in B_2(0,1) \\implies \\|x\\|_\\infty < 1 \\implies x \\in B_\\infty(0,1)$$D'où $\\mathbf{B_1(0,1) \\subset B_2(0,1) \\subset B_\\infty(0,1)}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s11_ex6",
          "name": "TD 11 • Ex 6 : Points d'Accumulation de A = {(1/n, (-1)ⁿ/n)} ★ QUIZ",
          "subtitle": "(0,0) yığılma noktasıdır ama A'da değildir; (1,-1) izoledir; tek yığılma noktası ispatı",
          "tag": "TD 11 • QUIZ",
          "concepts": [
            "point_accumulation_rn",
            "normes_equivalentes_rn"
          ],
          "enonce": "<p><strong>TD 11 • Exercice 6 :</strong> On considère $A = \\left\\{ u_n = \\left(\\frac{1}{n}, \\frac{(-1)^n}{n}\\right) : n \\ge 1 \\right\\} \\subset \\mathbb{R}^2$.<br>(1) Par la définition, montrer que $(0, 0)$ est un point d'accumulation de $A$.<br>(2) Le point $(0, 0)$ appartient-il à $A$ ?<br>(3) Montrer que $(1, -1)$ n'est pas un point d'accumulation de $A$.<br>(4) Déterminer tous les points d'accumulation de $A$.</p>",
          "hint": "Normların denkliğinden ‖·‖∞ kullanmak hesapları çok kolaylaştırır: ‖u_n - (0,0)‖∞ = 1/n! İzole nokta (1,-1) için ε = 1/2 seç!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : (0,0) est Point d'Accumulation & (0,0) ∉ A",
              "content": "<p>Travaillons avec la norme $\\|\\cdot\\|_\\infty$ (toutes les normes sur $\\mathbb{R}^2$ sont équivalentes et définissent les mêmes points d'accumulation).<br>(1) Soit $\\varepsilon > 0$. Par la propriété d'Archimède, il existe un entier $n \\ge 1$ tel que $\\frac{1}{n} < \\varepsilon$. Alors $u_n \\in A$, $u_n \\neq (0,0)$ (car $\\frac{1}{n} > 0$) et :$$\\|u_n - (0,0)\\|_\\infty = \\max\\left(\\frac{1}{n}, \\frac{1}{n}\\right) = \\frac{1}{n} < \\varepsilon \\implies u_n \\in \\big(B_\\infty((0,0), \\varepsilon) \\setminus \\{(0,0)\\}\\big) \\cap A$$Donc $\\mathbf{(0,0)}$ <strong>est un point d'accumulation de $A$</strong>.<br>(2) <strong>Non</strong>, $(0,0) \\notin A$ car la première coordonnée $\\frac{1}{n}$ est strictement positive pour tout $n \\ge 1$.</p>"
            },
            {
              "title": "Étape 2 : (1, -1) n'est pas Point d'Accumulation (Point Isolé)",
              "content": "<p>(3) Remarquons que $u_1 = (1, -1) \\in A$. Pour tout $n \\ge 2$, on a $\\frac{1}{n} \\le \\frac{1}{2}$, donc :$$\\|u_n - u_1\\|_\\infty \\ge \\left|1 - \\frac{1}{n}\\right| = 1 - \\frac{1}{n} \\ge \\frac{1}{2}$$En choisissant $\\varepsilon = \\frac{1}{2} > 0$, aucun point $u_n$ ($n \\ge 2$) n'appartient à $B_\\infty(u_1, 1/2)$. Ainsi $\\big(B_\\infty(u_1, 1/2) \\setminus \\{u_1\\}\\big) \\cap A = \\emptyset$ : <strong>$(1, -1)$ n'est pas un point d'accumulation de $A$</strong>.</p>"
            },
            {
              "title": "Étape 3 : Détermination de Tous les Points d'Accumulation",
              "content": "<p>(4) Montrons que $\\mathbf{(0,0)}$ <strong>est l'unique point d'accumulation de $A$</strong>.<br>Soit $p \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$ et posons $r = \\|p\\|_\\infty > 0$. Comme $\\|u_n\\|_\\infty = \\frac{1}{n} \\to 0$, il existe $N \\ge 1$ tel que pour tout $n > N$, $\\|u_n\\|_\\infty < \\frac{r}{2}$, donc par inégalité triangulaire inversée :$$\\|u_n - p\\|_\\infty \\ge \\|p\\|_\\infty - \\|u_n\\|_\\infty > \\frac{r}{2}$$Seuls un nombre fini de points ($u_1, \\dots, u_N$) peuvent être à distance $\\le \\frac{r}{2}$ de $p$. Posons $\\varepsilon = \\min\\left(\\frac{r}{2}, \\min\\{ \\|u_n - p\\|_\\infty : 1 \\le n \\le N, \\, u_n \\neq p \\}\\right) > 0$. Alors $\\big(B_\\infty(p, \\varepsilon) \\setminus \\{p\\}\\big) \\cap A = \\emptyset$, donc $p$ n'est pas point d'accumulation. L'ensemble des points d'accumulation est $\\mathbf{A' = \\{(0,0)\\}}$. $\\blacksquare$</p>"
            }
          ]
        }
      ],
      "theoryContent": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(245,158,11,0.14), rgba(16,185,129,0.10)); border-left: 4px solid #f59e0b; border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">★ QUIZ KONUSU 1 — TD 11 : Séries Entières &amp; Topologie de $\\mathbb{R}^n$</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">Ex 1–3: Kuvvet serilerinin 5 altın adımı • Ex 4–6: Normlar, Birim Yuvarlar &amp; Yığılma Noktası.</p>\n</div>\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">Quiz'de Mutlaka Ezbere Bilmen Gereken 5 Temel DSE ($x \\to 0$)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li>$e^x = \\sum_{n=0}^{+\\infty} \\frac{x^n}{n!}$ ($R = +\\infty$) $\\implies e^{x^2} = \\sum_{n=0}^{+\\infty} \\frac{x^{2n}}{n!}$ ($R = +\\infty$).</li>\n      <li>$\\frac{1}{1-x} = \\sum_{n=0}^{+\\infty} x^n$ ($R = 1$), $\\quad \\frac{1}{1+x} = \\sum_{n=0}^{+\\infty} (-1)^n x^n$ ($R = 1$).</li>\n      <li>$-\\ln(1-x) = \\sum_{n=1}^{+\\infty} \\frac{x^n}{n}$ ($R = 1$), $\\quad \\ln(1+x) = \\sum_{n=1}^{+\\infty} \\frac{(-1)^{n-1} x^n}{n}$ ($R = 1$).</li>\n      <li>$\\sin x = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!}$ ($R = +\\infty$), $\\quad \\cos x = \\sum_{n=0}^{+\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}$ ($R = +\\infty$).</li>\n    </ul>\n  </div>\n</div>\n<div class=\"theory-box tip\">\n  <div class=\"theory-box-title\">💡 Ex 1 &amp; Ex 2 Sınav Taktikleri</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Açık Toplam Bulma (Ex 1):</strong> $\\frac{n}{n+1}$ görünce hemen <strong>$1 - \\frac{1}{n+1}$</strong> diye ayır! İlki geometrik seri ($\\frac{x}{1-x}$), ikincisi $-\\frac{\\ln(1-x)}{x} - 1$ verir!</li>\n      <li><strong>Cauchy Çarpımında Yarıçap (Ex 2):</strong> $R_{A \\cdot B} \\ge \\min(R_A, R_B)$ yalnızca <strong>alt sınırdır</strong>! Kesin eşitliği ($R = 1$) göstermek için $|c_n| \\to e^{-1} \\neq 0$ olduğunu (yani $|x|=1$'de ıraksadığını $\\implies R \\le 1$) kanıtla!</li>\n    </ol>\n  </div>\n</div>\n<hr style=\"margin: 28px 0; border: none; border-top: 1px dashed var(--border-subtle);\">\n<div class=\"theory-box defn\">\n  <div class=\"theory-box-title\">$\\mathbb{R}^n$'de Norm, Mesafe, Denklik ve Yığılma Noktası (Ex 4, 5, 6)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Normun 3 Aksiyomu ($N : \\mathbb{R}^n \\to \\mathbb{R}_+$):</strong> (1) <em>Séparation:</em> $N(x)=0 \\iff x=0$, (2) <em>Homogénéité:</em> $N(\\lambda x) = |\\lambda| N(x)$, (3) <em>Inégalité triangulaire:</em> $N(x+y) \\le N(x) + N(y)$.</li>\n      <li><strong>3 Klasik Norm:</strong> $\\|x\\|_1 = \\sum_{i=1}^n |x_i|$, $\\; \\|x\\|_2 = \\sqrt{\\sum_{i=1}^n x_i^2}$, $\\; \\|x\\|_\\infty = \\max_{1\\le i\\le n} |x_i|$.</li>\n      <li><strong>Normların Denkliği:</strong> $\\exists \\alpha, \\beta > 0, \\; \\forall x \\in \\mathbb{R}^n, \\; \\alpha N_2(x) \\le N_1(x) \\le \\beta N_2(x)$. Özel olarak:\n        $$\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1 \\le n \\|x\\|_\\infty$$\n      </li>\n      <li><strong>Birim Yuvarların Ters Kapsaması (Ex 5):</strong> Norm büyüdükçe birim yuvar <strong>küçülür!</strong>\n        $$\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1 \\implies \\mathbf{B_1(0,1) \\subset B_2(0,1) \\subset B_\\infty(0,1)}$$\n      </li>\n      <li><strong>Yığılma Noktası (Point d'accumulation — Ex 6):</strong> $a \\in \\mathbb{R}^n$, $A$'nın yığılma noktasıdır $\\iff$\n        $$\\forall \\varepsilon > 0, \\qquad \\big(B(a, \\varepsilon) \\setminus \\{a\\}\\big) \\cap A \\neq \\emptyset$$\n        <em>Dikkat:</em> $a$'nın $A$ içinde olması <strong>gerekmez</strong> ($(0,0) \\notin A$ ama yığılma noktasıdır!), buna karşın $A$ içindeki izole bir nokta ($(1,-1)$) yığılma noktası <strong>değildir</strong>!\n      </li>\n    </ul>\n  </div>\n</div>\n<div class=\"gt-arena\"><div class=\"gt-arena-header\"><div class=\"gt-arena-title\">🎮 TD 11 Quiz Arenası: Canlı Norm &amp; Birim Yuvar Laboratuvarı</div><span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span></div><p class=\"gt-arena-desc\">Nokta $(x, y)$ koordinatlarını sürgülerle değiştir; kırmızı noktanın $B_1$ (baklava), $B_2$ (disk) ve $B_\\infty$ (kare) yuvarlarının hangisinde kaldığını ve $\\|x\\|_\\infty \\le \\|x\\|_2 \\le \\|x\\|_1 \\le 2\\|x\\|_\\infty$ zincirini canlı gör!</p>\n<div style=\"text-align:center; margin:16px 0; padding:14px; background:var(--bg-surface-elevated); border:1px solid var(--border-subtle); border-radius:10px;\">\n  <div style=\"font-size:0.88rem; font-weight:700; color:var(--text-main); margin-bottom:6px;\">$\\mathbb{R}^2$'de Birim Yuvarların Kapsaması: $B_1(0,1) \\subset B_2(0,1) \\subset B_\\infty(0,1)$</div>\n  <svg viewBox=\"0 0 260 260\" style=\"max-width:250px; width:100%; height:auto; font-family:'Inter',sans-serif;\">\n    <!-- B_inf square: [-1,1]x[-1,1] -> [50,210] -->\n    <rect x=\"50\" y=\"50\" width=\"160\" height=\"160\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/>\n    <!-- B_2 disk: r=80 -->\n    <circle cx=\"130\" cy=\"130\" r=\"80\" fill=\"rgba(37,99,235,0.14)\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <!-- B_1 diamond -->\n    <polygon points=\"130,50 210,130 130,210 50,130\" fill=\"rgba(16,185,129,0.20)\" stroke=\"#059669\" stroke-width=\"2.4\"/>\n    <!-- Axes -->\n    <line x1=\"20\" y1=\"130\" x2=\"242\" y2=\"130\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-opacity=\"0.6\"/>\n    <line x1=\"130\" y1=\"242\" x2=\"130\" y2=\"18\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-opacity=\"0.6\"/>\n    <!-- Labels -->\n    <text x=\"215\" y=\"124\" font-size=\"11\" font-weight=\"700\" fill=\"currentColor\">1</text>\n    <text x=\"135\" y=\"44\" font-size=\"11\" font-weight=\"700\" fill=\"currentColor\">1</text>\n    <text x=\"166\" y=\"66\" font-size=\"10.5\" font-weight=\"700\" fill=\"#d97706\">B∞</text>\n    <text x=\"172\" y=\"96\" font-size=\"10.5\" font-weight=\"700\" fill=\"#2563eb\">B₂</text>\n    <text x=\"137\" y=\"114\" font-size=\"10.5\" font-weight=\"700\" fill=\"#059669\">B₁</text>\n    <!-- Interactive draggable/live point -->\n    <circle id=\"ser-ball-dot\" cx=\"170\" cy=\"90\" r=\"5.5\" fill=\"#e11d48\" stroke=\"#fff\" stroke-width=\"1.8\"/>\n  </svg>\n</div>\n<div class=\"gt-slider-wrap\"><div class=\"gt-slider-label\"><span>x koordinatı:</span><span id=\"ser-norm-x-lbl\" style=\"font-family:'JetBrains Mono',monospace;\">0.50</span></div><input type=\"range\" id=\"ser-norm-x\" class=\"gt-slider\" min=\"-1.2\" max=\"1.2\" step=\"0.05\" value=\"0.50\" oninput=\"SerilerGame.updateNormSim()\"><div class=\"gt-slider-label\" style=\"margin-top:8px;\"><span>y koordinatı:</span><span id=\"ser-norm-y-lbl\" style=\"font-family:'JetBrains Mono',monospace;\">0.50</span></div><input type=\"range\" id=\"ser-norm-y\" class=\"gt-slider\" min=\"-1.2\" max=\"1.2\" step=\"0.05\" value=\"0.50\" oninput=\"SerilerGame.updateNormSim()\"></div><div class=\"gt-cn-metrics\"><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">‖(x,y)‖∞ (Kare)</div><div class=\"gt-cn-stat-val\" id=\"ser-ninf-val\" style=\"color:#d97706;\">0.50</div></div><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">‖(x,y)‖₂ (Öklid)</div><div class=\"gt-cn-stat-val\" id=\"ser-n2-val\" style=\"color:#2563eb;\">0.71</div></div><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">‖(x,y)‖₁ (Manhattan)</div><div class=\"gt-cn-stat-val\" id=\"ser-n1-val\" style=\"color:#059669;\">1.00</div></div></div><div id=\"ser-ball-status\" class=\"gt-feedback gt-fb-ok\" style=\"display:block;\"></div><div class=\"gt-quiz-card\"><div class=\"gt-quiz-q\">⚡ TD 11 Quiz Refleks 1: $S(x) = \\sum_{n=1}^{\\infty} \\frac{n}{n+1} x^n$ kuvvet serisinin yakınsaklık aralığı nedir?</div><div class=\"gt-btn-row\"><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'Dikkat! x = -1 noktasında genel terim |u_n| = n/(n+1) → 1 ≠ 0 olduğundan alterne seri bile kaba biçimde ıraksar!')\">[-1, 1[</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Harika! R = 1 ve her iki uçta da (x = ±1) genel terim 0\\'a gitmediği için seri ıraksar → Dom = ]-1, 1[!')\">]-1, 1[</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'x = 1 ve x = -1 noktalarının ikisinde de n/(n+1) → 1 ≠ 0!')\">[-1, 1]</button></div><div class=\"gt-feedback\"></div></div><div class=\"gt-quiz-card\"><div class=\"gt-quiz-q\">⚡ TD 11 Quiz Refleks 2: $A = \\{(1/n, (-1)^n/n) : n \\ge 1\\}$ kümesinin $(1, -1)$ noktası neden yığılma noktası DEĞİLDİR?</div><div class=\"gt-btn-row\"><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'Bir noktanın kümenin içinde olması yığılma noktası olmasına engel değildir (örneğin [0,1] içindeki her nokta yığılma noktasıdır)!')\">Çünkü (1, -1) ∈ A</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Tam isabet! n ≥ 2 için tüm noktalar u₁=(1,-1)\\'den en az 1/2 uzaktadır → B(u₁, 1/2) ∩ (A \\\\ {u₁}) = ∅ (izole nokta)!')\">Çünkü ε = 1/2 yarıçaplı yuvarda A'nın başka noktası yoktur (izole nokta)</button></div><div class=\"gt-feedback\"></div></div></div>"
    },
    "seriler_mod11": {
      "id": "seriler_mod11",
      "title": "Modül 11: TD 12 - Fonctions de Plusieurs Variables & Limites ★ QUIZ",
      "shortTitle": "TD-12: Çok Değişkenli Limit (QUIZ)",
      "badge": "TD 12 • QUIZ",
      "breadcrumb": "MAT201 > Modül 11 > TD 12 ★ QUIZ",
      "description": "YARINKİ QUIZ KONUSU 2! TD 12 (2 Aralık) tüm 9 alıştırma: Tanım kümeleri (Ex 1–2), seviye eğrileri (Ex 3), ε-δ ispatı (Ex 4), dizisel çürütme (Ex 4-bis), yollar & y=x³ tuzağı (Ex 5), majorasyonlar (Ex 6), kutupsal koordinatlar (Ex 7) ve α parametreli limit (Ex 8).",
      "concepts": [
        "lignes_niveau_domaine",
        "limites_plusieurs_variables",
        "normes_equivalentes_rn"
      ],
      "theoryPages": [
        {
          "title": "1. Tanım Kümesi, Seviye Eğrileri & Çok Değişkenli Limit Karar Ağacı",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(37,99,235,0.12), rgba(139,92,246,0.10)); border-left: 4px solid var(--accent-blue); border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">★ QUIZ KONUSU 2 — TD 12 : Domaines, Lignes de Niveau &amp; Limites en $(0,0)$</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">TD 12'nin tüm 9 sorusu için kesin sınav karar ağacı ve altın majorasyonlar.</p>\n</div>\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ ALTIN KARAR AĞACI: $(0,0)$'da Limit Sorusu Geldiğinde 30 Saniyede Ne Yaparsın?</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Önce kafandan Kutupsal Testi yap ($x = r\\cos\\theta, \\, y = r\\sin\\theta$):</strong> $f(r\\cos\\theta, r\\sin\\theta) = r^p \\, g(\\theta)$ biçimine geliyorsa:\n        <ul>\n          <li><strong>$p > 0$ ve $g(\\theta)$ sınırlı ($|g(\\theta)| \\le M$) ise $\\implies$ LİMİT = 0!</strong> Bunu sınavda ya <em>Majorasyon (Ex 6)</em> ya da <em>Kutupsal üniform sınır $|f(r\\cos\\theta, r\\sin\\theta)| \\le M r^p \\to 0$ (Ex 7–8)</em> ile kanıtla!</li>\n          <li><strong>$p \\le 0$ ise $\\implies$ LİMİT YOKTUR!</strong> İki farklı yol seç ($y=0$ vs $y=x$, veya dizi $u_n, v_n$) ve iki farklı limit çıktığını göster (Ex 4-bis, Ex 5a, Ex 7a, Ex 8).</li>\n        </ul>\n      </li>\n      <li><strong>Paydada farklı kuvvetler varsa ($x^6 + y^2$, Ex 5b):</strong> Kutupsal/doğrular ($y=mx$) <strong>YETMEZ!</strong> Paydadaki iki terimin derecelerini eşitleyen eğriyi seç: $x^6 = y^2 \\implies \\mathbf{y = x^3}$!</li>\n      <li><strong>Sınavın 4 Altın Majorasyonu (Ex 6):</strong>\n        $$|xy| \\le \\frac{x^2 + y^2}{2}, \\qquad |x| \\le \\sqrt{x^2+y^2}, \\qquad |\\sin u| \\le 1, \\qquad 0 \\le 1 - \\cos u \\le \\frac{u^2}{2}$$\n      </li>\n    </ol>\n  </div>\n</div>\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⚠️ EN BÜYÜK QUIZ TUZAĞI: Kutupsalda $r \\to 0^+$ İken \"Her $\\theta$ Sabiti İçin Limit $0$\" Demek Yetmez!</div>\n  <div class=\"theory-box-body\">\n    Kutupsal koordinatlarda $\\lim_{(x,y)\\to(0,0)} f(x,y) = \\ell$ olmasının <strong>gerek ve yeter şartı</strong> $\\theta$'dan <strong>bağımsız (üniform)</strong> bir $\\varphi(r) \\to 0$ üst sınırı bulmaktır:\n    $$\\forall \\theta \\in [0, 2\\pi], \\qquad |f(r\\cos\\theta, r\\sin\\theta) - \\ell| \\le \\varphi(r) \\xrightarrow[r\\to 0^+]{} 0$$\n    Sadece sabit $\\theta$ için $r \\to 0$ almak yalnızca doğrular ($y = mx$) boyunca limite bakmaktır — Ex 5b'de olduğu gibi yanlış sonuç verebilir!\n  </div>\n</div>\n"
        },
        {
          "title": "2. TD 12 İnteraktif Quiz Arenası (α-Parametre Simülatörü & Tuzak Testi)",
          "html": "<div class=\"gt-arena\"><div class=\"gt-arena-header\"><div class=\"gt-arena-title\">🎯 TD 12 Quiz Arenası: $f_\\alpha(x,y) = \\frac{xy}{(x^2+y^2)^\\alpha}$ Canlı Kutupsal Limit Simülatörü</div><span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span></div><p class=\"gt-arena-desc\"><strong>TD 12 Ex 8'i yaşayarak öğren!</strong> $\\alpha$ parametresini ve $r$ yarıçapını sürgüyle değiştir; $f_\\alpha(r\\cos\\theta, r\\sin\\theta) = \\frac{1}{2} r^{2-2\\alpha} \\sin(2\\theta)$ ifadesinin $\\alpha < 1$, $\\alpha = 1$ ve $\\alpha > 1$ durumlarında $y=x$ boyunca nasıl davrandığını gör:</p><div class=\"gt-slider-wrap\"><div class=\"gt-slider-label\"><span>Parametre α (&gt; 0):</span><span id=\"ser-alpha-val\" style=\"color:#0891b2; font-family:'JetBrains Mono',monospace;\">0.75</span></div><input type=\"range\" id=\"ser-alpha-slider\" class=\"gt-slider\" min=\"0.20\" max=\"1.60\" step=\"0.05\" value=\"0.75\" oninput=\"SerilerGame.updateAlphaSim()\"><div class=\"gt-slider-label\" style=\"margin-top:8px;\"><span>Yarıçap r → 0⁺:</span><span id=\"ser-r-val\" style=\"color:#2563eb; font-family:'JetBrains Mono',monospace;\">0.050</span></div><input type=\"range\" id=\"ser-r-slider\" class=\"gt-slider\" min=\"0.005\" max=\"0.50\" step=\"0.005\" value=\"0.05\" oninput=\"SerilerGame.updateAlphaSim()\"></div><div class=\"gt-cn-metrics\"><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">r üssü (2 − 2α)</div><div class=\"gt-cn-stat-val\" id=\"ser-exp-val\">0.50</div></div><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">Eksenler (x=0, y=0)</div><div class=\"gt-cn-stat-val\" style=\"color:#059669;\">0.0000</div></div><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">y = x Boyunca</div><div class=\"gt-cn-stat-val\" id=\"ser-diag-val\" style=\"color:#7c3aed;\">0.1118</div></div></div><div id=\"ser-alpha-status\" class=\"gt-br-status gt-br-indiff\"></div><div class=\"gt-quiz-card\"><div class=\"gt-quiz-q\">⚠️ TD 12 Ex 5b Tuzağı: $f(x,y) = \\frac{x^3 y}{x^6 + y^2}$ fonksiyonu orijinden geçen TÜM $y = mx$ doğruları boyunca $0$'a gidiyor. O halde $(0,0)$'da limiti $0$ mıdır?</div><div class=\"gt-btn-row\"><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'KLASİK QUIZ TUZAĞI! Doğrular asla yetmez: paydadaki x⁶ ve y² derecelerini eşitleyen y = x³ eğrisi boyunca f(x, x³) = x⁶/(2x⁶) = 1/2 ≠ 0 çıkar → LİMİT YOKTUR!')\">Evet, tüm doğrular 0 veriyor</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Süper! y = x³ eğrisi boyunca f(x, x³) = 1/2 ≠ 0 olduğundan (0,0)\\'da LİMİT YOKTUR! Sınavda paydadaki terimlerin derecelerini eşitleyen eğriyi (y = x^k) her zaman kontrol et!')\">Hayır! y = x³ eğrisi boyunca 1/2 çıktığı için limit YOKTUR</button></div><div class=\"gt-feedback\"></div></div><div class=\"gt-quiz-card\"><div class=\"gt-quiz-q\">⚡ TD 12 Ex 7 Hızlı Test: $g(x,y) = \\frac{x^2 y}{(x^2+y^2)^{3/2}}$ ve $h(x,y) = \\frac{x^2 y^2}{(x^2+y^2)^{3/2}}$ için hangisi doğrudur?</div><div class=\"gt-btn-row\"><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'g(r,θ) = cos²θ sinθ — r tamamen sadeleşip θ\\'ya bağlı kaldığı için g\\'nin limiti YOKTUR!')\">İkisinin de limiti 0'dır</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Mükemmel! g\\'de r³/r³ = 1 (θ\\'ya bağlı → limit YOK), h\\'de ise r⁴/r³ = r → |h| ≤ r → 0 (üniform → limit = 0)!')\">g'nin limiti YOKTUR, h'nin limiti 0'dır</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'h(r,θ) = r cos²θ sin²θ ve |h| ≤ r → 0 olduğundan h\\'nin limiti 0\\'dır!')\">İkisinin de limiti yoktur</button></div><div class=\"gt-feedback\"></div></div></div>"
        }
      ],
      "exercises": [
        {
          "id": "s12_ex1",
          "name": "TD 12 • Ex 1 : Domaines de Définition Maximaux dans ℝ² ★ QUIZ",
          "subtitle": "f(x,y) = ln(y-x²)/(x²+y²-1) ve 1/√(y-x²) tanım kümeleri ve grafiksel betimleme",
          "tag": "TD 12 • QUIZ",
          "concepts": [
            "lignes_niveau_domaine"
          ],
          "enonce": "<p><strong>TD 12 • Exercice 1 :</strong> Déterminer le domaine de définition maximal de chacune des fonctions suivantes et le représenter graphiquement :<br>(a) $f(x, y) = \\dfrac{\\ln(y - x^2)}{x^2 + y^2 - 1}$<br>(b) $f(x, y) = \\dfrac{1}{\\sqrt{y - x^2}}$</p>",
          "hint": "ln(u) için u > 0, payda ≠ 0, 1/√u için u > 0 (hem karekök hem payda sıfır olamaz!).",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : (a) f(x, y) = ln(y - x²) / (x² + y² - 1)",
              "content": "<p>Deux conditions simultanées doivent être vérifiées :<br>1. L'argument du logarithme est strictement positif : $y - x^2 > 0 \\iff y > x^2$.<br>2. Le dénominateur est non nul : $x^2 + y^2 - 1 \\neq 0 \\iff x^2 + y^2 \\neq 1$.<br>Donc $\\mathbf{D_f = \\{(x, y) \\in \\mathbb{R}^2 : y > x^2 \\text{ et } x^2 + y^2 \\neq 1\\}}$.<br><strong>Représentation graphique :</strong> C'est l'intérieur strict situé au-dessus de la parabole $y = x^2$ (tracé en pointillés), privé de l'arc du cercle unité $x^2 + y^2 = 1$ contenu dans cette région (également en pointillés).</p>"
            },
            {
              "title": "Étape 2 : (b) f(x, y) = 1 / √(y - x²)",
              "content": "<p>Pour que la racine carrée existe et que le dénominateur ne s'annule pas, il faut et il suffit que $y - x^2 > 0 \\iff y > x^2$.<br>Donc $\\mathbf{D_f = \\{(x, y) \\in \\mathbb{R}^2 : y > x^2\\}}$.<br><strong>Représentation graphique :</strong> La région ouverte strictement au-dessus de la parabole $y = x^2$ (parabole exclue, en pointillés). $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12_ex2",
          "name": "TD 12 • Ex 2 : Fonctions Vectorielles & Espaces de Départ / Arrivée ★ QUIZ",
          "subtitle": "F: D ⊂ ℝ² → ℝ³ ve F: D ⊂ ℝ³ → ℝ² tanım kümeleri",
          "tag": "TD 12 • QUIZ",
          "concepts": [
            "lignes_niveau_domaine"
          ],
          "enonce": "<p><strong>TD 12 • Exercice 2 :</strong> Déterminer le domaine de définition maximal et préciser les espaces euclidiens de départ et d'arrivée :<br>(a) $F(x, y) = \\left(\\ln(x+y), \\, \\sqrt{x-y}, \\, \\dfrac{1}{x^2+y^2}\\right)$<br>(b) $F(x, y, z) = \\left(\\sqrt{1 - x^2 - y^2 - z^2}, \\, \\ln z\\right)$</p>",
          "hint": "Vektörel fonksiyonun tanım kümesi, tüm bileşenlerin tanım kümelerinin KESİŞİMİDİR! Çıkış uzayının boyutu bileşen sayısıdır.",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : (a) F : D_F ⊂ ℝ² → ℝ³",
              "content": "<p>• <strong>Espaces :</strong> Départ $\\mathbb{R}^2$, arrivée $\\mathbb{R}^3$.<br>• <strong>Conditions :</strong> (1) $x + y > 0 \\iff y > -x$ ; (2) $x - y \\ge 0 \\iff y \\le x$ ; (3) $x^2 + y^2 \\neq 0 \\iff (x, y) \\neq (0, 0)$.<br>Remarquons que $(0,0)$ est déjà exclu par la condition stricte $x + y > 0$ (et de plus $-x < y \\le x \\implies x > 0$).<br>Donc $\\mathbf{D_F = \\{(x, y) \\in \\mathbb{R}^2 : -x < y \\le x\\}}$ (secteur angulaire entre la droite $y = -x$ exclue et la droite $y = x$ incluse, pour $x > 0$).</p>"
            },
            {
              "title": "Étape 2 : (b) F : D_F ⊂ ℝ³ → ℝ²",
              "content": "<p>• <strong>Espaces :</strong> Départ $\\mathbb{R}^3$, arrivée $\\mathbb{R}^2$.<br>• <strong>Conditions :</strong> (1) $1 - x^2 - y^2 - z^2 \\ge 0 \\iff x^2 + y^2 + z^2 \\le 1$ (boule unité fermée de $\\mathbb{R}^3$) ; (2) $z > 0$.<br>Donc $\\mathbf{D_F = \\{(x, y, z) \\in \\mathbb{R}^3 : x^2 + y^2 + z^2 \\le 1 \\text{ et } z > 0\\}}$ (demi-boule unité supérieure fermée, privée de sa base équatoriale $z = 0$). $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12_ex3",
          "name": "TD 12 • Ex 3 : Lignes de Niveau L_c (Seviye Eğrileri) ★ QUIZ",
          "subtitle": "(a) y-x² (paraboller), (b) x/y (doğrular), (c) ln(x²+y²) (çemberler)",
          "tag": "TD 12 • QUIZ",
          "concepts": [
            "lignes_niveau_domaine"
          ],
          "enonce": "<p><strong>TD 12 • Exercice 3 :</strong> Déterminer le domaine $D_f$, la ligne de niveau $L_c = \\{(x,y)\\in D_f : f(x,y) = c\\}$, et les valeurs de $c \\in \\mathbb{R}$ pour lesquelles $L_c \\neq \\emptyset$ :<br>(a) $f(x, y) = y - x^2$, $\\quad$ (b) $f(x, y) = \\dfrac{x}{y}$, $\\quad$ (c) $f(x, y) = \\ln(x^2 + y^2)$.</p>",
          "hint": "Her üç fonksiyonda da f(x,y) = c denkleminin tüm c ∈ ℝ için çözümü vardır! (b)'de (0,0) noktasını çıkarmayı unutma!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : (a) f(x, y) = y - x²",
              "content": "<p>$D_f = \\mathbb{R}^2$. Ligne de niveau $c$ : $y - x^2 = c \\iff \\mathbf{y = x^2 + c}$.<br>Ce sont des <strong>paraboles</strong> translatées verticalement de $c$. $L_c \\neq \\emptyset$ pour <strong>tout $c \\in \\mathbb{R}$</strong>.</p>"
            },
            {
              "title": "Étape 2 : (b) f(x, y) = x / y",
              "content": "<p>$D_f = \\{(x,y) \\in \\mathbb{R}^2 : y \\neq 0\\}$. Ligne de niveau $c$ : $\\frac{x}{y} = c$ avec $y \\neq 0 \\iff \\mathbf{x = c y \\text{ et } y \\neq 0}$.<br>Ce sont les <strong>droites passant par l'origine privées de $(0,0)$</strong> (d'équation $x = cy$, incluant l'axe $Oy$ pour $c=0$, mais jamais l'axe $Ox$). $L_c \\neq \\emptyset$ pour <strong>tout $c \\in \\mathbb{R}$</strong>.</p>"
            },
            {
              "title": "Étape 3 : (c) f(x, y) = ln(x² + y²)",
              "content": "<p>$D_f = \\mathbb{R}^2 \\setminus \\{(0,0)\\}$. Ligne de niveau $c$ : $\\ln(x^2 + y^2) = c \\iff \\mathbf{x^2 + y^2 = e^c}$.<br>Comme $e^c > 0$ pour tout $c \\in \\mathbb{R}$, $L_c$ est le <strong>cercle de centre $(0,0)$ et de rayon $R_c = e^{c/2}$</strong>. Elle est non vide pour <strong>tout $c \\in \\mathbb{R}$</strong>. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12_ex4a",
          "name": "TD 12 • Ex 4 : Définition ε - δ de la Limite (xy → 0 et xy → 2) ★ QUIZ",
          "subtitle": "Açık δ(ε) seçimi ile (0,0)'da ve (1,2)'de limit ispatı",
          "tag": "TD 12 • QUIZ",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>TD 12 • Exercice 4 :</strong> En utilisant la définition ($\\varepsilon$–$\\delta$) de la limite, montrer que :<br>(a) $\\lim_{(x,y) \\to (0,0)} xy = 0$, $\\qquad$ (b) $\\lim_{(x,y) \\to (1,2)} xy = 2$.</p>",
          "hint": "(b)'de xy - 2 = (x-1)(y-2) + 2(x-1) + (y-2) diye (x-1) ve (y-2) cinsinden aç! Sonra δ ≤ 1 kısıtıyla δ² ≤ δ yapıp 4δ < ε ⇒ δ = min(1, ε/4) seç!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : (a) lim_{(x,y)→(0,0)} xy = 0",
              "content": "<p>Soit $\\varepsilon > 0$. Utilisons la norme $\\|\\cdot\\|_\\infty$ (ou $\\|\\cdot\\|_2$). Posons $\\mathbf{\\delta = \\sqrt{\\varepsilon} > 0}$.<br>Pour tout $(x, y) \\in \\mathbb{R}^2$ tel que $\\|(x,y) - (0,0)\\|_\\infty < \\delta$, on a $|x| < \\delta$ et $|y| < \\delta$, d'où :$$|xy - 0| = |x|\\,|y| < \\delta^2 = \\varepsilon$$Ainsi $\\lim_{(x,y)\\to(0,0)} xy = 0$.</p>"
            },
            {
              "title": "Étape 2 : (b) lim_{(x,y)→(1,2)} xy = 2",
              "content": "<p>Soit $\\varepsilon > 0$. Exprimons $xy - 2$ en fonction de $h = x - 1$ et $k = y - 2$ :$$xy - 2 = (1 + h)(2 + k) - 2 = 2h + k + hk$$Par l'inégalité triangulaire : $|xy - 2| \\le 2|h| + |k| + |h|\\,|k|$.<br>Posons $\\mathbf{\\delta = \\min\\left(1, \\frac{\\varepsilon}{4}\\right) > 0}$. Si $\\|(x,y) - (1,2)\\|_\\infty < \\delta$, alors $|h| < \\delta \\le 1$ et $|k| < \\delta$, donc $|h|\\,|k| < \\delta^2 \\le \\delta$, et :$$|xy - 2| < 2\\delta + \\delta + \\delta = 4\\delta \\le \\varepsilon$$Cela démontre rigoureusement que $\\mathbf{\\lim_{(x,y)\\to(1,2)} xy = 2}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12_ex4b",
          "name": "TD 12 • Ex 4 (bis) : Caractérisation Séquentielle — Non-Existence de Limite ★ QUIZ",
          "subtitle": "İki farklı dizi (u_n, v_n → (0,0)) ile x²/(x²+y²) ve sin(1/(x²+y²)) çürütmesi",
          "tag": "TD 12 • QUIZ",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>TD 12 • Exercice 4 (bis) :</strong> En utilisant la <strong>caractérisation séquentielle</strong> de la limite, montrer que les fonctions suivantes n'admettent pas de limite en $(0,0)$ :<br>(a) $f(x, y) = \\dfrac{x^2}{x^2 + y^2}$, $\\qquad$ (b) $f(x, y) = \\sin\\left(\\dfrac{1}{x^2 + y^2}\\right)$.</p>",
          "hint": "(b)'de sin(2nπ) = 0 ve sin(2nπ + π/2) = 1 olması için x² + y² = 1/(2nπ) ve x² + y² = 1/(2nπ + π/2) seç!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : (a) f(x, y) = x² / (x² + y²)",
              "content": "<p>Considérons deux suites de $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ qui convergent vers $(0,0)$ :<br>• $u_n = \\left(\\frac{1}{n}, 0\\right) \\to (0,0)$ : $f(u_n) = \\frac{1/n^2}{1/n^2 + 0} = 1 \\xrightarrow[n\\to\\infty]{} 1$.<br>• $v_n = \\left(0, \\frac{1}{n}\\right) \\to (0,0)$ : $f(v_n) = \\frac{0}{0 + 1/n^2} = 0 \\xrightarrow[n\\to\\infty]{} 0$.<br>Comme $1 \\neq 0$, d'après la caractérisation séquentielle, <strong>$f$ n'admet pas de limite en $(0,0)$</strong>.</p>"
            },
            {
              "title": "Étape 2 : (b) f(x, y) = sin(1 / (x² + y²))",
              "content": "<p>Considérons deux suites tendant vers $(0,0)$ ($n \\ge 1$) :<br>• $u_n = \\left(\\frac{1}{\\sqrt{2n\\pi}}, \\, 0\\right) \\to (0,0)$ : $f(u_n) = \\sin(2n\\pi) = 0 \\to 0$.<br>• $v_n = \\left(\\frac{1}{\\sqrt{2n\\pi + \\frac{\\pi}{2}}}, \\, 0\\right) \\to (0,0)$ : $f(v_n) = \\sin\\left(2n\\pi + \\frac{\\pi}{2}\\right) = 1 \\to 1$.<br>Comme $0 \\neq 1$, <strong>$f$ n'admet pas de limite en $(0,0)$</strong>. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12_ex5",
          "name": "TD 12 • Ex 5 : Étude par Chemins & Piège de la Courbe y = x³ ★ QUIZ",
          "subtitle": "(a) x²y²/(x⁴+y⁴) ve (b) x³y/(x⁶+y²) — Tüm doğrular 0 ama y=x³ → 1/2!",
          "tag": "TD 12 • BANKO QUIZ",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>TD 12 • Exercice 5 :</strong> Étudier l'existence des limites en $(0,0)$ par chemins :<br>(a) $\\dfrac{x^2 y^2}{x^4 + y^4}$, $\\qquad$ (b) $\\dfrac{x^3 y}{x^6 + y^2}$.<br>Pour (b), étudier d'abord la limite suivant toute droite passant par l'origine, puis suivant la courbe $y = x^3$.</p>",
          "hint": "Tüm doğrular (x=0 ve y=mx) 0 verse de, y=x³ seçildiğinde pay ve payda x⁶ mertebesinde dengelenip 1/2 çıkar!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : (a) x²y² / (x⁴ + y⁴) — Pas de Limite",
              "content": "<p>• Suivant l'axe $y = 0$ ($x \\neq 0$) : $f(x, 0) = 0 \\xrightarrow[x\\to 0]{} 0$.<br>• Suivant la bissectrice $y = x$ ($x \\neq 0$) : $f(x, x) = \\frac{x^4}{2x^4} = \\frac{1}{2} \\xrightarrow[x\\to 0]{} \\frac{1}{2}$.<br>Puisque $0 \\neq \\frac{1}{2}$, <strong>la fonction n'admet pas de limite en $(0,0)$</strong>.</p>"
            },
            {
              "title": "Étape 2 : (b) x³y / (x⁶ + y²) — Droites vs Courbe y = x³",
              "content": "<p><strong>1. Suivant toute droite passant par $(0,0)$ :</strong><br>• Droite verticale $x = 0$ ($y \\neq 0$) : $f(0, y) = 0 \\to 0$.<br>• Droite $y = mx$ ($m \\in \\mathbb{R}$, $x \\neq 0$) : si $m = 0$, $f(x,0) = 0 \\to 0$ ; si $m \\neq 0$ :$$f(x, mx) = \\frac{m x^4}{x^6 + m^2 x^2} = \\frac{m x^2}{x^4 + m^2} \\xrightarrow[x\\to 0]{} \\frac{0}{m^2} = 0$$Ainsi, la limite suivant <em>toute droite</em> passant par $(0,0)$ existe et vaut $0$ !<br><strong>2. Suivant la courbe $y = x^3$ ($x \\neq 0$) :</strong>$$f(x, x^3) = \\frac{x^3 \\cdot x^3}{x^6 + (x^3)^2} = \\frac{x^6}{2x^6} = \\frac{1}{2} \\xrightarrow[x\\to 0]{} \\frac{1}{2} \\neq 0$$<strong>Conclusion :</strong> Bien que toutes les limites directionnelles (droites) soient nulles, <strong>$f$ n'admet PAS de limite en $(0,0)$</strong> ! $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12_ex6",
          "name": "TD 12 • Ex 6 : Calcul de Limites par Majorations Appropriées ★ QUIZ",
          "subtitle": "(a) xy/√(x²+y²), (b) (x²+y²)sin(1/(x²+y²)), (c) (1-cos(xy))/(x²+y²) → tümü 0!",
          "tag": "TD 12 • QUIZ",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>TD 12 • Exercice 6 :</strong> En utilisant des majorations appropriées, calculer les limites en $(0,0)$ :<br>(a) $\\dfrac{xy}{\\sqrt{x^2 + y^2}}$, $\\qquad$ (b) $(x^2 + y^2)\\sin\\left(\\dfrac{1}{x^2 + y^2}\\right)$, $\\qquad$ (c) $\\dfrac{1 - \\cos(xy)}{x^2 + y^2}$.</p>",
          "hint": "(a) |xy| ≤ (x²+y²)/2, (b) |sin u| ≤ 1, (c) 0 ≤ 1 - cos u ≤ u²/2 eşitsizliğini u = xy için uygula!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : (a) xy / √(x² + y²) → 0",
              "content": "<p>Comme $|xy| \\le \\frac{1}{2}(x^2 + y^2)$ (ou $|x| \\le \\sqrt{x^2+y^2}$), pour tout $(x, y) \\neq (0,0)$ :$$0 \\le \\left|\\frac{xy}{\\sqrt{x^2 + y^2}}\\right| \\le \\frac{1}{2}\\sqrt{x^2 + y^2} \\xrightarrow[(x,y)\\to(0,0)]{} 0$$Par le théorème des gendarmes, $\\mathbf{\\lim_{(x,y)\\to(0,0)} \\frac{xy}{\\sqrt{x^2+y^2}} = 0}$.</p>"
            },
            {
              "title": "Étape 2 : (b) (x² + y²) sin(1/(x² + y²)) → 0",
              "content": "<p>Pour tout $(x, y) \\neq (0,0)$, puisque $|\\sin u| \\le 1$ :$$0 \\le \\left|(x^2 + y^2)\\sin\\left(\\frac{1}{x^2 + y^2}\\right)\\right| \\le x^2 + y^2 \\xrightarrow[(x,y)\\to(0,0)]{} 0$$Par le théorème des gendarmes, la limite vaut $\\mathbf{0}$.</p>"
            },
            {
              "title": "Étape 3 : (c) (1 - cos(xy)) / (x² + y²) → 0",
              "content": "<p>Rappelons l'inégalité classique : pour tout $u \\in \\mathbb{R}$, $0 \\le 1 - \\cos u = 2\\sin^2\\left(\\frac{u}{2}\\right) \\le 2\\left(\\frac{u}{2}\\right)^2 = \\frac{u^2}{2}$.<br>Appliquée à $u = xy$ pour $(x, y) \\neq (0,0)$ :$$0 \\le \\frac{1 - \\cos(xy)}{x^2 + y^2} \\le \\frac{x^2 y^2}{2(x^2 + y^2)} = \\frac{x^2}{2} \\cdot \\underbrace{\\frac{y^2}{x^2 + y^2}}_{\\le\\, 1} \\le \\frac{x^2}{2} \\xrightarrow[(x,y)\\to(0,0)]{} 0$$Par encadrement, $\\mathbf{\\lim_{(x,y)\\to(0,0)} \\frac{1 - \\cos(xy)}{x^2 + y^2} = 0}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12_ex7",
          "name": "TD 12 • Ex 7 : Limites en Coordonnées Polaires ★ QUIZ",
          "subtitle": "(a) x²y/(x²+y²)^{3/2} (limit yok) vs (b) x²y²/(x²+y²)^{3/2} (limit = 0)",
          "tag": "TD 12 • QUIZ",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>TD 12 • Exercice 7 :</strong> En passant en coordonnées polaires, étudier l'existence des limites en $(0,0)$ :<br>(a) $\\dfrac{x^2 y}{(x^2 + y^2)^{3/2}}$, $\\qquad$ (b) $\\dfrac{x^2 y^2}{(x^2 + y^2)^{3/2}}$.</p>",
          "hint": "x = r cos θ, y = r sin θ, x²+y² = r² yaz. (a)'da r tamamen sadeleşir (θ'ya bağlı ⇒ limit YOK), (b)'de bir r kalır ve |cos²θ sin²θ| ≤ 1 ile üniform 0'a gider!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étape 1 : (a) x²y / (x² + y²)^{3/2} — Pas de Limite",
              "content": "<p>Posons $x = r\\cos\\theta$, $y = r\\sin\\theta$ ($r > 0$). Alors $(x^2 + y^2)^{3/2} = r^3$ et :$$f(r\\cos\\theta, r\\sin\\theta) = \\frac{r^3 \\cos^2\\theta \\sin\\theta}{r^3} = \\cos^2\\theta \\sin\\theta$$Cette expression est indépendante de $r$ et <strong>dépend de $\\theta$</strong> :<br>• Pour $\\theta = 0$ : vaut $0 \\to 0$.<br>• Pour $\\theta = \\frac{\\pi}{4}$ : vaut $\\left(\\frac{\\sqrt{2}}{2}\\right)^3 = \\frac{\\sqrt{2}}{4} \\neq 0$.<br>Donc <strong>$f$ n'admet pas de limite en $(0,0)$</strong>.</p>"
            },
            {
              "title": "Étape 2 : (b) x²y² / (x² + y²)^{3/2} — Limite = 0",
              "content": "<p>En coordonnées polaires ($r > 0$) :$$g(r\\cos\\theta, r\\sin\\theta) = \\frac{r^4 \\cos^2\\theta \\sin^2\\theta}{r^3} = r \\cos^2\\theta \\sin^2\\theta$$Puisque $|\\cos^2\\theta \\sin^2\\theta| \\le 1$ pour tout $\\theta \\in \\mathbb{R}$, on obtient la majoration <strong>indépendante de $\\theta$</strong> :$$|g(r\\cos\\theta, r\\sin\\theta)| \\le r \\xrightarrow[r\\to 0^+]{} 0$$Donc $\\mathbf{\\lim_{(x,y)\\to(0,0)} \\frac{x^2 y^2}{(x^2+y^2)^{3/2}} = 0}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12_ex8",
          "name": "TD 12 • Ex 8 : Discussion Paramétrique f_α(x, y) = xy / (x² + y²)^α ★ BANKO QUIZ",
          "subtitle": "Kutupsal form, eksenler & y=x, ve 0 < α < 1 ⇔ limit = 0 ispatı",
          "tag": "TD 12 • BANKO QUIZ",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>TD 12 • Exercice 8 :</strong> Pour $\\alpha > 0$, on considère $f_\\alpha(x, y) = \\dfrac{xy}{(x^2 + y^2)^\\alpha}$ pour $(x, y) \\neq (0,0)$.<br>(1) Exprimer $f_\\alpha$ en coordonnées polaires.<br>(2) Étudier la limite de $f_\\alpha$ en $(0,0)$ suivant les axes et suivant $y = x$.<br>(3) Déterminer toutes les valeurs de $\\alpha > 0$ pour lesquelles $f_\\alpha$ admet une limite en $(0,0)$ et la calculer.</p>",
          "hint": "f_α(r cos θ, r sin θ) = (1/2) r^{2 - 2α} sin(2θ). Kritik eşik 2 - 2α = 0 ⇔ α = 1! 0 < α < 1 için üniform 0, α ≥ 1 için limit YOK!",
          "solTitle": "Ayrıntılı Sınav Çözümü (Rédaction Complète)",
          "steps": [
            {
              "title": "Étape 1 : Expression en Coordonnées Polaires",
              "content": "<p>(1) Pour $x = r\\cos\\theta$, $y = r\\sin\\theta$ ($r > 0$) :$$f_\\alpha(r\\cos\\theta, r\\sin\\theta) = \\frac{r^2 \\cos\\theta \\sin\\theta}{r^{2\\alpha}} = r^{2 - 2\\alpha} \\cos\\theta \\sin\\theta = \\mathbf{\\frac{1}{2}\\, r^{2 - 2\\alpha} \\sin(2\\theta)}$$</p>"
            },
            {
              "title": "Étape 2 : Limites Suivant les Axes et Suivant y = x",
              "content": "<p>(2) • <strong>Suivant les axes ($x=0$ ou $y=0$) :</strong> $f_\\alpha(x, 0) = f_\\alpha(0, y) = 0 \\to \\mathbf{0}$ pour tout $\\alpha > 0$.<br>• <strong>Suivant la droite $y = x$ ($x > 0$, i.e. $\\theta = \\frac{\\pi}{4}$) :</strong> $f_\\alpha(x, x) = \\frac{x^2}{(2x^2)^\\alpha} = \\frac{1}{2^\\alpha} x^{2 - 2\\alpha}$ :<br>  – Si $0 < \\alpha < 1$ ($2 - 2\\alpha > 0$) : $\\lim_{x\\to 0^+} f_\\alpha(x, x) = 0$.<br>  – Si $\\alpha = 1$ ($2 - 2\\alpha = 0$) : $f_1(x, x) = \\frac{1}{2} \\to \\frac{1}{2} \\neq 0$.<br>  – Si $\\alpha > 1$ ($2 - 2\\alpha < 0$) : $\\lim_{x\\to 0^+} f_\\alpha(x, x) = +\\infty \\neq 0$.</p>"
            },
            {
              "title": "Étape 3 : Condition Nécessaire et Suffisante sur α",
              "content": "<p>(3) • <strong>Si $\\alpha \\ge 1$ :</strong> D'après (2), les limites suivant les axes ($0$) et suivant $y = x$ ($\\frac{1}{2}$ ou $+\\infty$) diffèrent $\\implies$ <strong>$f_\\alpha$ n'admet pas de limite en $(0,0)$</strong>.<br>• <strong>Si $0 < \\alpha < 1$ :</strong> Alors $2 - 2\\alpha > 0$, et pour tout $\\theta \\in \\mathbb{R}$ :$$|f_\\alpha(r\\cos\\theta, r\\sin\\theta)| = \\frac{1}{2}\\, r^{2 - 2\\alpha} |\\sin(2\\theta)| \\le \\frac{1}{2}\\, r^{2 - 2\\alpha} \\xrightarrow[r\\to 0^+]{} 0$$Cette majoration étant <strong>indépendante de $\\theta$</strong>, $f_\\alpha$ admet une limite en $(0,0)$ égale à $\\mathbf{0}$.<br><strong>Conclusion :</strong> $f_\\alpha$ admet une limite en $(0,0)$ si et seulement si $\\mathbf{0 < \\alpha < 1}$, et cette limite vaut $\\mathbf{0}$. $\\blacksquare$</p>"
            }
          ]
        }
      ],
      "theoryContent": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(37,99,235,0.12), rgba(139,92,246,0.10)); border-left: 4px solid var(--accent-blue); border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">★ QUIZ KONUSU 2 — TD 12 : Domaines, Lignes de Niveau &amp; Limites en $(0,0)$</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">TD 12'nin tüm 9 sorusu için kesin sınav karar ağacı ve altın majorasyonlar.</p>\n</div>\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ ALTIN KARAR AĞACI: $(0,0)$'da Limit Sorusu Geldiğinde 30 Saniyede Ne Yaparsın?</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Önce kafandan Kutupsal Testi yap ($x = r\\cos\\theta, \\, y = r\\sin\\theta$):</strong> $f(r\\cos\\theta, r\\sin\\theta) = r^p \\, g(\\theta)$ biçimine geliyorsa:\n        <ul>\n          <li><strong>$p > 0$ ve $g(\\theta)$ sınırlı ($|g(\\theta)| \\le M$) ise $\\implies$ LİMİT = 0!</strong> Bunu sınavda ya <em>Majorasyon (Ex 6)</em> ya da <em>Kutupsal üniform sınır $|f(r\\cos\\theta, r\\sin\\theta)| \\le M r^p \\to 0$ (Ex 7–8)</em> ile kanıtla!</li>\n          <li><strong>$p \\le 0$ ise $\\implies$ LİMİT YOKTUR!</strong> İki farklı yol seç ($y=0$ vs $y=x$, veya dizi $u_n, v_n$) ve iki farklı limit çıktığını göster (Ex 4-bis, Ex 5a, Ex 7a, Ex 8).</li>\n        </ul>\n      </li>\n      <li><strong>Paydada farklı kuvvetler varsa ($x^6 + y^2$, Ex 5b):</strong> Kutupsal/doğrular ($y=mx$) <strong>YETMEZ!</strong> Paydadaki iki terimin derecelerini eşitleyen eğriyi seç: $x^6 = y^2 \\implies \\mathbf{y = x^3}$!</li>\n      <li><strong>Sınavın 4 Altın Majorasyonu (Ex 6):</strong>\n        $$|xy| \\le \\frac{x^2 + y^2}{2}, \\qquad |x| \\le \\sqrt{x^2+y^2}, \\qquad |\\sin u| \\le 1, \\qquad 0 \\le 1 - \\cos u \\le \\frac{u^2}{2}$$\n      </li>\n    </ol>\n  </div>\n</div>\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⚠️ EN BÜYÜK QUIZ TUZAĞI: Kutupsalda $r \\to 0^+$ İken \"Her $\\theta$ Sabiti İçin Limit $0$\" Demek Yetmez!</div>\n  <div class=\"theory-box-body\">\n    Kutupsal koordinatlarda $\\lim_{(x,y)\\to(0,0)} f(x,y) = \\ell$ olmasının <strong>gerek ve yeter şartı</strong> $\\theta$'dan <strong>bağımsız (üniform)</strong> bir $\\varphi(r) \\to 0$ üst sınırı bulmaktır:\n    $$\\forall \\theta \\in [0, 2\\pi], \\qquad |f(r\\cos\\theta, r\\sin\\theta) - \\ell| \\le \\varphi(r) \\xrightarrow[r\\to 0^+]{} 0$$\n    Sadece sabit $\\theta$ için $r \\to 0$ almak yalnızca doğrular ($y = mx$) boyunca limite bakmaktır — Ex 5b'de olduğu gibi yanlış sonuç verebilir!\n  </div>\n</div>\n<hr style=\"margin: 28px 0; border: none; border-top: 1px dashed var(--border-subtle);\"><div class=\"gt-arena\"><div class=\"gt-arena-header\"><div class=\"gt-arena-title\">🎯 TD 12 Quiz Arenası: $f_\\alpha(x,y) = \\frac{xy}{(x^2+y^2)^\\alpha}$ Canlı Kutupsal Limit Simülatörü</div><span class=\"gt-score-pill ser-score-pill\">🏆 MAT201 XP: <span class=\"ser-xp-val\">0</span> &nbsp;|&nbsp; 🔥 Seri: <span class=\"ser-streak-val\">0</span></span></div><p class=\"gt-arena-desc\"><strong>TD 12 Ex 8'i yaşayarak öğren!</strong> $\\alpha$ parametresini ve $r$ yarıçapını sürgüyle değiştir; $f_\\alpha(r\\cos\\theta, r\\sin\\theta) = \\frac{1}{2} r^{2-2\\alpha} \\sin(2\\theta)$ ifadesinin $\\alpha < 1$, $\\alpha = 1$ ve $\\alpha > 1$ durumlarında $y=x$ boyunca nasıl davrandığını gör:</p><div class=\"gt-slider-wrap\"><div class=\"gt-slider-label\"><span>Parametre α (&gt; 0):</span><span id=\"ser-alpha-val\" style=\"color:#0891b2; font-family:'JetBrains Mono',monospace;\">0.75</span></div><input type=\"range\" id=\"ser-alpha-slider\" class=\"gt-slider\" min=\"0.20\" max=\"1.60\" step=\"0.05\" value=\"0.75\" oninput=\"SerilerGame.updateAlphaSim()\"><div class=\"gt-slider-label\" style=\"margin-top:8px;\"><span>Yarıçap r → 0⁺:</span><span id=\"ser-r-val\" style=\"color:#2563eb; font-family:'JetBrains Mono',monospace;\">0.050</span></div><input type=\"range\" id=\"ser-r-slider\" class=\"gt-slider\" min=\"0.005\" max=\"0.50\" step=\"0.005\" value=\"0.05\" oninput=\"SerilerGame.updateAlphaSim()\"></div><div class=\"gt-cn-metrics\"><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">r üssü (2 − 2α)</div><div class=\"gt-cn-stat-val\" id=\"ser-exp-val\">0.50</div></div><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">Eksenler (x=0, y=0)</div><div class=\"gt-cn-stat-val\" style=\"color:#059669;\">0.0000</div></div><div class=\"gt-cn-stat\"><div class=\"gt-cn-stat-lbl\">y = x Boyunca</div><div class=\"gt-cn-stat-val\" id=\"ser-diag-val\" style=\"color:#7c3aed;\">0.1118</div></div></div><div id=\"ser-alpha-status\" class=\"gt-br-status gt-br-indiff\"></div><div class=\"gt-quiz-card\"><div class=\"gt-quiz-q\">⚠️ TD 12 Ex 5b Tuzağı: $f(x,y) = \\frac{x^3 y}{x^6 + y^2}$ fonksiyonu orijinden geçen TÜM $y = mx$ doğruları boyunca $0$'a gidiyor. O halde $(0,0)$'da limiti $0$ mıdır?</div><div class=\"gt-btn-row\"><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'KLASİK QUIZ TUZAĞI! Doğrular asla yetmez: paydadaki x⁶ ve y² derecelerini eşitleyen y = x³ eğrisi boyunca f(x, x³) = x⁶/(2x⁶) = 1/2 ≠ 0 çıkar → LİMİT YOKTUR!')\">Evet, tüm doğrular 0 veriyor</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Süper! y = x³ eğrisi boyunca f(x, x³) = 1/2 ≠ 0 olduğundan (0,0)\\'da LİMİT YOKTUR! Sınavda paydadaki terimlerin derecelerini eşitleyen eğriyi (y = x^k) her zaman kontrol et!')\">Hayır! y = x³ eğrisi boyunca 1/2 çıktığı için limit YOKTUR</button></div><div class=\"gt-feedback\"></div></div><div class=\"gt-quiz-card\"><div class=\"gt-quiz-q\">⚡ TD 12 Ex 7 Hızlı Test: $g(x,y) = \\frac{x^2 y}{(x^2+y^2)^{3/2}}$ ve $h(x,y) = \\frac{x^2 y^2}{(x^2+y^2)^{3/2}}$ için hangisi doğrudur?</div><div class=\"gt-btn-row\"><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'g(r,θ) = cos²θ sinθ — r tamamen sadeleşip θ\\'ya bağlı kaldığı için g\\'nin limiti YOKTUR!')\">İkisinin de limiti 0'dır</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, true, 'Mükemmel! g\\'de r³/r³ = 1 (θ\\'ya bağlı → limit YOK), h\\'de ise r⁴/r³ = r → |h| ≤ r → 0 (üniform → limit = 0)!')\">g'nin limiti YOKTUR, h'nin limiti 0'dır</button><button type=\"button\" class=\"gt-opt-btn\" onclick=\"SerilerGame.quickQuiz(this, false, 'h(r,θ) = r cos²θ sin²θ ve |h| ≤ r → 0 olduğundan h\\'nin limiti 0\\'dır!')\">İkisinin de limiti yoktur</button></div><div class=\"gt-feedback\"></div></div></div>"
    },
    "seriler_mod12": {
      "id": "seriler_mod12",
      "title": "Modül 12: 🎯 Quiz 2 Tahmini Prova Sınavları (Hoca Tarzı • 40 Dk)",
      "shortTitle": "🎯 Quiz 2 Provaları (Hoca DNA)",
      "badge": "QUIZ 2 PROVA",
      "breadcrumb": "MAT201 > Modül 12 > Quiz 2 Provaları",
      "description": "Quiz 1 (22 Ekim, 40 dk, 2 soru) resmi çözüm anahtarından çıkarılan hoca DNA'sına göre hazırlanmış 3 tam Quiz 2 provası (6 soru): α-parametreli 3-vaka limit tartışması, kuvvet serisi açık toplam/Cauchy çarpımı, norm denkliği, yığılma noktası ve y=x^k tuzağı.",
      "concepts": [
        "rayon_convergence_entieres",
        "produit_cauchy_entieres",
        "normes_equivalentes_rn",
        "point_accumulation_rn",
        "lignes_niveau_domaine",
        "limites_plusieurs_variables"
      ],
      "theoryPages": [
        {
          "title": "1. Quiz 1 DNA Analizi: Hoca Nasıl Soruyor & Nasıl Puan Veriyor?",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(239,68,68,0.12), rgba(245,158,11,0.10)); border-left: 4px solid #ef4444; border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">🎯 MAT201 Quiz 1 Resmi Çözümünden Çıkarılan Hoca DNA'sı</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">Quiz 1 (40 dk • 2 Soru) formatının TD 11 &amp; TD 12'ye birebir uyarlaması.</p>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">Quiz 1 Başındaki 4 Katı Puanlama Kuralı (Birebir Sınav Kağıdından!)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Süre &amp; Format:</strong> <strong>40 dakika, tam 2 büyük soru!</strong> (Yarın muhtemelen 1 soru TD 11'den, 1 soru TD 12'den gelecek — her soru 50 puan gibi ağır!)</li>\n      <li><strong>« Toute réponse correcte non justifiée n'obtiendra aucun crédit. »</strong> — Sadece sonuç yazmak <strong>0 puan!</strong></li>\n      <li><strong>« Les résultats du cours peuvent être utilisés à condition d'être clairement cités. »</strong> — Kullandığın teoremin adını <strong>mutlaka yaz</strong> (<em>d'après le théorème des gendarmes / par la règle de d'Alembert / d'après la caractérisation séquentielle / par unicité du DSE</em>).</li>\n      <li><strong>Hoca'nın İmzası — 3 Vaka + Conclusion:</strong> Quiz 1 Soru 1'de $\\alpha \\in \\mathbb{R}$ parametresine göre <strong><code>Distinguons trois cas : Cas 1, Cas 2, Cas 3</code> + <code>Conclusion.</code></strong> kurgusu var! TD 12 Ex 8 ($f_\\alpha(x,y) = \\frac{xy}{(x^2+y^2)^\\alpha}$) bu şablonun <strong>birebir aynısı!</strong></li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ Yarınki Quiz 2 İçin En Yüksek Olasılıklı 2 Soru Komboları</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Soru 1 (TD 11 — 20 dk):</strong> Ya bir <strong>Kuvvet Serisi Tam İncelemesi</strong> ($R$, uç noktalar, $C^\\infty$, $S'$, $\\int S$, açık toplam veya Cauchy çarpımı + kesin $R=1$), ya da <strong>Norm + Denkliği / Birim Yuvarlar + Yığılma Noktası</strong> ispatı!</li>\n      <li><strong>Soru 2 (TD 12 — 20 dk):</strong> Ya <strong>$\\alpha$-Parametreli Kutupsal Limit Tartışması</strong> ($\\frac{x^p y^q}{(x^2+y^2)^\\alpha}$ — 3 vaka: eşik altı, eşik, eşik üstü!), ya da <strong>2–3 şıklı Limit Paketi</strong> (1 tane $y = x^k$ eğrisiyle çürütme + 1 tane majorasyonla $0$ + 1 tane tanım kümesi/seviye eğrisi veya $\\varepsilon$-$\\delta$)!</li>\n    </ul>\n  </div>\n</div>\n"
        },
        {
          "title": "2. Hoca'nın Tam Puan Verdiği Fransızca Rédaction Şablonu",
          "html": "\n<div class=\"theory-box tip\">\n  <div class=\"theory-box-title\">📝 Kağıda Direkt Yazılacak Hoca Tarzı Fransızca İskelet</div>\n  <div class=\"theory-box-body\">\n    <p><strong>1) $\\alpha$-Parametreli Limit Sorusunda (Quiz 1 Q1 &amp; TD 12 Ex 8 stili):</strong></p>\n    <ul>\n      <li><em>« Passons en coordonnées polaires : posons $x = r\\cos\\theta$, $y = r\\sin\\theta$ avec $r > 0$. On obtient $f_\\alpha(r\\cos\\theta, r\\sin\\theta) = r^{p - 2\\alpha}\\, g(\\theta)$. »</em></li>\n      <li><em>« Distinguons trois cas selon la valeur de $\\alpha$ : »</em></li>\n      <li><em>« <strong>Cas 1 ($p - 2\\alpha > 0$) :</strong> Comme $|g(\\theta)| \\le M$ pour tout $\\theta \\in \\mathbb{R}$, on a $|f_\\alpha(r\\cos\\theta, r\\sin\\theta)| \\le M r^{p-2\\alpha} \\xrightarrow{r \\to 0^+} 0$ indépendamment de $\\theta$. Donc $\\lim_{(0,0)} f_\\alpha = 0$. »</em></li>\n      <li><em>« <strong>Cas 2 ($p - 2\\alpha = 0$) :</strong> Sur les axes $f_\\alpha = 0 \\to 0$, tandis que sur $y = x$ ($x > 0$), $f_\\alpha(x,x) = c \\neq 0$. Donc $f_\\alpha$ n'admet pas de limite en $(0,0)$. »</em></li>\n      <li><em>« <strong>Cas 3 ($p - 2\\alpha < 0$) :</strong> Sur les axes $f_\\alpha = 0 \\to 0$, tandis que sur $y = x$ ($x > 0$), $f_\\alpha(x,x) \\to +\\infty$. Donc pas de limite. »</em></li>\n      <li><em>« <strong>Conclusion.</strong> $f_\\alpha$ admet une limite en $(0,0)$ si et seulement si $\\alpha < p/2$, et cette limite vaut $0$. »</em></li>\n    </ul>\n    <p style=\"margin-top:10px;\"><strong>2) Uç Noktalarda / Cauchy Çarpımında Yarıçap (TD 11 stili):</strong></p>\n    <ul>\n      <li><em>« D'une part, par le théorème du produit de Cauchy, $R \\ge \\min(R_A, R_B) = 1$. D'autre part, $|c_n| \\to e^{-1} \\neq 0$, donc le terme général en $x=1$ ne tend pas vers $0$ : la série diverge grossièrement, d'où $R \\le 1$. <strong>Conclusion :</strong> $R = 1$. »</em></li>\n    </ul>\n  </div>\n</div>\n"
        }
      ],
      "exercises": [
        {
          "id": "s12q_ex1",
          "name": "Quiz 2 Prova A • Soru 1 : Série Entière S(x) = ∑ n/(n+2) xⁿ",
          "subtitle": "TD 11 Ex 1 İkizi — R=1, uç noktalar, C^∞, S', ∫S ve açık toplam",
          "tag": "PROVA A • 20 DK",
          "concepts": [
            "rayon_convergence_entieres"
          ],
          "enonce": "<p><strong>Quiz 2 Prova A • Question 1 (TD 11 Tarzı — 20 dk) :</strong><br>On considère la série entière $S(x) = \\sum_{n=1}^{+\\infty} \\dfrac{n}{n+2} x^n$.<br>(1) Déterminer son rayon de convergence $R$ et étudier la convergence aux extrémités.<br>(2) Justifier que $S \\in C^\\infty(]-R, R[)$, puis exprimer $S'(x)$ et $\\int_0^x S(t)\\,dt$ en séries entières.<br>(3) Donner une expression explicite de $S(x)$ pour $x \\in ]-1, 1[\\setminus\\{0\\}$, et vérifier la limite en $0$.</p>",
          "hint": "n/(n+2) = 1 - 2/(n+2) yaz! İkinci toplamı 1/x² ile çekip -ln(1-x) - x - x²/2 elde et!",
          "solTitle": "Hoca Tarzı Resmi Çözüm Anahtarı",
          "steps": [
            {
              "title": "Étape 1 : Rayon R = 1 & Divergence aux Extrémités",
              "content": "<p>Posons $a_n = \\frac{n}{n+2} > 0$. Par la règle de d'Alembert : $\\frac{a_{n+1}}{a_n} = \\frac{(n+1)(n+2)}{n(n+3)} \\to 1 \\implies \\mathbf{R = 1}$.<br>En $x = \\pm 1$, $|a_n (\\pm 1)^n| = \\frac{n}{n+2} \\to 1 \\neq 0$ : le terme général ne tend pas vers $0$, donc la série <strong>diverge grossièrement</strong> aux deux extrémités. Domaine : $\\mathbf{]-1, 1[}$.</p>"
            },
            {
              "title": "Étape 2 : Régularité C^∞, S'(x) et Primitive",
              "content": "<p>Toute série entière est de classe $C^\\infty$ sur son intervalle ouvert de convergence $]-1, 1[$, et se dérive / s'intègre terme à terme :$$S'(x) = \\sum_{n=1}^{+\\infty} \\frac{n^2}{n+2} x^{n-1}, \\qquad \\int_0^x S(t)\\,dt = \\sum_{n=1}^{+\\infty} \\frac{n}{(n+1)(n+2)} x^{n+1}$$</p>"
            },
            {
              "title": "Étape 3 : Expression Explicite & Vérification en 0",
              "content": "<p>Pour $x \\in ]-1, 1[\\setminus\\{0\\}$, écrivons $\\frac{n}{n+2} = 1 - \\frac{2}{n+2}$ :$$S(x) = \\sum_{n=1}^\\infty x^n - \\frac{2}{x^2}\\sum_{n=1}^\\infty \\frac{x^{n+2}}{n+2} = \\frac{x}{1-x} - \\frac{2}{x^2}\\left(-\\ln(1-x) - x - \\frac{x^2}{2}\\right)$$$$\\mathbf{S(x) = \\frac{1}{1-x} + \\frac{2}{x} + \\frac{2\\ln(1-x)}{x^2}}$$<strong>Vérification en $0$ :</strong> Par DL en $0$, $\\frac{1}{1-x} = 1 + x + o(x)$ et $\\frac{2\\ln(1-x)}{x^2} = -\\frac{2}{x} - 1 - \\frac{2}{3}x + o(x)$, donc $S(x) = \\frac{1}{3}x + o(x) \\to \\mathbf{0 = S(0)}$ (et le 1er terme $\\frac{1}{3}x$ coïncide!). $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12q_ex2",
          "name": "Quiz 2 Prova A • Soru 2 : Paramètre α — f_α(x, y) = x²y / (x² + y²)^α",
          "subtitle": "Quiz 1 Q1 + TD 12 Ex 8 Sentezi — 3 Vaka (α < 3/2, α = 3/2, α > 3/2)",
          "tag": "PROVA A • 20 DK",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>Quiz 2 Prova A • Question 2 (Quiz 1 Q1 + TD 12 Ex 8 Tarzı — 20 dk) :</strong><br>Soit $\\alpha > 0$. On considère $f_\\alpha(x, y) = \\dfrac{x^2 y}{(x^2 + y^2)^\\alpha}$ pour $(x, y) \\neq (0, 0)$.<br>Étudier, suivant les valeurs de $\\alpha$, l'existence et la valeur de $\\lim_{(x,y)\\to(0,0)} f_\\alpha(x, y)$. Justifier rigoureusement.</p>",
          "hint": "Kutupsalda f_α = r^{3 - 2α} cos²θ sinθ! Eşik değer 3 - 2α = 0 ⇔ α = 3/2. Mutlaka Cas 1, Cas 2, Cas 3 + Conclusion yaz!",
          "solTitle": "Hoca Tarzı Resmi Çözüm Anahtarı",
          "steps": [
            {
              "title": "Étape 1 : Passage en Coordonnées Polaires",
              "content": "<p>Posons $x = r\\cos\\theta$, $y = r\\sin\\theta$ ($r > 0$). Alors :$$f_\\alpha(r\\cos\\theta, r\\sin\\theta) = \\frac{r^3 \\cos^2\\theta \\sin\\theta}{r^{2\\alpha}} = r^{3 - 2\\alpha} \\cos^2\\theta \\sin\\theta$$Remarquons que sur les axes ($x = 0$ ou $y = 0$), $f_\\alpha = 0 \\to 0$ pour tout $\\alpha > 0$. Distinguons trois cas.</p>"
            },
            {
              "title": "Étape 2 : Cas 1 (0 < α < 3/2) — Majoration Uniforme",
              "content": "<p><strong>Cas 1 : $0 < \\alpha < \\frac{3}{2}$.</strong> Alors $3 - 2\\alpha > 0$. Comme $|\\cos^2\\theta \\sin\\theta| \\le 1$ pour tout $\\theta \\in \\mathbb{R}$, on a :$$|f_\\alpha(r\\cos\\theta, r\\sin\\theta)| \\le r^{3 - 2\\alpha} \\xrightarrow[r\\to 0^+]{} 0$$La majoration étant indépendante de $\\theta$, par le théorème des gendarmes, $\\mathbf{\\lim_{(x,y)\\to(0,0)} f_\\alpha(x,y) = 0}$.</p>"
            },
            {
              "title": "Étape 3 : Cas 2 (α = 3/2) & Cas 3 (α > 3/2) + Conclusion",
              "content": "<p><strong>Cas 2 : $\\alpha = \\frac{3}{2}$.</strong> $f_{3/2}(r\\cos\\theta, r\\sin\\theta) = \\cos^2\\theta\\sin\\theta$. Sur l'axe $Ox$ ($\\theta=0$), vaut $0$ ; sur $y = x$ ($x > 0$, $\\theta=\\frac{\\pi}{4}$), vaut $\\frac{\\sqrt{2}}{4} \\neq 0$. Donc <strong>pas de limite</strong>.<br><strong>Cas 3 : $\\alpha > \\frac{3}{2}$.</strong> Alors $3 - 2\\alpha < 0$. Sur l'axe $Ox$, $f_\\alpha(x,0) = 0 \\to 0$, tandis que sur $y = x$ ($x > 0$), $f_\\alpha(x, x) = \\frac{x^3}{(2x^2)^\\alpha} = \\frac{1}{2^\\alpha} x^{3 - 2\\alpha} \\xrightarrow[x\\to 0^+]{} +\\infty \\neq 0$. Donc <strong>pas de limite</strong>.<br><strong>Conclusion.</strong> $f_\\alpha$ admet une limite en $(0,0)$ si et seulement si $\\mathbf{0 < \\alpha < \\frac{3}{2}}$, et cette limite vaut $\\mathbf{0}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12q_ex3",
          "name": "Quiz 2 Prova B • Soru 1 : Norme N(x) = ‖x‖₁ + 2‖x‖∞ & Points d'Accumulation",
          "subtitle": "TD 11 Ex 4 & Ex 6 Sentezi — Norm denkliği + A = {((-1)ⁿ/n, 1/n²)} yığılma noktaları",
          "tag": "PROVA B • 20 DK",
          "concepts": [
            "normes_equivalentes_rn",
            "point_accumulation_rn"
          ],
          "enonce": "<p><strong>Quiz 2 Prova B • Question 1 (TD 11 Topoloji Tarzı — 20 dk) :</strong><br>(1) Pour $x \\in \\mathbb{R}^n$, on pose $N(x) = \\|x\\|_1 + 2\\|x\\|_\\infty$. Montrer que $N$ est une norme sur $\\mathbb{R}^n$ et qu'elle est équivalente à $\\|\\cdot\\|_\\infty$ (expliciter les constantes $\\alpha, \\beta > 0$).<br>(2) Soit $A = \\left\\{ u_n = \\left(\\dfrac{(-1)^n}{n}, \\, \\dfrac{1}{n^2}\\right) : n \\ge 1 \\right\\} \\subset \\mathbb{R}^2$. Montrer par la définition que $(0,0)$ est un point d'accumulation de $A$, que $(-1, 1)$ ne l'est pas, et déterminer tous les points d'accumulation de $A$.</p>",
          "hint": "‖x‖∞ ≤ ‖x‖₁ ≤ n‖x‖∞ eşitsizliğine her iki tarafa 2‖x‖∞ ekle: 3‖x‖∞ ≤ N(x) ≤ (n+2)‖x‖∞! A için ‖u_n‖∞ = 1/n kullan!",
          "solTitle": "Hoca Tarzı Resmi Çözüm Anahtarı",
          "steps": [
            {
              "title": "Étape 1 : Preuve de Norme & Équivalence (α = 3, β = n + 2)",
              "content": "<p>(1) Comme $\\|\\cdot\\|_1$ et $\\|\\cdot\\|_\\infty$ sont des normes sur $\\mathbb{R}^n$ :<br>• <strong>Séparation :</strong> $N(x) = 0 \\implies \\|x\\|_1 + 2\\|x\\|_\\infty = 0 \\implies \\|x\\|_\\infty = 0 \\implies x = 0$ (réciproque évidente).<br>• <strong>Homogénéité :</strong> $N(\\lambda x) = |\\lambda|\\|x\\|_1 + 2|\\lambda|\\|x\\|_\\infty = |\\lambda| N(x)$.<br>• <strong>Inégalité triangulaire :</strong> $N(x+y) \\le (\\|x\\|_1+\\|y\\|_1) + 2(\\|x\\|_\\infty+\\|y\\|_\\infty) = N(x) + N(y)$.<br>De plus, d'après $\\|x\\|_\\infty \\le \\|x\\|_1 \\le n\\|x\\|_\\infty$, en ajoutant $2\\|x\\|_\\infty$ :$$\\mathbf{3\\|x\\|_\\infty \\le N(x) \\le (n+2)\\|x\\|_\\infty}$$Avec $\\alpha = 3 > 0$ et $\\beta = n+2 > 0$, $N$ est équivalente à $\\|\\cdot\\|_\\infty$.</p>"
            },
            {
              "title": "Étape 2 : Points d'Accumulation de A",
              "content": "<p>(2) Avec la norme $\\|\\cdot\\|_\\infty$, $\\|u_n - (0,0)\\|_\\infty = \\max\\left(\\frac{1}{n}, \\frac{1}{n^2}\\right) = \\frac{1}{n}$.<br>• Pour tout $\\varepsilon > 0$, il existe $n > \\frac{1}{\\varepsilon}$ tel que $u_n \\in A \\setminus \\{(0,0)\\}$ et $\\|u_n\\|_\\infty < \\varepsilon \\implies \\mathbf{(0,0)}$ <strong>est point d'accumulation</strong> (et $(0,0) \\notin A$).<br>• Pour $u_1 = (-1, 1)$ et tout $n \\ge 2$, $\\frac{1}{n^2} \\le \\frac{1}{4}$, donc $\\|u_n - u_1\\|_\\infty \\ge \\left|1 - \\frac{1}{n^2}\\right| \\ge \\frac{3}{4}$. Ainsi $B_\\infty(u_1, 3/4) \\cap (A \\setminus \\{u_1\\}) = \\emptyset \\implies (-1, 1)$ <strong>est isolé</strong> (pas point d'accumulation).<br>• Comme $u_n \\to (0,0)$, tout $p \\neq (0,0)$ admet un voisinage contenant au plus un nombre fini d'éléments de $A$ $\\implies$ l'unique point d'accumulation est $\\mathbf{A' = \\{(0,0)\\}}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12q_ex4",
          "name": "Quiz 2 Prova B • Soru 2 : Limites — Courbe y=x², Majoration & ε-δ",
          "subtitle": "TD 12 Ex 4, 5, 6 Karma Paketi — 3 farklı yöntemin tek soruda sınanması",
          "tag": "PROVA B • 20 DK",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>Quiz 2 Prova B • Question 2 (TD 12 3-Yöntem Paketi — 20 dk) :</strong><br>(a) Étudier la limite en $(0,0)$ de $g(x, y) = \\dfrac{x^2 y}{x^4 + y^2}$ (droites $y = mx$, puis courbe $y = x^2$).<br>(b) Calculer par majoration $\\lim_{(x,y)\\to(0,0)} \\dfrac{1 - \\cos(x^2 + y^2)}{\\sqrt{x^2 + y^2}}$.<br>(c) Par la définition ($\\varepsilon$–$\\delta$), montrer que $\\lim_{(x,y)\\to(2,-1)} xy = -2$.</p>",
          "hint": "(a) y = x² → 1/2 ≠ 0! (b) 1 - cos u ≤ u²/2 ⇒ ≤ (1/2)(x²+y²)^{3/2} → 0! (c) h=x-2, k=y+1 ⇒ xy+2 = -h + 2k + hk ⇒ δ = min(1, ε/4)!",
          "solTitle": "Hoca Tarzı Resmi Çözüm Anahtarı",
          "steps": [
            {
              "title": "Étape 1 : (a) Droites vs Courbe y = x²",
              "content": "<p>Sur $x = 0$ ($y \\neq 0$) : $g(0, y) = 0 \\to 0$. Sur toute droite $y = mx$ ($m \\neq 0, x \\neq 0$) : $g(x, mx) = \\frac{mx^3}{x^4 + m^2 x^2} = \\frac{mx}{x^2 + m^2} \\to 0$.<br>En revanche, sur la parabole $y = x^2$ ($x \\neq 0$) :$$g(x, x^2) = \\frac{x^4}{x^4 + x^4} = \\frac{1}{2} \\xrightarrow[x\\to 0]{} \\frac{1}{2} \\neq 0$$<strong>Conclusion :</strong> $g$ n'admet <strong>pas de limite</strong> en $(0,0)$.</p>"
            },
            {
              "title": "Étape 2 : (b) Majoration par 0 ≤ 1 - cos u ≤ u²/2",
              "content": "<p>Pour tout $(x, y) \\neq (0,0)$, en posant $u = x^2 + y^2$ et en utilisant $0 \\le 1 - \\cos u \\le \\frac{u^2}{2}$ :$$0 \\le \\frac{1 - \\cos(x^2 + y^2)}{\\sqrt{x^2 + y^2}} \\le \\frac{(x^2 + y^2)^2}{2\\sqrt{x^2 + y^2}} = \\frac{1}{2}(x^2 + y^2)^{3/2} \\xrightarrow[(x,y)\\to(0,0)]{} 0$$Par le théorème des gendarmes, la limite vaut $\\mathbf{0}$.</p>"
            },
            {
              "title": "Étape 3 : (c) Preuve ε - δ en (2, -1)",
              "content": "<p>Soit $\\varepsilon > 0$. Posons $h = x - 2$ et $k = y + 1$ :$$xy - (-2) = (2 + h)(-1 + k) + 2 = -h + 2k + hk$$Choisissons $\\mathbf{\\delta = \\min\\left(1, \\frac{\\varepsilon}{4}\\right) > 0}$. Si $\\|(x,y) - (2,-1)\\|_\\infty < \\delta$, alors $|h| < \\delta \\le 1$ et $|k| < \\delta$, donc $|hk| < \\delta^2 \\le \\delta$, et :$$|xy + 2| \\le |h| + 2|k| + |h|\\,|k| < \\delta + 2\\delta + \\delta = 4\\delta \\le \\varepsilon$$D'où $\\mathbf{\\lim_{(x,y)\\to(2,-1)} xy = -2}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12q_ex5",
          "name": "Quiz 2 Prova C • Soru 1 : Produit de Cauchy e^{-x} · 1/(1-x) & Rayon Exact",
          "subtitle": "TD 11 Ex 2 İkizi — c_n - c_{n-1} = (-1)ⁿ/n!, EDO ve kesin R = 1 ispatı",
          "tag": "PROVA C • 20 DK",
          "concepts": [
            "produit_cauchy_entieres",
            "rayon_convergence_entieres"
          ],
          "enonce": "<p><strong>Quiz 2 Prova C • Question 1 (TD 11 Ex 2 İkizi — 20 dk) :</strong><br>Soient $A(x) = \\sum_{n=0}^\\infty \\dfrac{(-1)^n}{n!} x^n$ et $B(x) = \\sum_{n=0}^\\infty x^n$.<br>(1) Rayons de convergence $R_A, R_B$.<br>(2) Calculer $c_n$ dans le produit de Cauchy $A(x)B(x) = \\sum c_n x^n$, et montrer que $\\forall n \\ge 1, \\; c_n - c_{n-1} = \\frac{(-1)^n}{n!}$.<br>(3) Exprimer $f(x) = \\sum c_n x^n$ et vérifier $(1-x)f'(x) - f(x) = -e^{-x}$.<br>(4) Déterminer le rayon de convergence exact de $\\sum c_n x^n$.</p>",
          "hint": "c_n = ∑_{k=0}^n (-1)^k / k! doğrudan e⁻¹ serisinin kısmi toplamıdır! Dolayısıyla c_n → e⁻¹ ≠ 0 ⇒ x=1'de ıraksar ⇒ R = 1!",
          "solTitle": "Hoca Tarzı Resmi Çözüm Anahtarı",
          "steps": [
            {
              "title": "Étape 1 : Rayons & Coefficients c_n",
              "content": "<p>(1) $A(x) = e^{-x}$ ($R_A = +\\infty$) et $B(x) = \\frac{1}{1-x}$ ($R_B = 1$).<br>(2) Par produit de Cauchy pour $|x| < 1$ : $\\mathbf{c_n = \\sum_{k=0}^n \\frac{(-1)^k}{k!} \\cdot 1 = \\sum_{k=0}^n \\frac{(-1)^k}{k!}}$.<br>Pour tout $n \\ge 1$, $c_n - c_{n-1} = \\mathbf{\\frac{(-1)^n}{n!}}$.</p>"
            },
            {
              "title": "Étape 2 : Somme, EDO & Rayon Exact (R = 1)",
              "content": "<p>(3) Sur $]-1, 1[$, $f(x) = \\frac{e^{-x}}{1-x}$, soit $(1-x)f(x) = e^{-x}$. En dérivant : $\\mathbf{(1-x)f'(x) - f(x) = -e^{-x}}$.<br>(4) D'une part, $R \\ge \\min(R_A, R_B) = 1$. D'autre part, $c_n = \\sum_{k=0}^n \\frac{(-1)^k}{k!} \\xrightarrow[n\\to\\infty]{} e^{-1} > 0$, donc le terme général en $x = 1$ ne tend pas vers $0$ : la série diverge en $x=1$, d'où $R \\le 1$. <strong>Conclusion :</strong> $\\mathbf{R = 1}$. $\\blacksquare$</p>"
            }
          ]
        },
        {
          "id": "s12q_ex6",
          "name": "Quiz 2 Prova C • Soru 2 : Domaine, Lignes de Niveau & Paramètre α (|x|^α y)",
          "subtitle": "TD 12 Ex 1, 3, 8 Sentezi — Halka tanım kümesi, 0 < c ≤ 1 tuzağı ve α > 1 ⇔ limit 0",
          "tag": "PROVA C • 20 DK",
          "concepts": [
            "lignes_niveau_domaine",
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>Quiz 2 Prova C • Question 2 (TD 12 Sentez — 20 dk) :</strong><br>(1) Déterminer le domaine maximal de $f(x, y) = \\dfrac{\\ln(x^2 + y^2 - 1)}{\\sqrt{4 - x^2 - y^2}}$.<br>(2) Pour $g(x, y) = e^{-(x^2 + y^2)}$, déterminer les lignes de niveau $L_c$ et les valeurs de $c$ pour lesquelles $L_c \\neq \\emptyset$.<br>(3) Pour $\\alpha > 0$, étudier suivant $\\alpha$ la limite en $(0,0)$ de $h_\\alpha(x, y) = \\dfrac{|x|^\\alpha y}{x^2 + y^2}$.</p>",
          "hint": "(2)'de e^{-(x²+y²)} sadece ]0, 1] aralığında değer alır! (3)'te kutupsalda r^{α-1} |cos θ|^α sin θ ⇒ kritik eşik α = 1!",
          "solTitle": "Hoca Tarzı Resmi Çözüm Anahtarı",
          "steps": [
            {
              "title": "Étape 1 : Domaine de f & Lignes de Niveau de g",
              "content": "<p>(1) Conditions : $x^2 + y^2 - 1 > 0$ et $4 - x^2 - y^2 > 0 \\iff \\mathbf{1 < x^2 + y^2 < 4}$ (couronne circulaire ouverte entre les rayons $1$ et $2$).<br>(2) $D_g = \\mathbb{R}^2$. $e^{-(x^2+y^2)} = c \\iff x^2 + y^2 = -\\ln c$. Comme $x^2 + y^2 \\ge 0$, il faut $c > 0$ et $-\\ln c \\ge 0 \\iff \\mathbf{0 < c \\le 1}$ :<br>• Si $c = 1$ : $L_1 = \\{(0,0)\\}$ (un seul point).<br>• Si $0 < c < 1$ : cercle centré en $(0,0)$ de rayon $\\sqrt{-\\ln c}$.<br>• Si $c \\le 0$ ou $c > 1$ : $L_c = \\emptyset$.</p>"
            },
            {
              "title": "Étape 2 : Discussion en α pour h_α(x, y) = |x|^α y / (x² + y²)",
              "content": "<p>(3) En coordonnées polaires ($r > 0$) : $h_\\alpha(r\\cos\\theta, r\\sin\\theta) = r^{\\alpha - 1} |\\cos\\theta|^\\alpha \\sin\\theta$. Sur les axes, $h_\\alpha = 0 \\to 0$.<br>• <strong>Cas 1 ($\\alpha > 1$) :</strong> $\\alpha - 1 > 0$ et $|h_\\alpha| \\le r^{\\alpha - 1} \\xrightarrow{r\\to 0^+} 0$ uniformément en $\\theta \\implies \\mathbf{\\lim_{(0,0)} h_\\alpha = 0}$.<br>• <strong>Cas 2 ($\\alpha = 1$) :</strong> $|\\cos\\theta|\\sin\\theta$ vaut $0$ sur $Ox$ et $\\frac{1}{2}$ sur $y = x$ ($x > 0$) $\\implies$ <strong>pas de limite</strong>.<br>• <strong>Cas 3 ($0 < \\alpha < 1$) :</strong> sur $y = x$ ($x > 0$), $h_\\alpha(x, x) = \\frac{1}{2} x^{\\alpha - 1} \\to +\\infty \\neq 0 \\implies$ <strong>pas de limite</strong>.<br><strong>Conclusion.</strong> $h_\\alpha$ admet une limite en $(0,0)$ si et seulement si $\\mathbf{\\alpha > 1}$, et cette limite vaut $\\mathbf{0}$. $\\blacksquare$</p>"
            }
          ]
        }
      ],
      "theoryContent": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(239,68,68,0.12), rgba(245,158,11,0.10)); border-left: 4px solid #ef4444; border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">🎯 MAT201 Quiz 1 Resmi Çözümünden Çıkarılan Hoca DNA'sı</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">Quiz 1 (40 dk • 2 Soru) formatının TD 11 &amp; TD 12'ye birebir uyarlaması.</p>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">Quiz 1 Başındaki 4 Katı Puanlama Kuralı (Birebir Sınav Kağıdından!)</div>\n  <div class=\"theory-box-body\">\n    <ol>\n      <li><strong>Süre &amp; Format:</strong> <strong>40 dakika, tam 2 büyük soru!</strong> (Yarın muhtemelen 1 soru TD 11'den, 1 soru TD 12'den gelecek — her soru 50 puan gibi ağır!)</li>\n      <li><strong>« Toute réponse correcte non justifiée n'obtiendra aucun crédit. »</strong> — Sadece sonuç yazmak <strong>0 puan!</strong></li>\n      <li><strong>« Les résultats du cours peuvent être utilisés à condition d'être clairement cités. »</strong> — Kullandığın teoremin adını <strong>mutlaka yaz</strong> (<em>d'après le théorème des gendarmes / par la règle de d'Alembert / d'après la caractérisation séquentielle / par unicité du DSE</em>).</li>\n      <li><strong>Hoca'nın İmzası — 3 Vaka + Conclusion:</strong> Quiz 1 Soru 1'de $\\alpha \\in \\mathbb{R}$ parametresine göre <strong><code>Distinguons trois cas : Cas 1, Cas 2, Cas 3</code> + <code>Conclusion.</code></strong> kurgusu var! TD 12 Ex 8 ($f_\\alpha(x,y) = \\frac{xy}{(x^2+y^2)^\\alpha}$) bu şablonun <strong>birebir aynısı!</strong></li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ Yarınki Quiz 2 İçin En Yüksek Olasılıklı 2 Soru Komboları</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Soru 1 (TD 11 — 20 dk):</strong> Ya bir <strong>Kuvvet Serisi Tam İncelemesi</strong> ($R$, uç noktalar, $C^\\infty$, $S'$, $\\int S$, açık toplam veya Cauchy çarpımı + kesin $R=1$), ya da <strong>Norm + Denkliği / Birim Yuvarlar + Yığılma Noktası</strong> ispatı!</li>\n      <li><strong>Soru 2 (TD 12 — 20 dk):</strong> Ya <strong>$\\alpha$-Parametreli Kutupsal Limit Tartışması</strong> ($\\frac{x^p y^q}{(x^2+y^2)^\\alpha}$ — 3 vaka: eşik altı, eşik, eşik üstü!), ya da <strong>2–3 şıklı Limit Paketi</strong> (1 tane $y = x^k$ eğrisiyle çürütme + 1 tane majorasyonla $0$ + 1 tane tanım kümesi/seviye eğrisi veya $\\varepsilon$-$\\delta$)!</li>\n    </ul>\n  </div>\n</div>\n<hr style=\"margin: 28px 0; border: none; border-top: 1px dashed var(--border-subtle);\">\n<div class=\"theory-box tip\">\n  <div class=\"theory-box-title\">📝 Kağıda Direkt Yazılacak Hoca Tarzı Fransızca İskelet</div>\n  <div class=\"theory-box-body\">\n    <p><strong>1) $\\alpha$-Parametreli Limit Sorusunda (Quiz 1 Q1 &amp; TD 12 Ex 8 stili):</strong></p>\n    <ul>\n      <li><em>« Passons en coordonnées polaires : posons $x = r\\cos\\theta$, $y = r\\sin\\theta$ avec $r > 0$. On obtient $f_\\alpha(r\\cos\\theta, r\\sin\\theta) = r^{p - 2\\alpha}\\, g(\\theta)$. »</em></li>\n      <li><em>« Distinguons trois cas selon la valeur de $\\alpha$ : »</em></li>\n      <li><em>« <strong>Cas 1 ($p - 2\\alpha > 0$) :</strong> Comme $|g(\\theta)| \\le M$ pour tout $\\theta \\in \\mathbb{R}$, on a $|f_\\alpha(r\\cos\\theta, r\\sin\\theta)| \\le M r^{p-2\\alpha} \\xrightarrow{r \\to 0^+} 0$ indépendamment de $\\theta$. Donc $\\lim_{(0,0)} f_\\alpha = 0$. »</em></li>\n      <li><em>« <strong>Cas 2 ($p - 2\\alpha = 0$) :</strong> Sur les axes $f_\\alpha = 0 \\to 0$, tandis que sur $y = x$ ($x > 0$), $f_\\alpha(x,x) = c \\neq 0$. Donc $f_\\alpha$ n'admet pas de limite en $(0,0)$. »</em></li>\n      <li><em>« <strong>Cas 3 ($p - 2\\alpha < 0$) :</strong> Sur les axes $f_\\alpha = 0 \\to 0$, tandis que sur $y = x$ ($x > 0$), $f_\\alpha(x,x) \\to +\\infty$. Donc pas de limite. »</em></li>\n      <li><em>« <strong>Conclusion.</strong> $f_\\alpha$ admet une limite en $(0,0)$ si et seulement si $\\alpha < p/2$, et cette limite vaut $0$. »</em></li>\n    </ul>\n    <p style=\"margin-top:10px;\"><strong>2) Uç Noktalarda / Cauchy Çarpımında Yarıçap (TD 11 stili):</strong></p>\n    <ul>\n      <li><em>« D'une part, par le théorème du produit de Cauchy, $R \\ge \\min(R_A, R_B) = 1$. D'autre part, $|c_n| \\to e^{-1} \\neq 0$, donc le terme général en $x=1$ ne tend pas vers $0$ : la série diverge grossièrement, d'où $R \\le 1$. <strong>Conclusion :</strong> $R = 1$. »</em></li>\n    </ul>\n  </div>\n</div>\n"
    },
    "seriler_mod13": {
      "id": "seriler_mod13",
      "title": "Modül 13: TD 13 - Dérivées Partielles, Directionnelles & Différentiabilité ★ FİNAL",
      "shortTitle": "TD-13: Kısmi/Yönlü Türev & Diff ★ FİNAL",
      "badge": "TD 13 • FİNAL",
      "breadcrumb": "MAT201 > Modül 13 > TD 13 ★ FİNAL",
      "description": "9 Aralık tarihli TD 13 tüm 8 alıştırma: Kısmi ve yönlü türevler (Ex 1), vektör değerli diferansiyel (Ex 2), tanımdan diferansiyellenebilirlik (Ex 3), 3 büyük karşı-örnek (Ex 4, 5, 6), sin(xy)/x ile C¹ ispatı (Ex 7) ve sıcaklık diferansiyel yaklaşımı (Ex 8).",
      "concepts": [
        "derivees_partielles_directionnelles",
        "differentiabilite_classe_c1",
        "approximation_affine_plan_tangent"
      ],
      "theoryPages": [
        {
          "title": "1. Diferansiyellenebilirlik & C¹ Altın Karar Ağacı (TD 13)",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(16,185,129,0.14), rgba(37,99,235,0.12)); border-left: 4px solid var(--accent-green); border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">★ FİNAL KONUSU 1 — TD 13 : Dérivées Partielles, Directionnelles &amp; Différentiabilité</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">9 Aralık tarihli TD 13'ün tüm 8 sorusu + Meral Hoca'nın en sevdiği diferansiyellenebilirlik karşı-örnek karar ağacı.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ ALTIN KARAR AĞACI: $(0,0)$'da Diferansiyellenebilirlik &amp; $\\mathcal{C}^1$ Sorusu Geldiğinde</div>\n  <div class=\"theory-box-body\">\n    <p><strong>Temel Zincir (tersleri GENELLİKLE YANLIŞ!):</strong></p>\n    $$\\mathcal{C}^1 \\implies \\text{Différentiable en } \\mathbf{a} \\implies \\begin{cases} \\text{Continue en } \\mathbf{a} \\\\ \\forall \\mathbf{v},\\; D_{\\mathbf{v}} f(\\mathbf{a}) = d_{\\mathbf{a}}f(\\mathbf{v}) \\text{ (lineer!)} \\end{cases}$$\n    <ol>\n      <li><strong>Sürekliliği kontrol et:</strong> $(0,0)$'da sürekli değilse $\\implies$ <strong>DİFERANSİYELLENEBİLİR DEĞİL!</strong> (Örn: Ex 4: $y^2/x$).</li>\n      <li><strong>Kısmi türevleri TANIMDAN hesapla:</strong> $\\partial_x f(0,0) = \\lim_{h\\to 0}\\frac{f(h,0)-f(0,0)}{h}$ ve $\\partial_y f(0,0) = \\lim_{k\\to 0}\\frac{f(0,k)-f(0,0)}{k}$.</li>\n      <li><strong>Aday lineer dönüşümü yaz:</strong> Eğer diferansiyellenebilir ise tek aday $L(h,k) = \\partial_x f(0,0)\\,h + \\partial_y f(0,0)\\,k$ olur.</li>\n      <li><strong>İki hızlı test:</strong>\n        <ul>\n          <li><em>Hızlı çürütme (yönlü türev):</em> $D_{(a,b)}f(0,0) \\neq L(a,b)$ çıkan bir yön varsa (veya $v \\mapsto D_v f(0,0)$ lineer değilse) $\\implies$ <strong>DİFERANSİYELLENEBİLİR DEĞİL!</strong> (Ex 5a: $x^2y/(x^2+y^2)$).</li>\n          <li><em>Kesin tanım testi:</em> $\\displaystyle \\lim_{(h,k)\\to(0,0)} \\frac{|f(h,k) - f(0,0) - L(h,k)|}{\\sqrt{h^2+k^2}} \\stackrel{?}{=} 0$. Bu limit $0$ çıkarsa <strong>DİFERANSİYELLENEBİLİR</strong> (Ex 5b, Ex 7); bir yol boyunca (örn. $y=x^2$, Ex 6) $0$'dan farklı çıkarsa <strong>DEĞİL!</strong></li>\n        </ul>\n      </li>\n      <li><strong>$\\mathcal{C}^1$ testi:</strong> $(x,y)\\neq(0,0)$ için $\\partial_x f, \\partial_y f$ formüllerini hesapla ve $(x,y)\\to(0,0)$ iken $\\partial_x f(0,0), \\partial_y f(0,0)$ değerlerine gidip gitmediklerini kontrol et!</li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⚠️ SINAVIN 3 KLASİK KARŞI-ÖRNEK KUTUSU (TD 13 Ex 4, 5, 6)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Ex 4 ($y^2/x$):</strong> Her yönde yönlü türev var, ama sürekli bile değil $\\implies$ diferansiyellenebilir değil.</li>\n      <li><strong>Ex 5a ($\\frac{x^2y}{x^2+y^2}$):</strong> Sürekli + her yönde yönlü türev var, ama $D_{(a,b)}f(0,0) = \\frac{a^2b}{a^2+b^2}$ lineer değil $\\implies$ diferansiyellenebilir değil.</li>\n      <li><strong>Ex 6 ($\\frac{x^3y}{x^4+y^2}$):</strong> Sürekli + TÜM yönlü türevleri $0$ (yani $v\\mapsto D_v f(0,0) \\equiv 0$ lineer!), AMA $y=x^2$ yolunda kalan/norm oranı $1/2 \\neq 0$ $\\implies$ yine de <strong>diferansiyellenebilir DEĞİL!</strong></li>\n    </ul>\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(16,185,129,0.14), rgba(37,99,235,0.12)); border-left: 4px solid var(--accent-green); border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">★ FİNAL KONUSU 1 — TD 13 : Dérivées Partielles, Directionnelles &amp; Différentiabilité</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">9 Aralık tarihli TD 13'ün tüm 8 sorusu + Meral Hoca'nın en sevdiği diferansiyellenebilirlik karşı-örnek karar ağacı.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ ALTIN KARAR AĞACI: $(0,0)$'da Diferansiyellenebilirlik &amp; $\\mathcal{C}^1$ Sorusu Geldiğinde</div>\n  <div class=\"theory-box-body\">\n    <p><strong>Temel Zincir (tersleri GENELLİKLE YANLIŞ!):</strong></p>\n    $$\\mathcal{C}^1 \\implies \\text{Différentiable en } \\mathbf{a} \\implies \\begin{cases} \\text{Continue en } \\mathbf{a} \\\\ \\forall \\mathbf{v},\\; D_{\\mathbf{v}} f(\\mathbf{a}) = d_{\\mathbf{a}}f(\\mathbf{v}) \\text{ (lineer!)} \\end{cases}$$\n    <ol>\n      <li><strong>Sürekliliği kontrol et:</strong> $(0,0)$'da sürekli değilse $\\implies$ <strong>DİFERANSİYELLENEBİLİR DEĞİL!</strong> (Örn: Ex 4: $y^2/x$).</li>\n      <li><strong>Kısmi türevleri TANIMDAN hesapla:</strong> $\\partial_x f(0,0) = \\lim_{h\\to 0}\\frac{f(h,0)-f(0,0)}{h}$ ve $\\partial_y f(0,0) = \\lim_{k\\to 0}\\frac{f(0,k)-f(0,0)}{k}$.</li>\n      <li><strong>Aday lineer dönüşümü yaz:</strong> Eğer diferansiyellenebilir ise tek aday $L(h,k) = \\partial_x f(0,0)\\,h + \\partial_y f(0,0)\\,k$ olur.</li>\n      <li><strong>İki hızlı test:</strong>\n        <ul>\n          <li><em>Hızlı çürütme (yönlü türev):</em> $D_{(a,b)}f(0,0) \\neq L(a,b)$ çıkan bir yön varsa (veya $v \\mapsto D_v f(0,0)$ lineer değilse) $\\implies$ <strong>DİFERANSİYELLENEBİLİR DEĞİL!</strong> (Ex 5a: $x^2y/(x^2+y^2)$).</li>\n          <li><em>Kesin tanım testi:</em> $\\displaystyle \\lim_{(h,k)\\to(0,0)} \\frac{|f(h,k) - f(0,0) - L(h,k)|}{\\sqrt{h^2+k^2}} \\stackrel{?}{=} 0$. Bu limit $0$ çıkarsa <strong>DİFERANSİYELLENEBİLİR</strong> (Ex 5b, Ex 7); bir yol boyunca (örn. $y=x^2$, Ex 6) $0$'dan farklı çıkarsa <strong>DEĞİL!</strong></li>\n        </ul>\n      </li>\n      <li><strong>$\\mathcal{C}^1$ testi:</strong> $(x,y)\\neq(0,0)$ için $\\partial_x f, \\partial_y f$ formüllerini hesapla ve $(x,y)\\to(0,0)$ iken $\\partial_x f(0,0), \\partial_y f(0,0)$ değerlerine gidip gitmediklerini kontrol et!</li>\n    </ol>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⚠️ SINAVIN 3 KLASİK KARŞI-ÖRNEK KUTUSU (TD 13 Ex 4, 5, 6)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Ex 4 ($y^2/x$):</strong> Her yönde yönlü türev var, ama sürekli bile değil $\\implies$ diferansiyellenebilir değil.</li>\n      <li><strong>Ex 5a ($\\frac{x^2y}{x^2+y^2}$):</strong> Sürekli + her yönde yönlü türev var, ama $D_{(a,b)}f(0,0) = \\frac{a^2b}{a^2+b^2}$ lineer değil $\\implies$ diferansiyellenebilir değil.</li>\n      <li><strong>Ex 6 ($\\frac{x^3y}{x^4+y^2}$):</strong> Sürekli + TÜM yönlü türevleri $0$ (yani $v\\mapsto D_v f(0,0) \\equiv 0$ lineer!), AMA $y=x^2$ yolunda kalan/norm oranı $1/2 \\neq 0$ $\\implies$ yine de <strong>diferansiyellenebilir DEĞİL!</strong></li>\n    </ul>\n  </div>\n</div>\n",
      "exercises": [
        {
          "id": "s13_ex1",
          "name": "TD 13 • Ex 1 : Dérivées Partielles & Dérivées Directionnelles par Définition",
          "subtitle": "f(x,y) = y sin(xy), g(x,y,z) = x e^(yz) ve F(x,y) = (x²y, e^(xy))",
          "tag": "TD 13 • FİNAL",
          "concepts": [
            "derivees_partielles_directionnelles"
          ],
          "enonce": "<p><strong>TD 13 • Exercice 1 :</strong> Considérons les fonctions $f(x,y) = y\\sin(xy)$, $g(x,y,z) = xe^{yz}$ et $F(x,y) = (x^2y, e^{xy})$.<br>(1) Calculer les dérivées partielles de ces fonctions.<br>(2) En utilisant la définition, calculer $D_{(1,2)}f(1,0)$ et $D_{(1,-2,3)}g(1,0,1)$.<br>(3) Calculer $D_{(a,b)}F(1,1)$ pour $(a,b) \\neq (0,0)$.</p>",
          "hint": "Tanımdan yönlü türev sorulduğunda (2. şık) mutlaka lim_{t→0} [f(a+tv) - f(a)] / t formülünü aç; sonra gradyanla sağlamasını yap!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) Dérivées partielles",
              "content": "<p>• Pour $f(x,y) = y\\sin(xy)$ :<br>$$\\frac{\\partial f}{\\partial x}(x,y) = y^2\\cos(xy), \\qquad \\frac{\\partial f}{\\partial y}(x,y) = \\sin(xy) + xy\\cos(xy)$$<br>• Pour $g(x,y,z) = xe^{yz}$ :<br>$$\\frac{\\partial g}{\\partial x} = e^{yz}, \\qquad \\frac{\\partial g}{\\partial y} = xz e^{yz}, \\qquad \\frac{\\partial g}{\\partial z} = xy e^{yz}$$<br>• Pour $F(x,y) = (x^2 y, \\, e^{xy})$ :<br>$$\\frac{\\partial F}{\\partial x}(x,y) = (2xy, \\, ye^{xy}), \\qquad \\frac{\\partial F}{\\partial y}(x,y) = (x^2, \\, xe^{xy})$$</p>"
            },
            {
              "title": "(2) Dérivées directionnelles par la définition",
              "content": "<p>• <strong>Calcul de $D_{(1,2)}f(1,0)$ :</strong> On a $f(1,0) = 0$ et $f(1+t, 2t) = 2t\\sin(2t(1+t))$.<br>$$D_{(1,2)}f(1,0) = \\lim_{t\\to 0} \\frac{2t\\sin(2t + 2t^2) - 0}{t} = \\lim_{t\\to 0} 2\\sin(2t + 2t^2) = \\mathbf{0}$$<br>• <strong>Calcul de $D_{(1,-2,3)}g(1,0,1)$ :</strong> On a $g(1,0,1) = 1 \\cdot e^0 = 1$ et $g(1+t, -2t, 1+3t) = (1+t)e^{-2t(1+3t)}$.<br>Par développement limité en $t = 0$, $e^{-2t - 6t^2} = 1 - 2t + o(t)$, donc :<br>$$(1+t)e^{-2t-6t^2} - 1 = (1+t)(1 - 2t + o(t)) - 1 = -t + o(t)$$<br>D'où :<br>$$D_{(1,-2,3)}g(1,0,1) = \\lim_{t\\to 0} \\frac{-t + o(t)}{t} = \\mathbf{-1}$$<br><em>(Vérification rapide : $\\nabla g(1,0,1) = (1,1,0)$ et $(1,1,0)\\cdot(1,-2,3) = -1$ ✓)</em></p>"
            },
            {
              "title": "(3) Calcul de D_(a,b) F(1,1)",
              "content": "<p>Les composantes de $F$ sont de classe $\\mathcal{C}^1$ sur $\\mathbb{R}^2$, donc $F$ est différentiable en $(1,1)$. On a :<br>$$\\frac{\\partial F}{\\partial x}(1,1) = (2, e), \\qquad \\frac{\\partial F}{\\partial y}(1,1) = (1, e)$$<br>Donc pour tout $(a,b) \\neq (0,0)$ :<br>$$D_{(a,b)}F(1,1) = a\\frac{\\partial F}{\\partial x}(1,1) + b\\frac{\\partial F}{\\partial y}(1,1) = \\mathbf{\\big(2a + b, \\; e(a + b)\\big)}$$</p>"
            }
          ]
        },
        {
          "id": "s13_ex2",
          "name": "TD 13 • Ex 2 : Applications Vectorielles, Classe C¹ & Différentielles dF, dG",
          "subtitle": "F(x,y) = (xy², 1/(x+y-1)) ve G(x,y,z) = (x²(y+1), xz², yz)",
          "tag": "TD 13 • FİNAL",
          "concepts": [
            "differentiabilite_classe_c1",
            "matrice_jacobienne_gradient"
          ],
          "enonce": "<p><strong>TD 13 • Exercice 2 :</strong> On considère $F(x,y) = \\left(xy^2, \\dfrac{1}{x+y-1}\\right)$ et $G(x,y,z) = (x^2(y+1), xz^2, yz)$.<br>(1) Déterminer les domaines de définition. (2) Calculer leurs dérivées partielles. (3) Justifier leur différentiabilité. (4) Déterminer $dF(1,1) : \\mathbb{R}^2 \\to \\mathbb{R}^2$ et $dG(1,0,1) : \\mathbb{R}^3 \\to \\mathbb{R}^3$. (5) En déduire $D_{(2,-1)}F(1,1)$ et $D_{(1,2,-1)}G(1,0,1)$.</p>",
          "hint": "Açık küme + tüm kısmi türevlerin sürekliliği ⟹ C¹ ⟹ diferansiyellenebilir. Ardından Jakobiyen matrisini vektörle çarp!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) & (2) Domaines et dérivées partielles",
              "content": "<p>• $D_F = \\{(x,y) \\in \\mathbb{R}^2 \\mid x + y \\neq 1\\}$ (ouvert de $\\mathbb{R}^2$) et $D_G = \\mathbb{R}^3$ (ouvert de $\\mathbb{R}^3$).<br>• <strong>Pour $F$ :</strong><br>$$\\frac{\\partial F}{\\partial x}(x,y) = \\left(y^2, \\; -\\frac{1}{(x+y-1)^2}\\right), \\qquad \\frac{\\partial F}{\\partial y}(x,y) = \\left(2xy, \\; -\\frac{1}{(x+y-1)^2}\\right)$$<br>• <strong>Pour $G$ :</strong><br>$$\\frac{\\partial G}{\\partial x} = (2x(y+1), \\, z^2, \\, 0), \\quad \\frac{\\partial G}{\\partial y} = (x^2, \\, 0, \\, z), \\quad \\frac{\\partial G}{\\partial z} = (0, \\, 2xz, \\, y)$$</p>"
            },
            {
              "title": "(3) Justification de la différentiabilité",
              "content": "<p>Toutes les dérivées partielles des composantes de $F$ sont des fractions rationnelles dont le dénominateur $(x+y-1)^2$ ne s'annule pas sur l'ouvert $D_F$ ; elles sont donc continues sur $D_F$. Ainsi $F \\in \\mathcal{C}^1(D_F)$, donc $F$ est différentiable sur $D_F$.<br>De même, les dérivées partielles de $G$ sont polynomiales, donc continues sur $\\mathbb{R}^3$ : $G \\in \\mathcal{C}^1(\\mathbb{R}^3)$, donc $G$ est différentiable sur $\\mathbb{R}^3$.</p>"
            },
            {
              "title": "(4) & (5) Applications linéaires dF(1,1), dG(1,0,1) et dérivées directionnelles",
              "content": "<p>• En $(1,1)$, $x+y-1 = 1$, donc $J_F(1,1) = \\begin{pmatrix} 1 & 2 \\\\ -1 & -1 \\end{pmatrix}$. Ainsi :<br>$$dF(1,1)(h,k) = \\mathbf{(h + 2k, \\; -h - k)}$$<br>Et $D_{(2,-1)}F(1,1) = dF(1,1)(2,-1) = (2 - 2, \\; -2 + 1) = \\mathbf{(0, -1)}$.<br>• En $(1,0,1)$, $J_G(1,0,1) = \\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & 0 & 2 \\\\ 0 & 1 & 0 \\end{pmatrix}$. Ainsi :<br>$$dG(1,0,1)(h,k,\\ell) = \\mathbf{(2h + k, \\; h + 2\\ell, \\; k)}$$<br>Et $D_{(1,2,-1)}G(1,0,1) = dG(1,0,1)(1,2,-1) = (2+2, \\; 1-2, \\; 2) = \\mathbf{(4, -1, 2)}$.</p>"
            }
          ]
        },
        {
          "id": "s13_ex3",
          "name": "TD 13 • Ex 3 : Différentiabilité Directe par la Définition",
          "subtitle": "f(x,y) = x² + xy + y² için f(a+h,b+k)-f(a,b) açılımı ve L(h,k) ispatı",
          "tag": "TD 13 • FİNAL",
          "concepts": [
            "differentiabilite_classe_c1"
          ],
          "enonce": "<p><strong>TD 13 • Exercice 3 :</strong> Soit $f : \\mathbb{R}^2 \\to \\mathbb{R}$ définie par $f(x,y) = x^2 + xy + y^2$.<br>(1) Développer $f(a+h, b+k) - f(a,b)$.<br>(2) Déterminer une application linéaire $L : \\mathbb{R}^2 \\to \\mathbb{R}$ telle que $\\displaystyle \\lim_{(h,k)\\to(0,0)} \\frac{|f(a+h,b+k) - f(a,b) - L(h,k)|}{\\sqrt{h^2+k^2}} = 0$.<br>(3) En déduire que $f$ est différentiable sur $\\mathbb{R}^2$. (4) Déterminer $df(a,b)$.</p>",
          "hint": "Lineer terimleri (h ve k'nın 1. kuvvetleri) L(h,k)'ya, karesel terimleri (h²+hk+k²) kalan R(h,k)'ya ayır ve |hk| ≤ (h²+k²)/2 eşitsizliğini kullan!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) Développement algébrique",
              "content": "<p>$$\\begin{aligned} f(a+h, b+k) - f(a,b) &= (a+h)^2 + (a+h)(b+k) + (b+k)^2 - (a^2 + ab + b^2) \\\\ &= (2ah + h^2) + (ak + bh + hk) + (2bk + k^2) \\\\ &= \\underbrace{(2a+b)h + (a+2b)k}_{L(h,k)} + \\underbrace{(h^2 + hk + k^2)}_{R(h,k)} \\end{aligned}$$</p>"
            },
            {
              "title": "(2), (3) & (4) Majoration du reste et conclusion",
              "content": "<p>Posons $L(h,k) = (2a+b)h + (a+2b)k$, qui est clairement linéaire de $\\mathbb{R}^2$ dans $\\mathbb{R}$.<br>Comme $|hk| \\le \\frac{h^2+k^2}{2}$, on obtient pour $(h,k) \\neq (0,0)$ :<br>$$|R(h,k)| = |h^2 + hk + k^2| \\le h^2 + \\frac{h^2+k^2}{2} + k^2 = \\frac{3}{2}(h^2 + k^2)$$<br>Donc :<br>$$0 \\le \\frac{|f(a+h,b+k) - f(a,b) - L(h,k)|}{\\sqrt{h^2+k^2}} \\le \\frac{3}{2}\\sqrt{h^2+k^2} \\xrightarrow[(h,k)\\to(0,0)]{} 0$$<br>Par définition, $f$ est <strong>différentiable en tout point $(a,b) \\in \\mathbb{R}^2$</strong> et sa différentielle est :<br>$$df(a,b)(h,k) = \\mathbf{(2a+b)h + (a+2b)k}$$</p>"
            }
          ]
        },
        {
          "id": "s13_ex4",
          "name": "TD 13 • Ex 4 : Contre-Exemple #1 — Dérivées Directionnelles Partout, Pas Continue ! ★ FİNAL",
          "subtitle": "f(x,y) = y²/x (x ≠ 0), 0 (x = 0) orijinde analiz",
          "tag": "TD 13 • KLASİK TUZAK",
          "concepts": [
            "derivees_partielles_directionnelles",
            "differentiabilite_classe_c1"
          ],
          "enonce": "<p><strong>TD 13 • Exercice 4 :</strong> Soit $f(x,y) = \\begin{cases} \\dfrac{y^2}{x}, & \\text{si } x \\neq 0 \\\\ 0, & \\text{si } x = 0 \\end{cases}$.<br>(1) Calculer les dérivées partielles à l'origine. (2) Montrer que $f$ admet une dérivée directionnelle en $(0,0)$ suivant tout $\\mathbf{v}=(a,b)\\neq(0,0)$. (3) L'application $\\mathbf{v} \\mapsto D_{\\mathbf{v}}f(0,0)$ est-elle linéaire ? (4) Étudier la continuité en $(0,0)$. (5) $f$ est-elle différentiable en $(0,0)$ ?</p>",
          "hint": "Süreksizliği göstermek için pay ile paydayı eşitleyen parabol yolunu seç: x = y² ⟹ f(y², y) = 1 ≠ 0!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) & (2) Dérivées partielles et directionnelles en (0,0)",
              "content": "<p>• Pour $t \\neq 0$, $f(t,0) = 0$ et $f(0,t) = 0$, donc :<br>$$\\frac{\\partial f}{\\partial x}(0,0) = 0, \\qquad \\frac{\\partial f}{\\partial y}(0,0) = 0$$<br>• Soit $\\mathbf{v} = (a,b) \\neq (0,0)$.<br>- Si $a = 0$ : $f(0, tb) = 0 \\implies D_{(0,b)}f(0,0) = 0$.<br>- Si $a \\neq 0$ : pour $t \\neq 0$, $\\dfrac{f(ta, tb) - f(0,0)}{t} = \\dfrac{(t^2 b^2)/(ta)}{t} = \\dfrac{b^2}{a}$.<br>Donc $f$ admet une dérivée directionnelle suivant <strong>tout</strong> vecteur $\\mathbf{v} = (a,b) \\neq (0,0)$ :<br>$$D_{(a,b)}f(0,0) = \\begin{cases} \\dfrac{b^2}{a}, & \\text{si } a \\neq 0 \\\\ 0, & \\text{si } a = 0 \\end{cases}$$</p>"
            },
            {
              "title": "(3), (4) & (5) Non-linéarité, discontinuité et non-différentiabilité",
              "content": "<p>• <strong>(3) Non linéaire :</strong> $D_{(1,0)}f(0,0) = 0$ et $D_{(0,1)}f(0,0) = 0$, mais $D_{(1,0)+(0,1)}f(0,0) = D_{(1,1)}f(0,0) = \\frac{1^2}{1} = 1 \\neq 0 + 0$. Donc $\\mathbf{v} \\mapsto D_{\\mathbf{v}}f(0,0)$ n'est <strong>pas linéaire</strong>.<br>• <strong>(4) Non continue en $(0,0)$ :</strong> Suivant la parabole $x = y^2$ (avec $y \\neq 0$), $(y^2, y) \\to (0,0)$ mais $f(y^2, y) = \\frac{y^2}{y^2} = 1 \\neq 0 = f(0,0)$. Donc $f$ n'est <strong>pas continue</strong> à l'origine.<br>• <strong>(5) Non différentiable en $(0,0)$ :</strong> Puisque toute fonction différentiable en $(0,0)$ doit y être continue (et avoir $\\mathbf{v} \\mapsto D_{\\mathbf{v}}f(0,0)$ linéaire), $f$ n'est <strong>pas différentiable</strong> à l'origine.</p>"
            }
          ]
        },
        {
          "id": "s13_ex5",
          "name": "TD 13 • Ex 5 : Duel Classique — x²y/(x²+y²) vs x²y²/(x²+y²) ★ FİNAL",
          "subtitle": "Süreklilik, kısmi/yönlü türev, diferansiyellenebilirlik ve C¹ sınıfı karşılaştırması",
          "tag": "TD 13 • ÇOK ÖNEMLİ",
          "concepts": [
            "differentiabilite_classe_c1",
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>TD 13 • Exercice 5 :</strong> On considère $f(x,y) = \\dfrac{x^2y}{x^2+y^2}$ et $g(x,y) = \\dfrac{x^2y^2}{x^2+y^2}$ pour $(x,y)\\neq(0,0)$, prolongées par $0$ en $(0,0)$. Pour chacune : (1) Continuité en $(0,0)$. (2) Dérivées partielles en $(0,0)$. (3) Dérivées directionnelles en $(0,0)$. (4) Différentiabilité en $(0,0)$. (5) Classe $\\mathcal{C}^1$ sur $\\mathbb{R}^2$.</p>",
          "hint": "Payın derecesi 3 (f) iken payda 2 → derece farkı 1 → sürekli ama diferansiyellenebilir DEĞİL! Payın derecesi 4 (g) iken payda 2 → derece farkı 2 → hem diferansiyellenebilir hem C¹!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étude complète de f(x,y) = x²y / (x²+y²)",
              "content": "<p>(1) <strong>Continue en $(0,0)$ :</strong> $|f(x,y)| = |y|\\dfrac{x^2}{x^2+y^2} \\le |y| \\to 0 = f(0,0)$.<br>(2) <strong>Dérivées partielles :</strong> $f(t,0) = f(0,t) = 0 \\implies \\partial_x f(0,0) = \\partial_y f(0,0) = 0$.<br>(3) <strong>Dérivées directionnelles :</strong> Pour $\\mathbf{v}=(a,b)\\neq(0,0)$,<br>$$D_{(a,b)}f(0,0) = \\lim_{t\\to 0} \\frac{t^3 a^2 b}{t \\cdot t^2(a^2+b^2)} = \\mathbf{\\frac{a^2 b}{a^2+b^2}}$$<br>(4) <strong>Non différentiable en $(0,0)$ :</strong> Si $f$ était différentiable en $(0,0)$, sa différentielle serait $df(0,0) = 0$ (car $\\partial_x f(0,0) = \\partial_y f(0,0) = 0$), donc on devrait avoir $D_{(1,1)}f(0,0) = 0$. Or $D_{(1,1)}f(0,0) = \\frac{1}{2} \\neq 0$. Contradiction !<br>(5) <strong>Non $\\mathcal{C}^1$ sur $\\mathbb{R}^2$ :</strong> Puisque $\\mathcal{C}^1 \\implies$ différentiable, $f \\notin \\mathcal{C}^1(\\mathbb{R}^2)$.</p>"
            },
            {
              "title": "Étude complète de g(x,y) = x²y² / (x²+y²)",
              "content": "<p>(1) <strong>Continue en $(0,0)$ :</strong> Comme $x^2 y^2 \\le \\frac{(x^2+y^2)^2}{4}$, $0 \\le g(x,y) \\le \\frac{x^2+y^2}{4} \\to 0 = g(0,0)$.<br>(2) <strong>Dérivées partielles :</strong> $g(t,0) = g(0,t) = 0 \\implies \\partial_x g(0,0) = \\partial_y g(0,0) = 0$.<br>(3) <strong>Dérivées directionnelles :</strong> $D_{(a,b)}g(0,0) = \\lim_{t\\to 0} t \\dfrac{a^2b^2}{a^2+b^2} = \\mathbf{0}$.<br>(4) <strong>Différentiable en $(0,0)$ (avec $dg(0,0)=0$) :</strong><br>$$0 \\le \\frac{|g(h,k) - 0 - 0|}{\\sqrt{h^2+k^2}} = \\frac{h^2 k^2}{(h^2+k^2)^{3/2}} \\le \\frac{1}{4}\\sqrt{h^2+k^2} \\xrightarrow[(h,k)\\to(0,0)]{} 0$$<br>(5) <strong>De classe $\\mathcal{C}^1$ sur $\\mathbb{R}^2$ :</strong> Pour $(x,y)\\neq(0,0)$ :<br>$$\\frac{\\partial g}{\\partial x}(x,y) = \\frac{2xy^2(x^2+y^2) - 2x^3y^2}{(x^2+y^2)^2} = \\frac{2xy^4}{(x^2+y^2)^2}$$<br>On majore : $\\left|\\frac{\\partial g}{\\partial x}(x,y)\\right| = 2|x|\\left(\\frac{y^2}{x^2+y^2}\\right)^2 \\le 2|x| \\to 0 = \\frac{\\partial g}{\\partial x}(0,0)$.<br>Par symétrie, $\\frac{\\partial g}{\\partial y}(x,y) = \\frac{2x^4y}{(x^2+y^2)^2} \\to 0 = \\frac{\\partial g}{\\partial y}(0,0)$. Les dérivées partielles sont continues partout sur $\\mathbb{R}^2$, donc $\\mathbf{g \\in \\mathcal{C}^1(\\mathbb{R}^2)}$ !</p>"
            }
          ]
        },
        {
          "id": "s13_ex6",
          "name": "TD 13 • Ex 6 : Contre-Exemple #2 — Continue + Toutes Dérivées Directionnelles = 0, Mais NON Différentiable ! ★ FİNAL",
          "subtitle": "f(x,y) = x³y / (x⁴ + y²) ve y = x² yolu tuzağı",
          "tag": "TD 13 • KLASİK TUZAK",
          "concepts": [
            "differentiabilite_classe_c1"
          ],
          "enonce": "<p><strong>TD 13 • Exercice 6 :</strong> Soit $f(x,y) = \\dfrac{x^3y}{x^4+y^2}$ si $(x,y)\\neq(0,0)$, et $0$ en $(0,0)$.<br>(1) Montrer que $f$ est continue en $(0,0)$. (2) Montrer que toutes ses dérivées directionnelles en $(0,0)$ sont nulles. (3) Si $f$ était différentiable en $(0,0)$, quelle serait sa différentielle ? (4) Étudier la différentiabilité en considérant $y = x^2$. (5) Conclusion sur la réciproque ?</p>",
          "hint": "Süreklilik için 2x²|y| ≤ x⁴ + y² kullan! Diferansiyellenebilirliği çürütmek için paydadaki x⁴ ve y²'yi eşitleyen y = x² yoluna bak!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) & (2) Continuité et dérivées directionnelles en (0,0)",
              "content": "<p>• <strong>(1) Continuité :</strong> Puisque $(x^2 - |y|)^2 \\ge 0$, on a $2x^2|y| \\le x^4 + y^2$. Donc pour $(x,y)\\neq(0,0)$ :<br>$$|f(x,y)| = |x|\\frac{x^2|y|}{x^4+y^2} \\le \\frac{|x|}{2} \\xrightarrow[(x,y)\\to(0,0)]{} 0 = f(0,0)$$<br>• <strong>(2) Dérivées directionnelles :</strong> Soit $\\mathbf{v}=(a,b)\\neq(0,0)$.<br>- Si $b = 0$ : $f(ta, 0) = 0 \\implies D_{(a,0)}f(0,0) = 0$.<br>- Si $b \\neq 0$ : $\\dfrac{f(ta,tb)}{t} = \\dfrac{t^4 a^3 b}{t(t^4 a^4 + t^2 b^2)} = \\dfrac{t a^3 b}{t^2 a^4 + b^2} \\xrightarrow[t\\to 0]{} \\dfrac{0}{b^2} = 0$.<br>Donc <strong>toutes</strong> les dérivées directionnelles en $(0,0)$ existent et sont nulles.</p>"
            },
            {
              "title": "(3), (4) & (5) Échec sur y = x² et conclusion théorique",
              "content": "<p>• <strong>(3)</strong> Si $f$ était différentiable en $(0,0)$, comme $\\partial_x f(0,0) = \\partial_y f(0,0) = 0$, sa différentielle serait l'application nulle $L = 0$.<br>• <strong>(4)</strong> Le long du chemin $y = x^2$ (avec $x \\neq 0$) :<br>$$\\frac{|f(x, x^2) - f(0,0) - 0|}{\\sqrt{x^2 + (x^2)^2}} = \\frac{|x^5| / (2x^4)}{|x|\\sqrt{1 + x^2}} = \\frac{1}{2\\sqrt{1 + x^2}} \\xrightarrow[x\\to 0]{} \\mathbf{\\frac{1}{2} \\neq 0}$$<br>Donc $f$ n'est <strong>pas différentiable</strong> en $(0,0)$.<br>• <strong>(5) Conclusion :</strong> La réciproque est <strong>fausse</strong> ! Même si $f$ est continue en $\\mathbf{a}$ et que l'application $\\mathbf{v} \\mapsto D_{\\mathbf{v}}f(\\mathbf{a})$ existe et est linéaire (ici identiquement nulle), $f$ n'est pas nécessairement différentiable en $\\mathbf{a}$.</p>"
            }
          ]
        },
        {
          "id": "s13_ex7",
          "name": "TD 13 • Ex 7 : Prolongement par Continuité & Classe C¹ — sin(xy)/x ★ FİNAL",
          "subtitle": "f(x,y) = sin(xy)/x (x ≠ 0), y (x = 0) için süreklilik, (0,b)'de türev ve C¹ ispatı",
          "tag": "TD 13 • FİNAL",
          "concepts": [
            "differentiabilite_classe_c1",
            "derivees_partielles_directionnelles"
          ],
          "enonce": "<p><strong>TD 13 • Exercice 7 :</strong> Soit $f(x,y) = \\begin{cases} \\dfrac{\\sin(xy)}{x}, & \\text{si } x \\neq 0 \\\\ y, & \\text{si } x = 0 \\end{cases}$.<br>(1) Montrer que $f$ est continue sur $\\mathbb{R}^2$. (2) Calculer ses dérivées partielles en $(0,b)$, $b\\in\\mathbb{R}$. (3) Étudier la différentiabilité en $(0,b)$. (4) Montrer que $f \\in \\mathcal{C}^1(\\mathbb{R}^2)$.</p>",
          "hint": "Altın eşitsizlik: |sin u - u| ≤ |u|³/6! Hem sürekliliği hem (0,b)'de diferansiyellenebilirliği y=0 vakasını ayırmadan tek hamlede bitirir!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) Continuité sur ℝ²",
              "content": "<p>Sur $\\{x \\neq 0\\}$, $f$ est continue comme quotient de fonctions continues à dénominateur non nul. En un point $(0, b)$ :<br>Par l'inégalité de Taylor-Lagrange, $\\forall u \\in \\mathbb{R},\\; |\\sin u - u| \\le \\dfrac{|u|^3}{6}$. Donc pour $x \\neq 0$ :<br>$$|f(x,y) - y| = \\left|\\frac{\\sin(xy) - xy}{x}\\right| \\le \\frac{|xy|^3}{6|x|} = \\frac{x^2 |y|^3}{6}$$<br>Ainsi $|f(x,y) - f(0,b)| \\le |f(x,y) - y| + |y - b| \\le \\frac{x^2|y|^3}{6} + |y - b| \\xrightarrow[(x,y)\\to(0,b)]{} 0$.<br>Donc $f$ est <strong>continue sur $\\mathbb{R}^2$</strong>.</p>"
            },
            {
              "title": "(2) & (3) Dérivées partielles et différentiabilité en (0,b)",
              "content": "<p>• <strong>(2) Dérivées partielles en $(0,b)$ :</strong><br>$$\\frac{\\partial f}{\\partial x}(0,b) = \\lim_{h\\to 0} \\frac{\\frac{\\sin(hb)}{h} - b}{h} = \\lim_{h\\to 0} \\frac{\\sin(hb) - hb}{h^2} = \\mathbf{0}$$<br>(car $|\\sin(hb)-hb|/h^2 \\le |h||b|^3/6 \\to 0$).<br>$$\\frac{\\partial f}{\\partial y}(0,b) = \\lim_{k\\to 0} \\frac{f(0, b+k) - f(0,b)}{k} = \\lim_{k\\to 0} \\frac{(b+k) - b}{k} = \\mathbf{1}$$<br>• <strong>(3) Différentiabilité en $(0,b)$ :</strong> La différentielle candidate est $L(h,k) = 0\\cdot h + 1\\cdot k = k$.<br>On a $|f(h, b+k) - f(0,b) - k| = |f(h, b+k) - (b+k)|$. Pour $h = 0$ c'est $0$ ; pour $h \\neq 0$ :<br>$$\\frac{|f(h, b+k) - (b+k)|}{\\sqrt{h^2+k^2}} \\le \\frac{h^2 |b+k|^3}{6\\sqrt{h^2+k^2}} \\le \\frac{|h|\\,|b+k|^3}{6} \\xrightarrow[(h,k)\\to(0,0)]{} 0$$<br>Donc $f$ est <strong>différentiable en $(0,b)$</strong> et $df(0,b)(h,k) = k$.</p>"
            },
            {
              "title": "(4) Preuve que f est de classe C¹ sur ℝ²",
              "content": "<p>Pour $x \\neq 0$ :<br>$$\\frac{\\partial f}{\\partial x}(x,y) = \\frac{xy\\cos(xy) - \\sin(xy)}{x^2}, \\qquad \\frac{\\partial f}{\\partial y}(x,y) = \\cos(xy)$$<br>• Lorsque $(x,y) \\to (0,b)$, $\\partial_y f(x,y) = \\cos(xy) \\to \\cos(0) = 1 = \\partial_y f(0,b)$ (continue!).<br>• Pour $\\partial_x f(x,y)$, posons $u = xy \\to 0$. Comme $u\\cos u - \\sin u = u(1 - \\frac{u^2}{2} + o(u^2)) - (u - \\frac{u^3}{6} + o(u^3)) = -\\frac{u^3}{3} + o(u^3)$, la fonction $\\varphi(u) = \\frac{u\\cos u - \\sin u}{u^2}$ tend vers $0$ quand $u \\to 0$ (et $\\partial_x f(x,0) = 0$). Pour $x\\neq 0, y\\neq 0$ :<br>$$\\frac{\\partial f}{\\partial x}(x,y) = y^2 \\cdot \\frac{xy\\cos(xy) - \\sin(xy)}{(xy)^2} \\xrightarrow[(x,y)\\to(0,b)]{} b^2 \\cdot 0 = 0 = \\frac{\\partial f}{\\partial x}(0,b)$$<br>Les deux dérivées partielles sont continues sur tout $\\mathbb{R}^2$, donc $\\mathbf{f \\in \\mathcal{C}^1(\\mathbb{R}^2)}$ !</p>"
            }
          ]
        },
        {
          "id": "s13_ex8",
          "name": "TD 13 • Ex 8 : Température T(x,y,z), Directions Nulles & Approximation Affine",
          "subtitle": "T(x,y,z) = 100/(1+x²+2y²+z²), P=(1,1,0) noktasında diferansiyel ve T(1.02, 0.99, 0.01)",
          "tag": "TD 13 • UYGULAMA",
          "concepts": [
            "approximation_affine_plan_tangent",
            "derivees_partielles_directionnelles"
          ],
          "enonce": "<p><strong>TD 13 • Exercice 8 :</strong> $T(x,y,z) = \\dfrac{100}{1 + x^2 + 2y^2 + z^2}$ et $P = (1,1,0)$.<br>(1) Calculer $dT(P)$. (2) Calculer $D_{\\mathbf{u}}T(P)$ pour $\\mathbf{u}=(1,-1,0)$ et $D_{\\mathbf{v}}T(P)$ pour $\\mathbf{v}=(2,1,1)$. (3) Déterminer les vecteurs non nuls $\\mathbf{w}$ tels que $D_{\\mathbf{w}}T(P) = 0$. (4) Donner une valeur approchée de $T(1.02, 0.99, 0.01)$.</p>",
          "hint": "P=(1,1,0)'da payda 4 ve T(P)=25! T(1.02, 0.99, 0.01) için (h,k,ℓ) = (0.02, -0.01, 0.01) farkını hemen dT(P)'ye yaz.",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) & (2) Différentielle dT(P) et dérivées directionnelles",
              "content": "<p>Notons $D(x,y,z) = 1 + x^2 + 2y^2 + z^2$. En $P = (1,1,0)$, $D(P) = 4$ et $T(P) = \\frac{100}{4} = 25$.<br>$$\\frac{\\partial T}{\\partial x} = \\frac{-200x}{D^2} \\implies \\partial_x T(P) = -\\frac{200}{16} = -\\frac{25}{2} = -12.5$$<br>$$\\frac{\\partial T}{\\partial y} = \\frac{-400y}{D^2} \\implies \\partial_y T(P) = -\\frac{400}{16} = -25$$<br>$$\\frac{\\partial T}{\\partial z} = \\frac{-200z}{D^2} \\implies \\partial_z T(P) = 0$$<br>• <strong>(1)</strong> $dT(P)(h,k,\\ell) = \\mathbf{-\\dfrac{25}{2}h - 25k}$.<br>• <strong>(2)</strong> $D_{(1,-1,0)}T(P) = -12.5(1) - 25(-1) = \\mathbf{12.5 = \\frac{25}{2}}$, et $D_{(2,1,1)}T(P) = -12.5(2) - 25(1) + 0 = \\mathbf{-50}$.</p>"
            },
            {
              "title": "(3) & (4) Directions nulles et approximation de T(1.02, 0.99, 0.01)",
              "content": "<p>• <strong>(3)</strong> Pour $\\mathbf{w} = (w_1, w_2, w_3) \\neq \\mathbf{0}$ :<br>$$D_{\\mathbf{w}}T(P) = 0 \\iff -\\frac{25}{2}w_1 - 25w_2 = 0 \\iff w_1 = -2w_2 \\;\\; (w_3 \\in \\mathbb{R} \\text{ libre})$$<br>L'ensemble des solutions est $\\{\\mathbf{w} = (-2w_2, w_2, w_3) \\mid (w_2, w_3) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}\\}$ (le plan vectoriel engendré par $(-2,1,0)$ et $(0,0,1)$, privé de $\\mathbf{0}$).<br>• <strong>(4)</strong> Posons $(h,k,\\ell) = (1.02 - 1, \\; 0.99 - 1, \\; 0.01 - 0) = (0.02, \\, -0.01, \\, 0.01)$.<br>$$T(1.02, 0.99, 0.01) \\approx T(P) + dT(P)(0.02, -0.01, 0.01) = 25 - 12.5(0.02) - 25(-0.01) = 25 - 0.25 + 0.25 = \\mathbf{25}$$<br><em>(Remarque : le vecteur déplacement $(0.02, -0.01, 0.01)$ vérifie $h = -2k$, il est donc orthogonal au gradient — la variation au premier ordre est exactement nulle !)</em></p>"
            }
          ]
        }
      ]
    },
    "seriler_mod14": {
      "id": "seriler_mod14",
      "title": "Modül 14: TD 14 - Matrice Jacobienne, Gradient, Plan Tangent & Classe C¹ ★ FİNAL",
      "shortTitle": "TD-14: Jakobiyen, Gradyan & Teğet ★ FİNAL",
      "badge": "TD 14 • SON TD",
      "breadcrumb": "MAT201 > Modül 14 > TD 14 ★ FİNAL",
      "description": "16 Aralık tarihli SON TD tüm 8 alıştırma: Gradyan & Jakobiyen (Ex 1–2), birim vektörle yönlü türev karşılaştırması (Ex 3), karşı-örnekler (Ex 4), diferansiyellenebilir ama C¹ olmayan x²sin(1/x)+y² (Ex 5), afin yaklaşım & teğet düzlem (Ex 6–7) ve metal plaka gradyan/seviye eğrisi analizi (Ex 8).",
      "concepts": [
        "matrice_jacobienne_gradient",
        "approximation_affine_plan_tangent",
        "differentiabilite_classe_c1"
      ],
      "theoryPages": [
        {
          "title": "1. Jakobiyen, Gradyan & Teğet Düzlem Formül Kartı (TD 14)",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(139,92,246,0.14), rgba(236,72,153,0.12)); border-left: 4px solid var(--accent-purple); border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">★ FİNAL KONUSU 2 (SON TD!) — TD 14 : Jacobienne, Gradient, Plan Tangent &amp; Contre-Exemple C¹</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">16 Aralık tarihli SON TD'nin tüm 8 sorusu + Gradyan, Teğet Düzlem ve $x^2\\sin(1/x)+y^2$ tuzağı.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ GRADYAN, TEĞET DÜZLEM &amp; JAKOBİYEN FORMÜL KARTI (TD 14)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Jakobiyen Matrisi ($f : \\mathbb{R}^n \\to \\mathbb{R}^p$):</strong> Satırlar bileşenler ($f_1, \\dots, f_p$), sütunlar değişkenler ($x_1, \\dots, x_n$): $J_f(\\mathbf{a}) \\in \\mathcal{M}_{p,n}(\\mathbb{R})$ ve $d_{\\mathbf{a}}f(\\mathbf{v}) = J_f(\\mathbf{a})\\mathbf{v}$.</li>\n      <li><strong>Birim Vektör Farkı (Ex 3 &amp; Ex 8):</strong> Rastgele $\\mathbf{v}$ için $D_{\\mathbf{v}}f(\\mathbf{a}) = \\|\\mathbf{v}\\| \\, D_{\\mathbf{u}}f(\\mathbf{a})$ ($\\mathbf{u} = \\mathbf{v}/\\|\\mathbf{v}\\|$). <em>Birim uzunluk başına gerçek değişim oranı</em> $D_{\\mathbf{u}}f(\\mathbf{a}) = \\nabla f(\\mathbf{a}) \\cdot \\mathbf{u}$'dur!</li>\n      <li><strong>Gradyanın 3 Geometrik Özelliği (Ex 8):</strong>\n        <ol>\n          <li><strong>En hızlı artış birim yönü:</strong> $\\mathbf{u}_+ = +\\dfrac{\\nabla f(\\mathbf{a})}{\\|\\nabla f(\\mathbf{a})\\|}$ (oran: $+\\|\\nabla f(\\mathbf{a})\\|$).</li>\n          <li><strong>En hızlı azalış birim yönü:</strong> $\\mathbf{u}_- = -\\dfrac{\\nabla f(\\mathbf{a})}{\\|\\nabla f(\\mathbf{a})\\|}$ (oran: $-\\|\\nabla f(\\mathbf{a})\\|$).</li>\n          <li><strong>1. mertebeden sıfır değişim yönleri:</strong> $\\nabla f(\\mathbf{a}) \\cdot \\mathbf{u} = 0$ (seviye eğrisine <strong>teğet</strong>, gradyana <strong>dik</strong>!).</li>\n        </ol>\n      </li>\n      <li><strong>Afin Yaklaşım &amp; Teğet Düzlem (Ex 6–7):</strong>\n        $$T_{\\mathbf{a}}f(x,y) = f(a,b) + \\partial_x f(a,b)(x-a) + \\partial_y f(a,b)(y-b), \\qquad \\mathbf{N} = \\big(\\partial_x f(a,b),\\; \\partial_y f(a,b),\\; -1\\big)$$\n      </li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⚠️ TD 14'ÜN EN BÜYÜK TEORİK TUZAĞI (Ex 5): Diferansiyellenebilir ≠ C¹ !</div>\n  <div class=\"theory-box-body\">\n    $f(x,y) = x^2\\sin(1/x) + y^2$ ($x\\neq 0$), $y^2$ ($x=0$) fonksiyonu <strong>$(0,0)$ dahil tüm $\\mathbb{R}^2$'de DİFERANSİYELLENEBİLİRDİR</strong>, ama $\\partial_x f(x,0) = 2x\\sin(1/x) - \\cos(1/x)$ salınım yaptığı için $x\\to 0$'da limiti yoktur $\\implies$ <strong>$\\mathcal{C}^1$ DEĞİLDİR!</strong>\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(139,92,246,0.14), rgba(236,72,153,0.12)); border-left: 4px solid var(--accent-purple); border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">★ FİNAL KONUSU 2 (SON TD!) — TD 14 : Jacobienne, Gradient, Plan Tangent &amp; Contre-Exemple C¹</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">16 Aralık tarihli SON TD'nin tüm 8 sorusu + Gradyan, Teğet Düzlem ve $x^2\\sin(1/x)+y^2$ tuzağı.</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">⭐ GRADYAN, TEĞET DÜZLEM &amp; JAKOBİYEN FORMÜL KARTI (TD 14)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Jakobiyen Matrisi ($f : \\mathbb{R}^n \\to \\mathbb{R}^p$):</strong> Satırlar bileşenler ($f_1, \\dots, f_p$), sütunlar değişkenler ($x_1, \\dots, x_n$): $J_f(\\mathbf{a}) \\in \\mathcal{M}_{p,n}(\\mathbb{R})$ ve $d_{\\mathbf{a}}f(\\mathbf{v}) = J_f(\\mathbf{a})\\mathbf{v}$.</li>\n      <li><strong>Birim Vektör Farkı (Ex 3 &amp; Ex 8):</strong> Rastgele $\\mathbf{v}$ için $D_{\\mathbf{v}}f(\\mathbf{a}) = \\|\\mathbf{v}\\| \\, D_{\\mathbf{u}}f(\\mathbf{a})$ ($\\mathbf{u} = \\mathbf{v}/\\|\\mathbf{v}\\|$). <em>Birim uzunluk başına gerçek değişim oranı</em> $D_{\\mathbf{u}}f(\\mathbf{a}) = \\nabla f(\\mathbf{a}) \\cdot \\mathbf{u}$'dur!</li>\n      <li><strong>Gradyanın 3 Geometrik Özelliği (Ex 8):</strong>\n        <ol>\n          <li><strong>En hızlı artış birim yönü:</strong> $\\mathbf{u}_+ = +\\dfrac{\\nabla f(\\mathbf{a})}{\\|\\nabla f(\\mathbf{a})\\|}$ (oran: $+\\|\\nabla f(\\mathbf{a})\\|$).</li>\n          <li><strong>En hızlı azalış birim yönü:</strong> $\\mathbf{u}_- = -\\dfrac{\\nabla f(\\mathbf{a})}{\\|\\nabla f(\\mathbf{a})\\|}$ (oran: $-\\|\\nabla f(\\mathbf{a})\\|$).</li>\n          <li><strong>1. mertebeden sıfır değişim yönleri:</strong> $\\nabla f(\\mathbf{a}) \\cdot \\mathbf{u} = 0$ (seviye eğrisine <strong>teğet</strong>, gradyana <strong>dik</strong>!).</li>\n        </ol>\n      </li>\n      <li><strong>Afin Yaklaşım &amp; Teğet Düzlem (Ex 6–7):</strong>\n        $$T_{\\mathbf{a}}f(x,y) = f(a,b) + \\partial_x f(a,b)(x-a) + \\partial_y f(a,b)(y-b), \\qquad \\mathbf{N} = \\big(\\partial_x f(a,b),\\; \\partial_y f(a,b),\\; -1\\big)$$\n      </li>\n    </ul>\n  </div>\n</div>\n\n<div class=\"theory-box alert\">\n  <div class=\"theory-box-title\">⚠️ TD 14'ÜN EN BÜYÜK TEORİK TUZAĞI (Ex 5): Diferansiyellenebilir ≠ C¹ !</div>\n  <div class=\"theory-box-body\">\n    $f(x,y) = x^2\\sin(1/x) + y^2$ ($x\\neq 0$), $y^2$ ($x=0$) fonksiyonu <strong>$(0,0)$ dahil tüm $\\mathbb{R}^2$'de DİFERANSİYELLENEBİLİRDİR</strong>, ama $\\partial_x f(x,0) = 2x\\sin(1/x) - \\cos(1/x)$ salınım yaptığı için $x\\to 0$'da limiti yoktur $\\implies$ <strong>$\\mathcal{C}^1$ DEĞİLDİR!</strong>\n  </div>\n</div>\n",
      "exercises": [
        {
          "id": "s14_ex1",
          "name": "TD 14 • Ex 1 : Dérivées Partielles, Classe C¹, Gradient & Jacobienne",
          "subtitle": "f(x,y,z) = x e^(yz) + sin(xz)",
          "tag": "TD 14 • FİNAL",
          "concepts": [
            "matrice_jacobienne_gradient"
          ],
          "enonce": "<p><strong>TD 14 • Exercice 1 :</strong> Considérons $f : \\mathbb{R}^3 \\to \\mathbb{R}$ définie par $f(x,y,z) = xe^{yz} + \\sin(xz)$.<br>(1) Calculer les dérivées partielles de $f$. (2) Justifier que $f \\in \\mathcal{C}^1(\\mathbb{R}^3)$. (3) Déterminer son gradient et sa matrice jacobienne.</p>",
          "hint": "Skaler fonksiyonlarda (ℝ³ → ℝ) Jakobiyen matrisi 1×3 satır matrisidir; gradyan ise aynı 3 kısmi türevden oluşan vektördür.",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) & (2) Dérivées partielles et classe C¹",
              "content": "<p>$$\\frac{\\partial f}{\\partial x}(x,y,z) = e^{yz} + z\\cos(xz), \\qquad \\frac{\\partial f}{\\partial y}(x,y,z) = xze^{yz}, \\qquad \\frac{\\partial f}{\\partial z}(x,y,z) = xye^{yz} + x\\cos(xz)$$<br>Ces trois dérivées partielles sont obtenues par sommes, produits et compositions de fonctions continues sur $\\mathbb{R}^3$ (polynômes, exponentielle, cosinus). Elles sont donc continues sur $\\mathbb{R}^3$, d'où $\\mathbf{f \\in \\mathcal{C}^1(\\mathbb{R}^3)}$.</p>"
            },
            {
              "title": "(3) Gradient et matrice jacobienne",
              "content": "<p>• <strong>Gradient :</strong><br>$$\\nabla f(x,y,z) = \\big(e^{yz} + z\\cos(xz), \\; xze^{yz}, \\; xye^{yz} + x\\cos(xz)\\big)$$<br>• <strong>Matrice jacobienne</strong> ($\\in \\mathcal{M}_{1,3}(\\mathbb{R})$) :<br>$$J_f(x,y,z) = \\begin{pmatrix} e^{yz} + z\\cos(xz) & xze^{yz} & xye^{yz} + x\\cos(xz) \\end{pmatrix}$$</p>"
            }
          ]
        },
        {
          "id": "s14_ex2",
          "name": "TD 14 • Ex 2 : Matrice Jacobienne 2×3 & Différentielle Vectorielle",
          "subtitle": "f(x,y,z) = (xy + z², x e^z) için J_f(a), d_a f(v) ve D_v f(1,0,1)",
          "tag": "TD 14 • FİNAL",
          "concepts": [
            "matrice_jacobienne_gradient",
            "differentiabilite_classe_c1"
          ],
          "enonce": "<p><strong>TD 14 • Exercice 2 :</strong> Soit $f : \\mathbb{R}^3 \\to \\mathbb{R}^2$ définie par $f(x,y,z) = (xy + z^2, \\, xe^z)$.<br>(1) Justifier que $f$ est différentiable sur $\\mathbb{R}^3$. (2) Déterminer $J_f(\\mathbf{a})$ en $\\mathbf{a}=(a,b,c)$. (3) Donner $d_{\\mathbf{a}}f(\\mathbf{v})$ pour $\\mathbf{v}=(v_1,v_2,v_3)$. (4) Calculer $D_{(1,2,-1)}f(1,0,1)$.</p>",
          "hint": "2 bileşen, 3 değişken ⟹ Jakobiyen 2×3 matris! 1. satır (xy+z²)'nin kısmi türevleri, 2. satır (xe^z)'nin kısmi türevleri.",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) & (2) Différentiabilité et matrice jacobienne",
              "content": "<p>Les composantes $f_1(x,y,z) = xy + z^2$ et $f_2(x,y,z) = xe^z$ ont des dérivées partielles continues partout sur $\\mathbb{R}^3$, donc $f \\in \\mathcal{C}^1(\\mathbb{R}^3)$, et par conséquent $f$ est <strong>différentiable sur $\\mathbb{R}^3$</strong>.<br>En $\\mathbf{a} = (a,b,c)$ :<br>$$J_f(a,b,c) = \\begin{pmatrix} \\partial_x f_1 & \\partial_y f_1 & \\partial_z f_1 \\\\ \\partial_x f_2 & \\partial_y f_2 & \\partial_z f_2 \\end{pmatrix}_{(a,b,c)} = \\mathbf{\\begin{pmatrix} b & a & 2c \\\\ e^c & 0 & a e^c \\end{pmatrix}}$$</p>"
            },
            {
              "title": "(3) & (4) Expression de d_a f(v) et calcul en (1,0,1)",
              "content": "<p>• Pour $\\mathbf{v} = (v_1, v_2, v_3) \\in \\mathbb{R}^3$ :<br>$$d_{\\mathbf{a}}f(\\mathbf{v}) = J_f(\\mathbf{a})\\begin{pmatrix} v_1 \\\\ v_2 \\\\ v_3 \\end{pmatrix} = \\mathbf{\\big(b v_1 + a v_2 + 2c v_3, \\; e^c v_1 + a e^c v_3\\big)}$$<br>• En $\\mathbf{a} = (1,0,1)$ et $\\mathbf{v} = (1,2,-1)$ :<br>$$D_{(1,2,-1)}f(1,0,1) = d_{(1,0,1)}f(1,2,-1) = \\big(0(1) + 1(2) + 2(-1), \\; e(1) + e(-1)\\big) = \\mathbf{(0, 0)}$$</p>"
            }
          ]
        },
        {
          "id": "s14_ex3",
          "name": "TD 14 • Ex 3 : Dérivée Directionnelle — Vecteur Quelconque v vs Vecteur Unitaire u",
          "subtitle": "f(x,y) = x²y + xy², a=(1,2), v=(3,-4) ve geometrik yorum",
          "tag": "TD 14 • FİNAL",
          "concepts": [
            "derivees_partielles_directionnelles",
            "matrice_jacobienne_gradient"
          ],
          "enonce": "<p><strong>TD 14 • Exercice 3 :</strong> Soit $f(x,y) = x^2y + xy^2$, $\\mathbf{a}=(1,2)$ et $\\mathbf{v}=(3,-4)$.<br>(1) Calculer $D_{\\mathbf{v}}f(\\mathbf{a})$ par la définition. (2) Justifier la différentiabilité et déterminer $d_{\\mathbf{a}}f$. (3) Retrouver $D_{\\mathbf{v}}f(\\mathbf{a})$ via $d_{\\mathbf{a}}f$. (4) Déterminer le vecteur unitaire $\\mathbf{u}$ de même sens que $\\mathbf{v}$ et calculer $D_{\\mathbf{u}}f(\\mathbf{a})$. (5) Comparer et interpréter géométriquement.</p>",
          "hint": "‖v‖ = √(3²+(-4)²) = 5! D_v f(a) = ‖v‖ D_u f(a) bağlantısını ve birim mesafe başına eğim yorumunu mutlaka yaz!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) Calcul par la définition",
              "content": "<p>On a $f(1,2) = 1^2(2) + 1(2^2) = 6$, et :<br>$$\\begin{aligned} f(1+3t, 2-4t) &= (1+3t)(2-4t)\\big[(1+3t)+(2-4t)\\big] \\\\ &= (2 + 2t - 12t^2)(3 - t) = 6 + 4t - 38t^2 + 12t^3 \\end{aligned}$$<br>Donc :<br>$$D_{\\mathbf{v}}f(1,2) = \\lim_{t\\to 0} \\frac{f(1+3t, 2-4t) - 6}{t} = \\lim_{t\\to 0}(4 - 38t + 12t^2) = \\mathbf{4}$$</p>"
            },
            {
              "title": "(2), (3), (4) & (5) Différentielle, vecteur unitaire u et interprétation",
              "content": "<p>• <strong>(2)</strong> $f$ est polynomiale donc de classe $\\mathcal{C}^1$ (différentiable) sur $\\mathbb{R}^2$.<br>$\\partial_x f(x,y) = 2xy + y^2 \\implies \\partial_x f(1,2) = 8$, et $\\partial_y f(x,y) = x^2 + 2xy \\implies \\partial_y f(1,2) = 5$.<br>Donc $d_{(1,2)}f(h,k) = \\mathbf{8h + 5k}$.<br>• <strong>(3)</strong> $D_{\\mathbf{v}}f(1,2) = d_{(1,2)}f(3,-4) = 8(3) + 5(-4) = 24 - 20 = \\mathbf{4}$.<br>• <strong>(4)</strong> $\\|\\mathbf{v}\\| = \\sqrt{3^2 + (-4)^2} = 5$, donc $\\mathbf{u} = \\frac{\\mathbf{v}}{5} = \\left(\\frac{3}{5}, -\\frac{4}{5}\\right)$ et :<br>$$D_{\\mathbf{u}}f(1,2) = \\frac{1}{5}D_{\\mathbf{v}}f(1,2) = \\mathbf{\\frac{4}{5} = 0.8}$$<br>• <strong>(5) Comparaison &amp; Interprétation :</strong> $D_{\\mathbf{v}}f(\\mathbf{a}) = \\|\\mathbf{v}\\| D_{\\mathbf{u}}f(\\mathbf{a}) = 5 D_{\\mathbf{u}}f(\\mathbf{a})$. Géométriquement, $D_{\\mathbf{u}}f(1,2) = 0.8 > 0$ représente la <strong>pente réelle</strong> (taux de variation par unité de longueur) de la surface $z = f(x,y)$ en $(1,2)$ dans la direction $\\mathbf{u}$ : la fonction croît à raison de $0.8$ unité par unité de distance parcourue. $D_{\\mathbf{v}}f(1,2) = 4$ est multiplié par la norme (vitesse) $\\|\\mathbf{v}\\| = 5$.</p>"
            }
          ]
        },
        {
          "id": "s14_ex4",
          "name": "TD 14 • Ex 4 : Comparaison de Deux Contre-Exemples — x³y/(x⁶+y²) vs x²y/(x²+y²)",
          "subtitle": "Süreklilik, kısmi/yönlü türevler ve diferansiyellenebilirlik karşılaştırması",
          "tag": "TD 14 • KLASİK TUZAK",
          "concepts": [
            "differentiabilite_classe_c1",
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>TD 14 • Exercice 4 :</strong> Étudier en $(0,0)$ continuité, dérivées partielles, dérivées directionnelles et différentiabilité pour :<br>$f(x,y) = \\dfrac{x^3y}{x^6+y^2}$ et $g(x,y) = \\dfrac{x^2y}{x^2+y^2}$ ($(x,y)\\neq(0,0)$, nulles en $(0,0)$). Quelles conclusions en tirer ?</p>",
          "hint": "f için y = x³ yolu f(x,x³) = 1/2 ≠ 0 verir (sürekli değil!), ama TÜM yönlü türevleri 0'dır! g ise süreklidir ama yönlü türevi lineer değildir!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Étude de f(x,y) = x³y / (x⁶ + y²)",
              "content": "<p>(1) <strong>NON continue en $(0,0)$ :</strong> Le long de la courbe $y = x^3$ ($x \\neq 0$), $f(x, x^3) = \\dfrac{x^6}{x^6+x^6} = \\dfrac{1}{2} \\neq 0 = f(0,0)$.<br>(2) <strong>Dérivées partielles :</strong> $f(t,0) = f(0,t) = 0 \\implies \\partial_x f(0,0) = \\partial_y f(0,0) = 0$.<br>(3) <strong>Dérivées directionnelles :</strong> Pour $\\mathbf{v}=(v_1,v_2)\\neq(0,0)$ : si $v_2 = 0$, c'est $0$ ; si $v_2 \\neq 0$ :<br>$$\\frac{f(tv_1, tv_2)}{t} = \\frac{t^4 v_1^3 v_2}{t(t^6 v_1^6 + t^2 v_2^2)} = \\frac{t v_1^3 v_2}{t^4 v_1^6 + v_2^2} \\xrightarrow[t\\to 0]{} \\mathbf{0}$$<br>Toutes les dérivées directionnelles existent et valent $0$ !<br>(4) <strong>NON différentiable en $(0,0)$</strong> (car non continue en $(0,0)$).</p>"
            },
            {
              "title": "Étude de g(x,y) = x²y / (x² + y²) et conclusions",
              "content": "<p>• Pour $g$ (cf. TD 13 Ex 5) : (1) <strong>Continue</strong> ($|g(x,y)| \\le |y| \\to 0$), (2) $\\partial_x g(0,0) = \\partial_y g(0,0) = 0$, (3) $D_{(v_1,v_2)}g(0,0) = \\dfrac{v_1^2 v_2}{v_1^2 + v_2^2}$ existe pour tout $\\mathbf{v}\\neq \\mathbf{0}$, (4) <strong>NON différentiable</strong> car $\\mathbf{v} \\mapsto D_{\\mathbf{v}}g(0,0)$ n'est pas linéaire ($D_{(1,1)}g(0,0) = 1/2 \\neq 0$).<br>• <strong>Conclusions :</strong><br>1. L'existence de toutes les dérivées directionnelles (même toutes nulles, cas de $f$) <strong>n'implique même pas la continuité</strong>.<br>2. La continuité + l'existence de toutes les dérivées directionnelles (cas de $g$) <strong>n'impliquent pas la différentiabilité</strong>.</p>"
            }
          ]
        },
        {
          "id": "s14_ex5",
          "name": "TD 14 • Ex 5 : Contre-Exemple #3 — Différentiable en (0,0) MAIS PAS de Classe C¹ ! ★ FİNAL",
          "subtitle": "f(x,y) = x² sin(1/x) + y² (x ≠ 0), y² (x = 0)",
          "tag": "TD 14 • ÇOK ÖNEMLİ",
          "concepts": [
            "differentiabilite_classe_c1"
          ],
          "enonce": "<p><strong>TD 14 • Exercice 5 :</strong> Soit $f(x,y) = \\begin{cases} x^2\\sin(1/x) + y^2, & x \\neq 0 \\\\ y^2, & x = 0 \\end{cases}$.<br>(1) Calculer les dérivées partielles en tout point de $\\mathbb{R}^2$. (2) Si $f$ est différentiable en $(0,0)$, quelle doit être sa différentielle ? (3) Montrer par la définition que $f$ est différentiable en $(0,0)$. (4) Étudier la continuité des dérivées partielles en $(0,0)$. (5) $f$ est-elle de classe $\\mathcal{C}^1$ sur $\\mathbb{R}^2$ ?</p>",
          "hint": "Tanım testinde |x² sin(1/x) + y²| ≤ x² + y² yazıp √(x²+y²)'ye bölünce doğrudan √(h²+k²) → 0 çıkar! Ama ∂f/∂x'teki -cos(1/x) terimi 0'da süreksizdir!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) & (2) Dérivées partielles sur ℝ² et différentielle candidate",
              "content": "<p>• Pour $x \\neq 0$ :<br>$$\\frac{\\partial f}{\\partial x}(x,y) = 2x\\sin\\left(\\frac{1}{x}\\right) - \\cos\\left(\\frac{1}{x}\\right), \\qquad \\frac{\\partial f}{\\partial y}(x,y) = 2y$$<br>• Pour $x = 0$ (par la définition) :<br>$$\\frac{\\partial f}{\\partial x}(0,y) = \\lim_{h\\to 0} \\frac{(h^2\\sin(1/h) + y^2) - y^2}{h} = \\lim_{h\\to 0} h\\sin\\left(\\frac{1}{h}\\right) = 0, \\qquad \\frac{\\partial f}{\\partial y}(0,y) = 2y$$<br>• <strong>(2)</strong> En $(0,0)$, $\\partial_x f(0,0) = 0$ et $\\partial_y f(0,0) = 0$, donc si $f$ est différentiable en $(0,0)$, sa différentielle est nécessairement $\\mathbf{d_{(0,0)}f = 0}$.</p>"
            },
            {
              "title": "(3), (4) & (5) Différentiabilité en (0,0) mais échec de la classe C¹",
              "content": "<p>• <strong>(3) Différentiable en $(0,0)$ :</strong> Pour tout $(h,k) \\neq (0,0)$ (que $h=0$ ou $h\\neq 0$, puisque $|\\sin(1/h)| \\le 1$) :<br>$$|f(h,k) - f(0,0) - 0| \\le h^2 + k^2 \\implies 0 \\le \\frac{|f(h,k) - f(0,0) - 0|}{\\sqrt{h^2+k^2}} \\le \\sqrt{h^2+k^2} \\xrightarrow[(h,k)\\to(0,0)]{} 0$$<br>Donc $f$ est <strong>différentiable en $(0,0)$</strong> (et même sur tout $\\mathbb{R}^2$ !).<br>• <strong>(4) Continuité des dérivées partielles :</strong> $\\partial_y f(x,y) = 2y$ est continue en $(0,0)$. En revanche, le long de $y = 0$ ($x \\neq 0$), $\\partial_x f(x,0) = 2x\\sin(1/x) - \\cos(1/x)$ n'admet <strong>pas de limite</strong> quand $x \\to 0$ (car $2x\\sin(1/x)\\to 0$ mais $\\cos(1/x)$ oscille entre $-1$ et $1$). Donc $\\partial_x f$ n'est <strong>pas continue</strong> en $(0,0)$.<br>• <strong>(5) Conclusion :</strong> $f$ n'est <strong>pas de classe $\\mathcal{C}^1$</strong> sur $\\mathbb{R}^2$ (la réciproque « différentiable $\\implies \\mathcal{C}^1$ » est fausse !).</p>"
            }
          ]
        },
        {
          "id": "s14_ex6",
          "name": "TD 14 • Ex 6 : Approximation Affine de ln(x² + y²)",
          "subtitle": "Tanım kümesi, (1,1)'de diferansiyel, T_a f ve ln((1.02)² + (0.99)²) tahmini",
          "tag": "TD 14 • FİNAL",
          "concepts": [
            "approximation_affine_plan_tangent"
          ],
          "enonce": "<p><strong>TD 14 • Exercice 6 :</strong> Considérons $f(x,y) = \\ln(x^2+y^2)$.<br>(1) Déterminer $D_f$ et justifier la différentiabilité. (2) Déterminer $d_{(1,1)}f$. (3) Déterminer son approximation affine $T_{\\mathbf{a}}f$. (4) En déduire une valeur approchée de $\\ln((1.02)^2 + (0.99)^2)$.</p>",
          "hint": "x² + y² > 0 ⟺ (x,y) ≠ (0,0)! (1,1)'de her iki kısmi türev tam 1 çıkar: çok temiz hesap!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1) & (2) Domaine et différentielle en (1,1)",
              "content": "<p>• <strong>(1)</strong> $x^2 + y^2 > 0 \\iff (x,y) \\neq (0,0)$, donc $D_f = \\mathbb{R}^2 \\setminus \\{(0,0)\\}$ (ouvert). Comme composition de $(x,y)\\mapsto x^2+y^2$ (de classe $\\mathcal{C}^1$ à valeurs $>0$) et de $\\ln$ ($\\mathcal{C}^1$ sur $]0,+\\infty[$), $f \\in \\mathcal{C}^1(D_f)$, donc $f$ est <strong>différentiable sur $D_f$</strong>.<br>• <strong>(2)</strong> $\\dfrac{\\partial f}{\\partial x} = \\dfrac{2x}{x^2+y^2}$ et $\\dfrac{\\partial f}{\\partial y} = \\dfrac{2y}{x^2+y^2}$. En $\\mathbf{a}=(1,1)$ : $\\partial_x f(1,1) = 1$, $\\partial_y f(1,1) = 1$.<br>$$d_{(1,1)}f(h,k) = \\mathbf{h + k}$$</p>"
            },
            {
              "title": "(3) & (4) Approximation affine et estimation numérique",
              "content": "<p>• <strong>(3)</strong> Avec $f(1,1) = \\ln 2$ :<br>$$T_{(1,1)}f(x,y) = f(1,1) + (x-1) + (y-1) = \\mathbf{\\ln 2 + x + y - 2}$$<br>• <strong>(4)</strong> Pour $(x,y) = (1.02, 0.99)$, on a $(h,k) = (0.02, -0.01)$ :<br>$$\\ln\\big((1.02)^2 + (0.99)^2\\big) \\approx \\ln 2 + 0.02 - 0.01 = \\mathbf{\\ln 2 + 0.01} \\approx 0.6931 + 0.01 = \\mathbf{0.7031}$$</p>"
            }
          ]
        },
        {
          "id": "s14_ex7",
          "name": "TD 14 • Ex 7 : Gradient, Plan Tangent & Vecteur Normal",
          "subtitle": "f(x,y) = x²y² - x, P=(2,1,2) teğet düzlemi ve f(1.9, 1.1) tahmini",
          "tag": "TD 14 • FİNAL",
          "concepts": [
            "approximation_affine_plan_tangent",
            "matrice_jacobienne_gradient"
          ],
          "enonce": "<p><strong>TD 14 • Exercice 7 :</strong> Soit $f(x,y) = x^2y^2 - x$.<br>(1) Calculer $\\nabla f(2,1)$. (2) Déterminer l'équation du plan tangent au graphe en $P=(2,1,2)$. (3) Donner un vecteur normal à ce plan. (4) Utiliser l'approximation affine pour estimer $f(1.9, 1.1)$.</p>",
          "hint": "Teğet düzlem: z = f(2,1) + ∂_x f(2,1)(x-2) + ∂_y f(2,1)(y-1). Normal vektör için hepsini tek tarafa topla: ax + by - z = d ⟹ N = (a, b, -1)!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1), (2) & (3) Gradient, plan tangent et vecteur normal",
              "content": "<p>• <strong>(1)</strong> $\\partial_x f(x,y) = 2xy^2 - 1$ et $\\partial_y f(x,y) = 2x^2y$. En $(2,1)$ : $f(2,1) = 4 - 2 = 2$ et :<br>$$\\nabla f(2,1) = \\mathbf{(3, 8)}$$<br>• <strong>(2) Plan tangent en $P=(2,1,2)$ :</strong><br>$$z = 2 + 3(x - 2) + 8(y - 1) \\iff \\mathbf{z = 3x + 8y - 12} \\iff 3x + 8y - z = 12$$<br>• <strong>(3) Vecteur normal :</strong> $\\mathbf{N} = \\mathbf{(3, 8, -1)}$ (ou tout multiple non nul, par ex. $(-3, -8, 1)$).</p>"
            },
            {
              "title": "(4) Estimation de f(1.9, 1.1)",
              "content": "<p>Avec $(h,k) = (1.9 - 2, \\; 1.1 - 1) = (-0.1, \\; 0.1)$ :<br>$$f(1.9, 1.1) \\approx 2 + 3(-0.1) + 8(0.1) = 2 - 0.3 + 0.8 = \\mathbf{2.5}$$</p>"
            }
          ]
        },
        {
          "id": "s14_ex8",
          "name": "TD 14 • Ex 8 : Plaque Métallique — Gradient, Courbe de Niveau & Mouvement Tangent ★ FİNAL",
          "subtitle": "T(x,y) = 100 - x² - 2y², A=(2,3) — en hızlı artış/azalış, elips ve teğet boyunca sabitlik testi",
          "tag": "TD 14 • ÇOK ÖNEMLİ",
          "concepts": [
            "matrice_jacobienne_gradient",
            "lignes_niveau_domaine"
          ],
          "enonce": "<p><strong>TD 14 • Exercice 8 :</strong> $T(x,y) = 100 - x^2 - 2y^2$ au point $A = (2,3)$.<br>(1) Température et gradient en $A$. (2) Directions unitaires de plus forte croissance et décroissance. (3) Taux de variation correspondants. (4) Directions unitaires de variation nulle au 1er ordre. (5)-(6) Courbe de niveau passant par $A$ et disposition géométrique. (7) Si l'on se déplace en ligne droite suivant une de ces directions nulles, $T$ reste-t-elle constante ? Justifier par un calcul.</p>",
          "hint": "7. şık muhteşem sınav sorusu! Teğet doğru γ(t) = A + t·w boyunca T(γ(t))'yi açtığında t'li terim 0 olur (1. mertebeden sabit!), AMA -11t²/10 terimi kalır ⟹ sıcaklık azalır!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(1), (2) & (3) Gradient, directions extrêmes et taux de variation",
              "content": "<p>• <strong>(1)</strong> $T(2,3) = 100 - 4 - 18 = \\mathbf{78}$. $\\nabla T(x,y) = (-2x, -4y) \\implies \\nabla T(2,3) = \\mathbf{(-4, -12)}$.<br>Sa norme vaut $\\|\\nabla T(A)\\| = \\sqrt{16 + 144} = \\sqrt{160} = \\mathbf{4\\sqrt{10}}$.<br>• <strong>(2) Directions unitaires :</strong><br>- Plus forte croissance : $\\mathbf{u}_+ = \\dfrac{\\nabla T(A)}{\\|\\nabla T(A)\\|} = \\mathbf{\\left(-\\dfrac{1}{\\sqrt{10}}, \\; -\\dfrac{3}{\\sqrt{10}}\\right)}$.<br>- Plus forte décroissance : $\\mathbf{u}_- = -\\mathbf{u}_+ = \\mathbf{\\left(\\dfrac{1}{\\sqrt{10}}, \\; \\dfrac{3}{\\sqrt{10}}\\right)}$.<br>• <strong>(3) Taux de variation :</strong> $D_{\\mathbf{u}_+}T(A) = \\mathbf{+4\\sqrt{10}}$ et $D_{\\mathbf{u}_-}T(A) = \\mathbf{-4\\sqrt{10}}$.</p>"
            },
            {
              "title": "(4), (5) & (6) Directions nulles et courbe de niveau",
              "content": "<p>• <strong>(4) Variation nulle au 1er ordre :</strong> $\\mathbf{w} = (w_1, w_2)$ unitaire orthogonal à $(-4, -12) \\iff -4w_1 - 12w_2 = 0 \\iff w_1 = -3w_2$. Avec $w_1^2+w_2^2 = 1 \\implies 10w_2^2 = 1$ :<br>$$\\mathbf{w}_1 = \\left(\\frac{3}{\\sqrt{10}}, \\; -\\frac{1}{\\sqrt{10}}\\right), \\qquad \\mathbf{w}_2 = \\left(-\\frac{3}{\\sqrt{10}}, \\; \\frac{1}{\\sqrt{10}}\\right)$$<br>• <strong>(5)-(6) Courbe de niveau $L_{78}$ :</strong> $100 - x^2 - 2y^2 = 78 \\iff \\mathbf{\\dfrac{x^2}{22} + \\dfrac{y^2}{11} = 1}$. C'est une <strong>ellipse</strong> centrée à l'origine, de demi-axes $\\sqrt{22}$ (horizontal) et $\\sqrt{11}$ (vertical). En $A=(2,3)$, $\\nabla T(A) = (-4,-12)$ est normal à l'ellipse et pointe vers l'intérieur (vers $(0,0)$ où $T=100$ est max) ; $\\mathbf{w}_1, \\mathbf{w}_2$ sont tangents à l'ellipse.</p>"
            },
            {
              "title": "(7) Déplacement en ligne droite le long de la tangente : T reste-t-elle constante ?",
              "content": "<p>Paramétrons la droite passant par $A$ de direction $\\mathbf{w}_1$ : $\\gamma(t) = \\left(2 + \\frac{3t}{\\sqrt{10}}, \\; 3 - \\frac{t}{\\sqrt{10}}\\right)$. Calculons $T(\\gamma(t))$ :<br>$$\\begin{aligned} T(\\gamma(t)) &= 100 - \\left(2 + \\frac{3t}{\\sqrt{10}}\\right)^2 - 2\\left(3 - \\frac{t}{\\sqrt{10}}\\right)^2 \\\\ &= 100 - \\left(4 + \\frac{12t}{\\sqrt{10}} + \\frac{9t^2}{10}\\right) - 2\\left(9 - \\frac{6t}{\\sqrt{10}} + \\frac{t^2}{10}\\right) \\\\ &= \\mathbf{78 - \\frac{11}{10}t^2} \\end{aligned}$$<br><strong>Réponse : NON !</strong> Le terme linéaire en $t$ s'annule bien (variation nulle <em>au premier ordre</em>), mais le terme d'ordre 2 vaut $-\\frac{11}{10}t^2 < 0$ pour tout $t \\neq 0$ : la température <strong>diminue</strong> dès qu'on s'éloigne de $A$ car la droite tangente quitte l'ellipse vers l'extérieur (zones plus froides) !</p>"
            }
          ]
        }
      ]
    },
    "seriler_mod15": {
      "id": "seriler_mod15",
      "title": "Modül 15: 🏆 Quiz 2 Corrigé & 16 Aralık Rattrapage (Resmi Sınav Arşivi) ★ FİNAL",
      "shortTitle": "🏆 Quiz 2 & Rattrapage Arşivi",
      "badge": "RESMİ SINAVLAR",
      "breadcrumb": "MAT201 > Modül 15 > Resmi Sınavlar",
      "description": "4 Aralık Quiz 2 resmi çözümü (Q1–Q2) ve 16 Aralık 2026 Mazeret/Rattrapage sınavının tüm 5 sorusu (100 puan) — Meral Tosun'un en güncel sınav formatı ve tuzaklarıyla!",
      "concepts": [
        "lignes_niveau_domaine",
        "limites_plusieurs_variables",
        "normes_equivalentes_rn"
      ],
      "theoryPages": [
        {
          "title": "1. Meral Tosun Final DNA'sı & Sınav Stratejisi",
          "html": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(245,158,11,0.16), rgba(239,68,68,0.12)); border-left: 4px solid var(--accent-amber); border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">🏆 RESMİ SINAV ARŞİVİ — Quiz 2 Corrigé (4 Aralık) &amp; Rattrapage (16 Aralık 2026)</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">Prof. Dr. Meral Tosun'un birebir bu dönem sorduğu son iki resmi sınavın tam çözümleri — Finalin DNA'sı burada!</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">🔍 MERAL TOSUN FİNAL DNA'SI (4 Aralık Quiz 2 + 16 Aralık Rattrapage Analizi)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Kesin gelecek 5 soru kalıbı:</strong>\n        <ol>\n          <li><strong>Sayısal Seri + Parametre veya $\\ln(1 + (-1)^n/n^\\alpha)$ Taylor tuzağı</strong> (Rattrapage Q1 &amp; Q2 — 35 puan!).</li>\n          <li><strong>Fonksiyon Serisi tam paketi (CVS → CVN → CVU → Süreklilik/$\\mathcal{C}^1$ → Fonksiyonel denklem / Limit)</strong> (Rattrapage Q3 — 25 puan!).</li>\n          <li><strong>Kuvvet Serisi tam paketi ($R$, uç noktalar, yakınsaklık/mutlak yakınsaklık kümesi, CVN &amp; süreklilik, $\\mathcal{C}^\\infty$ &amp; $S'(x)$)</strong> (Quiz 2 Q2 &amp; Rattrapage Q5!).</li>\n          <li><strong>Çok Değişkenli Tanım Kümesi (\"Açık mı?\" ispatı!) + Seviye Eğrileri + $(0,0)$ Limit Tuzağı</strong> (Quiz 2 Q1 &amp; Rattrapage Q4 — özellikle $x^3/(x^2-y^2)$ tuzağına dikkat!).</li>\n          <li><strong>Finalin Yeni Yıldızı (TD 13–14):</strong> Kısmi/yönlü türev, diferansiyellenebilirlik/$\\mathcal{C}^1$ testi, Jakobiyen/gradyan, teğet düzlem ve afin yaklaşım!</li>\n        </ol>\n      </li>\n      <li><strong>Sınav kuralı hatırlatması:</strong> Her sınav kapağının ilk maddesi: <em>« Toute réponse correcte non justifiée n'obtiendra aucun crédit. »</em> Kullanılan teoremin adını (d'Alembert, Cauchy, CSSA/Leibniz, gendarmes, $\\mathcal{C}^1 \\implies$ différentiable) mutlaka yaz!</li>\n    </ul>\n  </div>\n</div>\n"
        }
      ],
      "theoryContent": "\n<div class=\"chapter-banner\" style=\"background: linear-gradient(135deg, rgba(245,158,11,0.16), rgba(239,68,68,0.12)); border-left: 4px solid var(--accent-amber); border-radius: 6px; padding: 16px 20px; margin-bottom: 20px;\">\n  <h2 style=\"font-size: 1.32rem; margin: 0; color: var(--text-main); font-weight: 700;\">🏆 RESMİ SINAV ARŞİVİ — Quiz 2 Corrigé (4 Aralık) &amp; Rattrapage (16 Aralık 2026)</h2>\n  <p style=\"margin: 6px 0 0; font-size: 0.92rem; color: var(--text-secondary);\">Prof. Dr. Meral Tosun'un birebir bu dönem sorduğu son iki resmi sınavın tam çözümleri — Finalin DNA'sı burada!</p>\n</div>\n\n<div class=\"theory-box thm\">\n  <div class=\"theory-box-title\">🔍 MERAL TOSUN FİNAL DNA'SI (4 Aralık Quiz 2 + 16 Aralık Rattrapage Analizi)</div>\n  <div class=\"theory-box-body\">\n    <ul>\n      <li><strong>Kesin gelecek 5 soru kalıbı:</strong>\n        <ol>\n          <li><strong>Sayısal Seri + Parametre veya $\\ln(1 + (-1)^n/n^\\alpha)$ Taylor tuzağı</strong> (Rattrapage Q1 &amp; Q2 — 35 puan!).</li>\n          <li><strong>Fonksiyon Serisi tam paketi (CVS → CVN → CVU → Süreklilik/$\\mathcal{C}^1$ → Fonksiyonel denklem / Limit)</strong> (Rattrapage Q3 — 25 puan!).</li>\n          <li><strong>Kuvvet Serisi tam paketi ($R$, uç noktalar, yakınsaklık/mutlak yakınsaklık kümesi, CVN &amp; süreklilik, $\\mathcal{C}^\\infty$ &amp; $S'(x)$)</strong> (Quiz 2 Q2 &amp; Rattrapage Q5!).</li>\n          <li><strong>Çok Değişkenli Tanım Kümesi (\"Açık mı?\" ispatı!) + Seviye Eğrileri + $(0,0)$ Limit Tuzağı</strong> (Quiz 2 Q1 &amp; Rattrapage Q4 — özellikle $x^3/(x^2-y^2)$ tuzağına dikkat!).</li>\n          <li><strong>Finalin Yeni Yıldızı (TD 13–14):</strong> Kısmi/yönlü türev, diferansiyellenebilirlik/$\\mathcal{C}^1$ testi, Jakobiyen/gradyan, teğet düzlem ve afin yaklaşım!</li>\n        </ol>\n      </li>\n      <li><strong>Sınav kuralı hatırlatması:</strong> Her sınav kapağının ilk maddesi: <em>« Toute réponse correcte non justifiée n'obtiendra aucun crédit. »</em> Kullanılan teoremin adını (d'Alembert, Cauchy, CSSA/Leibniz, gendarmes, $\\mathcal{C}^1 \\implies$ différentiable) mutlaka yaz!</li>\n    </ul>\n  </div>\n</div>\n",
      "exercises": [
        {
          "id": "s15_q2_1",
          "name": "Quiz 2 (4 Aralık) • Q1 (60p) : Domaine Ouvert ?, Hyperboles & Limites en (0,0)",
          "subtitle": "F(x,y) = (√(y-x²)/(x-1), ln(4-x²-y²)), g(x,y) = x²-y²-2x ve 2 limit sorusu (Resmi Corrigé)",
          "tag": "QUIZ 2 CORRIGÉ",
          "concepts": [
            "lignes_niveau_domaine",
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>Quiz 2 • Question 1 (60 pts) :</strong><br>(a) (15 pts) $F(x,y) = \\left(\\dfrac{\\sqrt{y-x^2}}{x-1}, \\, \\ln(4-x^2-y^2)\\right)$. Déterminer $D_F$. Est-il ouvert ?<br>(b) (15 pts) $g(x,y) = x^2 - y^2 - 2x$. Tracer les lignes de niveau $c = -2, -1, 0$. Pour quels $c\\in\\mathbb{R}$ est-ce non vide ?<br>(c) (30 pts) Étudier en $(0,0)$ : (i) $\\dfrac{x^3 y^2}{x^4+y^4}$ et (ii) $\\dfrac{x^3 y}{x^6+y^2}$.</p>",
          "hint": "Açık küme çürütmesi için sınırdan bir nokta seç: (0,0) ∈ D_F ama (0, -r/2) ∉ D_F! Seviye eğrilerinde tam kareye tamamla: (x-1)² - y² = c + 1!",
          "solTitle": "Resmi Çözüm (Corrigé)",
          "steps": [
            {
              "title": "(a) Domaine D_F et non-ouverture",
              "content": "<p>Conditions : $y - x^2 \\ge 0$, $x \\neq 1$ et $4 - x^2 - y^2 > 0$. Donc :<br>$$D_F = \\{(x,y) \\in \\mathbb{R}^2 \\mid y \\ge x^2, \\; x \\neq 1, \\; x^2 + y^2 < 4\\}$$<br><strong>Non ouvert :</strong> $(0,0) \\in D_F$. Or pour tout $r > 0$, $(0, -r/2) \\in B((0,0), r)$ mais $(0, -r/2) \\notin D_F$ car $-r/2 < 0$. Donc $(0,0)$ n'est pas un point intérieur de $D_F$, d'où $D_F$ n'est <strong>pas ouvert</strong>.</p>"
            },
            {
              "title": "(b) Lignes de niveau de g(x,y) = (x-1)² - y² - 1",
              "content": "<p>$L_c = \\{(x,y) \\in \\mathbb{R}^2 \\mid (x-1)^2 - y^2 = c + 1\\}$.<br>• $c = -2$ : $y^2 - (x-1)^2 = 1$ (hyperbole de centre $(1,0)$, sommets $(1, \\pm 1)$, axe vertical).<br>• $c = -1$ : $(x-1)^2 = y^2 \\iff$ deux droites $y = x - 1$ et $y = 1 - x$.<br>• $c = 0$ : $(x-1)^2 - y^2 = 1$ (hyperbole de centre $(1,0)$, sommets $(0,0)$ et $(2,0)$, axe horizontal).<br>• <strong>Non vide pour tout $c \\in \\mathbb{R}$ :</strong> si $c \\ge -1$, $(1+\\sqrt{c+1}, 0) \\in L_c$ ; si $c < -1$, $(1, \\sqrt{-c-1}) \\in L_c$.</p>"
            },
            {
              "title": "(c) Limites en (0,0)",
              "content": "<p>• <strong>(i)</strong> Comme $2x^2y^2 \\le x^4 + y^4$, pour $(x,y) \\neq (0,0)$ :<br>$$0 \\le \\left|\\frac{x^3 y^2}{x^4 + y^4}\\right| \\le \\frac{|x|}{2} \\xrightarrow[(x,y)\\to(0,0)]{} 0 \\implies \\text{limite} = \\mathbf{0}$$<br>• <strong>(ii)</strong> Sur $y = 0$ ($x\\neq 0$), le quotient vaut $0$. Sur $y = x^3$ ($x\\neq 0$), il vaut $\\frac{x^6}{2x^6} = \\frac{1}{2} \\neq 0$. Donc la limite <strong>n'existe pas</strong>.</p>"
            }
          ]
        },
        {
          "id": "s15_q2_2",
          "name": "Quiz 2 (4 Aralık) • Q2 (40p) : Série Entière Centrée en 2 (Resmi Corrigé)",
          "subtitle": "S(x) = Σ [(n+1)/(n²+1)] · (x-2)ⁿ / 3ⁿ — R, uç noktalar, C^∞ ve S'(x)",
          "tag": "QUIZ 2 CORRIGÉ",
          "concepts": [
            "lignes_niveau_domaine"
          ],
          "enonce": "<p><strong>Quiz 2 • Question 2 (40 pts) :</strong> Soit $S(x) = \\displaystyle\\sum_{n=1}^{+\\infty} \\frac{n+1}{n^2+1}\\frac{(x-2)^n}{3^n}$.<br>(a) Rayon de convergence $R$. (b) Étude aux extrémités. (c) Ensembles de convergence et de convergence absolue. (d) Justifier $S \\in \\mathcal{C}^\\infty(]-1,5[)$ et exprimer $S'(x)$ en série entière.</p>",
          "hint": "x=-1'de b_n = (n+1)/(n²+1) dizisinin azalan olduğunu b_n - b_{n+1} > 0 ile mutlaka göster (CSSA şartı!).",
          "solTitle": "Resmi Çözüm (Corrigé)",
          "steps": [
            {
              "title": "(a) & (b) Rayon de convergence R = 3 et étude aux bornes",
              "content": "<p>• Avec $a_n = \\dfrac{n+1}{3^n(n^2+1)}$, $\\left|\\dfrac{a_{n+1}}{a_n}\\right| = \\dfrac{1}{3}\\dfrac{n+2}{n+1}\\dfrac{n^2+1}{n^2+2n+2} \\to \\dfrac{1}{3} \\implies \\mathbf{R = 3}$. Intervalle ouvert : $|x-2| < 3 \\iff ]-1, 5[$.<br>• <strong>En $x = -1$ :</strong> $\\sum (-1)^n b_n$ avec $b_n = \\frac{n+1}{n^2+1} > 0$, $b_n \\to 0$, et $b_n - b_{n+1} = \\frac{n^2+3n}{(n^2+1)(n^2+2n+2)} > 0$. Converge par CSSA ; mais $b_n \\sim 1/n$ donc diverge absolument $\\implies$ <strong>convergence conditionnelle</strong>.<br>• <strong>En $x = 5$ :</strong> $\\sum \\frac{n+1}{n^2+1}$ diverge par équivalence avec $\\sum 1/n$.</p>"
            },
            {
              "title": "(c) & (d) Ensembles de convergence et dérivation terme à terme",
              "content": "<p>• <strong>(c)</strong> Ensemble de convergence : $\\mathbf{[-1, 5[}$. Ensemble de convergence absolue : $\\mathbf{]-1, 5[}$.<br>• <strong>(d)</strong> Par le théorème de dérivation des séries entières, $S \\in \\mathcal{C}^\\infty(]-1, 5[)$ et pour tout $x \\in ]-1, 5[$ :<br>$$S'(x) = \\sum_{n=1}^{+\\infty} \\frac{n(n+1)}{3^n(n^2+1)}(x-2)^{n-1} = \\sum_{k=0}^{+\\infty} \\frac{(k+1)(k+2)}{3^{k+1}(k^2+2k+2)}(x-2)^k$$<br>(même rayon de convergence $R = 3$).</p>"
            }
          ]
        },
        {
          "id": "s15_rat_q1",
          "name": "Rattrapage (16 Aralık) • Q1 (15p) : Série à Paramètre (nx/(2n+1))ⁿ",
          "subtitle": "Cauchy kök testi + x = ±2 uçlarında e^(-1/2) ≠ 0 kaba ıraksaklık tuzağı!",
          "tag": "RATTRAPAGE 2026",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>Rattrapage • Question 1 (15 pts) :</strong> Étudier la nature de la série $\\displaystyle\\sum_{n=1}^{+\\infty} \\left(\\frac{nx}{2n+1}\\right)^n$ suivant les valeurs du paramètre $x \\in \\mathbb{R}$.</p>",
          "hint": "n-inci kuvvet var → ilk refleks Cauchy kök testi! |x|=2 uçlarında (2n/(2n+1))ⁿ → e^(-1/2) ≠ 0 çıktığı için genel terim 0'a gitmez!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "Critère de Cauchy (racine n-ième)",
              "content": "<p>Posons $u_n = \\left(\\frac{nx}{2n+1}\\right)^n$. On calcule :<br>$$|u_n|^{1/n} = \\frac{n|x|}{2n+1} \\xrightarrow[n\\to+\\infty]{} \\frac{|x|}{2}$$<br>• Si $|x| < 2$ : $\\frac{|x|}{2} < 1 \\implies$ la série <strong>converge absolument</strong> (donc converge).<br>• Si $|x| > 2$ : $\\frac{|x|}{2} > 1 \\implies$ la série <strong>diverge</strong> ($|u_n| \\to +\\infty$).</p>"
            },
            {
              "title": "Cas critiques x = 2 et x = -2",
              "content": "<p>Pour $|x| = 2$ :<br>$$|u_n| = \\left(\\frac{2n}{2n+1}\\right)^n = \\left(1 + \\frac{1}{2n}\\right)^{-n} = \\exp\\left(-n\\ln\\left(1 + \\frac{1}{2n}\\right)\\right) \\xrightarrow[n\\to+\\infty]{} e^{-1/2} \\neq 0$$<br>Le terme général ne tend pas vers $0$ (divergence grossière) pour $x = 2$ comme pour $x = -2$.<br><strong>Conclusion :</strong> La série converge (absolument) si et seulement si $\\mathbf{x \\in ]-2, 2[}$, et diverge pour $|x| \\ge 2$.</p>"
            }
          ]
        },
        {
          "id": "s15_rat_q2",
          "name": "Rattrapage (16 Aralık) • Q2 (20p) : Piège DL — ln(1 + (-1)ⁿ/√n) vs ln(1 + (-1)ⁿ/(2n)) ★ FİNAL",
          "subtitle": "Taylor 2. terim tuzağı: biri ıraksar, diğeri koşullu yakınsar!",
          "tag": "RATTRAPAGE • KLASİK TUZAK",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>Rattrapage • Question 2 (20 pts) :</strong> Étudier la convergence (absolue ou conditionnelle) de :<br>(i) $\\displaystyle\\sum_{n=2}^{+\\infty} \\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right)$ &nbsp;&nbsp;&nbsp;&nbsp; (ii) $\\displaystyle\\sum_{n=2}^{+\\infty} \\ln\\left(1 + \\frac{(-1)^n}{2n}\\right)$.</p>",
          "hint": "İşaret değiştiren seride ASLA tek terimli denklik (u_n ~ (-1)ⁿ/√n) yapma! ln(1+t) = t - t²/2 + O(t³) açılımında ikinci terim -1/(2n) her şeyi bozar!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(i) ∑ ln(1 + (-1)ⁿ/√n) → DIVERGE !",
              "content": "<p>Attention : le terme général n'est pas de signe constant, on ne peut pas utiliser une simple équivalence ! On effectue un développement limité à l'ordre 2 :<br>$$\\ln\\left(1 + \\frac{(-1)^n}{\\sqrt{n}}\\right) = \\underbrace{\\frac{(-1)^n}{\\sqrt{n}}}_{a_n} \\underbrace{- \\frac{1}{2n}}_{b_n} + \\underbrace{O\\left(\\frac{1}{n^{3/2}}\\right)}_{c_n}$$<br>• $\\sum a_n$ converge (CSSA).<br>• $\\sum c_n$ converge absolument (comparaison à la série de Riemann $\\sum n^{-3/2}$, $3/2 > 1$).<br>• $\\sum b_n = -\\frac{1}{2}\\sum \\frac{1}{n}$ <strong>diverge</strong> (série harmonique).<br>La somme d'une série convergente et d'une série divergente est divergente : la série (i) <strong>DIVERGE</strong> !</p>"
            },
            {
              "title": "(ii) ∑ ln(1 + (-1)ⁿ/(2n)) → CONVERGENCE CONDITIONNELLE !",
              "content": "<p>Par développement limité :<br>$$u_n = \\ln\\left(1 + \\frac{(-1)^n}{2n}\\right) = \\frac{(-1)^n}{2n} - \\frac{1}{8n^2} + O\\left(\\frac{1}{n^3}\\right)$$<br>• $\\sum \\frac{(-1)^n}{2n}$ converge par le CSSA.<br>• $v_n = -\\frac{1}{8n^2} + O\\left(\\frac{1}{n^3}\\right)$ vérifie $|v_n| \\sim \\frac{1}{8n^2}$, donc $\\sum v_n$ converge absolument (Riemann, $2 > 1$).<br>Ainsi $\\sum u_n$ <strong>converge</strong>.<br>• <strong>Convergence absolue ?</strong> $|u_n| = \\left|\\ln\\left(1 + \\frac{(-1)^n}{2n}\\right)\\right| \\sim \\frac{1}{2n}$ (termes positifs, comparaison à la série harmonique divergente) $\\implies \\sum |u_n|$ diverge.<br>Conclusion : la série (ii) est <strong>conditionnellement convergente</strong>.</p>"
            }
          ]
        },
        {
          "id": "s15_rat_q3",
          "name": "Rattrapage (16 Aralık) • Q3 (25p) : Série de Fonctions (-1)ⁿ/(n+x) — Paket Soru ★ FİNAL",
          "subtitle": "CVS, CVN yok, CVU (Leibniz kalanı), C¹ türev, S(x)+S(x+1)=-1/(x+1) ve lim S(x)",
          "tag": "RATTRAPAGE • 25 PUAN",
          "concepts": [
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>Rattrapage • Question 3 (25 pts) :</strong> Soit $f_n(x) = \\dfrac{(-1)^n}{n+x}$ pour $n\\ge 1$, $x \\in [0,+\\infty[$.<br>(a) CVS sur $[0,+\\infty[$. (b) CVN sur $[0,+\\infty[$. (c) CVU sur $[0,+\\infty[$. (d) Continuité sur $[0,+\\infty[$ et $\\mathcal{C}^1$ sur $]0,+\\infty[$, exprimer $S'(x)$. (e) Montrer $S(x) + S(x+1) = -\\dfrac{1}{x+1}$. (f) Déterminer $\\lim_{x\\to+\\infty} S(x)$.</p>",
          "hint": "Alterne fonksiyon serisinin klasik 6'lı paketi! CVN yok (sup = 1/n), ama CVU VAR (CSSA kalanı |R_N(x)| ≤ 1/(N+1+x) ≤ 1/(N+1) → 0)!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(a), (b) & (c) CVS, CVN et CVU sur [0, +∞[",
              "content": "<p>• <strong>(a) CVS :</strong> Pour tout $x \\ge 0$ fixé, $a_n(x) = \\frac{1}{n+x}$ est positive, décroissante et tend vers $0$. Par le CSSA, $\\sum f_n(x)$ converge sur $[0,+\\infty[$.<br>• <strong>(b) CVN :</strong> $\\|f_n\\|_{\\infty, [0,+\\infty[} = \\sup_{x\\ge 0}\\frac{1}{n+x} = \\frac{1}{n}$. Comme $\\sum \\frac{1}{n}$ diverge, il n'y a <strong>pas de CVN</strong> sur $[0,+\\infty[$.<br>• <strong>(c) CVU :</strong> Par le théorème de majoration du reste du CSSA, pour tout $x \\ge 0$ et tout $N \\ge 1$ :<br>$$|R_N(x)| = \\left|\\sum_{n=N+1}^{+\\infty} \\frac{(-1)^n}{n+x}\\right| \\le \\frac{1}{N+1+x} \\le \\frac{1}{N+1}$$<br>Donc $\\|R_N\\|_{\\infty, [0,+\\infty[} \\le \\frac{1}{N+1} \\to 0$ : la série <strong>converge uniformément</strong> sur $[0,+\\infty[$ !</p>"
            },
            {
              "title": "(d) Continuité et classe C¹ (dérivation terme à terme)",
              "content": "<p>• Chaque $f_n$ est continue sur $[0,+\\infty[$ et $\\sum f_n$ converge uniformément sur $[0,+\\infty[$, donc $S$ est <strong>continue sur $[0,+\\infty[$</strong>.<br>• Chaque $f_n \\in \\mathcal{C}^1([0,+\\infty[)$ avec $f_n'(x) = \\dfrac{(-1)^{n+1}}{(n+x)^2}$. Pour tout $x \\ge 0$ :<br>$$|f_n'(x)| = \\frac{1}{(n+x)^2} \\le \\frac{1}{n^2}$$<br>Comme $\\sum \\frac{1}{n^2}$ converge (Riemann, $2>1$), $\\sum f_n'$ converge <strong>normalement</strong> (donc uniformément) sur $[0,+\\infty[$, a fortiori sur $]0,+\\infty[$. Par le théorème de dérivation terme à terme, $S \\in \\mathcal{C}^1(]0,+\\infty[)$ et :<br>$$S'(x) = \\mathbf{\\sum_{n=1}^{+\\infty} \\frac{(-1)^{n+1}}{(n+x)^2}}$$</p>"
            },
            {
              "title": "(e) & (f) Équation fonctionnelle et limite en +∞",
              "content": "<p>• <strong>(e)</strong> En posant $k = n + 1$ dans $S(x+1)$ (d'où $(-1)^n = (-1)^{k-1} = -(-1)^k$) :<br>$$S(x+1) = \\sum_{n=1}^{+\\infty} \\frac{(-1)^n}{(n+1)+x} = -\\sum_{k=2}^{+\\infty} \\frac{(-1)^k}{k+x}$$<br>Donc $S(x) + S(x+1) = \\dfrac{(-1)^1}{1+x} + \\sum_{n=2}^{+\\infty}\\frac{(-1)^n}{n+x} - \\sum_{k=2}^{+\\infty}\\frac{(-1)^k}{k+x} = \\mathbf{-\\dfrac{1}{x+1}}$.<br>• <strong>(f)</strong> Par majoration du CSSA (ou par le théorème d'interversion limite-somme grâce à la CVU) :<br>$$|S(x)| \\le \\frac{1}{1+x} \\xrightarrow[x\\to+\\infty]{} 0 \\implies \\mathbf{\\lim_{x\\to+\\infty} S(x) = 0}$$</p>"
            }
          ]
        },
        {
          "id": "s15_rat_q4",
          "name": "Rattrapage (16 Aralık) • Q4 (25p) : Domaine, Lignes de Niveau & Piège x³/(x²-y²) ★ FİNAL",
          "subtitle": "Kutupsalda r çarpımı seni kandırmasın: x³/(x²-y²)'nin (0,0)'da limiti YOKTUR!",
          "tag": "RATTRAPAGE • BÜYÜK TUZAK",
          "concepts": [
            "lignes_niveau_domaine",
            "limites_plusieurs_variables"
          ],
          "enonce": "<p><strong>Rattrapage • Question 4 (25 pts) :</strong><br>(a) (10 pts) $F(x,y) = \\left(\\dfrac{\\sqrt{4-x^2-y^2}}{\\ln(x+y)}, \\, \\ln(y-x^2)\\right)$. Domaine maximal $D_F$, graphique, ouvert ?<br>(b) (5 pts) $g(x,y) = x^2 + 2xy + y^2 - 2x - 2y$. Lignes de niveau $c = -2, -1, 0, 3$ et condition de non-vacuité.<br>(c) (10 pts) $f(x,y) = \\dfrac{x^3}{x^2-y^2}$ si $|x|\\neq|y|$, $0$ si $|x|=|y|$. Limite en $(0,0)$ ?</p>",
          "hint": "DİKKAT (c şıkkı)! Kutupsalda r·cos³θ/cos(2θ) gelir; cos(2θ) paydada 0'a gittiği için θ'ya göre SINIRLI DEĞİL! Tekillik doğrusu y = x'e yapışan y = x - x² yolunu seç!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(a) Domaine D_F et non-ouverture",
              "content": "<p>Conditions simultanées : $4 - x^2 - y^2 \\ge 0$, $x + y > 0$, $\\ln(x+y) \\neq 0 \\iff x + y \\neq 1$, et $y - x^2 > 0$.<br>$$D_F = \\{(x,y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 \\le 4, \\; x+y > 0, \\; x+y \\neq 1, \\; y > x^2\\}$$<br><strong>Non ouvert :</strong> Le point $(0,2)$ appartient à $D_F$ ($0+4 \\le 4$, $2>0$, $2\\neq 1$, $2>0$). Or pour tout $r>0$, $(0, 2+r/2) \\in B((0,2), r)$ mais $0^2 + (2+r/2)^2 > 4$, donc $(0, 2+r/2) \\notin D_F$. Ainsi $D_F$ n'est <strong>pas ouvert</strong>.</p>"
            },
            {
              "title": "(b) Lignes de niveau de g(x,y) = (x+y-1)² - 1",
              "content": "<p>$g(x,y) = (x+y)^2 - 2(x+y) = (x+y-1)^2 - 1$, donc $L_c : (x+y-1)^2 = c + 1$.<br>• $c = -2$ : $(x+y-1)^2 = -1 \\implies L_{-2} = \\emptyset$.<br>• $c = -1$ : $(x+y-1)^2 = 0 \\implies$ une droite : $x + y = 1$.<br>• $c = 0$ : $(x+y-1)^2 = 1 \\implies$ deux droites parallèles : $x+y = 2$ et $x+y = 0$.<br>• $c = 3$ : $(x+y-1)^2 = 4 \\implies$ deux droites parallèles : $x+y = 3$ et $x+y = -1$.<br><strong>Non vide $\\iff c \\ge -1$.</strong></p>"
            },
            {
              "title": "(c) Non-existence de la limite de x³/(x²-y²) en (0,0) — PIÈGE CLASSIQUE !",
              "content": "<p>• Le long de l'axe $y = 0$ ($x \\neq 0$) : $f(x,0) = \\dfrac{x^3}{x^2} = x \\xrightarrow[x\\to 0]{} 0$.<br>• Approchons $(0,0)$ près de la droite singulière $y = x$ en posant $y = x - x^2$ pour $0 < x < 1$ (on a bien $|y| < |x|$). Alors :<br>$$x^2 - y^2 = (x - y)(x + y) = x^2(2x - x^2) = x^3(2 - x)$$<br>D'où :<br>$$f(x, x - x^2) = \\frac{x^3}{x^3(2 - x)} = \\frac{1}{2 - x} \\xrightarrow[x\\to 0^+]{} \\mathbf{\\frac{1}{2} \\neq 0}$$<br>Les limites suivant deux chemins différents sont distinctes : <strong>la limite en $(0,0)$ n'existe pas !</strong></p>"
            }
          ]
        },
        {
          "id": "s15_rat_q5",
          "name": "Rattrapage (16 Aralık) • Q5 (15p) : Série Entière Σ (x-1)ⁿ / [n(n+1)]",
          "subtitle": "R = 1, [0, 2]'de CVN & süreklilik, S'(x) ve türev serisinin yakınsaklık kümesi [0, 2[",
          "tag": "RATTRAPAGE 2026",
          "concepts": [
            "lignes_niveau_domaine"
          ],
          "enonce": "<p><strong>Rattrapage • Question 5 (15 pts) :</strong> Soit $S(x) = \\displaystyle\\sum_{n=1}^{+\\infty} \\frac{(x-1)^n}{n(n+1)}$.<br>(a) Rayon de convergence $R$. (b) Domaines de convergence et de convergence absolue. (c) CVN sur son domaine de convergence et continuité de $S$. (d) Classe $\\mathcal{C}^\\infty$ et $S'(x)$. (e) Rayon et domaine de convergence de $S'(x)$.</p>",
          "hint": "S(x) her iki uçta da yakınsar ([0,2]), AMA türevini alınca 1/(n+1) kaldığı için S'(x)'in yakınsaklık kümesi [0,2['ye daralır (x=2'de ıraksar)!",
          "solTitle": "Ayrıntılı Sınav Çözümü",
          "steps": [
            {
              "title": "(a), (b) & (c) Rayon R = 1, domaine [0, 2], CVN et continuité",
              "content": "<p>• <strong>(a)</strong> $a_n = \\frac{1}{n(n+1)} \\implies \\frac{a_{n+1}}{a_n} = \\frac{n}{n+2} \\to 1 \\implies \\mathbf{R = 1}$. Intervalle ouvert : $|x-1| < 1 \\iff ]0, 2[$.<br>• <strong>(b)</strong> En $x=2$ : $\\sum \\frac{1}{n(n+1)}$ converge (comparaison à $\\sum 1/n^2$). En $x=0$ : $\\sum \\frac{(-1)^n}{n(n+1)}$ converge absolument.<br>Donc le domaine de convergence et le domaine de convergence absolue sont tous deux égaux à $\\mathbf{[0, 2]}$.<br>• <strong>(c)</strong> Pour tout $x \\in [0, 2]$, $|x-1| \\le 1$, donc $\\left|\\frac{(x-1)^n}{n(n+1)}\\right| \\le \\frac{1}{n(n+1)}$, terme général d'une série convergente. Il y a <strong>CVN (donc CVU) sur $[0, 2]$</strong>. Comme chaque terme est continu, $S$ est <strong>continue sur $[0, 2]$</strong>.</p>"
            },
            {
              "title": "(d) & (e) Classe C^∞, S'(x) et domaine de la série dérivée",
              "content": "<p>• <strong>(d)</strong> Par le théorème de dérivation des séries entières, $S \\in \\mathcal{C}^\\infty(]0, 2[)$ et pour tout $x \\in ]0, 2[$ :<br>$$S'(x) = \\sum_{n=1}^{+\\infty} \\frac{n(x-1)^{n-1}}{n(n+1)} = \\sum_{n=1}^{+\\infty} \\frac{(x-1)^{n-1}}{n+1} = \\mathbf{\\sum_{k=0}^{+\\infty} \\frac{(x-1)^k}{k+2}}$$<br>• <strong>(e)</strong> La série dérivée a le même rayon $\\mathbf{R = 1}$. Aux extrémités :<br>- En $x = 2$ : $\\sum \\frac{1}{k+2}$ diverge (série harmonique).<br>- En $x = 0$ : $\\sum \\frac{(-1)^k}{k+2}$ converge (CSSA).<br>Donc le domaine de convergence de $S'(x)$ est $\\mathbf{[0, 2[}$.</p>"
            }
          ]
        }
      ]
    }
  }
};
