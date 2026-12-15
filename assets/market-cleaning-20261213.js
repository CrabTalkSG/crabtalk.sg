(function () {
  'use strict';
  var announce = Date.parse('2026-12-13T00:00:00+08:00');
  var start = Date.parse('2026-12-14T00:00:00+08:00');
  var end = Date.parse('2026-12-17T00:00:00+08:00');
  var copy = {
    en: {
      title: 'Market cleaning closure: 14–16 December 2026',
      before: 'Open as usual today, 13 December. Our stall and online ordering will be unavailable from 14–16 December, including advance orders. Reopening Thursday, 17 December.',
      during: 'Our stall and online ordering are unavailable during scheduled market cleaning, including advance orders. Reopening Thursday, 17 December.',
      link: 'View closure notice'
    },
    zh: {
      title: '市场清洗休业通知：2026年12月14日至16日',
      before: '今天（12月13日）照常营业及接受网上订单。12月14日至16日，实体摊位及网上订购暂停，包括预订订单。12月17日（星期四）恢复营业。',
      during: '因市场例行清洗，实体摊位及网上订购于12月14日至16日暂停，包括预订订单。12月17日（星期四）恢复营业。',
      link: '查看休业通知'
    },
    ja: {
      title: '市場清掃に伴う休業：2026年12月14日〜16日',
      before: '本日12月13日は通常営業・オンライン注文受付を行っています。12月14日〜16日は市場の定期清掃のため、店舗営業とオンライン注文受付（先の日付のご予約を含む）を休止します。12月17日（木）に再開します。',
      during: '市場の定期清掃のため、12月14日〜16日は店舗営業とオンライン注文受付（先の日付のご予約を含む）を休止しています。12月17日（木）に再開します。',
      link: '休業のお知らせを見る'
    }
  };
  var language = (document.documentElement.lang || 'en').slice(0, 2);
  var text = copy[language] || copy.en;
  var banner;
  var timer;
  function refresh() {
    window.clearTimeout(timer);
    var now = Date.now();
    if (now < announce || now >= end) {
      if (banner) banner.remove();
      banner = null;
      if (now < announce) timer = window.setTimeout(refresh, Math.min(announce - now, 2147483647));
      return;
    }
    if (!banner) {
      var style = document.createElement('style');
      style.textContent = '#ct-market-cleaning{box-sizing:border-box;width:100%;background:#fff4de;color:#08283b;border-bottom:2px solid #bd2d25;padding:14px 20px;font-family:inherit;font-size:15px;line-height:1.5;text-align:center}#ct-market-cleaning strong{display:block;font-weight:800;font-size:17px;margin-bottom:3px}#ct-market-cleaning p{max-width:1100px;margin:0 auto}#ct-market-cleaning a{display:inline-block;color:#8d211c;font-weight:700;text-decoration:underline;margin-top:5px}#ct-market-cleaning a:focus-visible{outline:3px solid #8d211c;outline-offset:3px}@media(max-width:600px){#ct-market-cleaning{padding:12px 14px;font-size:13px;text-align:left}#ct-market-cleaning strong{font-size:15px}}';
      document.head.appendChild(style);
      banner = document.createElement('aside');
      banner.id = 'ct-market-cleaning';
      banner.setAttribute('aria-label', text.title);
      var title = document.createElement('strong');
      title.textContent = text.title;
      var paragraph = document.createElement('p');
      var link = document.createElement('a');
      link.href = 'https://www.crabtalk.sg/images/closure-14-16-dec-2026.jpg';
      link.textContent = text.link;
      banner.appendChild(title);
      banner.appendChild(paragraph);
      banner.appendChild(link);
      document.body.insertBefore(banner, document.body.firstChild);
    }
    banner.querySelector('p').textContent = now < start ? text.before : text.during;
    timer = window.setTimeout(refresh, Math.min((now < start ? start : end) - now, 2147483647));
  }
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('pageshow', refresh);
  refresh();
}());
