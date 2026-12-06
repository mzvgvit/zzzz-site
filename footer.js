// Shared footer for subpages — bilingual: EN (root) and 繁體中文 (/zh/)
(function () {
  var zh = location.pathname.indexOf('/zh/') !== -1;
  var p = zh ? '../' : '';

  if (!zh) {
    document.body.insertAdjacentHTML('beforeend', `
<footer class="ft">
  <div class="cols">
    <div><h4>Products</h4><ul>
      <li><a href="payments.html">Pay Station</a></li><li><a href="anti-fraud.html">Anti-Fraud</a></li>
      <li><a href="subscriptions.html">Subscriptions</a></li><li><a href="web-shop.html">Site Builder</a></li>
      <li><a href="sdk.html">In-Game Services</a></li><li><a href="payments.html">Login</a></li></ul></div>
    <div><h4>Resources</h4><ul>
      <li><a href="blog.html">Blog</a></li><li><a href="newsroom.html">Newsroom</a></li><li><a href="events.html">Events</a></li>
      <li><a href="partner-spotlight.html">Partner Spotlight</a></li><li><a href="the-zz-report.html">The Miracle Report</a></li>
      <li><a href="world-map.html">Miracle World Map</a></li><li><a href="podcast.html">Podcast</a></li><li><a href="tax-management.html">Tax management</a></li>
      <li><a href="ai-toolkit.html">Documentation</a></li><li><a href="sitemap.html">Site map</a></li></ul></div>
    <div><h4>About Miracle Inc. limited</h4><ul>
      <li><a href="about-us.html">About us</a></li><li><a href="our-culture-and-values.html">Our culture</a></li><li><a href="security.html">Our security</a></li>
      <li><a href="sponsorships.html">Sponsorships</a></li><li><a href="ecosystem-marketplace.html">Ecosystem marketplace</a></li>
      <li><a href="careers.html">Careers</a></li><li><a href="contact-us.html">Contact us</a></li><li><a href="numbers.html">Miracle Inc. limited in numbers</a></li></ul></div>
    <div><h4>Solutions</h4><ul>
      <li><a href="web-shop.html">Web Shop</a></li><li><a href="mobile-buy-button.html">Mobile Buy Button</a></li>
      <li><a href="publishing-suite.html">Publishing Suite</a></li><li><a href="payments.html">Payments</a></li>
      <li><a href="zz-pay.html">Miracle Pay</a></li><li><a href="for-blockchain-layer.html">Blockchain</a></li><li><a href="gold-gift-card.html">Miracle Gold</a></li>
      <li><a href="funding.html">Funding</a></li>
      <li><a href="partner-network.html">Partner Network</a></li>
      <li><a href="discord-bot.html">Bot in Discord</a></li><li><a href="mall.html">Miracle Mall</a></li><li><a href="sitemap.html">All solutions</a></li></ul></div>
    <div class="comm"><h4>Quick Links</h4><ul>
      <li><a href="index.html#bottom">Schedule a meeting</a></li>
      <li><a href="careers.html">Careers</a></li>
      <li><a href="events.html">Events</a></li>
      <li><a href="sitemap.html">FAQ</a></li><li><a href="contact-us.html">Support</a></li></ul>
      <h4 style="margin-top:34px">Join the Miracle Inc. limited community</h4>
      <p style="font-size:13px;line-height:1.5">Don't miss a beat! Be the first to learn about our new developer tools and latest solution releases, and stay informed about industry news and events.</p>
      <form onsubmit="return false" style="display:flex;gap:10px;margin-top:14px">
        <input class="f-in" style="margin:0" placeholder="Email address" aria-label="Email address">
        <button class="btn btn-cy btn-sm">Sign up</button>
      </form>
      <p class="consent">By submitting this form, you agree to receive updates and offers from Miracle Inc. limited. You may unsubscribe at any time. For more information, please read our <a href="eula.html#section6" style="color:inherit">Privacy Notice</a>.</p>
    </div>
  </div>
  <div class="base"><span>Privacy Settings</span><a href="eula.html#section6" style="color:inherit">Privacy Notice</a><a href="eula.html" style="color:inherit">End User License Agreement</a><a href="eula.html#section17" style="color:inherit">EU consumers: Withdraw from Contract Here</a><span style="margin-left:auto">© Miracle Inc. limited</span><span>All services operational</span></div>
</footer>`);
    return;
  }

  document.body.insertAdjacentHTML('beforeend', `
<footer class="ft">
  <div class="cols">
    <div><h4>產品</h4><ul>
      <li><a href="` + p + `payments.html">Pay Station</a></li><li><a href="` + p + `anti-fraud.html">防詐騙</a></li>
      <li><a href="` + p + `subscriptions.html">訂閱方案</a></li><li><a href="` + p + `web-shop.html">Site Builder</a></li>
      <li><a href="` + p + `sdk.html">遊戲內服務</a></li><li><a href="` + p + `payments.html">登入</a></li></ul></div>
    <div><h4>資源</h4><ul>
      <li><a href="` + p + `blog.html">部落格</a></li><li><a href="` + p + `newsroom.html">新聞中心</a></li><li><a href="` + p + `events.html">活動</a></li>
      <li><a href="` + p + `partner-spotlight.html">合作夥伴專題</a></li><li><a href="` + p + `the-zz-report.html">The Miracle Report</a></li>
      <li><a href="` + p + `world-map.html">Miracle Inc. limited 全球分佈圖</a></li><li><a href="` + p + `podcast.html">Podcast</a></li><li><a href="` + p + `tax-management.html">稅務管理</a></li>
      <li><a href="` + p + `ai-toolkit.html">技術文件</a></li><li><a href="` + p + `sitemap.html">網站地圖</a></li></ul></div>
    <div><h4>關於 Miracle Inc. limited</h4><ul>
      <li><a href="` + p + `about-us.html">關於我們</a></li><li><a href="` + p + `our-culture-and-values.html">企業文化</a></li><li><a href="` + p + `security.html">安全防護</a></li>
      <li><a href="` + p + `sponsorships.html">贊助</a></li><li><a href="` + p + `ecosystem-marketplace.html">生態系市集</a></li>
      <li><a href="` + p + `careers.html">工作機會</a></li><li><a href="` + p + `contact-us.html">聯絡我們</a></li><li><a href="` + p + `numbers.html">Miracle Inc. limited 數據一覽</a></li></ul></div>
    <div><h4>解決方案</h4><ul>
      <li><a href="` + p + `web-shop.html">Web Shop</a></li><li><a href="` + p + `mobile-buy-button.html">Mobile Buy Button</a></li>
      <li><a href="` + p + `publishing-suite.html">Publishing Suite</a></li><li><a href="` + p + `payments.html">付款</a></li>
      <li><a href="` + p + `zz-pay.html">Miracle Pay</a></li><li><a href="` + p + `for-blockchain-layer.html">區塊鏈</a></li><li><a href="` + p + `gold-gift-card.html">Miracle Gold</a></li>
      <li><a href="` + p + `funding.html">融資</a></li>
      <li><a href="` + p + `partner-network.html">合作夥伴網路</a></li>
      <li><a href="` + p + `discord-bot.html">Discord 機器人</a></li><li><a href="` + p + `mall.html">Miracle Mall</a></li><li><a href="` + p + `sitemap.html">所有解決方案</a></li></ul></div>
    <div class="comm"><h4>快速連結</h4><ul>
      <li><a href="` + p + `index.html#bottom">預約會議</a></li>
      <li><a href="` + p + `careers.html">工作機會</a></li>
      <li><a href="` + p + `events.html">活動</a></li>
      <li><a href="` + p + `sitemap.html">常見問題</a></li><li><a href="` + p + `contact-us.html">支援服務</a></li></ul>
      <h4 style="margin-top:34px">加入 Miracle Inc. limited 社群</h4>
      <p style="font-size:13px;line-height:1.5">別錯過任何消息!第一時間掌握我們最新的開發者工具與產品發佈動態,隨時了解產業新聞與活動。</p>
      <form onsubmit="return false" style="display:flex;gap:10px;margin-top:14px">
        <input class="f-in" style="margin:0" placeholder="電子郵件地址" aria-label="電子郵件地址">
        <button class="btn btn-cy btn-sm">訂閱</button>
      </form>
      <p class="consent">提交此表單即表示您同意接收 Miracle Inc. limited 的最新消息與優惠資訊,您可隨時取消訂閱。詳情請閱讀我們的<a href="` + p + `eula.html#section6" style="color:inherit">《隱私權聲明》</a>。</p>
    </div>
  </div>
  <div class="base"><span>隱私權設定</span><a href="` + p + `eula.html#section6" style="color:inherit">隱私權聲明</a><a href="` + p + `eula.html" style="color:inherit">最終使用者授權協議</a><a href="` + p + `eula.html#section17" style="color:inherit">歐盟消費者：於此申請解除合約</a><span style="margin-left:auto">© Miracle Inc. limited</span><span>所有服務正常運作</span></div>
</footer>`);
})();

