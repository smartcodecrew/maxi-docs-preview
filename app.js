const IMG = {
  banner:
    'https://support.omnithemes.com/cdn/shop/files/Banner_800x400_1x_ba7ce296-5ce5-46f3-bd37-9a787744c9f1.png?v=1794992801&width=1500',
  expert:
    'https://support.omnithemes.com/cdn/shop/files/shopify-expert.png?v=1711595135&width=800',
  hero1:
    'https://cdn.shopify.com/s/files/1/0793/4866/2577/files/image4_134e47e5-fc9e-4b9a-8a82-e3dd7cd1aeb3.png',
  heroTree:
    'https://cdn.shopify.com/s/files/1/0793/4866/2577/files/maximize-hero-slideshow-section-tree.jpg',
  heroContent:
    'https://cdn.shopify.com/s/files/1/0793/4866/2577/files/maximize-hero-slideshow-content-settings.jpg',
  heroPag:
    'https://cdn.shopify.com/s/files/1/0793/4866/2577/files/maximize-hero-slideshow-pagination-settings.jpg',
  hero2:
    'https://cdn.shopify.com/s/files/1/0793/4866/2577/files/image1_910ddf05-0349-4791-ada3-5ea052afc32c.png',
  hero3:
    'https://cdn.shopify.com/s/files/1/0793/4866/2577/files/image4_bf724829-1566-49bb-b12c-58da52bb5f64.png',
};

const sections = [
  { id: 'enhanced-slider', ar: 'صور متحركة (محسنة)', path: 'home.enhanced-slider', omni: 'Hero slideshow', file: 'EnhancedSlider.tsx' },
  { id: 'grid-offers', ar: 'صور مربعة وفيديو', path: 'home.grid-offers', omni: 'Promotion Grid', file: 'GridOffers.tsx' },
  { id: 'store-highlights', ar: 'مميزات متجرنا', path: 'home.store-highlights', omni: 'Text columns with icons', file: 'StoreHighlights.tsx' },
  { id: 'best-sellers', ar: 'عروض المنتجات', path: 'home.best-sellers', omni: 'Featured collections', file: 'BestSellers.tsx' },
  { id: 'banner-offers', ar: 'بانر عروض', path: 'home.banner-offers', omni: 'Segmented banner', file: 'BannerOffers.tsx' },
  { id: 'promo-cards', ar: 'عروض بنرات مميزة', path: 'home.promo-cards', omni: 'Promotion spotlight', file: 'PromoCards.tsx' },
  { id: 'product-tabs', ar: 'تابات المنتجات', path: 'home.product-tabs', omni: 'Tabs', file: 'ProductTabs.tsx' },
  { id: 'banners-text', ar: 'بنرات مع نصوص', path: 'home.banners-text', omni: 'Media with text', file: 'BannersText.tsx' },
  { id: 'collection-spotlight', ar: 'كارد تصنيف مميز', path: 'home.collection-spotlight', omni: 'Promotional collections', file: 'CollectionSpotlight.tsx' },
  { id: 'square-images-2', ar: 'صور مربعة شكل 2', path: 'home.square-images-2', omni: 'Collection list', file: 'SquareImages2.tsx' },
  { id: 'features-images', ar: 'مميزات وصور', path: 'home.features-images', omni: 'Text with image cards', file: 'FeaturesImages.tsx' },
  { id: 'main-links', ar: 'روابط سريعة', path: 'home.main-links', omni: 'Quick links', file: 'MainLinks.tsx' },
  { id: 'slider-products-with-header', ar: 'منتجات متحركة مع خلفية', path: 'home.slider-products-with-header', omni: 'Product showcase', file: 'SliderProductsWithHeader.tsx' },
  { id: 'products-slider-free', ar: 'قسم منتجات (قابل للتحكم)', path: 'home.products-slider-free', omni: 'Featured collections', file: 'ProductsSliderFree.tsx' },
  { id: 'brands', ar: 'الماركات التجارية', path: 'home.brands', omni: 'Logo list', file: 'Brands.tsx' },
  { id: 'brands-alt', ar: 'ماركات بشكل مختلف', path: 'home.brands-alt', omni: 'Logo list', file: 'BrandsAlt.tsx' },
  { id: 'image-text-carousel', ar: 'صورة مع نص (كاروسيل)', path: 'home.image-text-carousel', omni: 'Media with text', file: 'ImageTextCarousel.tsx' },
  { id: 'image-comparison', ar: 'مقارنة صورتين', path: 'home.image-comparison', omni: 'Image comparison', file: 'ImageComparison.tsx' },
  { id: 'brand-divider', ar: 'فاصل السكشنات', path: 'home.brand-divider', omni: 'Scrolling promotion', file: 'BrandDivider.tsx' },
  { id: 'custom-testimonials', ar: 'آراء عملاء مخصصة', path: 'home.custom-testimonials', omni: 'Testimonials', file: 'CustomTestimonials.tsx' },
  { id: 'unmissable-deals', ar: 'عروض لا تُفوّت', path: 'home.unmissable-deals', omni: 'Product showcase', file: 'UnmissableDeals.tsx' },
  { id: 'categories', ar: 'التصنيفات', path: 'home.categories', omni: 'Collection list', file: 'Categories.tsx' },
  { id: 'best-products', ar: 'الفئات الأفضل', path: 'home.best-products', omni: 'Collection list: Showcase', file: 'BestProducts.tsx' },
  { id: 'blog_section', ar: 'المدونة', path: 'home.blog_section', omni: 'Blog Posts', file: 'BlogSection.tsx' },
  { id: 'store-features-2', ar: 'مميزات المتجر شكل 2', path: 'home.store-features-2', omni: 'Text columns with icons', file: 'StoreFeatures2.tsx' },
  { id: 'popular-search', ar: 'البحث الشائع', path: 'home.popular-search', omni: 'Quick links', file: 'PopularSearch.tsx' },
  { id: 'reels-stories', ar: 'ريلز ستوريز', path: 'home.reels-stories', omni: 'Media Gallery', file: 'ReelsStories.tsx' },
  { id: 'image-accordion', ar: 'أكورديون صور', path: 'home.image-accordion', omni: 'Flow Cards', file: 'ImageAccordion.tsx' },
  { id: 'shop-the-look', ar: 'اشتري اللوك كامل', path: 'home.shop-the-look', omni: 'Highlighted product set', file: 'ShopTheLook.tsx' },
  { id: 'video-section', ar: 'سكشن فيديو', path: 'home.video-section', omni: 'Video', file: 'VideoSection.tsx' },
];

