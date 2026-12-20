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