// reveal-on-scroll (light pop-up animation)
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = [
    '.section-title', '.section-sub', '.card', '.case', '.tile', '.quote', '.acc-item',
    '.prod-panel', '.duo-card', '.nps-inner', '.spot-head', '.content', '.slide-cta',
    '.hero-foot', '.sh h1', '.sh p', '.cta-row', '.sect', '.links-grid', '.acc-tail', 'img'
  ].join(',');
  var els = Array.prototype.filter.call(document.querySelectorAll(SEL), function (el) {
    if (el.closest('.topbar, .top, .meganav, nav, header, .nps-gauge svg, form')) return false;
    if (el.tagName === 'IMG' && el.closest('.mock')) return false;
    return true;
  });
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      // stagger for siblings inside the same parent
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) {
        return c.classList && c.classList.contains('reveal');
      });
      var i = sibs.indexOf(el) % 4;
      el.style.transitionDelay = (i % 3) * 90 + 'ms';
      el.classList.add('in');
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function (el) {
    if (el.classList.contains('reveal')) return;
    var r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.9) {
      // already on first screen: reveal immediately without transform jump
      el.classList.add('reveal');
      void el.offsetWidth;
      el.classList.add('in');
    } else {
      el.classList.add('reveal');
      io.observe(el);
    }
  });
})();

