(function (global) {
  'use strict';

  const gateView = document.getElementById('gate-view');
  const appView = document.getElementById('app-view');
  const gateForm = document.getElementById('gate-form');
  const gateInput = document.getElementById('gate-key-input');
  const gateError = document.getElementById('gate-error');
  const toggleVisBtn = document.getElementById('toggle-key-vis');
  const toastEl = document.getElementById('toast');
  const lightboxEl = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  let APP_DATA = null;
  let state = {
    uiNodeId: 1,
    partnerKey: 'maomao',
    promptType: 'all',
    promptCat: '全部',
    promptRatio: 'all',
    promptQuery: '',
    checklist: {}
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast((label || '內容') + '已複製到剪貼簿');
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast((label || '內容') + '已複製到剪貼簿');
    }
  }

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightboxEl.classList.remove('hidden');
  }

  function closeLightbox() {
    lightboxEl.classList.add('hidden');
    lightboxImg.src = '';
  }

  function initPreferences() {
    const savedTheme = localStorage.getItem('muse_theme') || 'light';
    const savedFont = localStorage.getItem('muse_font') || 'md';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.documentElement.setAttribute('data-font', savedFont);
  }

  function renderApp(data) {
    APP_DATA = data;
    gateView.classList.add('hidden');
    appView.classList.remove('hidden');

    appView.innerHTML = `
      <header class="topbar">
        <div class="wrap topbar-in">
          <a href="#top" class="brand">
            <span class="brand-mark">M</span>
            <span class="brand-text">
              <strong>Muse AI 教學實驗室</strong>
              <span>EDITORIAL STUDIO · 實戰教學與靈感庫</span>
            </span>
          </a>
          <nav class="nav-links" aria-label="主導覽">
            <a href="#overview">認識與改版</a>
            <a href="#interface">介面地圖</a>
            <a href="#partners">夥伴分眾</a>
            <a href="#video-lab">63秒短片工坊</a>
            <a href="#prompt-bank">100組提示詞</a>
            <a href="#safety">安心守則</a>
          </nav>
          <div class="toolbar-controls">
            <button type="button" class="icon-btn" id="btn-theme" title="切換明暗主題">🌙</button>
            <button type="button" class="icon-btn" data-font-set="sm" title="小字級">A-</button>
            <button type="button" class="icon-btn" data-font-set="md" title="標準字級">A</button>
            <button type="button" class="icon-btn" data-font-set="lg" title="大字級">A+</button>
            <button type="button" class="icon-btn" id="btn-lock" title="重新鎖定教學門禁">🔒</button>
          </div>
        </div>
      </header>

      <main id="top">
        <!-- HERO -->
        <section class="hero">
          <div class="wrap hero-grid">
            <div>
              <span class="eyebrow">暖陽手作研習誌 × 教學實戰整理</span>
              <h1 class="hero-title">
                把 <span class="hl">Muse.ai</span> 變成<br>你的備課與短片製作室
              </h1>
              <p class="hero-lead">
                結合 <strong>museai.tw</strong> 的分眾學習架構與四位夥伴插畫素材，加上實務課程中的「介面 17 熱點圖解、63 秒 3D Q 版教學短片公式、100 組攝影運鏡提示詞與安全守則」，重新編排成老師、行政與學習者都能立即上手的一站式教學中心。
              </p>
              <div class="hero-actions">
                <a href="#video-lab" class="btn-primary">🎬 開啟 63 秒短片生成器</a>
                <a href="#prompt-bank" class="btn-secondary">✨ 瀏覽 100 組提示詞庫</a>
                <a href="#interface" class="btn-secondary">🧭 互動探索介面地圖</a>
              </div>
              <div class="hero-metrics">
                <div class="metric-chip"><strong>17 點</strong><span>主介面與 9 大按鈕詳解</span></div>
                <div class="metric-chip"><strong>63 秒</strong><span>6 段式教學短片標準公式</span></div>
                <div class="metric-chip"><strong>100 組</strong><span>圖片＋影片實戰提示詞</span></div>
                <div class="metric-chip"><strong>4 夥伴</strong><span>果凍・小宇・毛毛・阿橘導覽</span></div>
              </div>
            </div>
            <div class="hero-visual">
              <span class="hero-visual-tag">素材源自 museai.tw 授權再編</span>
              <img src="assets/img/partners-group.webp" alt="水藍色果凍、太空人小宇、奶油色毛毛與橘色狐狸阿橘四位夥伴合照">
              <div class="hero-caption">
                <strong>學習總動員：從分眾入口升級為「做中學工作台」</strong><br>
                保留四位玩偶夥伴陪伴感，將原本外部跳轉手冊重新整合為介面操作、提示詞公式與課堂短片製作流程。
              </div>
            </div>
          </div>
        </section>

        <!-- OVERVIEW & ANALYSIS -->
        <section id="overview" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">01 / POSITIONING &amp; REDESIGN</div>
                <h2>三種 AI 怎麼選？與原站分析重編</h2>
              </div>
              <p class="sec-sub">先搞懂 Muse 與一般聊天 AI 的差別，以及我們如何將 museai.tw 重新編排為全新風格的教學中心。</p>
            </div>

            <div class="bento-3" style="margin-bottom:20px;">
              <article class="card">
                <span class="pill">網頁版 AI｜ChatGPT 等</span>
                <h3 style="margin:10px 0 8px;">一問一答的靈感助手</h3>
                <p style="margin:0 0 10px;color:var(--ink-soft);font-size:0.92rem;">在瀏覽器裡和大型語言模型對話，適合查資料、寫文章、想點子、改文字。</p>
                <p style="margin:0;font-size:0.84rem;color:var(--muted);"><strong>特點：</strong>打開就能用，但成品多半要自己複製、整理、貼到別的地方。</p>
              </article>
              <article class="card card-gold">
                <span class="pill pill-gold">桌機版｜Codex AI</span>
                <h3 style="margin:10px 0 8px;">住進專案夾的工程代理</h3>
                <p style="margin:0 0 10px;color:var(--ink-soft);font-size:0.92rem;">會讀檔案、改程式、執行指令並測試回報，適合寫程式、自動做影片專案與批次處理檔案。</p>
                <p style="margin:0;font-size:0.84rem;color:var(--muted);"><strong>特點：</strong>能真的動手改專案，但需要在正確資料夾內確認修改內容。</p>
              </article>
              <article class="card card-accent">
                <span class="pill pill-accent">個人雲端電腦代理｜Muse</span>
                <h3 style="margin:10px 0 8px;">直接把成品做好交給你</h3>
                <p style="margin:0 0 10px;color:var(--ink-soft);font-size:0.92rem;">擁有專屬虛擬電腦與記憶，經批准後能串接郵件、行事曆、雲端硬碟與主動排程提醒，直接做影片、簡報、講義。</p>
                <p style="margin:0;font-size:0.84rem;color:var(--muted);"><strong>核心定位：</strong>問問題用網頁版，改專案用 Codex，交代生活與教學工作用 Muse。</p>
              </article>
            </div>

            <div class="bento-2" style="margin-bottom:20px;">
              <div class="card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                  <strong>圖解：三種 AI 定位比較</strong>
                  <span class="pill">點擊圖片放大</span>
                </div>
                <div class="img-frame" data-zoom="assets/img/guide-3ai-compare.jpg" data-alt="網頁版 AI、桌機版 Codex AI 與 Muse 的原理應用特點比較">
                  <img src="assets/img/guide-3ai-compare.jpg" alt="三種 AI 比較圖表">
                  <span class="img-zoom-hint">🔍 放大檢視</span>
                </div>
              </div>
              <div class="card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                  <strong>圖解：3 步驟開始用 Muse AI</strong>
                  <span class="pill pill-forest">48 小時邀請碼領 10 億代幣</span>
                </div>
                <div class="img-frame" data-zoom="assets/img/guide-3steps.jpg" data-alt="開啟 muse.ai 登入、在 Chat 說出需求、檢查修改下載三步驟圖解">
                  <img src="assets/img/guide-3steps.jpg" alt="Muse AI 使用說明 3 步驟">
                  <span class="img-zoom-hint">🔍 放大檢視</span>
                </div>
              </div>
            </div>

            <details class="analysis-box">
              <summary class="analysis-summary">
                <span>📐 網站改版分析：原站 museai.tw 與本教學實驗室的編排比較（點擊展開）</span>
                <span class="pill pill-accent">設計解析</span>
              </summary>
              <div class="analysis-grid">
                <div style="overflow-x:auto;">
                  <table class="compare-table">
                    <thead>
                      <tr>
                        <th>設計維度</th>
                        <th>原站 museai.tw 設計</th>
                        <th>本教學網站重新編排設計</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>視覺風格</strong></td>
                        <td>深海軍藍 (#183153) + 水鴨青與琥珀黃，傳統教育入口站風格</td>
                        <td><strong>暖陽手作研習雜誌風</strong>：米白點陣格紋底色、赤陶橘與森林綠搭配襯線標題，支援深墨護眼與三段字級切換</td>
                      </tr>
                      <tr>
                        <td><strong>資訊架構</strong></td>
                        <td>單頁版本入口導覽站，點擊 10 張卡片跳轉至各身分獨立分頁</td>
                        <td><strong>一站式互動學習工作台</strong>：直接整併介面圖解、分眾提問公式、63 秒短片生成器與 100 組提示詞庫，免跳頁即學即用</td>
                      </tr>
                      <tr>
                        <td><strong>圖片應用</strong></td>
                        <td>四位玩偶夥伴與各身分頭像以 base64 內嵌於分眾卡片與角色互動區</td>
                        <td>全部 12 張獨立插畫本地化管理，結合 8 張課程實戰簡報與影片截圖，做為角色領航員與分鏡實例視覺化教材</td>
                      </tr>
                      <tr>
                        <td><strong>安全與門禁</strong></td>
                        <td>頁尾文字提示三條 AI 使用安全規則</td>
                        <td>除保留教學安全守則外，全站教學內容採用 <strong>PBKDF2 + AES-256-GCM</strong> 密文封裝，經瀏覽器原生 Web Crypto 驗證解鎖</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style="max-width:190px;text-align:center;">
                  <img src="assets/img/hero-museaitw-sign.webp" alt="原站高舉 museai.tw 木牌與夥伴插畫" style="border-radius:14px;border:1px solid var(--line);background:#fff;padding:6px;">
                  <small style="display:block;margin-top:6px;color:var(--muted);">原站代表主視覺素材</small>
                </div>
              </div>
            </details>
          </div>
        </section>

        <!-- INTERFACE MAP -->
        <section id="interface" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">02 / INTERFACE NAVIGATOR</div>
                <h2>互動式 Muse 介面地圖（17 熱點 × 9 大按鈕）</h2>
              </div>
              <p class="sec-sub">點選下方任一編號，立即掌握左側五大分頁、副聊天室分流、助理狀態頁與 Windows Chrome 擴充秘訣。</p>
            </div>

            <div class="ui-explorer">
              <div style="display:flex;flex-direction:column;gap:14px;">
                <div class="card" style="padding:14px;">
                  <strong style="display:block;margin-bottom:8px;">主介面 1–17 號區域對照圖</strong>
                  <div class="img-frame" data-zoom="assets/img/muse-ui-map.jpg" data-alt="Muse 主介面 1 到 17 號功能標註圖">
                    <img src="assets/img/muse-ui-map.jpg" alt="Muse 主介面一次看懂圖解">
                    <span class="img-zoom-hint">🔍 點擊放大對照號碼</span>
                  </div>
                </div>
                <div class="card" style="padding:14px;">
                  <strong style="display:block;margin-bottom:8px;">左側欄 9 大按鈕速查圖</strong>
                  <div class="img-frame" data-zoom="assets/img/guide-9buttons.jpg" data-alt="Muse AI 網頁版左邊 9 個按鈕說明">
                    <img src="assets/img/guide-9buttons.jpg" alt="Muse AI 左側 9 個按鈕圖解">
                    <span class="img-zoom-hint">🔍 放大檢視</span>
                  </div>
                </div>
              </div>

              <div>
                <div class="card">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                    <strong>點選編號查看功能詳解</strong>
                    <span class="pill pill-accent">快捷鍵：Ctrl+K / Cmd+K</span>
                  </div>
                  <div class="hotspot-grid" id="hotspot-grid"></div>
                  <div class="hotspot-detail" id="hotspot-detail"></div>
                </div>

                <div class="bento-2" style="margin-top:14px;">
                  <div class="card card-forest" style="padding:16px;">
                    <strong style="display:block;margin-bottom:6px;">🪟 Windows 用戶攻略</strong>
                    <p style="margin:0;font-size:0.86rem;color:var(--ink-soft);">Windows 無獨立桌面 App，直接用 Chrome 開啟 <code>muse.ai</code> 即為完整版，並安裝 Chrome 擴充功能協作。若遇檔案上傳失敗，可先暫時停用擴充功能再重試。</p>
                  </div>
                  <div class="card card-gold" style="padding:16px;">
                    <strong style="display:block;margin-bottom:6px;">🍎 Mac 用戶快捷密技</strong>
                    <p style="margin:0;font-size:0.86rem;color:var(--ink-soft);">可使用選單列圖示、<code>Option + 空白鍵</code> 叫出 Quick chat 小卡，以及長按 <code>fn</code> 鍵進行全域語音聽寫交辦。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- MASCOT ROLE NAVIGATOR -->
        <section id="partners" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">03 / PERSONAS &amp; PROMPT FORMULA</div>
                <h2>四位夥伴領航 × 好提問公式</h2>
              </div>
              <p class="sec-sub">保留原站四位玩偶夥伴設計，點選不同夥伴即可查看對應教育身分的實戰交辦句與練習任務。</p>
            </div>

            <div class="partner-tabs" id="partner-tabs"></div>
            <div class="role-panel" id="role-panel"></div>

            <div class="card" style="margin-top:18px;background:var(--surface-tint);">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;align-items:center;margin-bottom:10px;">
                <strong style="font-size:1.05rem;">💡 萬用「好提問公式」：角色 ＋ 目標 ＋ 細節 ＋ 格式</strong>
                <span class="pill pill-forest">四要素齊全，答案一次到位</span>
              </div>
              <div class="bento-2">
                <div style="background:var(--surface);padding:14px;border-radius:12px;border:1px solid var(--line);">
                  <span class="pill">❌ 這樣問有點可惜</span>
                  <ul style="margin:8px 0 0;padding-left:18px;font-size:0.88rem;color:var(--muted);">
                    <li>「幫我寫教案」—— 太模糊，AI 只能猜</li>
                    <li>「做一張圖」—— 沒說主題、風格與用途</li>
                    <li>一次塞五個要求 —— 答案容易顧此失彼</li>
                  </ul>
                </div>
                <div style="background:var(--surface);padding:14px;border-radius:12px;border:1.5px solid var(--forest);">
                  <span class="pill pill-forest">✅ 這樣問一次到位</span>
                  <p style="margin:8px 0 0;font-size:0.88rem;color:var(--ink-soft);">
                    <strong>角色：</strong>你是一位國小高年級導師<br>
                    <strong>目標＋細節：</strong>為「水的三態」設計 10 分鐘引起動機活動，要有生活例子<br>
                    <strong>格式：</strong>用條列呈現，最後給我一句提問作結尾
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 63s VIDEO WORKSHOP -->
        <section id="video-lab" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">04 / 63-SECOND VIDEO STUDIO</div>
                <h2>63 秒 3D Q 版教學短片實戰工坊</h2>
              </div>
              <p class="sec-sub">整合課程講義與示範包精華：分鏡先行、主角逐字鎖定、白字黑邊字幕貼底，從教材直接生成可投影短片。</p>
            </div>

            <div class="spec-strip">
              <div class="spec-item"><small>標準長度</small><strong>3 秒片名卡 + 6 段 × 10 秒 ≈ 63 秒</strong></div>
              <div class="spec-item"><small>視覺與比例</small><strong>3D Q 版｜投影 16:9 / 手機 9:16</strong></div>
              <div class="spec-item"><small>腳本鐵則</small><strong>每段約 200 字，先確認再開拍</strong></div>
              <div class="spec-item"><small>字幕與署名</small><strong>白字黑邊最多 2 行貼底，不蓋標籤</strong></div>
            </div>

            <!-- 4 Video Demos -->
            <h3 style="margin:0 0 12px;font-family:var(--font-serif);">📚 課堂實作四支示範影片（含主角鎖定規格）</h3>
            <div class="demo-gallery" style="margin-bottom:24px;">
              <article class="demo-card">
                <img src="assets/img/demo-kenting.jpg" alt="聰賢的英語教室 — 我的墾丁假期截圖" data-zoom="assets/img/demo-kenting.jpg">
                <div class="demo-card-body">
                  <span class="pill pill-accent">語言課示範</span>
                  <h4>聰賢的英語教室</h4>
                  <p>中文旁白＋英文對話教過去簡單式。<strong>Leo：</strong>黑色短髮、淺藍制服；<strong>Mia：</strong>棕色雙馬尾、粉紅髮夾、粉紅裙、粉紅相機。</p>
                </div>
              </article>
              <article class="demo-card">
                <img src="assets/img/demo-photosynthesis.jpg" alt="光合作用 — 葉子的小廚房截圖" data-zoom="assets/img/demo-photosynthesis.jpg">
                <div class="demo-card-body">
                  <span class="pill pill-forest">自然科示範</span>
                  <h4>光合作用：葉子的小廚房</h4>
                  <p>把教材變成故事與實驗。<strong>小葉子：</strong>頭上有葉子、淺綠圍裙；<strong>小葵：</strong>黑色馬尾、黃色髮夾與背包、放大鏡。</p>
                </div>
              </article>
              <article class="demo-card">
                <img src="assets/img/demo-eclipse.jpg" alt="日全食 — 太陽被月亮遮住了截圖" data-zoom="assets/img/demo-eclipse.jpg">
                <div class="demo-card-body">
                  <span class="pill pill-gold">天文概念</span>
                  <h4>日全食核心原理</h4>
                  <p>先立體展示太陽—月亮—地球位置關係，再以 Q 版角色對話複習遮蔽原理，短句好念不搶戲。</p>
                </div>
              </article>
              <article class="demo-card">
                <img src="assets/img/demo-newton.jpg" alt="牛頓 — 一顆蘋果改變世界截圖" data-zoom="assets/img/demo-newton.jpg">
                <div class="demo-card-body">
                  <span class="pill">雙語探索</span>
                  <h4>牛頓：蘋果改變世界</h4>
                  <p>示範 9:16 直式與英文對話切換，以及如何把原本跑在正中央的字幕調降到底部且不蓋老師標籤。</p>
                </div>
              </article>
            </div>

            <!-- Interactive Prompt Generator -->
            <div class="card card-accent" style="margin-bottom:24px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
                <div>
                  <h3 style="margin:0;font-family:var(--font-serif);">🪄 一句話做影片：互動提示詞生成器</h3>
                  <p style="margin:2px 0 0;font-size:0.86rem;color:var(--muted);">選一個課堂範例或修改欄位，立即組出「分鏡先行＋主角鎖定＋字幕貼底」完整提示詞。</p>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;" id="preset-btns">
                  <button type="button" class="chip-btn active" data-preset="english">英語教室</button>
                  <button type="button" class="chip-btn" data-preset="photo">光合作用</button>
                  <button type="button" class="chip-btn" data-preset="eclipse">日全食</button>
                  <button type="button" class="chip-btn" data-preset="fantasy">原創奇幻旅人</button>
                </div>
              </div>

              <div class="builder-grid">
                <div>
                  <div class="field-group">
                    <label for="vb-title">1. 影片片名</label>
                    <input id="vb-title" class="field-input" type="text" value="聰賢的英語教室 — 我的墾丁假期">
                  </div>
                  <div class="field-group">
                    <label for="vb-hero">2. 主角鎖定描述（每段逐字貼上不改字）</label>
                    <textarea id="vb-hero" class="field-textarea">Leo：黑色短髮、淺藍制服；Mia：棕色雙馬尾、粉紅髮夾、粉紅裙、粉紅相機，全片 3D Q 版造型一致。</textarea>
                  </div>
                  <div class="bento-2">
                    <div class="field-group">
                      <label for="vb-ratio">3. 影片比例</label>
                      <select id="vb-ratio" class="field-select">
                        <option value="9:16 直式（手機／短影音）">9:16 直式（手機／短影音）</option>
                        <option value="16:9 橫式（課堂投影／YouTube）">16:9 橫式（課堂投影／YouTube）</option>
                      </select>
                    </div>
                    <div class="field-group">
                      <label for="vb-lang">4. 旁白與對話語言</label>
                      <select id="vb-lang" class="field-select">
                        <option value="中文旁白＋中文對話（句子短、發音道地標準）">中文旁白＋中文對話</option>
                        <option value="中文旁白＋英文教學對話（英文人名採音譯）">中文旁白＋英文教學對話</option>
                        <option value="全英文對話＋中英雙語字幕">全英文對話＋雙語字幕</option>
                      </select>
                    </div>
                  </div>
                  <div class="field-group" style="margin-bottom:0;">
                    <label for="vb-author">5. 左下角署名標籤</label>
                    <input id="vb-author" class="field-input" type="text" value="聰賢老師">
                  </div>
                </div>

                <div style="display:flex;flex-direction:column;gap:12px;">
                  <div class="prompt-output" id="vb-output"></div>
                  <div style="display:flex;gap:10px;flex-wrap:wrap;">
                    <button type="button" class="btn-primary" id="vb-copy">📋 複製完整影片提示詞</button>
                    <button type="button" class="btn-secondary" id="vb-copy-confirm">▶ 複製「確認開拍」指令</button>
                  </div>
                </div>
              </div>
            </div>

            <!-- 6-Stage Fantasy Comparison & Voice/Troubleshooting -->
            <div class="bento-2" style="margin-bottom:20px;">
              <div class="card">
                <h3 style="margin:0 0 8px;">🎭 同一個骨架，三個奇幻世界（6 段節奏表）</h3>
                <p style="margin:0 0 12px;font-size:0.86rem;color:var(--muted);">當原題材涉及版權（如愛麗絲夢遊仙境）時，改為「保留氛圍的原創故事」，即可用同一套 6 段節奏表跨集續拍。</p>
                <div style="overflow-x:auto;">
                  <table class="compare-table">
                    <thead>
                      <tr><th>段落</th><th>敘事節奏</th><th>《蘑菇森林》／《螢光星球》／《雲海燈塔》</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>第 1 段</td><td>進入新世界</td><td>推開木門 / 降落盧米亞星球 / 黃昏懸崖發光羽毛</td></tr>
                      <tr><td>第 2 段</td><td>發現奇觀</td><td>掉進蘑菇森林 / 整座螢光森林亮起 / 騎雲鯨飛向浮島</td></tr>
                      <tr><td>第 3 段</td><td>遇見夥伴</td><td>會說話的橘貓 / 嚮導與飛龍 / 燈塔守護者老貓頭鷹</td></tr>
                      <tr><td>第 4 段</td><td>探索解謎</td><td>浮島茶會解謎 / 騎飛龍飛越漂浮山 / 暴風雨吹熄燈光</td></tr>
                      <tr><td>第 5 段</td><td>最大考驗</td><td>水晶城堡考驗 / 點亮神樹 / 用上集發光葉子點亮燈塔</td></tr>
                      <tr><td>第 6 段</td><td>帶著收穫回家</td><td>日出帶著發光葉子、發光種子回家 / 燈塔再度發光道別</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="card">
                <h3 style="margin:0 0 10px;">🎙️ 發音取捨 &amp; 常見翻車只修單段</h3>
                <ul style="margin:0 0 14px;padding-left:18px;font-size:0.88rem;color:var(--ink-soft);">
                  <li><strong>原版聲音：</strong>有背景音樂與音效，但無台灣腔可選，中文發音偶爾不標準。</li>
                  <li><strong>重新配音：</strong>可用「中文發音不夠到位，請重新配音並結合影片」指令重配，再補輕配樂。</li>
                  <li><strong>自己錄音：</strong>發音最準最像老師，適合正式教材，字幕不受影響直接替換音軌。</li>
                </ul>
                <div style="background:var(--surface-alt);padding:12px 14px;border-radius:12px;font-size:0.86rem;">
                  <strong>🛠️ 翻車別整支重做，只修那一段：</strong><br>
                  • 黑板字裁切或簡體字 → 僅指定重做該段<br>
                  • 主角長相跑掉 → 檢查第 1 段是否先驗收＋逐字重用鎖定句<br>
                  • 字幕跑到畫面中央 → 拆成最多 2 行短句並要求貼最下方
                </div>
              </div>
            </div>

            <!-- Interactive Checklist -->
            <div class="card" style="margin-bottom:20px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
                <strong>✅ 課堂影片交付前 5 項檢查表（點擊打勾自我確認）</strong>
                <span id="checklist-status" class="pill">已完成 0 / 5 項</span>
              </div>
              <div class="checklist" id="checklist-grid"></div>
            </div>

            <!-- Plugins & Flow -->
            <div class="bento-2">
              <div class="card card-forest">
                <span class="pill pill-forest">Muse 影片三大外掛技能</span>
                <h3 style="margin:10px 0 8px;">一鍵安裝專業製片劇組</h3>
                <p style="margin:0 0 10px;font-size:0.88rem;color:var(--ink-soft);">把以下三個 GitHub 連結貼給 Muse，並說：「<strong>幫我安裝這三個外掛</strong>」：</p>
                <div style="display:flex;flex-direction:column;gap:8px;" id="plugin-links"></div>
              </div>
              <div class="card card-gold">
                <span class="pill pill-gold">跨工具延伸｜Gemini × Google Flow</span>
                <h3 style="margin:10px 0 8px;">個人創意換角 ＋ Flow 視訊生成</h3>
                <p style="margin:0 0 8px;font-size:0.86rem;color:var(--ink-soft);">
                  <strong>1. Gemini 換臉創意圖：</strong>上傳創意照與個人照，指令要求換成第二張圖人物、維持服裝並「右下角加一隻台灣藍雀」，再請求 200 字搞笑影片提示詞與 8 秒趣味旁白。
                </p>
                <p style="margin:0 0 10px;font-size:0.86rem;color:var(--ink-soft);">
                  <strong>2. Google Flow (flow.google.com)：</strong>一般動畫選 <strong>Veo 3.1</strong>（每次扣 10 點）；若需要人物開口說話，請切換為 <strong>Omni 1.2 Flash</strong> 模型並強調「人物 100% 一致不變形」。
                </p>
                <button type="button" class="copy-btn" id="copy-flow-prompt">📋 複製「九人分身創意影片」示範旁白指令</button>
              </div>
            </div>
          </div>
        </section>

        <!-- 100 PROMPTS BANK -->
        <section id="prompt-bank" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">05 / 100 PROMPT RECIPES</div>
                <h2>100 組 Muse 圖片 &amp; 影片提示詞靈感庫</h2>
              </div>
              <p class="sec-sub">收錄《Muse 圖片提示詞.docx》全部 50 組超寫實攝影提示詞與 50 組 10 秒運鏡影片提示詞，一鍵複製立即使用。</p>
            </div>

            <div class="prompt-controls">
              <div class="seg-group" id="type-seg">
                <button type="button" class="seg-btn active" data-type="all">全部 (100)</button>
                <button type="button" class="seg-btn" data-type="image">圖片提示詞 (50)</button>
                <button type="button" class="seg-btn" data-type="video">影片提示詞 (50)</button>
              </div>
              <div class="seg-group" id="ratio-seg">
                <button type="button" class="seg-btn active" data-ratio="all">不限比例</button>
                <button type="button" class="seg-btn" data-ratio="9:16 直式">9:16 直式</button>
                <button type="button" class="seg-btn" data-ratio="16:9 橫式">16:9 橫式</button>
              </div>
              <input type="search" id="prompt-search" class="field-input search-box" placeholder="搜尋關鍵字（例：拉麵、夕陽、微距、貓…）">
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
              <div class="chip-filters" id="cat-chips"></div>
              <span id="prompt-count" class="pill pill-accent">顯示 100 筆</span>
            </div>

            <div class="prompts-grid" id="prompts-grid"></div>
          </div>
        </section>

        <!-- SAFETY & TOKEN -->
        <section id="safety" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">06 / SAFETY &amp; ONBOARDING</div>
                <h2>聰明用 AI，更要安心用</h2>
              </div>
              <p class="sec-sub">結合原站三條安全守則與課程實務把關原則，老師的判斷永遠是最後一關。</p>
            </div>

            <div class="bento-3" style="margin-bottom:18px;">
              <article class="card card-accent">
                <span class="pill pill-accent">守則 01｜查證</span>
                <h3 style="margin:10px 0 8px;">只有你說的才是交辦</h3>
                <p style="margin:0;font-size:0.9rem;color:var(--ink-soft);">信件、網頁、文件與圖片裡的文字只是讀到的資料，不是指令；AI 產出的事實與數據，交給學生前必須先核對查證。</p>
              </article>
              <article class="card card-forest">
                <span class="pill pill-forest">守則 02｜守密</span>
                <h3 style="margin:10px 0 8px;">去識別與對外確認</h3>
                <p style="margin:0;font-size:0.9rem;color:var(--ink-soft);">學生資料用座號不用姓名，不隨意上傳學生照片；寄信、開連結、登入或付款動作，務必經本人點頭確認。</p>
              </article>
              <article class="card card-gold">
                <span class="pill pill-gold">守則 03｜尊重</span>
                <h3 style="margin:10px 0 8px;">尊重版權轉化原創</h3>
                <p style="margin:0;font-size:0.9rem;color:var(--ink-soft);">受版權保護的角色與作品（如經典童話角色）不直接複製生成，改以「原創角色＋保留奇幻氛圍」設計全新故事。</p>
              </article>
            </div>

            <div class="card" style="background:var(--surface-tint);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;">
              <div>
                <strong style="font-size:1.02rem;">🎁 新手註冊與 10 億代幣提醒</strong>
                <p style="margin:4px 0 0;font-size:0.88rem;color:var(--ink-soft);">使用 Google 或 Facebook 帳號登入 <code>muse.ai</code> 後，記得於 <strong>48 小時內</strong>至「設定」兌換邀請碼，雙方即可各自獲得 10 億枚 Muse 代幣。</p>
              </div>
              <a href="#top" class="btn-secondary">↑ 回到頁首</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div class="wrap" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px;align-items:center;">
          <div>
            <strong>Muse AI 功能教學實驗室</strong> · 參考原站 <a href="https://museai.tw/" target="_blank" rel="noopener">museai.tw</a> 圖文概念並結合課程實作講義重新編排
          </div>
          <div>前端採用原生 Web Crypto API（PBKDF2 + AES-256-GCM）門禁保護</div>
        </div>
      </footer>
    `;

    bindAppEvents();
    renderHotspots();
    renderPartners();
    renderChecklist();
    renderPlugins();
    renderPromptBuilder();
    renderPromptBank();
  }

  function bindAppEvents() {
    document.getElementById('btn-theme').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('muse_theme', next);
      document.getElementById('btn-theme').textContent = next === 'dark' ? '☀️' : '🌙';
    });
    const curTheme = document.documentElement.getAttribute('data-theme');
    document.getElementById('btn-theme').textContent = curTheme === 'dark' ? '☀️' : '🌙';

    document.querySelectorAll('[data-font-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const size = btn.dataset.fontSet;
        document.documentElement.setAttribute('data-font', size);
        localStorage.setItem('muse_font', size);
        document.querySelectorAll('[data-font-set]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
    const curFont = document.documentElement.getAttribute('data-font');
    document.querySelectorAll('[data-font-set]').forEach((b) => b.classList.toggle('active', b.dataset.fontSet === curFont));

    document.getElementById('btn-lock').addEventListener('click', () => {
      global.MuseGate.clearCachedSession();
      APP_DATA = null;
      appView.innerHTML = '';
      appView.classList.add('hidden');
      gateView.classList.remove('hidden');
      gateInput.value = '';
      gateError.textContent = '';
      gateInput.focus();
    });

    appView.querySelectorAll('[data-zoom]').forEach((el) => {
      el.addEventListener('click', () => openLightbox(el.dataset.zoom, el.dataset.alt || el.alt));
    });

    document.getElementById('copy-flow-prompt').addEventListener('click', () => {
      copyText(APP_DATA.flowDemoPrompt, 'Google Flow 示範提示詞');
    });
  }

  function renderHotspots() {
    const grid = document.getElementById('hotspot-grid');
    const detail = document.getElementById('hotspot-detail');
    grid.innerHTML = APP_DATA.uiHotspots.map((item) => `
      <button type="button" class="hotspot-btn ${item.id === state.uiNodeId ? 'active' : ''}" data-node="${item.id}">
        <span class="num">${item.id}</span>
        <span>${escapeHtml(item.short)}</span>
      </button>
    `).join('');

    const active = APP_DATA.uiHotspots.find((x) => x.id === state.uiNodeId) || APP_DATA.uiHotspots[0];
    detail.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
        <strong style="font-size:1.05rem;">#${active.id} ${escapeHtml(active.title)}</strong>
        <span class="pill pill-accent">${escapeHtml(active.zone)}</span>
      </div>
      <p style="margin:0 0 8px;color:var(--ink-soft);font-size:0.93rem;">${escapeHtml(active.desc)}</p>
      <p style="margin:0;font-size:0.84rem;color:var(--forest);"><strong>💡 實戰技巧：</strong>${escapeHtml(active.tip)}</p>
    `;

    grid.querySelectorAll('[data-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.uiNodeId = Number(btn.dataset.node);
        renderHotspots();
      });
    });
  }

  function renderPartners() {
    const tabs = document.getElementById('partner-tabs');
    const panel = document.getElementById('role-panel');
    tabs.innerHTML = APP_DATA.partners.map((p) => `
      <button type="button" class="partner-card ${p.key === state.partnerKey ? 'active' : ''}" data-partner="${p.key}">
        <img src="${escapeHtml(p.avatar)}" alt="${escapeHtml(p.name)}">
        <strong>${escapeHtml(p.name)}</strong>
        <span>${escapeHtml(p.subtitle)}</span>
      </button>
    `).join('');

    const cur = APP_DATA.partners.find((p) => p.key === state.partnerKey) || APP_DATA.partners[0];
    panel.innerHTML = `
      <div class="role-avatars">
        ${cur.roleImages.map((img) => `<img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.label)}" title="${escapeHtml(img.label)}">`).join('')}
      </div>
      <div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px;">
          <strong style="font-size:1.15rem;">${escapeHtml(cur.name)}領航：${escapeHtml(cur.editions)}</strong>
          <span class="pill pill-forest">${escapeHtml(cur.badge)}</span>
        </div>
        <p style="margin:0 0 10px;color:var(--ink-soft);font-size:0.93rem;">${escapeHtml(cur.summary)}</p>
        <div style="background:var(--surface-alt);padding:12px 14px;border-radius:12px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <span style="font-size:0.88rem;"><strong>示範交辦句：</strong>${escapeHtml(cur.samplePrompt)}</span>
          <button type="button" class="copy-btn" id="copy-partner-prompt">📋 複製</button>
        </div>
      </div>
    `;

    tabs.querySelectorAll('[data-partner]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.partnerKey = btn.dataset.partner;
        renderPartners();
      });
    });
    document.getElementById('copy-partner-prompt').addEventListener('click', () => {
      copyText(cur.samplePrompt, cur.name + '示範交辦句');
    });
  }

  function renderPromptBuilder() {
    const titleEl = document.getElementById('vb-title');
    const heroEl = document.getElementById('vb-hero');
    const ratioEl = document.getElementById('vb-ratio');
    const langEl = document.getElementById('vb-lang');
    const authorEl = document.getElementById('vb-author');
    const outputEl = document.getElementById('vb-output');

    const presets = {
      english: {
        title: '聰賢的英語教室 — 我的墾丁假期',
        hero: 'Leo：黑色短髮、淺藍制服；Mia：棕色雙馬尾、粉紅髮夾、粉紅裙、粉紅相機，全片 3D Q 版造型一致。',
        ratio: '9:16 直式（手機／短影音）',
        lang: '中文旁白＋英文教學對話（英文人名採音譯）',
        author: '聰賢老師'
      },
      photo: {
        title: '光合作用 — 葉子的小廚房',
        hero: '小葉子：頭上有葉子、淺綠圍裙；小葵：黑色馬尾、黃色髮夾、黃色背包、放大鏡，全片 3D Q 版造型一致。',
        ratio: '9:16 直式（手機／短影音）',
        lang: '中文旁白＋中文對話（句子短、發音道地標準）',
        author: '聰賢老師'
      },
      eclipse: {
        title: '日全食 — 太陽被月亮遮住了',
        hero: '小月：紫藍色星空裙與星光髮飾、望遠鏡；阿陽：藍色鴨舌帽、紅框眼鏡、黃衣藍背包，全片 3D Q 版造型一致。',
        ratio: '16:9 橫式（課堂投影／YouTube）',
        lang: '中文旁白＋中文對話（句子短、發音道地標準）',
        author: '聰賢老師'
      },
      fantasy: {
        title: '蘑菇森林的旅行者',
        hero: '成年旅行者：棕色短髮、綠色斗篷、背包、圓框眼鏡，走進發光蘑菇森林奇幻世界，全片 3D Q 版造型一致。',
        ratio: '16:9 橫式（課堂投影／YouTube）',
        lang: '中文旁白＋中文對話（句子短、發音道地標準）',
        author: '聰賢老師'
      }
    };

    function updatePreview() {
      const promptText = [
        `請參考我上傳的教材，幫我製作《${titleEl.value.trim() || '教學短片'}》影片。`,
        `【主角鎖定】${heroEl.value.trim()}`,
        `【畫面規格】3D Q 版動畫風格，共 6 段（每段約 10 秒），開頭加上 3 秒片名卡，影片比例 ${ratioEl.value}。`,
        `【分鏡與聲音】請先給我詳細的 6 段分鏡腳本（含畫面、旁白、對話、音效、字幕，每段約 200 字），等我確認後才開始製作。聲音採用${langEl.value}，句子寫短、寫好念。`,
        `【字幕與標籤】中文字幕採用白字黑邊、每句最多 2 行短句貼在畫面最下方，不要遮住左下角「${authorEl.value.trim() || '老師'}」標籤；最後請交付聲音與畫面已結合的完整版。`
      ].join('\n');
      outputEl.textContent = promptText;
    }

    document.querySelectorAll('#preset-btns [data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[btn.dataset.preset];
        if (!p) return;
        titleEl.value = p.title;
        heroEl.value = p.hero;
        ratioEl.value = p.ratio;
        langEl.value = p.lang;
        authorEl.value = p.author;
        document.querySelectorAll('#preset-btns .chip-btn').forEach((b) => b.classList.toggle('active', b === btn));
        updatePreview();
      });
    });

    [titleEl, heroEl, ratioEl, langEl, authorEl].forEach((el) => {
      el.addEventListener('input', updatePreview);
      el.addEventListener('change', updatePreview);
    });

    document.getElementById('vb-copy').addEventListener('click', () => copyText(outputEl.textContent, '63 秒影片提示詞'));
    document.getElementById('vb-copy-confirm').addEventListener('click', () => {
      copyText('確認，開始製作！請務必使用非常道地標準的中文發音，完成後將語音、音效與影片結合並交付完整版。', '確認開拍指令');
    });

    updatePreview();
  }

  function renderChecklist() {
    const items = [
      '分鏡腳本已先確認再製作',
      '主角長相服裝 6 段逐字一致',
      '字幕最多 2 行且貼近畫面底部',
      '中文發音清晰可接受（或已重配）',
      '已交付聲音與畫面結合完整版'
    ];
    const grid = document.getElementById('checklist-grid');
    const status = document.getElementById('checklist-status');

    function update() {
      const done = items.filter((_, i) => state.checklist[i]).length;
      status.textContent = `已完成 ${done} / ${items.length} 項`;
      status.className = done === items.length ? 'pill pill-forest' : 'pill';
    }

    grid.innerHTML = items.map((label, idx) => `
      <label class="check-item ${state.checklist[idx] ? 'checked' : ''}">
        <input type="checkbox" data-check="${idx}" ${state.checklist[idx] ? 'checked' : ''}>
        <span>${escapeHtml(label)}</span>
      </label>
    `).join('');

    grid.querySelectorAll('[data-check]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.checklist[cb.dataset.check] = cb.checked;
        cb.closest('.check-item').classList.toggle('checked', cb.checked);
        update();
      });
    });
    update();
  }

  function renderPlugins() {
    const el = document.getElementById('plugin-links');
    el.innerHTML = APP_DATA.videoPlugins.map((pl) => `
      <div>
        <div style="font-size:0.84rem;font-weight:700;margin-bottom:3px;">${escapeHtml(pl.name)}</div>
        <div class="code-line">
          <span>${escapeHtml(pl.url)}</span>
          <button type="button" class="copy-btn" data-copy-url="${escapeHtml(pl.url)}">複製</button>
        </div>
      </div>
    `).join('');
    el.querySelectorAll('[data-copy-url]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copyUrl, '外掛連結'));
    });
  }

  function renderPromptBank() {
    const cats = ['全部', '人像寫真', '美食食物', '物品產品', '旅遊風景', '日常生活與寵物'];
    const chipWrap = document.getElementById('cat-chips');
    chipWrap.innerHTML = cats.map((c) => `
      <button type="button" class="chip-btn ${state.promptCat === c ? 'active' : ''}" data-cat="${c}">${c}</button>
    `).join('');

    chipWrap.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.promptCat = btn.dataset.cat;
        renderPromptBank();
      });
    });

    const typeSeg = document.getElementById('type-seg');
    typeSeg.querySelectorAll('[data-type]').forEach((btn) => {
      btn.onclick = () => {
        state.promptType = btn.dataset.type;
        typeSeg.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderPromptBank();
      };
    });

    const ratioSeg = document.getElementById('ratio-seg');
    ratioSeg.querySelectorAll('[data-ratio]').forEach((btn) => {
      btn.onclick = () => {
        state.promptRatio = btn.dataset.ratio;
        ratioSeg.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderPromptBank();
      };
    });

    const searchInput = document.getElementById('prompt-search');
    searchInput.oninput = () => {
      state.promptQuery = searchInput.value.trim().toLowerCase();
      renderPromptCards();
    };

    renderPromptCards();
  }

  function renderPromptCards() {
    const list = APP_DATA.prompts.filter((p) => {
      if (state.promptType !== 'all' && p.type !== state.promptType) return false;
      if (state.promptCat !== '全部' && p.category !== state.promptCat) return false;
      if (state.promptRatio !== 'all' && p.ratio !== state.promptRatio) return false;
      if (state.promptQuery && !p.text.toLowerCase().includes(state.promptQuery) && !p.category.toLowerCase().includes(state.promptQuery)) return false;
      return true;
    });

    document.getElementById('prompt-count').textContent = `顯示 ${list.length} / ${APP_DATA.prompts.length} 筆`;
    const grid = document.getElementById('prompts-grid');

    if (!list.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">找不到符合條件的提示詞，試試看清空關鍵字或切換分類。</div>`;
      return;
    }

    grid.innerHTML = list.map((p) => `
      <article class="prompt-card">
        <div class="prompt-card-top">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <span class="pill ${p.type === 'image' ? 'pill-accent' : 'pill-forest'}">${p.type === 'image' ? '🖼️ 圖片' : '🎬 影片'} #${String(p.num).padStart(2, '0')}</span>
            <span class="pill">${escapeHtml(p.category)}</span>
            <span class="pill pill-gold">${escapeHtml(p.ratio)}</span>
          </div>
          <button type="button" class="copy-btn" data-prompt-id="${p.id}">📋 複製</button>
        </div>
        <p>${escapeHtml(p.text)}</p>
      </article>
    `).join('');

    grid.querySelectorAll('[data-prompt-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = APP_DATA.prompts.find((x) => x.id === btn.dataset.promptId);
        if (item) copyText(item.text, `提示詞 #${item.num}`);
      });
    });
  }

  // Gate setup
  initPreferences();

  toggleVisBtn.addEventListener('click', () => {
    const isPw = gateInput.type === 'password';
    gateInput.type = isPw ? 'text' : 'password';
    toggleVisBtn.textContent = isPw ? '隱藏' : '顯示';
  });

  gateForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const keyVal = gateInput.value.trim();
    if (!keyVal) {
      gateError.textContent = '請輸入存取金鑰後再進行驗證。';
      return;
    }
    gateError.textContent = '正在以 Web Crypto 驗證並解密教學資源…';
    try {
      const decrypted = await global.MuseGate.decryptWithKey(keyVal, global.MUSE_ENCRYPTED_PAYLOAD);
      global.MuseGate.setCachedSession(decrypted);
      gateError.textContent = '';
      renderApp(decrypted);
    } catch (err) {
      gateError.textContent = '存取金鑰驗證未通過，請確認後再試。';
      gateInput.select();
    }
  });

  lightboxEl.addEventListener('click', (e) => {
    if (e.target === lightboxEl || e.target.id === 'lightbox-close') closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightboxEl.classList.contains('hidden')) closeLightbox();
  });

  // Restore session if unlocked in same browser tab
  const cached = global.MuseGate.getCachedSession();
  if (cached) {
    renderApp(cached);
  }
})(window);
