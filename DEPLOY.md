# IBO IPTV4K — ڕێنوێنی بڵاوکردنەوە لەسەر دۆمەینی خۆت (بێ `ai.studio`)

ئەم پرۆژەیە ئامادە کراوە بۆ بڵاوکردنەوە لەسەر **Railway** یان **Render** بە داتابەیسی PostgreSQL.

## هەنگاوی ١: ناردنی پرۆژەکە بۆ GitHub
1. لە AI Studio دوگمەی **GitHub** دابگرە و هەموو فایلەکان بنێرە ناو ڕیپۆی خۆت (لەوانە `railway.json` و `render.yaml`).

## هەنگاوی ٢: دانانی پرۆژەکە لەسەر یەکێک لەم دووانە

### بژاردەی A — **Railway** (زۆر خێرا و ئاسان)
1. بچۆ بۆ [railway.app](https://railway.app) و بە **GitHub** بچۆ ژوورەوە.
2. **New Project → Deploy from GitHub Repo** و ڕیپۆی **IBO IPTV4K** هەڵبژێرە.
3. لە ناو هەمان پرۆژە: **+ New → Database → Add PostgreSQL**.
4. لە بەشی **Variables**ی سایتەکەت ئەم متغیرانە زیاد بکە:
   - `NODE_ENV` = `production`
   - `DATABASE_URL` = `${{Postgres.DATABASE_URL}}`
   - (ئارەزوومەندانە) `ADMIN_USERNAME` و `ADMIN_PASSWORD` بۆ قفڵکردنی پانێڵی ئەدمین.
5. Railway بە خۆکار فایلەکان دروست دەکات، خشتەکانی داتابەیس دروست دەکات و سایتەکە دەکاتەوە.

### بژاردەی B — **Render** (بە Blueprint)
1. بچۆ بۆ [render.com](https://render.com) و بە **GitHub** بچۆ ژوورەوە.
2. **New → Blueprint** و ڕیپۆی **IBO IPTV4K** هەڵبژێرە (خۆکار `render.yaml` دەخوێنێتەوە و داتابەیس و سایت پێکەوە دروست دەکات).
3. کاتێک پرسیاری `ADMIN_USERNAME` و `ADMIN_PASSWORD` دەکات دەتوانیت دایانبنێیت یان بەتاڵیان جێبهێڵیت و لەناو سایتەکەدا دایانبنێیت.

## هەنگاوی ٣: بەستنەوەی دۆمەینی خۆت (وەک `ibotv4k.com`)
1. دۆمەینێک لە **Namecheap** یان **Cloudflare** بکڕە.
2. لە **Railway** (`Settings → Networking → Custom Domain`) یان **Render** (`Settings → Custom Domains`) ناوی دۆمەینەکەت بنووسە.
3. ئەو ڕیکۆردی **CNAME** یان **A Record** کە نیشانت دەدات بیخە ناو بەشی **DNS**ی دۆمەینەکەت.
4. دوای چەند خولەکێک **HTTPS (SSL)** بە خۆکار چالاک دەبێت و سایتەکەت ڕاستەوخۆ بە ناوی خۆت دەکرێتەوە بێ `ai.studio`.