// live revenue calculator (.calc) — payments pages
(function () {
  var calc = document.querySelector('.calc');
  if (!calc || calc.dataset.calcLive) return;
  calc.dataset.calcLive = '1';
  var sel = calc.querySelector('select');
  var input = calc.querySelector('input');
  var out = calc.parentElement.querySelector('.res .rv');
  if (!sel || !input || !out) return;
  // estimated annual revenue per active player (USD) by market
  var ARPU = { 'united states': 22.3, 'hong kong': 14.6, 'japan': 18.9, 'korea': 15.8,
               '美國': 22.3, '香港': 14.6, '日本': 18.9, '韓國': 15.8, '한국': 15.8, '韓國': 15.8 };
  var NET = 0.90; // minus Miracle fee (5%) and typical payment channel cost (~5%)
  function recalc() {
    var key = (sel.value || '').trim().toLowerCase();
    var arpu = ARPU[key];
    if (arpu === undefined) { for (var k in ARPU) { if (key.indexOf(k) !== -1 || k.indexOf(key) !== -1) { arpu = ARPU[k]; break; } } }
    if (arpu === undefined) arpu = 22.3; // fallback: US rate
    var players = parseFloat(String(input.value).replace(/[\s,]/g, '').replace(/[^0-9.]/g, ''));
    if (!isFinite(players) || players < 0) players = 0;
    var total = Math.round(players * arpu * NET);
    out.textContent = '$' + total.toLocaleString('en-US');
  }
  sel.addEventListener('change', recalc);
  input.addEventListener('input', recalc);
  recalc();
})();

