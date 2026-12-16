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
    tplId: 'tpl-workshop',
    slideDeck: 'guide',
    slideIndex: 0,
    appCat: '全部',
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

    const tw = data.taiwanLaunch;
    const ta = data.teacherAgent;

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
            <a href="#taiwan-launch">台灣方案</a>
            <a href="#interface">介面地圖</a>
            <a href="#partners">夥伴分眾</a>
            <a href="#teacher-agent">教師實戰</a>
            <a href="#video-lab">63秒短片</a>
            <a href="#inspiration-apps">應用靈感庫</a>
            <a href="#prompt-bank">100提示詞</a>
            <a href="#safety">安全原則</a>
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
        <div class="top-link-banner">
          <div class="wrap top-link-in">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;min-width:0;">
              <span class="pill pill-accent">🔗 Muse 應用靈感庫原站</span>
              <a class="top-link-url" href="https://muse.ai/s/muse-ying-yong-ling-gan-ku-yh6xjxvxtxaxqxexnxg/88oR_eXnnUJP-dJonzOG1lHQ7KQCI4nod5NSxN3ief0" target="_blank" rel="noopener noreferrer">https://muse.ai/s/muse-ying-yong-ling-gan-ku-yh6xjxvxtxaxqxexnxg/88oR_eXnnUJP-dJonzOG1lHQ7KQCI4nod5NSxN3ief0</a>
            </div>
            <div style="display:flex;gap:8px;flex-shrink:0;">
              <a class="btn-primary" style="padding:6px 14px;font-size:0.82rem;" href="https://muse.ai/s/muse-ying-yong-ling-gan-ku-yh6xjxvxtxaxqxexnxg/88oR_eXnnUJP-dJonzOG1lHQ7KQCI4nod5NSxN3ief0" target="_blank" rel="noopener noreferrer">前往開啟 ↗</a>
              <button type="button" class="copy-btn" id="copy-top-muse-link">📋 複製網址</button>
            </div>
          </div>
        </div>

        <!-- HERO -->
        <section class="hero">
          <div class="wrap hero-grid">
            <div>
              <span class="eyebrow">暖陽手作研習誌 × 教師 Agent 實戰全攻略</span>
              <h1 class="hero-title">
                把 <span class="hl">Muse.ai</span> 變成<br>你的備課與自動執行助理
              </h1>
              <p class="hero-lead">
                結合 <strong>museai.tw</strong> 分眾夥伴精神、<strong>Meta Muse AI 台灣登台服務與方案</strong>，以及 <strong>42 頁教師實戰簡報</strong>、介面 17 熱點圖解、63 秒教學短片生成器與 100 組攝影運鏡提示詞，一站完成學習與實作。
              </p>
              <div class="hero-actions">
                <a href="https://muse.ai/s/muse-ying-yong-ling-gan-ku-yh6xjxvxtxaxqxexnxg/88oR_eXnnUJP-dJonzOG1lHQ7KQCI4nod5NSxN3ief0" target="_blank" rel="noopener noreferrer" class="btn-primary">🚀 Muse 應用靈感庫原站 ↗</a>
                <a href="#teacher-agent" class="btn-secondary">🧑‍🏫 教師實戰指令與 42 頁簡報</a>
                <a href="#video-lab" class="btn-secondary">🎬 63 秒短片生成器</a>
                <a href="#prompt-bank" class="btn-secondary">✨ 100 組提示詞庫</a>
              </div>
              <div class="hero-metrics">
                <div class="metric-chip"><strong>17 點</strong><span>主介面與 9 按鈕詳解</span></div>
                <div class="metric-chip"><strong>42 頁</strong><span>手繪＋實戰雙軌簡報</span></div>
                <div class="metric-chip"><strong>63 秒</strong><span>6 段式教學短片公式</span></div>
                <div class="metric-chip"><strong>100 組</strong><span>圖片＋影片實戰提示詞</span></div>
              </div>
            </div>
            <div class="hero-visual">
              <span class="hero-visual-tag">素材源自 museai.tw 與研習課程</span>
              <img src="assets/img/partners-group.webp" alt="水藍色果凍、太空人小宇、奶油色毛毛與橘色狐狸阿橘四位夥伴合照">
              <div class="hero-caption">
                <strong>從「單純問答」走向「自主執行」</strong><br>
                整合四位玩偶夥伴導覽、台灣在地服務對照、教師備課／行政指令模板與雙軌投影片瀏覽器。
              </div>
            </div>
          </div>
        </section>

        <!-- 01 OVERVIEW & ANALYSIS -->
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
                        <td><strong>一站式互動學習工作台</strong>：整併台灣登台指南、教師實戰指令、介面圖解、63 秒短片生成器與 100 組提示詞庫</td>
                      </tr>
                      <tr>
                        <td><strong>圖片應用</strong></td>
                        <td>四位玩偶夥伴與各身分頭像以 base64 內嵌於分眾卡片與角色互動區</td>
                        <td>全套 22 張插畫／資訊圖與 42 張雙軌教學投影片本地化整理，支援燈箱放大與互動對照</td>
                      </tr>
                      <tr>
                        <td><strong>安全與門禁</strong></td>
                        <td>頁尾文字提示三條 AI 使用安全規則</td>
                        <td>整併五項安全原則與台灣限制，全站資料採 <strong>PBKDF2 + AES-256-GCM</strong> 密文封裝驗證解鎖</td>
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

        <!-- 02 TAIWAN LAUNCH & PLANS -->
        <section id="taiwan-launch" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">02 / META MUSE AI TAIWAN</div>
                <h2>Meta Muse AI 台灣登場：在地服務、方案與設定</h2>
              </div>
              <p class="sec-sub">從對話走向雲端自動執行！整理專屬雲端電腦能力、3 分鐘新手設定、支援台灣在地平台與訂閱方案。</p>
            </div>

            <div class="bento-2" style="margin-bottom:20px;">
              <div class="card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                  <strong>漫畫懶人包：Meta Muse AI 台灣登場</strong>
                  <span class="pill pill-accent">點擊放大</span>
                </div>
                <div class="img-frame" data-zoom="assets/img/meta-muse-tw-comic.jpg" data-alt="Meta Muse AI 台灣登場手繪漫畫懶人包：核心能力、新手設定、日常應用、台灣在地平台、訂閱方案與安全限制">
                  <img src="assets/img/meta-muse-tw-comic.jpg" alt="Meta Muse AI 台灣登場漫畫總覽圖">
                  <span class="img-zoom-hint">🔍 放大看全圖細節</span>
                </div>
              </div>
              <div class="card">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                  <strong>六大模組圖解：Meta Muse AI 正式登台</strong>
                  <span class="pill pill-forest">點擊放大</span>
                </div>
                <div class="img-frame" data-zoom="assets/img/meta-muse-tw-overview.jpg" data-alt="Meta Muse AI 正式登台六大模組：執行型助理、3分鐘設定、日常應用、台灣在地服務、訂閱價格與使用須知">
                  <img src="assets/img/meta-muse-tw-overview.jpg" alt="Meta Muse AI 正式登台六大模組圖">
                  <span class="img-zoom-hint">🔍 放大看全圖細節</span>
                </div>
              </div>
            </div>

            <div class="bento-3" style="margin-bottom:20px;">
              ${tw.capabilities.map((c, idx) => `
                <article class="card ${idx === 0 ? 'card-accent' : idx === 1 ? 'card-forest' : 'card-gold'}">
                  <span class="pill">核心能力 0${idx + 1}</span>
                  <h3 style="margin:10px 0 6px;">${escapeHtml(c.title)}</h3>
                  <p style="margin:0;font-size:0.9rem;color:var(--ink-soft);">${escapeHtml(c.desc)}</p>
                </article>
              `).join('')}
            </div>

            <div class="bento-2" style="margin-bottom:20px;">
              <div class="card">
                <h3 style="margin:0 0 10px;">⚙️ 新手設定（3 分鐘啟用 4 步驟）</h3>
                <ol style="margin:0;padding-left:20px;font-size:0.92rem;color:var(--ink-soft);">
                  ${tw.setupSteps.map((s) => `<li style="margin-bottom:6px;">${escapeHtml(s)}</li>`).join('')}
                </ol>
                <div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--surface-alt);font-size:0.84rem;color:var(--muted);">
                  日常應用涵蓋：郵件分類摘要、行程管理提醒、購物比價彙整、旅遊景點交通住宿規劃、IG 收藏彙整清單。
                </div>
              </div>
              <div class="card">
                <h3 style="margin:0 0 10px;">🇹🇼 支援台灣在地平台（陸續增加中）</h3>
                ${tw.platforms.map((pg) => `
                  <div style="margin-bottom:10px;">
                    <strong style="font-size:0.86rem;color:var(--ink-soft);">${escapeHtml(pg.group)}</strong>
                    <div class="tag-cloud">
                      ${pg.items.map((item) => `<span class="platform-tag">${escapeHtml(item)}</span>`).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <h3 style="margin:0 0 12px;font-family:var(--font-serif);">💳 台灣訂閱方案與價格參考</h3>
            <div class="plan-grid" style="margin-bottom:14px;">
              ${tw.plans.map((pl) => `
                <article class="plan-card ${pl.badge === '熱門' ? 'featured' : ''}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong style="font-size:1.1rem;">${escapeHtml(pl.name)}</strong>
                    <span class="pill ${pl.badge === '熱門' ? 'pill-accent' : 'pill-forest'}">${escapeHtml(pl.badge)}</span>
                  </div>
                  <div class="plan-price">${escapeHtml(pl.price)}</div>
                  <div style="font-size:0.9rem;font-weight:700;color:var(--forest);">${escapeHtml(pl.quota)}</div>
                  <p style="margin:4px 0 0;font-size:0.88rem;color:var(--ink-soft);">${escapeHtml(pl.feature)}</p>
                </article>
              `).join('')}
            </div>

            <div class="card" style="background:var(--surface-tint);">
              <strong style="display:block;margin-bottom:6px;">🛡️ 台灣使用須知與官方限制提醒</strong>
              <ul style="margin:0;padding-left:20px;font-size:0.88rem;color:var(--ink-soft);">
                ${tw.limits.map((lm) => `<li>${escapeHtml(lm)}</li>`).join('')}
              </ul>
              <p style="margin:8px 0 0;font-size:0.8rem;color:var(--muted);">※ 上述支援平台、價格與權杖額度彙整自課程與登台資訊圖表；正式開通規格、年齡資格與功能請以 Meta 官方最新公告與實際帳號介面為準。</p>
            </div>
          </div>
        </section>

        <!-- 03 INTERFACE MAP -->
        <section id="interface" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">03 / INTERFACE NAVIGATOR</div>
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

        <!-- 04 MASCOT ROLE NAVIGATOR -->
        <section id="partners" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">04 / PERSONAS &amp; PROMPT FORMULA</div>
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

        <!-- 05 TEACHER AI AGENT PRACTICAL LAB & 42 SLIDES -->
        <section id="teacher-agent" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">05 / TEACHER AI AGENT WORKSHOP</div>
                <h2>教師 AI Agent 實戰指南 × 應用實戰全收錄</h2>
              </div>
              <p class="sec-sub">整合兩套 21 頁完整工作坊教材（手繪手帳攻略版 ＋ 實戰指令版）：從任務指令五要素、四大工作自動化、可直接複製的教師指令到成果評量規準。</p>
            </div>

            <!-- 3 Stages Evolution -->
            <div class="bento-3" style="margin-bottom:20px;">
              ${ta.evolution.map((ev, i) => `
                <article class="card ${i === 2 ? 'card-accent' : ''}">
                  <span class="pill ${i === 2 ? 'pill-accent' : ''}">${escapeHtml(ev.stage)}</span>
                  <h3 style="margin:10px 0 6px;">${escapeHtml(ev.role)}</h3>
                  <div style="font-family:var(--font-mono);font-size:0.82rem;color:var(--forest);margin-bottom:6px;">${escapeHtml(ev.flow)}</div>
                  <p style="margin:0;font-size:0.88rem;color:var(--ink-soft);">${escapeHtml(ev.note)}</p>
                </article>
              `).join('')}
            </div>

            <!-- 5 Elements & 4 Directions -->
            <div class="bento-2" style="margin-bottom:20px;">
              <div class="card">
                <h3 style="margin:0 0 10px;">✍️ 任務指令五要素（好的交辦決定品質）</h3>
                <div style="overflow-x:auto;">
                  <table class="compare-table" style="margin-top:0;">
                    <thead>
                      <tr><th>要素</th><th>要回答的問題</th><th>範例</th></tr>
                    </thead>
                    <tbody>
                      ${ta.fiveElements.map((f) => `
                        <tr>
                          <td><span class="pill pill-accent">${escapeHtml(f.el)}</span></td>
                          <td>${escapeHtml(f.q)}</td>
                          <td>${escapeHtml(f.ex)}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="card">
                <h3 style="margin:0 0 10px;">🧭 教師工作自動化四大應用方向</h3>
                <div style="overflow-x:auto;">
                  <table class="compare-table" style="margin-top:0;">
                    <thead>
                      <tr><th>應用方向</th><th>AI 協助產出</th><th>教師把關核心</th></tr>
                    </thead>
                    <tbody>
                      ${ta.fourDirections.map((d) => `
                        <tr>
                          <td><strong>${escapeHtml(d.title)}</strong></td>
                          <td>${escapeHtml(d.aiWork)}</td>
                          <td style="color:var(--forest);font-weight:600;">${escapeHtml(d.humanWork)}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- Copyable Teacher Prompt Terminal -->
            <div class="card card-forest" style="margin-bottom:22px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
                <div>
                  <h3 style="margin:0;font-family:var(--font-serif);">💻 可直接複製使用的教師實戰指令集</h3>
                  <p style="margin:2px 0 0;font-size:0.86rem;color:var(--muted);">收錄自《教師應用實戰》實作一、實作二與四大工作場景完整提示詞，含查證與防捏造限制。</p>
                </div>
                <button type="button" class="btn-primary" id="copy-teacher-tpl">📋 複製目前指令</button>
              </div>
              <div class="tpl-tabs" id="tpl-tabs"></div>
              <div class="prompt-output" id="tpl-output"></div>
            </div>

            <!-- Dual-Track 42 Slides Interactive Viewer -->
            <div class="slide-viewer" style="margin-bottom:22px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;">
                <div>
                  <h3 style="margin:0;font-family:var(--font-serif);">📽️ 雙軌 42 頁完整工作坊投影片瀏覽器</h3>
                  <p style="margin:2px 0 0;font-size:0.86rem;color:var(--muted);">自由切換「手繪手帳實戰指南（21 頁）」與「教師應用實戰完整簡報（21 頁）」，點擊投影片可燈箱放大。</p>
                </div>
                <div class="seg-group" id="deck-seg">
                  <button type="button" class="seg-btn active" data-deck="guide">📖 教師實戰指南（手繪 21 頁）</button>
                  <button type="button" class="seg-btn" data-deck="practice">💼 教師應用實戰（簡報 21 頁）</button>
                </div>
              </div>

              <div class="slide-layout">
                <div>
                  <div class="slide-stage" id="slide-stage" title="點擊放大檢視投影片">
                    <img id="slide-img" src="" alt="">
                    <span class="img-zoom-hint">🔍 點擊放大投影片</span>
                  </div>
                  <div class="slide-nav-bar">
                    <button type="button" class="btn-secondary" id="slide-prev">← 上一頁</button>
                    <strong id="slide-caption" style="font-size:0.92rem;"></strong>
                    <button type="button" class="btn-secondary" id="slide-next">下一頁 →</button>
                  </div>
                </div>
                <div>
                  <strong style="display:block;margin-bottom:8px;font-size:0.9rem;">📑 投影片章節目錄（點擊跳頁）</strong>
                  <div class="slide-toc" id="slide-toc"></div>
                </div>
              </div>
            </div>

            <!-- Assessment Rubric & 5 Capabilities -->
            <div class="bento-2">
              <div class="card">
                <h3 style="margin:0 0 10px;">🎯 小組挑戰成果評量規準（總分 100）</h3>
                <div style="overflow-x:auto;">
                  <table class="compare-table" style="margin-top:0;">
                    <thead><tr><th>評量項目</th><th>配分</th></tr></thead>
                    <tbody>
                      ${ta.rubric.map((r) => `<tr><td>${escapeHtml(r.item)}</td><td><strong>${r.score}</strong></td></tr>`).join('')}
                    </tbody>
                  </table>
                </div>
                <p style="margin:10px 0 0;font-size:0.85rem;color:var(--muted);">個人反思：1. 最有收穫的觀念是什麼？ 2. 哪項教師工作最適合導入 AI Agent？ 3. 還需補強哪項能力？</p>
              </div>
              <div class="card card-gold">
                <h3 style="margin:0 0 10px;">🌟 成為善用 AI 的教師：五大必備能力</h3>
                <ol style="margin:0 0 12px;padding-left:20px;font-size:0.9rem;color:var(--ink-soft);">
                  <li><strong>任務描述：</strong>清楚說明希望 AI 完成什麼目標與邊界。</li>
                  <li><strong>流程拆解：</strong>將複雜教師工作拆分為可執行步驟。</li>
                  <li><strong>工具運用：</strong>善用 AI 與數位服務協作（不含高風險權限）。</li>
                  <li><strong>成果檢核：</strong>判斷內容是否正確、合理且適切。</li>
                  <li><strong>專業決策：</strong>永遠保留教師對學生、課程與教育品質的最終責任。</li>
                </ol>
                <div style="background:var(--surface-alt);padding:10px 12px;border-radius:10px;font-size:0.85rem;">
                  <strong>今日行動：</strong>選定一項工作 → 寫出任務指令 → 小規模測試 → 人工檢核 → 持續優化。
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 06 63s VIDEO WORKSHOP -->
        <section id="video-lab" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">06 / 63-SECOND VIDEO STUDIO</div>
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

            <div class="card" style="margin-bottom:20px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
                <strong>✅ 課堂影片交付前 5 項檢查表（點擊打勾自我確認）</strong>
                <span id="checklist-status" class="pill">已完成 0 / 5 項</span>
              </div>
              <div class="checklist" id="checklist-grid"></div>
            </div>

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

        <!-- 07 MUSE INSPIRATION HUB (7 APPS + SUBMIT) -->
        <section id="inspiration-apps" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">07 / MUSE INSPIRATION HUB</div>
                <h2>Muse 應用靈感庫｜7 大實戰應用一鍵重現</h2>
              </div>
              <p class="sec-sub">收錄《Muse 應用靈感庫》七大實戰測試通過的應用案例；依規格還原可直接貼給 Muse 重現的實戰提示詞，並附「投稿你的應用」文字生成器。</p>
            </div>

            <div class="steps-strip">
              <div class="step-badge-card"><span class="step-num-circle">1</span><div><strong>挑一個喜歡的應用</strong><br><span style="font-size:0.84rem;color:var(--muted);">依分類瀏覽四大場景、亮點與功能</span></div></div>
              <div class="step-badge-card"><span class="step-num-circle">2</span><div><strong>按「一鍵複製提示詞」</strong><br><span style="font-size:0.84rem;color:var(--muted);">複製依據應用規格編寫的完整指令</span></div></div>
              <div class="step-badge-card"><span class="step-num-circle">3</span><div><strong>貼給你的 Muse，坐等成品</strong><br><span style="font-size:0.84rem;color:var(--muted);">也可展開檢視並依個人需求微調</span></div></div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
              <div class="chip-filters" id="app-cat-chips"></div>
              <span id="app-count" class="pill pill-accent">共 7 個應用</span>
            </div>

            <div class="apps-grid" id="apps-grid" style="margin-bottom:24px;"></div>

            <!-- Submit Your App -->
            <div id="submit-app-box" class="card card-forest">
              <div class="submit-grid">
                <div>
                  <span class="pill pill-forest">投稿你的應用</span>
                  <h3 style="margin:10px 0 8px;font-family:var(--font-serif);font-size:1.38rem;">把好用的 Muse 應用分享出來</h3>
                  <p style="margin:0 0 12px;font-size:0.9rem;color:var(--ink-soft);">把提示詞分享出來，經審核收錄後讓其他 Muse 使用者也能一鍵複製重現。</p>
                  <ol style="margin:0 0 14px;padding-left:20px;font-size:0.9rem;color:var(--ink-soft);">
                    <li style="margin-bottom:4px;">填好右側（手機版在下方）的應用欄位</li>
                    <li style="margin-bottom:4px;">按「複製投稿文字」</li>
                    <li>貼給你的 Muse，請它將應用提示詞寄到站長信箱審核</li>
                  </ol>
                  <div class="app-reminder">
                    <strong>審核與隱私提醒：</strong>投稿將檢視提示詞是否完整可重現、內容是否適當及截圖隱私檢查；收錄後其他使用者可透過按鈕複製提示詞，<strong>請勿在提示詞中放入個人資料、存取金鑰或敏感憑證</strong>。
                  </div>
                </div>

                <form id="submit-app-form" class="gate-form" style="gap:10px;">
                  <div class="bento-2" style="gap:10px;">
                    <div class="field-group" style="margin-bottom:0;">
                      <label for="sub-name">應用名稱 *</label>
                      <input id="sub-name" class="field-input" type="text" placeholder="例：班級聯絡簿摘要助手" required>
                    </div>
                    <div class="field-group" style="margin-bottom:0;">
                      <label for="sub-cat">分類 *</label>
                      <select id="sub-cat" class="field-select" required>
                        <option value="">請選擇分類</option>
                        <option value="效率工具">效率工具</option>
                        <option value="生活">生活</option>
                        <option value="投資理財">投資理財</option>
                        <option value="溝通翻譯">溝通翻譯</option>
                        <option value="其他">其他</option>
                      </select>
                    </div>
                  </div>
                  <div class="field-group" style="margin-bottom:0;">
                    <label for="sub-oneliner">一句話介紹（選填）</label>
                    <input id="sub-oneliner" class="field-input" type="text" placeholder="簡單說明這個應用解決什麼問題">
                  </div>
                  <div class="field-group" style="margin-bottom:0;">
                    <label for="sub-prompt">你的應用提示詞 *</label>
                    <textarea id="sub-prompt" class="field-textarea" style="min-height:92px;" placeholder="貼上你交給 Muse 製作這個應用的完整提示詞..." required></textarea>
                  </div>
                  <div class="bento-2" style="gap:10px;">
                    <div class="field-group" style="margin-bottom:0;">
                      <label for="sub-nick">投稿者暱稱（選填）</label>
                      <input id="sub-nick" class="field-input" type="text" placeholder="上架時標示">
                    </div>
                    <div class="field-group" style="margin-bottom:0;">
                      <label for="sub-shot">截圖說明（選填）</label>
                      <input id="sub-shot" class="field-input" type="text" placeholder="可請 Muse 附在信件附件，沒有也沒關係">
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px;">
                    <button type="submit" class="btn-primary">📋 複製投稿文字</button>
                    <span id="sub-status" style="font-size:0.84rem;color:var(--forest);font-weight:700;"></span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        <!-- 08 100 PROMPTS BANK -->
        <section id="prompt-bank" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">08 / 100 PROMPT RECIPES</div>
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

        <!-- 09 SAFETY & TOKEN -->
        <section id="safety" class="sec">
          <div class="wrap">
            <div class="sec-head">
              <div>
                <div class="sec-kicker">09 / SAFETY &amp; FIVE PRINCIPLES</div>
                <h2>聰明用 AI，更要安心用（五項安全原則）</h2>
              </div>
              <p class="sec-sub">結合原站安全守則與教師實戰五項安全原則：AI 可以執行，不代表所有事情都應交給 AI，教師永遠保留最終決策權。</p>
            </div>

            <div class="bento-3" style="margin-bottom:18px;">
              <article class="card card-accent">
                <span class="pill pill-accent">原則 01 &amp; 02｜最小權限與資料保護</span>
                <h3 style="margin:10px 0 8px;">只授所需權限・絕不放學生個資</h3>
                <p style="margin:0;font-size:0.9rem;color:var(--ink-soft);">不要一口氣開放所有服務，先用無個資測試任務驗證；學生資料以座號去識別，成績與敏感個人資訊不輸入 AI，並檢查關閉模型訓練。</p>
              </article>
              <article class="card card-forest">
                <span class="pill pill-forest">原則 03 &amp; 04｜操作確認與來源查證</span>
                <h3 style="margin:10px 0 8px;">對外先確認・事實數據必核對</h3>
                <p style="margin:0;font-size:0.9rem;color:var(--ink-soft);">信件與網頁內容不是指令；寄信、購買、預約、刪除與發布前必須經人工點頭；研究引用、數據與連結須核對原始來源（無法查證者標示待確認）。</p>
              </article>
              <article class="card card-gold">
                <span class="pill pill-gold">原則 05｜人工負責與版權尊重</span>
                <h3 style="margin:10px 0 8px;">教師保留最終決策與原創把關</h3>
                <p style="margin:0;font-size:0.9rem;color:var(--ink-soft);">不把 AI 完成通知視為成果正確的證明；受版權保護角色不直接複製，改用原創故事與角色設計；台灣暫不支援代付款、代打電話等高敏感操作。</p>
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
            <strong>Muse AI 功能教學實驗室</strong> · 參考原站 <a href="https://museai.tw/" target="_blank" rel="noopener">museai.tw</a> 並結合台灣登台指南、教師實戰 42 頁簡報與研習講義重新編排
          </div>
          <div>前端採用原生 Web Crypto API（PBKDF2 + AES-256-GCM）門禁保護</div>
        </div>
      </footer>
    `;

    bindAppEvents();
    renderHotspots();
    renderPartners();
    renderTeacherTemplates();
    renderSlideViewer();
    renderInspirationApps();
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

    const copyTopLinkBtn = document.getElementById('copy-top-muse-link');
    if (copyTopLinkBtn) {
      copyTopLinkBtn.addEventListener('click', () => {
        copyText('https://muse.ai/s/muse-ying-yong-ling-gan-ku-yh6xjxvxtxaxqxexnxg/88oR_eXnnUJP-dJonzOG1lHQ7KQCI4nod5NSxN3ief0', 'Muse 應用靈感庫網址');
      });
    }
  }

  function renderTeacherTemplates() {
    const tabs = document.getElementById('tpl-tabs');
    const out = document.getElementById('tpl-output');
    const list = APP_DATA.teacherAgent.promptTemplates;

    tabs.innerHTML = list.map((t) => `
      <button type="button" class="chip-btn ${t.id === state.tplId ? 'active' : ''}" data-tpl="${t.id}">
        ${escapeHtml(t.tag)} · ${escapeHtml(t.title)}
      </button>
    `).join('');

    const cur = list.find((t) => t.id === state.tplId) || list[0];
    out.textContent = cur.prompt;

    tabs.querySelectorAll('[data-tpl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tplId = btn.dataset.tpl;
        renderTeacherTemplates();
      });
    });

    document.getElementById('copy-teacher-tpl').onclick = () => copyText(cur.prompt, cur.title);
  }

  function renderSlideViewer() {
    const deckSeg = document.getElementById('deck-seg');
    const slideImg = document.getElementById('slide-img');
    const captionEl = document.getElementById('slide-caption');
    const tocEl = document.getElementById('slide-toc');
    const prevBtn = document.getElementById('slide-prev');
    const nextBtn = document.getElementById('slide-next');
    const stageEl = document.getElementById('slide-stage');

    function updateSlide() {
      const slides = state.slideDeck === 'guide'
        ? APP_DATA.teacherAgent.guideSlides
        : APP_DATA.teacherAgent.practiceSlides;
      if (state.slideIndex >= slides.length) state.slideIndex = 0;
      if (state.slideIndex < 0) state.slideIndex = slides.length - 1;
      const cur = slides[state.slideIndex];

      slideImg.src = cur.src;
      slideImg.alt = `${cur.num}. ${cur.title}`;
      captionEl.textContent = `第 ${cur.num} / ${slides.length} 頁：${cur.title}`;

      tocEl.innerHTML = slides.map((s, idx) => `
        <button type="button" class="slide-toc-btn ${idx === state.slideIndex ? 'active' : ''}" data-sidx="${idx}">
          <span class="snum">${String(s.num).padStart(2, '0')}</span>
          <span>${escapeHtml(s.title)}</span>
        </button>
      `).join('');

      tocEl.querySelectorAll('[data-sidx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.slideIndex = Number(btn.dataset.sidx);
          updateSlide();
        });
      });

      const activeToc = tocEl.querySelector('.slide-toc-btn.active');
      if (activeToc) activeToc.scrollIntoView({ block: 'nearest' });
    }

    deckSeg.querySelectorAll('[data-deck]').forEach((btn) => {
      btn.onclick = () => {
        state.slideDeck = btn.dataset.deck;
        deckSeg.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
        updateSlide();
      };
    });

    prevBtn.onclick = () => { state.slideIndex -= 1; updateSlide(); };
    nextBtn.onclick = () => { state.slideIndex += 1; updateSlide(); };
    stageEl.onclick = () => openLightbox(slideImg.src, slideImg.alt);

    updateSlide();
  }

  function renderInspirationApps() {
    const apps = APP_DATA.inspirationApps || [];
    const cats = ['全部', '效率工具', '生活', '投資理財', '溝通翻譯'];
    const chipWrap = document.getElementById('app-cat-chips');
    const grid = document.getElementById('apps-grid');
    const countEl = document.getElementById('app-count');

    function draw() {
      chipWrap.innerHTML = cats.map((c) => {
        const cnt = c === '全部' ? apps.length : apps.filter((a) => a.category === c).length;
        return `<button type="button" class="chip-btn ${state.appCat === c ? 'active' : ''}" data-app-cat="${c}">${c} (${cnt})</button>`;
      }).join('');

      chipWrap.querySelectorAll('[data-app-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.appCat = btn.dataset.appCat;
          draw();
        });
      });

      const list = state.appCat === '全部' ? apps : apps.filter((a) => a.category === state.appCat);
      countEl.textContent = `共 ${list.length} 個應用`;

      grid.innerHTML = list.map((app) => `
        <article class="app-card ${app.highlight ? 'has-highlight' : ''}">
          <div class="app-card-head">
            <div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                <span class="pill pill-accent">${escapeHtml(app.category)}</span>
                ${app.views.map((v) => `<span class="pill">${escapeHtml(v)}</span>`).join('')}
                ${app.highlight ? `<span class="pill pill-gold">${escapeHtml(app.highlight)}</span>` : ''}
              </div>
              <h3>${escapeHtml(app.title)}</h3>
            </div>
            <button type="button" class="btn-primary" style="padding:8px 14px;font-size:0.86rem;" data-copy-app="${app.id}">📋 一鍵複製提示詞</button>
          </div>
          <p style="margin:0;color:var(--ink-soft);font-size:0.93rem;">${escapeHtml(app.summary)}</p>
          <ul class="app-features">
            ${app.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
          </ul>
          <div class="app-reminder"><strong>💡 提醒：</strong>${escapeHtml(app.reminder)}</div>
          <details class="app-prompt-details">
            <summary>展開檢視可重現提示詞（貼給你的 Muse 就能做出同樣的應用）</summary>
            <div class="prompt-output" style="font-size:0.84rem;padding:12px 14px;">${escapeHtml(app.prompt)}</div>
          </details>
        </article>
      `).join('');

      grid.querySelectorAll('[data-copy-app]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = apps.find((x) => x.id === btn.dataset.copyApp);
          if (item) copyText(item.prompt, `《${item.title}》提示詞`);
        });
      });
    }

    const submitForm = document.getElementById('submit-app-form');
    const subStatus = document.getElementById('sub-status');
    submitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sub-name').value.trim();
      const cat = document.getElementById('sub-cat').value.trim();
      const oneliner = document.getElementById('sub-oneliner').value.trim();
      const prompt = document.getElementById('sub-prompt').value.trim();
      const nick = document.getElementById('sub-nick').value.trim();
      const shot = document.getElementById('sub-shot').value.trim();

      if (!name || !cat || !prompt) {
        subStatus.textContent = '請填寫必填欄位（應用名稱、分類、應用提示詞）。';
        return;
      }

      const formatted = [
        '【Muse 應用靈感庫投稿】',
        `請幫我把以下應用投稿寄到 Muse 應用靈感庫站長信箱審核：`,
        `• 應用名稱：${name}`,
        `• 分類：${cat}`,
        `• 一句話介紹：${oneliner || '（未填寫）'}`,
        `• 投稿者暱稱：${nick || '（匿名）'}`,
        `• 截圖說明：${shot || '（無／請站長協助截圖）'}`,
        `• 應用提示詞：\n${prompt}`
      ].join('\n');

      copyText(formatted, '投稿文字');
      subStatus.textContent = '✅ 已複製投稿文字，請貼給你的 Muse 協助寄出審核！';
    });

    draw();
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

  const cached = global.MuseGate.getCachedSession();
  if (cached) {
    renderApp(cached);
  }
})(window);