function sectionPage(s) {
  return `
    <div class="page-kicker">
      <div class="crumb">ماكسميز / أقسام الصفحة الرئيسية / ${s.ar}</div>
      <button class="ask-ai" type="button">Ask AI</button>
    </div>
    <h1>${s.ar}</h1>
    <div class="meta-row">
      <span class="chip">مقابل Omni: ${s.omni}</span>
      <span class="chip"><code>${s.path}</code></span>
      <span class="chip">${s.file}</span>
    </div>
    <img class="hero-banner" src="${IMG.hero1}" alt="معاينة مؤقتة" />

    <h2>1. ما هو هذا السكشن؟</h2>
    <p>سكشن <strong>${s.ar}</strong> من ثيم ماكسميز على سلة. يقابل في دوكس Omni قسم <em>${s.omni}</em>، ومربوط بالمكوّن <code>app/components/home/${s.file}</code>.</p>

    <h2>2. مكوّنات السكشن</h2>
    <table>
      <thead><tr><th>العنصر</th><th>الاسم</th><th>الوصف</th></tr></thead>
      <tbody>
        <tr><td>Section</td><td>${s.ar}</td><td>يُضاف من محرر الصفحة الرئيسية في سلة</td></tr>
        <tr><td>Path</td><td><code>${s.path}</code></td><td>المعرّف داخل twilight.json</td></tr>
      </tbody>
    </table>

    <h2>3. المكان والإعداد</h2>
    <ol>
      <li>لوحة سلة → التصميم → الثيم → تخصيص</li>
      <li>الصفحة الرئيسية → إضافة سكشن</li>
      <li>ابحث عن <strong>${s.ar}</strong> أو <code>${s.path}</code></li>
      <li>اضبط الحقول ثم احفظ</li>
    </ol>
    <img src="${IMG.heroTree}" alt="شجرة السكشن في المحرر" />

    <h2>4. أبرز المميزات</h2>
    <ul>
      <li>إعدادات كاملة من محرر سلة</li>
      <li>متوافق مع RTL العربي</li>
      <li>نفس أسلوب توثيق Omni: خطوات + صور + حالات استخدام</li>
    </ul>

    <h2>5. حالات استخدام شائعة</h2>
    <h3>🤔 كيف أضبط السكشن بسرعة؟</h3>
    <div class="steps">
      <div class="step"><div class="step-num">1</div><div>افتح السكشن في محرر الصفحة الرئيسية</div></div>
      <div class="step"><div class="step-num">2</div><div>عبّئ العنوان والصور والروابط / مصدر المنتجات</div></div>
      <div class="step"><div class="step-num">3</div><div>راجع المعاينة على الموبايل وسطح المكتب</div></div>
      <div class="step"><div class="step-num">4</div><div>احفظ وانشر عند الجاهزية</div></div>
    </div>
    <img src="${IMG.heroContent}" alt="إعدادات المحتوى" />
    <img src="${IMG.heroPag}" alt="إعدادات إضافية" style="margin-top:1rem" />

    <h2>6. سجل التغييرات</h2>
    <table>
      <thead><tr><th>الإصدار</th><th>ملاحظات</th></tr></thead>
      <tbody><tr><td>Maxi React</td><td>موثّق من الكود الفعلي — الصور مؤقتة من Omni</td></tr></tbody>
    </table>

    <h2>7. الدعم</h2>
    <p>راجع المكوّن في المستودع أو تواصل مع فريق الثيم.</p>
    <div class="footer-note">الصور الحالية مؤقتة من دوكس Omni Maximize — سيتم استبدالها بسكرينات ماكسي لاحقاً.</div>
  `;
}