// wire remaining interactive stubs site-wide
(function () {
  function isZh() { return location.pathname.indexOf('/zh/') !== -1; }
  // 1. newsletter forms (form with onsubmit return false) → mailto to business inbox
  document.querySelectorAll('form[onsubmit]').forEach(function (f) {
    if (f.dataset.wired) return;
    var inp = f.querySelector('input'); var btn = f.querySelector('button');
    if (!inp || !btn || f.dataset.wired === '1') return;
    f.dataset.wired = '1';
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      var v = (inp.value || '').trim();
      var zh = isZh();
      if (v.indexOf('@') === -1) {
        inp.style.borderColor = '#e05252'; inp.focus();
        if (inp.placeholder) inp.placeholder = zh ? '輸入有效的電子郵件' : 'Enter a valid email';
        return;
      }
      var subj = (zh ? '訂閱資訊' : 'Newsletter subscription') + ' — Miracle Inc. limited';
      location.href = 'mailto:business@miracleltd.com?subject=' + encodeURIComponent(subj) +
                      '&body=' + encodeURIComponent((zh ? '電子郵件: ' : 'Email: ') + v);
      var old = btn.textContent;
      btn.textContent = zh ? '✓ 已開啟郵件' : '✓ Email opened';
      setTimeout(function () { btn.textContent = old; }, 2600);
    });
  });
  // 2. contact/message buttons (Send / Contact us without own onclick) → compose email from fields
  Array.prototype.slice.call(document.querySelectorAll('button')).forEach(function (b) {
    if (b.dataset.wired || b.getAttribute('onclick')) return;
    var t = (b.textContent || '').trim();
    if (!/^(Send|Contact us|送出|聯絡我們)$/i.test(t)) return;
    b.dataset.wired = '1';
    b.addEventListener('click', function (ev) {
      ev.preventDefault();
      var scope = b.closest('form') || b.closest('section') || document;
      var fields = Array.prototype.slice.call(scope.querySelectorAll('input, textarea'))
        .map(function (i) { return (i.placeholder || i.name || 'field') + ': ' + (i.value || '').trim(); })
        .filter(function (s) { return !/: $/.test(s); });
      var zh = isZh();
      var subj = (zh ? '聯絡請求' : 'Contact request') + ' — Miracle Inc. limited';
      location.href = 'mailto:business@miracleltd.com?subject=' + encodeURIComponent(subj) +
                      '&body=' + encodeURIComponent(fields.join('\n'));
    });
  });
  // 3. 'Copy & install' — copy the adjacent code block to clipboard
  document.querySelectorAll('button').forEach(function (b) {
    if (b.dataset.wired || b.getAttribute('onclick')) return;
    if (!/copy/i.test(b.textContent || '')) return;
    b.dataset.wired = '1';
    b.addEventListener('click', function () {
      var code = b.closest('div').parentElement.querySelector('div[style*="monospace"], div[style*="ui-monospace"]');
      var txt = code ? code.textContent.trim() : (b.closest('section').querySelector('code') || {}).textContent || '';
      var old = b.textContent;
      var done = function () { b.textContent = 'Copied ✓'; setTimeout(function () { b.textContent = old; }, 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
      else done();
    });
  });
  // 4. payments 'Learn more →' tiles: Hosted/Headless checkout options
  var order = ['zz-pay.html', 'sdk.html', 'contact-us.html'];
  document.querySelectorAll('.card-l').forEach(function (card) {
    if (card.dataset.wiredLM) return;
    var lm = Array.prototype.slice.call(card.querySelectorAll('span,div')).find(function (x) {
      var t = (x.textContent || '').trim();
      return /^Learn more/.test(t) || /^深入瞭解/.test(t);
    });
    if (!lm) return;
    card.dataset.wiredLM = '1';
    lm.style.cursor = 'pointer';
    lm.addEventListener('click', function () {
      var zh = isZh();
      var i = Array.prototype.slice.call(card.parentNode.children).indexOf(card) % 3;
      location.href = (zh ? 'zh/' : '') + order[i];
    });
  });
  // 5. 'Privacy Settings' in footer base — reopen cookie settings
  document.querySelectorAll('.base span, .base button').forEach(function (s) {
    if (s.dataset.wired) return;
    if (!/privacy settings|隱私權設定/i.test(s.textContent || '')) return;
    s.dataset.wired = '1';
    s.style.cursor = 'pointer';
    s.onclick = function () {
      try { localStorage.removeItem('zz-consent'); } catch (e) {}
      var bar = document.getElementById('cookieBar');
      if (bar) bar.classList.add('show');
      else location.href = (isZh() ? '../' : '') + 'index.html';
    };
  });
})();
