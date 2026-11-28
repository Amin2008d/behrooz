/* هدر/فوتر مشترک وایرفریم — بدون نیاز به سرور (روی file:// هم کار می‌کند) */
(function () {
  var NAV = [
    { href: 'index.html', label: 'خانه' },
    { href: 'about.html', label: 'خانه بهروز' },
    { href: 'bespoke.html', label: 'فرآیند سفارش' },
    { href: 'services.html', label: 'خدمات' },
    { href: 'fabrics.html', label: 'پارچه‌ها' },
    { href: 'lookbook.html', label: 'گالری' },
    { href: 'private-client.html', label: 'سرویس اختصاصی' },
    { href: 'branches.html', label: 'شعب' },
    { href: 'journal.html', label: 'ژورنال' },
    { href: 'contact.html', label: 'تماس' }
  ];

  var FOOTER_COLS = [
    {
      title: 'خدمات',
      items: ['کت و شلوار سفارشی (Bespoke)', 'نیمه‌سفارشی (Made to Measure)',
              'تاکسیدو و لباس مجلسی', 'پالتو و اورکت', 'پیراهن دوخت دست',
              'لباس داماد', 'یونیفرم مدیران سازمانی', 'تعمیر و بازسازی']
    },
    {
      title: 'خانه بهروز',
      items: ['داستان برند از ۱۳۴۲', 'استادکاران و کارگاه', 'فلسفه دوخت',
              'پارچه و تأمین‌کنندگان', 'مشتریان و رسانه', 'فرصت‌های شغلی']
    },
    {
      title: 'راهنما',
      items: ['فرآیند سفارش گام‌به‌گام', 'راهنمای اندازه‌گیری', 'نگهداری از کت و شلوار',
              'پرسش‌های متداول', 'قوانین و شرایط سفارش', 'حریم خصوصی']
    },
    {
      title: 'ارتباط',
      items: ['رزرو وقت حضوری', 'مشاوره تلفنی', 'سفرهای دوره‌ای (Trunk Show)',
              'اینستاگرام', 'واتس‌اپ', 'تلگرام']
    }
  ];

  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function currentFile() {
    var p = location.pathname.split('/').pop();
    return p || 'index.html';
  }

  function buildHeader() {
    var here = currentFile();
    var links = NAV.map(function (n) {
      var on = (n.href === here) ? ' class="on"' : '';
      return '<a href="' + n.href + '"' + on + '>' + n.label + '</a>';
    }).join('');

    return el(
      '<div>' +
      '  <div class="topbar"><div class="wrap">' +
      '    <span>شعبه یزد: ۰۳۵-۳۶۲۴۰۰۰۰ &nbsp;|&nbsp; شعبه تهران: ۰۲۱-۲۲۶۵۰۰۰۰</span>' +
      '    <span>پذیرش فقط با تعیین وقت قبلی &nbsp;|&nbsp; شنبه تا چهارشنبه ۱۰ تا ۲۰ &nbsp;|&nbsp; <a href="#">EN</a> / <a href="#">FA</a></span>' +
      '  </div></div>' +
      '  <header class="header"><div class="wrap">' +
      '    <a class="brand" href="index.html">شخصی‌دوزی بهروز<small>BEHROOZ BESPOKE · SINCE 1342</small></a>' +
      '    <nav class="mainnav">' + links + '</nav>' +
      '    <div class="header-actions">' +
      '      <a class="btn btn-sm" href="#">جستجو</a>' +
      '      <a class="btn btn-sm btn-primary" href="appointment.html">رزرو وقت</a>' +
      '    </div>' +
      '  </div></header>' +
      '</div>'
    );
  }

  function buildFooter() {
    var cols = FOOTER_COLS.map(function (c) {
      return '<div><h4>' + c.title + '</h4><ul><li>' +
        c.items.join('</li><li>') + '</li></ul></div>';
    }).join('');

    return el(
      '<footer class="footer">' +
      '  <div class="wrap">' +
      '    <div class="grid g5 gap-lg">' +
      '      <div>' +
      '        <div class="brand" style="display:inline-block">شخصی‌دوزی بهروز<small>BEHROOZ BESPOKE</small></div>' +
      '        <p class="small muted mt-16">اندازه‌گیری، طراحی و دوخت دستی کت و شلوار در یزد و تهران. هر لباس، الگوی اختصاصی خودش را دارد.</p>' +
      '        <div class="ph ph-xs">نماد اعتماد الکترونیکی + ساماندهی</div>' +
      '      </div>' +
             cols +
      '    </div>' +
      '    <div class="grid g2 gap-lg mt-24">' +
      '      <div class="box">' +
      '        <h4>شعبه یزد (کارگاه اصلی)</h4>' +
      '        <p class="small muted mb-0">یزد، خیابان کاشانی، نبش کوچه ...، پلاک ۰۰ — ۰۳۵-۳۶۲۴۰۰۰۰</p>' +
      '      </div>' +
      '      <div class="box">' +
      '        <h4>شعبه تهران (اتاق پرو)</h4>' +
      '        <p class="small muted mb-0">تهران، خیابان ...، برج ...، طبقه ۰ — ۰۲۱-۲۲۶۵۰۰۰۰</p>' +
      '      </div>' +
      '    </div>' +
      '    <div class="footer-bottom">' +
      '      <span>© ۱۴۰۵ شخصی‌دوزی بهروز — تمامی حقوق محفوظ است.</span>' +
      '      <span><a href="sitemap.html">نقشه سایت (فهرست وایرفریم‌ها)</a> · <a href="#">قوانین</a> · <a href="#">حریم خصوصی</a></span>' +
      '    </div>' +
      '  </div>' +
      '</footer>'
    );
  }

  function buildToggle() {
    var b = el('<button class="btn btn-sm notes-toggle">پنهان‌کردن یادداشت‌ها</button>');
    b.addEventListener('click', function () {
      document.body.classList.toggle('notes-off');
      b.textContent = document.body.classList.contains('notes-off')
        ? 'نمایش یادداشت‌ها' : 'پنهان‌کردن یادداشت‌ها';
    });
    return b;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var h = document.querySelector('[data-header]');
    if (h) h.replaceWith(buildHeader());

    var f = document.querySelector('[data-footer]');
    if (f) f.replaceWith(buildFooter());

    document.body.appendChild(buildToggle());
  });
})();