const pages = {
  home: `
    <div class="page-kicker">
      <div class="crumb">ماكسميز / البدء</div>
      <button class="ask-ai" type="button">Ask AI</button>
    </div>
    <h1>دليل مستخدم ثيم ماكسميز</h1>
    <p class="lead">دليل عربي بنفس شكل وتنظيم Maximize Theme User Guide — لمنصة سلة.</p>
    <img class="hero-banner" src="${IMG.banner}" alt="بانر الدليل" />

    <h2>اختيار الستايل</h2>
    <p>ماكسميز يوفّر عشرات السكاشن الجاهزة لبناء الصفحة الرئيسية. كل السكاشن تشترك في نفس منطق الإعداد داخل محرر الثيم.</p>
    <div class="tip">💡 ما تراه في الديمو مبني على ميزات الثيم نفسه — بدون تطبيقات طرف ثالث إلا أدوات سلة.</div>

    <div class="cards">
      <div class="card"><img src="${IMG.hero1}" alt=""><div class="body"><h3>سلايدر رئيسي</h3><p>صور متحركة محسنة</p></div></div>
      <div class="card"><img src="${IMG.hero2}" alt=""><div class="body"><h3>تابات منتجات</h3><p>أقسام متعددة في سكشن واحد</p></div></div>
      <div class="card"><img src="${IMG.hero3}" alt=""><div class="body"><h3>هيدر متعدد الأنماط</h3><p>Maxi / Olivelle / Stretch / Hyper</p></div></div>
      <div class="card"><img src="${IMG.expert}" alt=""><div class="body"><h3>جاهز للتخصيص</h3><p>محرر سلة + دليل كامل</p></div></div>
    </div>

    <div class="note">🏢 مناسب للكتالوج الكبير: تابات، فلاتر، بحث شائع، وسكاشن منتجات مرنة.</div>

    <h2>جديد على ماكسميز؟ ابدأ من هنا</h2>
    <div class="steps">
      <div class="step"><div class="step-num">1</div><div><strong>اختر هيكل الصفحة</strong><br>تصفّح السكاشن من السايدبار واختر ما يناسب علامتك.</div></div>
      <div class="step"><div class="step-num">2</div><div><strong>جرّب الثيم</strong><br>من لوحة سلة → التصميم → خصّص كمسودة.</div></div>
      <div class="step"><div class="step-num">3</div><div><strong>خصّص بهذا الدليل</strong><br>كل سكشن له صفحة بنفس قالب Omni (تعريف → إعداد → حالات استخدام).</div></div>
      <div class="step"><div class="step-num">4</div><div><strong>انشر</strong><br>عندما يصبح المتجر جاهزاً، انشر الثيم على المتجر الحي.</div></div>
    </div>
    <div class="tip">💡 قبل تغييرات كبيرة، احتفظ بلقطة من إعدادات الصفحة الرئيسية.</div>

    <h2>روابط سريعة</h2>
    <div class="quick-grid">
      <a class="quick" href="#enhanced-slider"><strong>السلايدر الرئيسي</strong><span>مقابل Hero slideshow</span></a>
      <a class="quick" href="#product-tabs"><strong>تابات المنتجات</strong><span>تنظيم العروض والأحدث</span></a>
      <a class="quick" href="#header"><strong>الهيدر</strong><span>4 أنماط + شريط أخبار</span></a>
      <a class="quick" href="#pdp"><strong>صفحة المنتج</strong><span>PDP وسكاشن جانبية</span></a>
    </div>

    <h2>أسئلة شائعة</h2>
    <div class="faq">
      <details open>
        <summary>هل لازم أنشر الثيم عشان أجرب؟</summary>
        <p>لا — خصّص كمسودة/معاينة ثم انشر عند الجاهزية.</p>
      </details>
      <details>
        <summary>عدّلت وما ظهر على المتجر الحي؟</summary>
        <p>تأكد أنك تعدّل الثيم المنشور فعلياً وأنك حفظت التغييرات.</p>
      </details>
      <details>
        <summary>فين ألاقي سكشن معيّن؟</summary>
        <p>من السايدبار على اليمين، أو من خانة البحث أعلى الصفحة.</p>
      </details>
    </div>
    <div class="footer-note">معاينة شكل الدليل — المحتوى مربوط بسكاشن ماكسي الفعلية. الصور مؤقتة من Omni.</div>
  `,

  header: `
    <div class="page-kicker"><div class="crumb">ماكسميز / الهيدر</div><button class="ask-ai" type="button">Ask AI</button></div>
    <h1>الهيدر</h1>
    <img class="hero-banner" src="${IMG.hero3}" alt="هيدر" />
    <h2>1. ما هو الهيدر؟</h2>
    <p>أعلى المتجر: الشعار، القائمة، البحث، السلة، الحساب، وشريط الأخبار.</p>
    <h2>2. الأنماط المتاحة</h2>
    <table>
      <thead><tr><th>النمط</th><th>الملف</th></tr></thead>
      <tbody>
        <tr><td>Maxi</td><td>Header.tsx</td></tr>
        <tr><td>Olivelle</td><td>HeaderOlivelle.tsx</td></tr>
        <tr><td>Stretch</td><td>HeaderStretch.tsx</td></tr>
        <tr><td>Hyper</td><td>HeaderHyper.tsx</td></tr>
      </tbody>
    </table>
    <h2>3. المكان والإعداد</h2>
    <ol>
      <li>التخصيص → إعدادات الهيدر</li>
      <li>اختر النمط</li>
      <li>اضبط الشعار / القائمة / شريط الأخبار</li>
      <li>حفظ</li>
    </ol>
    <img src="${IMG.heroContent}" alt="إعدادات" />
  `,

  pdp: `
    <div class="page-kicker"><div class="crumb">ماكسميز / صفحة المنتج</div><button class="ask-ai" type="button">Ask AI</button></div>
    <h1>صفحة المنتج (PDP)</h1>
    <img class="hero-banner" src="${IMG.hero2}" alt="PDP" />
    <p>الجذر: <code>ProductPage.tsx</code> — القطع في <code>app/components/product/pdp/*</code></p>
    <table>
      <thead><tr><th>القطعة</th><th>الملف</th></tr></thead>
      <tbody>
        <tr><td>المعرض</td><td>ProductGallery.tsx</td></tr>
        <tr><td>الإضافة للسلة</td><td>AddToCartForm.tsx</td></tr>
        <tr><td>التفاصيل الجانبية</td><td>PdpDetailsAside.tsx</td></tr>
        <tr><td>محدد المقاس</td><td>PdpSizeFinder.tsx</td></tr>
        <tr><td>تجربة افتراضية</td><td>PdpTryOn.tsx</td></tr>
        <tr><td>شريط لاصق</td><td>PdpStickyAtc.tsx</td></tr>
      </tbody>
    </table>
  `,
};

