import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import content from '../../../i18n/ms.json'

// English text is the key. Each Malay string may use {name} placeholders.
export const ui = {
  'SenangStart × MYDS home': 'Laman utama SenangStart × MYDS',
  'MYDS source': 'Sumber MYDS',
  'Dark mode': 'Mod gelap',
  'Toggle dark mode': 'Hidupkan atau matikan mod gelap',
  'Browse': 'Layari',
  'Close': 'Tutup',
  'Language': 'Bahasa',
  'Read in English': 'Read in English',
  'Baca dalam Bahasa Melayu': 'Baca dalam Bahasa Melayu',
  'Independent light-theme recreation. Not an official government site or a replacement for MYDS React. Built with VitePress and SenangStart. MIT licence.':
    'Hasil binaan semula oleh komuniti dengan tema cerah. Bukan laman rasmi kerajaan atau pengganti MYDS React. Dibina dengan VitePress dan SenangStart. Lesen MIT.',
  'Independent light-theme recreation. Not an official government site or a replacement for MYDS React. Built with VitePress and SenangStart.':
    'Hasil binaan semula oleh komuniti dengan tema cerah. Bukan laman rasmi kerajaan atau pengganti MYDS React. Dibina dengan VitePress dan SenangStart.',
  'Examples': 'Contoh',
  'Find an example…': 'Cari contoh…',
  'Find an example': 'Cari contoh',
  'No matches. Try “button”.': 'Tiada padanan. Cuba “butang”.',
  'Overview': 'Gambaran keseluruhan',
  'Coverage matrix': 'Jadual liputan',
  'Find variants, states and source aliases': 'Cari variasi, keadaan dan nama lain dalam sumber',
  '39 primary examples from the Develop documentation and nine Design-only illustrations. Open a component to try the replica or compare its linked source.':
    '39 contoh utama daripada dokumentasi Develop dan sembilan ilustrasi yang hanya terdapat dalam dokumentasi Design. Buka komponen untuk mencuba replika atau membandingkannya dengan sumber yang dipautkan.',
  'Featured documentation examples': 'Contoh dokumentasi pilihan',
  'Navigation': 'Navigasi',
  'Forms': 'Borang',
  'Overlays': 'Tindanan',
  'Both': 'Kedua-duanya',
  'Design only': 'Design sahaja',
  'Develop only': 'Develop sahaja',
  'How aliases and states are counted': 'Cara nama lain dan keadaan dikira',
  'Design text-input → input, skip-link → skiplink, summary-list → summarylist. Develop text-area uses our textarea route. Switch and Toggle share one binary control: Design lists both names but has no separate English toggle file. Its toggle link goes to the index.':
    'Design text-input → input, skip-link → skiplink, summary-list → summarylist. Develop text-area menggunakan laluan textarea dalam panduan ini. Switch dan Toggle merujuk kawalan hidup/mati yang sama. Design menyenaraikan kedua-dua nama, tetapi tiada fail toggle berasingan dalam bahasa Inggeris. Pautan toggle menuju ke halaman indeks.',
  'Visual = a presentation example. Native = browser behaviour. Actions = local SenangStart state. Only named variants and states are demonstrated; the notes flag selected differences, not every missing combination. Foundations, validation and the service pattern are not counted.':
    'Visual = contoh paparan. Terbina dalam pelayar = fungsi yang disediakan oleh pelayar. Actions = keadaan yang dikendalikan oleh SenangStart dalam contoh ini. Hanya variasi dan keadaan yang disenaraikan ditunjukkan. Nota menerangkan perbezaan tertentu sahaja, bukan semua gabungan yang tidak disertakan. Asas, pengesahan dan corak perkhidmatan tidak termasuk dalam kiraan.',
  '{side} index ↗': 'Indeks {side} ↗',
  'Search coverage': 'Cari liputan',
  'Component, alias or state…': 'Komponen, nama lain atau keadaan…',
  'Source overlap': 'Pertindihan sumber',
  'All sources': 'Semua sumber',
  'Implementation': 'Pelaksanaan',
  'All types': 'Semua jenis',
  '{n} of {total} components': '{n} daripada {total} komponen',
  'Clear filters': 'Kosongkan penapis',
  'Download CSV ↓': 'Muat turun CSV ↓',
  'Component / source': 'Komponen / sumber',
  'Variants shown': 'Variasi yang ditunjukkan',
  'States shown': 'Keadaan yang ditunjukkan',
  'No matches. Try “disabled” or clear the filters.': 'Tiada padanan. Cuba “dinyahdayakan” atau kosongkan penapis.',
  'Primary preview': 'Pratonton utama',
  'Design illustration': 'Ilustrasi Design',
  'Variants: ': 'Variasi: ',
  'States: ': 'Keadaan: ',
  'Scope and source names': 'Skop dan nama sumber',
  'Independent guide · {n} components': 'Panduan komuniti · {n} komponen',
  'Try the primary examples from MYDS documentation, then copy their SenangStart HTML.':
    'Cuba contoh utama daripada dokumentasi MYDS, kemudian salin kod HTML SenangStart untuk contoh tersebut.',
  'SenangStart Actions': 'SenangStart Actions',
  'Native': 'Terbina dalam pelayar',
  'Presentation': 'Paparan sahaja',
  'Button and tag': 'Butang dan tag',
  'Primary documentation preview': 'Pratonton dokumentasi utama',
  'MYDS source ↗': 'Sumber MYDS ↗',
  'Live preview': 'Pratonton langsung',
  'Reset preview': 'Set semula pratonton',
  'Open preview ↗': 'Buka pratonton ↗',
  'Preview width': 'Lebar pratonton',
  'Desktop': 'Desktop',
  'Mobile': 'Mudah alih',
  '{title} preview': 'Pratonton {title}',
  'Snippet': 'Petikan kod',
  'Full HTML': 'HTML penuh',
  'Copy code': 'Salin kod',
  'Copied!': 'Disalin!',
  'Selected — press Ctrl/Cmd+C': 'Kod dipilih — tekan Ctrl/Cmd+C',
  'Line numbers': 'Nombor baris',
  'Wrap long lines': 'Pecahkan baris panjang',
  'Wrap lines': 'Pecahkan baris',
  'Example HTML source': 'Sumber HTML contoh',
  'Snippet requires the shared theme and libraries. Choose Full HTML for a ready-to-run file.':
    'Petikan kod memerlukan tema dan pustaka bersama. Pilih HTML penuh untuk mendapatkan fail yang boleh terus dibuka dalam pelayar.',
  'Save as index.html and open in a browser. The fonts and libraries load from jsDelivr.':
    'Simpan sebagai index.html dan buka dalam pelayar. Fon dan pustaka dimuatkan daripada jsDelivr.',
  'Example text inside the preview stays in the original language of the MYDS documentation.':
    'Teks contoh dalam pratonton dikekalkan dalam bahasa asal dokumentasi MYDS.',
  'Scope and source': 'Skop dan sumber',
  'Read the official example ↗': 'Baca contoh rasmi ↗',
  'Preview implementation ↗': 'Pelaksanaan pratonton ↗',
  'Notes': 'Nota',
  'How to use the snippets': 'Cara menggunakan petikan kod',
  'Start with Full HTML. Keep its head and body attributes, then paste snippets inside the body. Include the Actions script for ss-data and the Icons script for ss-icon. Copy each library only once. Rename repeated form IDs and their labels.':
    'Mulakan dengan HTML penuh. Kekalkan bahagian head serta atribut pada body, kemudian tampal petikan kod di dalam body. Sertakan skrip Actions untuk ss-data dan skrip Icons untuk ss-icon. Sertakan setiap pustaka sekali sahaja. Jika komponen borang digunakan berulang kali, berikan ID yang berbeza kepada setiap medan dan kemas kini rujukan label yang berkaitan.',
  'The layout attribute controls placement, space sets dimensions and gaps, and visual sets colour, type and borders. Edit the JSON theme before the CSS runtime loads.':
    'Atribut layout mengawal susun atur, space menetapkan saiz dan jarak, manakala visual menetapkan warna, jenis huruf dan sempadan. Sunting tema JSON sebelum skrip CSS dimuatkan.',
  'MYDS reference ↗': 'Rujukan MYDS ↗',
  'Next: {title} →': 'Seterusnya: {title} →',
  // Home
  'MYDS components, as plain HTML.': 'Komponen MYDS dalam HTML biasa.',
  '{n} MYDS components rebuilt with SenangStart. No React, no build step.':
    '{n} komponen MYDS dibina semula dengan SenangStart. Boleh digunakan terus tanpa React atau proses binaan.',
  'Independent community project.': 'Projek komuniti bebas.',
  'Not an official government site.': 'Bukan laman rasmi kerajaan.',
  'Find a component': 'Cari komponen',
  'Date picker, dialog, tabs…': 'Pemilih tarikh, dialog, tab…',
  'Matching components': 'Komponen yang sepadan',
  'No component matches “{q}”. Try “input” or “banner”.': 'Tiada komponen yang sepadan dengan “{q}”. Cuba “medan” atau “sepanduk”.',
  'Browse components': 'Layari komponen',
  'Component to trace': 'Komponen untuk diteliti',
  'Open the {title} page': 'Buka halaman {title}',
  'File': 'Fail',
  'Example': 'Contoh',
  'First English Preview, line {n}': 'Pratonton pertama dalam bahasa Inggeris, baris {n}',
  'Pinned commit': 'Commit rujukan',
  'Read the official example': 'Baca contoh rasmi',
  'SenangStart HTML': 'HTML SenangStart',
  'Copy snippet': 'Salin petikan kod',
  'Copied': 'Disalin',
  'Copy failed. Open the component page to select the code.': 'Gagal menyalin. Buka halaman komponen untuk memilih kod.',
  '{title} HTML': 'HTML {title}',
  'Live replica': 'Replika interaktif',
  'Try it': 'Cubalah',
  '{title} live replica': 'Replika interaktif {title}',
  'All {n} components': 'Kesemua {n} komponen',
  '{develop} follow the first preview on their MYDS Develop page. {designOnly} exist only in MYDS Design and are shown as illustrations.':
    '{develop} komponen merujuk pratonton pertama pada halaman MYDS Develop masing-masing. {designOnly} komponen lagi hanya terdapat dalam MYDS Design dan dipaparkan sebagai ilustrasi.',
  'Design': 'Design',
  'Copy it as a snippet or as a whole page.': 'Salin petikan kod atau keseluruhan halaman.',
  'Paste the component into a page that already loads the shared theme and the SenangStart libraries. Rename repeated form IDs and their labels.':
    'Tampal komponen ke dalam halaman yang sudah memuatkan tema bersama dan pustaka SenangStart. Jika komponen borang digunakan berulang kali, berikan ID yang berbeza kepada setiap medan dan kemas kini rujukan label yang berkaitan.',
  'Save it as': 'Simpan sebagai',
  'and open it in a browser. Fonts and libraries load from jsDelivr at pinned versions.':
    'dan buka fail itu dalam pelayar. Fon dan pustaka dimuatkan daripada jsDelivr menggunakan versi yang ditetapkan.',
  'Built on': 'Dibina menggunakan',
  'and': 'dan',
  'A community project, not a government site.': 'Projek komuniti, bukan laman kerajaan.',
  'SenangStart MYDS is not an official Malaysian government product, a React port or a complete MYDS implementation. Example data and fees are fictional, and nothing is submitted anywhere. Every replica links to the MYDS source it follows, so you can check it yourself.':
    'SenangStart MYDS bukan produk rasmi Kerajaan Malaysia, hasil pemindahan kod React atau pelaksanaan MYDS yang lengkap. Data dan yuran dalam contoh adalah rekaan. Tiada data dihantar ke mana-mana. Setiap replika disertakan pautan ke sumber MYDS yang dirujuk supaya anda boleh menyemaknya sendiri.',
  'Source on GitHub': 'Sumber di GitHub',
  'Activate a button to try local feedback.': 'Tekan butang untuk melihat maklum balas dalam contoh ini.',
  'Templates': 'Templat',
  'Homepage templates': 'Templat laman utama',
  '{n} single-file pages': '{n} halaman fail tunggal',
  'Complete homepages assembled from the components in this guide. Each one is a single HTML file with no build step. Open a template to edit its code and watch the preview update.': 'Laman utama lengkap yang dibina daripada komponen dalam panduan ini. Setiap satu ialah fail HTML tunggal tanpa langkah binaan. Buka templat untuk menyunting kodnya dan melihat pratonton dikemas kini.',
  '{title} thumbnail': 'Gambar kecil {title}',
  '{n} components': '{n} komponen',
  'Rebuild of a public site': 'Binaan semula laman awam',
  'Open in the editor →': 'Buka dalam penyunting →',
  'The Department of Open Source template is written in English; the ministry templates are in Bahasa Melayu.': 'Templat Department of Open Source ditulis dalam bahasa Inggeris, manakala templat kementerian ditulis dalam Bahasa Melayu.',
  'This template rebuilds the layout of a public government site for study. It is not an official page: its news, dates and figures are placeholders, and every page shows a Template banner. Review the licence before you deploy it.': 'Templat ini membina semula susun atur laman kerajaan awam untuk tujuan pembelajaran. Ia bukan halaman rasmi. Berita, tarikh dan angkanya hanyalah contoh, dan setiap halaman memaparkan sepanduk Templat. Semak lesen sebelum anda menerbitkannya.',
  'Code and live preview': 'Kod dan pratonton langsung',
  'Single HTML file · {kb} KB': 'Fail HTML tunggal · {kb} KB',
  'Single HTML file': 'Fail HTML tunggal',
  'Download HTML ↓': 'Muat turun HTML ↓',
  'Reset code': 'Set semula kod',
  'Code reset': 'Kod telah diset semula',
  'Copy failed. Download the file instead.': 'Gagal menyalin. Muat turun fail ini sebagai ganti.',
  '{title} editor': 'Penyunting {title}',
  'Loading the editor…': 'Memuatkan penyunting…',
  'The editor could not load.': 'Penyunting tidak dapat dimuatkan.',
  'Open the template on its own ↗': 'Buka templat secara berasingan ↗',
  'Edit the code and the preview updates. Edits stay in this tab: copy the code to keep them. Download HTML saves the original file.': 'Sunting kod dan pratonton akan dikemas kini. Suntingan hanya kekal dalam tab ini, jadi salin kod untuk menyimpannya. Muat turun HTML menyimpan fail asal.',
  'Components used': 'Komponen yang digunakan',
  'How to use a template': 'Cara menggunakan templat',
  'See them together in a whole homepage.': 'Lihat semuanya digabungkan dalam laman utama lengkap.',
  'Three single-file templates combine the components into complete homepages. Edit the code and watch a live preview, then copy or download the page.': 'Tiga templat fail tunggal menggabungkan komponen menjadi laman utama lengkap. Sunting kod bersama pratonton langsung, kemudian salin atau muat turun halaman tersebut.',
  'Open the template gallery →': 'Buka galeri templat →',
  'Save the file as index.html and open it in a browser, or upload it to any static host. SenangStart CSS, Actions and Icons and the fonts load from jsDelivr at pinned versions.': 'Simpan fail sebagai index.html dan buka dalam pelayar, atau muat naik ke mana-mana hos statik. SenangStart CSS, Actions, Icons dan fon dimuatkan daripada jsDelivr menggunakan versi yang ditetapkan.',
  'Replace the placeholder text, then point the links that use # at real pages. Until you do, those links show a toast instead of navigating. All page state lives in one ss-data attribute on the outer wrapper.': 'Gantikan teks contoh, kemudian halakan pautan yang menggunakan # ke halaman sebenar. Sebelum itu, pautan tersebut memaparkan toast dan tidak membuka halaman lain. Semua keadaan halaman disimpan dalam satu atribut ss-data pada pembalut luar.',
}

const fill = (s, vars) => vars ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') : s

export function useI18n() {
  const { lang, page } = useData()
  const ms = computed(() => lang.value.startsWith('ms'))
  const t = (s, vars) => fill(ms.value ? (ui[s] ?? s) : s, vars)
  // Translated catalog field, falling back to the English source.
  const tr = (x, field) => {
    if (!ms.value || !x) return x?.[field]
    if (field === 'group') return content.groups[x.group] ?? x.group
    if (field === 'kind') return content.kinds[x.kind] ?? x.kind
    if (field === 'revisionAction') return content.revisionActions[x.revisionAction] ?? x.revisionAction
    // Templates carry their own Malay title and description.
    if (x.ms?.[field]) return x.ms[field]
    return content.entries[x.id]?.[field] ?? x[field]
  }
  const prefix = computed(() => ms.value ? '/ms' : '')
  const href = path => withBase(prefix.value + path)
  // The same page in the other language.
  const altHref = computed(() => {
    const rel = page.value.relativePath.replace(/^ms\//, '').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
    return withBase((ms.value ? '/' : '/ms/') + rel)
  })
  return { ms, t, tr, href, altHref }
}
