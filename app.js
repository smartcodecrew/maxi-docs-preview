const IMG = {
  banner:
    'https://support.omnithemes.com/cdn/shop/files/Banner_800x400_1x_ba7ce296-5ce5-46f3-bd37-9a787744c9f1.png?v=1794992801&width=1500',
  hero1:
    'https://cdn.shopify.com/s/files/1/0793/4866/2577/files/image4_134e47e5-fc9e-4b9a-8a82-e3dd7cd1aeb3.png',
  heroTree:
    'https://cdn.shopify.com/s/files/1/0793/4866/2577/files/maximize-hero-slideshow-section-tree.jpg',
  heroContent:
    'https://cdn.shopify.com/s/files/1/0793/4866/2577/files/maximize-hero-slideshow-content-settings.jpg',
};

let DATA = null;

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function settingsTable(items) {
  if (!items?.length) return '<p class="muted">لا توجد حقول في هذه المجموعة.</p>';
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>الإعداد</th>
            <th>النوع</th>
            <th>الافتراضي</th>
            <th>الخيارات / النطاق</th>
            <th>الوصف</th>
            <th>المعرّف</th>
          </tr>
        </thead>
        <tbody>
          ${items
            .map((it) => {
              const range =
                it.min != null || it.max != null
                  ? `${it.min ?? '—'} → ${it.max ?? '—'}`
                  : it.options && it.options !== '—'
                    ? it.options
                    : '—';
              return `<tr>
                <td><strong>${esc(it.label)}</strong></td>
                <td><span class="chip">${esc(it.type)}</span></td>
                <td>${esc(it.default)}</td>
                <td class="opts">${esc(range)}</td>
                <td>${esc(it.description || '—')}</td>
                <td><code>${esc(it.id)}</code></td>
              </tr>`;
            })
            .join('')}
        </tbody>
      </table>
    </div>`;
}

function blocksHtml(blocks) {
  return (blocks || [])
    .map(
      (b) => `
      <h3>${esc(b.title)}</h3>
      ${settingsTable(b.items)}
    `,
    )
    .join('');
}

function contactBlock() {
  return `
    <div class="contact-grid">
      <div class="contact-card price">
        <span class="label">سعر الثيم</span>
        <span class="value">
          <span class="now">500 ر.س</span>
          <span class="was">950 ر.س</span>
        </span>
      </div>
      <div class="contact-card">
        <span class="label">البريد الإلكتروني</span>
        <a class="value" href="mailto:smartcodecrew@gmail.com">smartcodecrew@gmail.com</a>
      </div>
      <div class="contact-card">
        <span class="label">الجوال / واتساب</span>
        <a class="value" href="tel:+201145830803" dir="ltr">+20 114 583 0803</a>
      </div>
    </div>`;
}

function footerCta() {
  return `
    <div class="site-footer-cta">
      <div>
        <strong>جاهز تبدأ مع ماكسميز؟</strong>
        <p>السعر الحالي 500 ر.س بدل 950 ر.س — تواصل معنا الآن</p>
      </div>
      <div style="display:flex;gap:.6rem;flex-wrap:wrap">
        <a class="btn btn-primary" href="mailto:smartcodecrew@gmail.com">راسلنا بالإيميل</a>
        <a class="btn btn-ghost" style="background:rgba(255,255,255,.08);color:#fff;border-color:rgba(255,255,255,.18)" href="tel:+201145830803" dir="ltr">+201145830803</a>
      </div>
    </div>`;
}

function homePage() {
  const settingsCount = DATA.sections.reduce((a, s) => a + s.count, 0);
  const fieldsCount = DATA.components.reduce((a, c) => a + c.count, 0);
  return `
    <div class="page-kicker">
      <div class="crumb">ماكسميز / البدء</div>
      <span class="ask-ai">مبني من twilight.json</span>
    </div>
    <h1>دليل إعدادات ثيم ماكسميز</h1>
    <p class="lead">كل الإعدادات المخصّصة والسكاشن مستخرجة مباشرة من <code>twilight.json</code> — بنفس شكل دليل Maximize.</p>
    ${contactBlock()}
    <img class="hero-banner" src="${IMG.banner}" alt="" />

    <div class="stat-grid">
      <div class="stat"><strong>${settingsCount}</strong><span>إعداد ثيم</span></div>
      <div class="stat"><strong>${DATA.components.length}</strong><span>سكشن هوم</span></div>
      <div class="stat"><strong>${fieldsCount}</strong><span>حقل داخل السكاشن</span></div>
      <div class="stat"><strong>${DATA.sections.length}</strong><span>مجموعة إعدادات</span></div>
    </div>

    <div class="tip">💡 المصدر: ملف twilight.json الحالي في المشروع. أي تغيير في الإعدادات يظهر هنا بعد إعادة التوليد.</div>

    <h2>مجموعات إعدادات الثيم</h2>
    <div class="quick-grid">
      ${DATA.sections
        .map(
          (s) => `<a class="quick" href="#settings-${s.id}">
            <strong>${esc(s.ar)}</strong>
            <span>${s.count} إعداد</span>
          </a>`,
        )
        .join('')}
    </div>

    <h2>سكاشن الصفحة الرئيسية</h2>
    <div class="quick-grid">
      ${DATA.components
        .map(
          (c) => `<a class="quick" href="#home-${c.id}">
            <strong>${esc(c.ar)}</strong>
            <span><code>${esc(c.path)}</code> · ${c.count} حقل</span>
          </a>`,
        )
        .join('')}
    </div>

    <h2>كيف تستخدم الدليل؟</h2>
    <div class="steps">
      <div class="step"><div class="step-num">1</div><div>اختر مجموعة من السايدبار (إعدادات الثيم أو سكشن هوم)</div></div>
      <div class="step"><div class="step-num">2</div><div>راجع جدول الحقول: النوع، الافتراضي، الخيارات، والوصف</div></div>
      <div class="step"><div class="step-num">3</div><div>طبّق نفس القيم من محرر سلة → تخصيص الثيم</div></div>
    </div>
    ${footerCta()}
    <div class="footer-note">توليد: ${esc(DATA.generatedAt)} · Smart Code Crew</div>
  `;
}

function settingsPage(section) {
  return `
    <div class="page-kicker">
      <div class="crumb">ماكسميز / إعدادات الثيم / ${esc(section.ar)}</div>
      <span class="ask-ai">${section.count} إعداد</span>
    </div>
    <h1>${esc(section.ar)}</h1>
    <div class="meta-row">
      <span class="chip">${esc(section.en)}</span>
      <span class="chip"><code>mx_settings_section = ${esc(section.id)}</code></span>
    </div>
    <p class="lead">كل الحقول الظاهرة عند اختيار «${esc(section.ar)}» من قائمة قسم الإعدادات في twilight.</p>
    <img class="hero-banner" src="${IMG.heroContent}" alt="" />
    <h2>1. ما هي هذه المجموعة؟</h2>
    <p>مجموعة إعدادات ثيم ماكسميز الخاصة بـ <strong>${esc(section.ar)}</strong> كما هي معرّفة في <code>twilight.json</code>.</p>
    <h2>2. المكان والإعداد</h2>
    <ol>
      <li>لوحة سلة → التصميم → تخصيص الثيم</li>
      <li>إعدادات الثيم → قائمة <strong>قسم الإعدادات</strong></li>
      <li>اختر <strong>${esc(section.ar)}</strong></li>
      <li>عدّل الحقول أدناه ثم احفظ</li>
    </ol>
    <img src="${IMG.heroTree}" alt="" />
    <h2>3. كل الإعدادات (${section.count})</h2>
    ${blocksHtml(section.blocks)}
    ${footerCta()}
    <div class="footer-note">المعرّفات مطابقة لحقول twilight.json حرفياً.</div>
  `;
}

function componentPage(c) {
  return `
    <div class="page-kicker">
      <div class="crumb">ماكسميز / أقسام الصفحة الرئيسية / ${esc(c.ar)}</div>
      <span class="ask-ai">${c.count} حقل</span>
    </div>
    <h1>${esc(c.ar)}</h1>
    <div class="meta-row">
      <span class="chip">${esc(c.en)}</span>
      <span class="chip"><code>${esc(c.path)}</code></span>
      ${c.icon ? `<span class="chip">${esc(c.icon)}</span>` : ''}
    </div>
    ${c.image ? `<img class="hero-banner" src="${esc(c.image)}" alt="" />` : `<img class="hero-banner" src="${IMG.hero1}" alt="" />`}
    <h2>1. ما هو هذا السكشن؟</h2>
    <p>سكشن الصفحة الرئيسية <strong>${esc(c.ar)}</strong> — المسار <code>${esc(c.path)}</code> في twilight.json مع ${c.count} حقل إعداد.</p>
    <h2>2. المكان والإعداد</h2>
    <ol>
      <li>تخصيص الثيم → الصفحة الرئيسية</li>
      <li>إضافة سكشن → ابحث عن <strong>${esc(c.ar)}</strong></li>
      <li>اضبط الحقول من الجدول أدناه</li>
      <li>حفظ</li>
    </ol>
    <h2>3. كل حقول السكشن (${c.count})</h2>
    ${blocksHtml(c.blocks)}
    ${footerCta()}
    <div class="footer-note">الحقول مستخرجة من مكوّن <code>${esc(c.path)}</code> في twilight.json.</div>
  `;
}

function renderSidebar() {
  return `
    <div class="sidebar-title">دليل ماكسميز</div>
    <a class="nav-link" data-page="home" href="#home">البدء 👋</a>

    <details class="nav-group" open>
      <summary>إعدادات الثيم (${DATA.sections.reduce((a, s) => a + s.count, 0)})</summary>
      ${DATA.sections
        .map(
          (s) =>
            `<a class="nav-link" data-page="settings-${s.id}" href="#settings-${s.id}">${esc(s.ar)} <small>${s.count}</small></a>`,
        )
        .join('')}
    </details>

    <details class="nav-group" open>
      <summary>أقسام الصفحة الرئيسية (${DATA.components.length})</summary>
      ${DATA.components
        .map(
          (c) =>
            `<a class="nav-link" data-page="home-${c.id}" href="#home-${c.id}">${esc(c.ar)} <small>${c.count}</small></a>`,
        )
        .join('')}
    </details>
  `;
}

function resolvePage(hash) {
  const id = (hash || '#home').replace(/^#/, '') || 'home';
  if (id === 'home') return { id, html: homePage() };
  if (id.startsWith('settings-')) {
    const sec = DATA.sections.find((s) => `settings-${s.id}` === id);
    if (sec) return { id, html: settingsPage(sec) };
  }
  if (id.startsWith('home-')) {
    const comp = DATA.components.find((c) => `home-${c.id}` === id);
    if (comp) return { id, html: componentPage(comp) };
  }
  return { id: 'home', html: homePage() };
}

function setActive(page) {
  document.querySelectorAll('.nav-link').forEach((el) => {
    el.classList.toggle('active', el.dataset.page === page);
  });
}

function navigate(hash) {
  const { id, html } = resolvePage(hash);
  document.getElementById('view').innerHTML = html;
  setActive(id);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.classList.remove('sidebar-open');
}

async function boot() {
  const res = await fetch('./data.json');
  DATA = await res.json();
  document.getElementById('sidebar').innerHTML = renderSidebar();
  navigate(location.hash || '#home');

  document.getElementById('sidebar').addEventListener('click', (e) => {
    const link = e.target.closest('[data-page]');
    if (!link) return;
    e.preventDefault();
    history.pushState(null, '', `#${link.dataset.page}`);
    navigate(`#${link.dataset.page}`);
  });

  window.addEventListener('hashchange', () => navigate(location.hash || '#home'));
  document.getElementById('menuToggle')?.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-open');
  });

  const search = document.getElementById('search');
  search?.addEventListener('input', () => {
    const q = search.value.trim();
    document.querySelectorAll('.nav-link[data-page]').forEach((el) => {
      const show = !q || el.textContent.includes(q);
      el.style.display = show ? '' : 'none';
    });
  });
}

boot().catch((err) => {
  document.getElementById('view').innerHTML = `<p class="warn">تعذّر تحميل data.json: ${esc(err.message)}</p>`;
});