for (const s of sections) pages[s.id] = sectionPage(s);

function renderSidebar() {
  const sectionLinks = sections
    .map((s) => `<a class="nav-link" data-page="${s.id}" href="#${s.id}">${s.ar}</a>`)
    .join('');
  return `
    <div class="sidebar-title">دليل ماكسميز</div>
    <a class="nav-link" data-page="home" href="#home">البدء 👋</a>
    <details class="nav-group" open>
      <summary>أقسام الصفحة الرئيسية</summary>
      ${sectionLinks}
    </details>
    <details class="nav-group" open>
      <summary>الهيدر والصفحات</summary>
      <a class="nav-link" data-page="header" href="#header">الهيدر</a>
      <a class="nav-link" data-page="pdp" href="#pdp">صفحة المنتج</a>
    </details>
  `;
}

function setActive(page) {
  document.querySelectorAll('.nav-link').forEach((el) => {
    el.classList.toggle('active', el.dataset.page === page);
  });
}

function navigate(page) {
  const view = document.getElementById('view');
  view.innerHTML = pages[page] || pages.home;
  setActive(pages[page] ? page : 'home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.classList.remove('sidebar-open');
}

function boot() {
  document.getElementById('sidebar').innerHTML = renderSidebar();
  const page = (location.hash || '#home').slice(1) || 'home';
  navigate(page);

  document.getElementById('sidebar').addEventListener('click', (e) => {
    const link = e.target.closest('[data-page]');
    if (!link) return;
    e.preventDefault();
    const id = link.dataset.page;
    history.pushState(null, '', `#${id}`);
    navigate(id);
  });

  window.addEventListener('hashchange', () => {
    navigate((location.hash || '#home').slice(1) || 'home');
  });

  document.getElementById('menuToggle')?.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-open');
  });

  const search = document.getElementById('search');
  search?.addEventListener('input', () => {
    const q = search.value.trim();
    document.querySelectorAll('.nav-link[data-page]').forEach((el) => {
      const show = !q || el.textContent.includes(q) || el.dataset.page.includes(q);
      el.style.display = show ? '' : 'none';
    });
  });
}

boot();
