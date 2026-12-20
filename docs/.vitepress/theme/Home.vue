<script setup>
import {ref,computed,nextTick,onBeforeUnmount} from 'vue'
import {withBase} from 'vitepress'
import entries from './data.json'
import upstream from '../../../upstream.json'
import {libs} from '../../../theme.mjs'
import {highlightSource,sourceLines} from '../../../code-view.mjs'
import {useI18n} from './i18n.js'
import templates from '../../../templates.json'
const {ms,t,tr,href}=useI18n()

const rows=entries.filter(x=>x.kind)
const link=id=>href('/'+id+'.html')
const overview=computed(()=>href('/overview.html'))
const develop=rows.filter(x=>x.develop.length).length
const designOnly=rows.length-develop
const groupOrder=['Actions','Forms','Feedback','Overlays','Content & navigation','Service navigation']
const groups=computed(()=>groupOrder.map(name=>({name,items:rows.filter(x=>x.group===name).sort((a,b)=>tr(a,'title').localeCompare(tr(b,'title'),ms.value?'ms':'en'))})).filter(g=>g.items.length))

// Trace: one real component through source, HTML and live replica.
const traceIds=['button','toggle','pill','callout','input']
const traced=traceIds.map(id=>rows.find(x=>x.id===id)).filter(Boolean)
const current=ref(traced[0])
const source=computed(()=>{
  const url=current.value.exampleURL
  const [, file, line]=url.match(/content\/docs\/(.+?)#L(\d+)$/)||[]
  return {url,file:decodeURIComponent(file||''),line}
})
const lines=computed(()=>sourceLines(highlightSource(current.value.formattedMatch)))
const colors={tag:'#93c5fd',attr:'#fcd68b',utility:'#7ee5dc',action:'#e0b5fc',string:'#b7e5a1',punct:'#aab7cb',comment:'#a8b6cc'}
const notice=ref(''),frame=ref(),frameHeight=ref(220)
let timer,observer
function choose(x){if(x===current.value)return;current.value=x;notice.value='';frameHeight.value=220}
function onTabKey(e,i){
  const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return
  e.preventDefault();const n=traced[(i+d+traced.length)%traced.length];choose(n)
  nextTick(()=>document.getElementById('trace-tab-'+n.id)?.focus())
}
async function copy(){
  try{await navigator.clipboard.writeText(current.value.formattedMatch);notice.value=t('Copied')}catch{notice.value=t('Copy failed. Open the component page to select the code.')}
  clearTimeout(timer);timer=setTimeout(()=>notice.value='',2400)
}
const wide=()=>window.matchMedia('(min-width:1024px)').matches
function fit(){
  observer?.disconnect();const doc=frame.value?.contentDocument,body=doc?.body;if(!body)return
  // On wide screens the stage has a fixed height, so switching never moves the page.
  if(wide()){const st=doc.createElement('style');st.textContent='html,body{height:100%}body{box-sizing:border-box;display:flex;flex-direction:column;justify-content:center}';doc.head.append(st);return}
  observer=new ResizeObserver(()=>{frameHeight.value=Math.min(420,Math.max(160,Math.ceil(body.getBoundingClientRect().height)+2))})
  observer.observe(body)
}
onBeforeUnmount(()=>{observer?.disconnect();clearTimeout(timer)})

// Finder: a working combobox over all 48 components.
const query=ref(''),open=ref(false),active=ref(0)
const norm=s=>s.toLowerCase().replaceAll('-',' ').trim()
const found=computed(()=>{
  const q=norm(query.value);if(!q)return []
  return rows.filter(x=>norm([x.title,x.id,x.group,x.desc,tr(x,'title'),tr(x,'group'),tr(x,'desc'),...x.design,...x.develop].join(' ')).includes(q))
    .sort((a,b)=>(norm(tr(b,'title')).startsWith(q)-norm(tr(a,'title')).startsWith(q))||tr(a,'title').localeCompare(tr(b,'title'),ms.value?'ms':'en')).slice(0,7)
})
function onFind(e){
  if(e.key==='ArrowDown'){e.preventDefault();open.value=true;active.value=Math.min(active.value+1,found.value.length-1)}
  else if(e.key==='ArrowUp'){e.preventDefault();active.value=Math.max(active.value-1,0)}
  else if(e.key==='Enter'){e.preventDefault();const x=found.value[active.value];go(x?link(x.id):overview.value)}
  else if(e.key==='Escape'){open.value=false}
}
function go(url){window.location.href=url}
function onInput(){open.value=true;active.value=0}
</script>

<template>
<div class="home" visual="bg:white">
<section space="max-w:[1200px] m-x:auto p-x:medium tab:p-x:large p-t:medium-3x tab:p-t:big-2x" aria-labelledby="home-title">
<div layout="grid lap:grid-cols:[minmax(0,1.25fr)_minmax(0,1fr)] lap:items:end" space="g:large lap:g:big">
<div>
<h1 id="home-title" visual="font:[Poppins,sans-serif] font:strong text:ink tracking:tight [text-wrap:balance]" :style="{fontSize:'clamp(2.25rem,4.6vw,3.75rem)',lineHeight:1.06}">{{ms?'Komponen MYDS dalam HTML\u00a0biasa.':'MYDS components, as\u00a0plain\u00a0HTML.'}}</h1>
<p space="m-t:medium-2x max-w:[58ch]" visual="text:body [font-size:1.0625rem] [line-height:1.6]">{{t('{n} MYDS components rebuilt with SenangStart. No React, no build step.',{n:rows.length})}}</p>
<p space="m-t:medium" layout="flex items:center" visual="text:muted text-size:small"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" space="m-r:small" visual="[flex-shrink:0]"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg><span>{{t('Independent community project.')}} <a href="#independent" visual="text:body underline [text-underline-offset:3px] hover:text:brand">{{t('Not an official government site.')}}</a></span></p>
</div>
<div>
<div layout="relative">
<label for="home-find" class="find-label" layout="block" space="m-b:small" visual="font:medium text:ink">{{t('Find a component')}}</label>
<div layout="relative">
<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" layout="absolute" visual="text:muted [left:14px] [top:50%] [transform:translateY(-50%)] [pointer-events:none]"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
<input id="home-find" v-model="query" type="search" role="combobox" autocomplete="off" :placeholder="t('Date picker, dialog, tabs…')" aria-autocomplete="list" aria-controls="home-find-list" :aria-expanded="open && !!query ? 'true' : 'false'" :aria-activedescendant="open && found.length ? 'home-find-'+found[active]?.id : undefined" @input="onInput" @keydown="onFind" @focus="open=true" @blur="open=false" space="w:full p-y:[13px] p-l:[42px] p-r:medium" visual="bg:white text:ink [font-size:1rem] rounded:medium border-w:thin border:edge shadow:small focus:border:brand focus:[outline:3px_solid_color-mix(in_srgb,var(--c-brand)_22%,transparent)]">
</div>
<ul v-show="open && query" id="home-find-list" role="listbox" :aria-label="t('Matching components')" layout="absolute" space="w:full m-t:tiny p:tiny" visual="[z-index:20] bg:white rounded:medium border-w:thin border:edge [box-shadow:0_12px_32px_-8px_rgba(15,23,42,0.18)]">
<li v-for="(x,i) in found" :id="'home-find-'+x.id" :key="x.id" role="option" :aria-selected="i===active" @mousedown.prevent="go(link(x.id))" @mouseenter="active=i" layout="flex items:center justify:between" space="p-x:[12px] p-y:[9px] g:medium" :visual="i===active?'bg:sky text:deep rounded:control cursor:pointer':'text:ink rounded:control cursor:pointer'"><span visual="font:medium">{{tr(x,'title')}}</span><span visual="text-size:mini text:muted">{{tr(x,'group')}}</span></li>
<li v-if="!found.length" role="option" aria-disabled="true" space="p-x:[12px] p-y:[9px]" visual="text:muted">{{t('No component matches “{q}”. Try “input” or “banner”.',{q:query})}}</li>
</ul>
</div>
<div layout="flex wrap items:center" space="m-t:medium g:medium">
<a id="home-browse" :href="overview" layout="inline-flex items:center" space="p-x:medium-2x p-y:[11px] g:small" visual="bg:brand hover:bg:deep text:white font:medium rounded:control shadow:button focus-visible:[outline:2px_solid_var(--c-brand)] [outline-offset:2px]">{{t('Browse components')}}<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
<a :href="href('/coverage.html')" visual="text:brand font:medium hover:underline [text-underline-offset:3px]">{{t('Coverage matrix')}}</a>
</div>
</div>
</div>

<div space="m-t:medium-3x tab:m-t:big" layout="overflow:hidden" visual="border-w:thin border:edge rounded:[14px] bg:white [box-shadow:0_1px_2px_rgba(15,23,42,0.04),0_18px_40px_-24px_rgba(15,23,42,0.22)]">
<div layout="flex wrap items:center justify:between" space="p-x:medium p-y:[10px] g:small" visual="bg:paper border-b-w:thin border:edge">
<div role="tablist" :aria-label="t('Component to trace')" layout="flex wrap" space="g:tiny">
<button v-for="(x,i) in traced" :id="'trace-tab-'+x.id" :key="x.id" type="button" role="tab" :aria-selected="x===current" aria-controls="trace-panel" :tabindex="x===current?0:-1" @click="choose(x)" @keydown="onTabKey($event,i)" space="p-x:[12px] p-y:[6px]" :visual="x===current?'bg:sky text:deep font:strong rounded:control cursor:pointer focus-visible:[outline:2px_solid_var(--c-brand)]':'text:body font:medium rounded:control hover:bg:wash hover:text:ink cursor:pointer focus-visible:[outline:2px_solid_var(--c-brand)]'">{{tr(x,'title')}}</button>
</div>
<a :href="link(current.id)" layout="inline-flex items:center" space="g:tiny" visual="text:brand font:medium text-size:small hover:underline [text-underline-offset:3px]">{{t('Open the {title} page',{title:tr(current,'title')})}}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
</div>
<div id="trace-panel" role="tabpanel" :aria-labelledby="'trace-tab-'+current.id" layout="grid lap:grid-cols:[minmax(0,0.85fr)_minmax(0,1.5fr)_minmax(0,1.1fr)]">

<div class="pane-source" layout="flex col" space="p:medium-2x g:medium" visual="lap:border-r-w:thin border:edge">
<p layout="flex items:center" space="g:small" visual="font:strong text:ink"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" visual="text:brand"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></svg>{{t('MYDS source')}}</p>
<dl layout="grid" space="g:small-3x" visual="text-size:small">
<div><dt visual="text:muted">{{t('File')}}</dt><dd visual="text:ink font:medium [overflow-wrap:anywhere]">{{source.file}}</dd></div>
<div><dt visual="text:muted">{{t('Example')}}</dt><dd visual="text:ink">{{t('First English Preview, line {n}',{n:source.line})}}</dd></div>
<div><dt visual="text:muted">{{t('Pinned commit')}}</dt><dd visual="text:ink [font-variant-numeric:tabular-nums]"><code>{{upstream.commit.slice(0,7)}}</code></dd></div>
</dl>
<a :href="source.url" target="_blank" rel="noopener noreferrer" visual="text:brand font:medium text-size:small hover:underline [text-underline-offset:3px] [margin-top:auto]" layout="inline-flex items:center" space="g:tiny">{{t('Read the official example')}}<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
</div>

<div class="pane-code" layout="flex col" space="min-w:none" visual="bg:[#111a2b] border-b-w:thin lap:border-b-w:none lap:border-r-w:thin border:[#22304a]">
<div layout="flex items:center justify:between" space="p-x:medium p-y:[9px] g:small" visual="border-b-w:thin border:[#22304a] text:[#c3cee0] text-size:mini">
<span layout="flex items:center" space="g:small" visual="font:strong tracking:wide text:[#e4ebf7]"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>{{t('SenangStart HTML')}}</span>
<button type="button" @click="copy" aria-live="polite" space="p-x:small-3x p-y:[5px]" visual="rounded:control cursor:pointer bg:[#24344f] hover:bg:[#30446a] text:[#e4ebf7] font:medium focus-visible:[outline:2px_solid_#93c5fd]">{{notice||t('Copy snippet')}}</button>
</div>
<div layout="relative flex:1" space="min-h:none"><pre :key="'code-'+current.id" class="settle code-pane" tabindex="0" :aria-label="t('{title} HTML',{title:tr(current,'title')})" layout="overflow:auto" space="p:medium p-b:large m:none max-h:[340px] lap:h:[340px]" visual="text:[#e4ebf7] [font-size:12.5px] [line-height:1.65] focus-visible:[outline:2px_solid_#93c5fd] [outline-offset:-2px]"><code :style="{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}"><template v-for="(line,n) in lines" :key="n"><span v-for="(t,i) in line" :key="i" :style="{color:colors[t.type]}">{{t.text}}</span>{{n+1<lines.length?'\n':''}}</template></code></pre><div aria-hidden="true" class="code-fade"></div></div>
</div>

<div class="pane-live" layout="flex col" space="min-w:none" visual="border-b-w:thin lap:border-b-w:none border:edge">
<div layout="flex items:center justify:between" space="p-x:medium p-y:[9px] g:small" visual="border-b-w:thin border:edge text-size:mini">
<span layout="flex items:center" space="g:small" visual="font:strong text:ink tracking:wide"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" visual="text:success"><circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/></svg>{{t('Live replica')}}</span>
<span visual="text:muted">{{t('Try it')}}</span>
</div>
<div class="stage" layout="flex:1 flex items:center" space="p:small" visual="bg:paper">
<iframe ref="frame" :key="'frame-'+current.id" class="settle" :src="withBase('/visual-'+current.id+'.html')" :title="t('{title} live replica',{title:tr(current,'title')})" @load="fit" :height="frameHeight" width="100%" layout="block" visual="[border:0] [color-scheme:light] bg:[#ffffff] rounded:control [box-shadow:0_0_0_1px_var(--c-edge)]"></iframe>
</div>
</div>

</div>
</div>
</section>

<section space="max-w:[1200px] m-x:auto p-x:medium tab:p-x:large p-t:big-2x tab:p-t:giant" aria-labelledby="all-title">
<div layout="flex wrap items:end justify:between" space="g:medium">
<h2 id="all-title" visual="font:[Poppins,sans-serif] font:strong text:ink tracking:tight [font-size:clamp(1.6rem,2.6vw,2.125rem)] [line-height:1.15]">{{t('All {n} components',{n:rows.length})}}</h2>
<p visual="text:body" space="max-w:[52ch]">{{t('{develop} follow the first preview on their MYDS Develop page. {designOnly} exist only in MYDS Design and are shown as illustrations.',{develop,designOnly})}}</p>
</div>
<div class="index-cols" space="m-t:large">
<div v-for="g in groups" :key="g.name" space="m-b:large-3x" visual="[break-inside:avoid]">
<h3 layout="flex items:baseline justify:between" space="p-b:small m-b:small" visual="font:strong text:ink border-b-w:thin border:edge">{{tr({group:g.name},'group')}}<span visual="text:muted font:medium text-size:mini [font-variant-numeric:tabular-nums]">{{g.items.length}}</span></h3>
<ul>
<li v-for="x in g.items" :key="x.id"><a :href="link(x.id)" layout="flex items:center justify:between" space="p-y:[5px] g:small" visual="text:body hover:text:brand [transition:color_.15s]"><span>{{tr(x,'title')}}</span><span v-if="!x.develop.length" visual="text-size:mini text:muted">{{t('Design')}}</span></a></li>
</ul>
</div>
</div>
</section>

<section space="max-w:[1200px] m-x:auto p-x:medium tab:p-x:large p-t:big-2x tab:p-t:giant" aria-labelledby="templates-title">
<div layout="flex wrap items:end justify:between" space="g:medium">
<div><h2 id="templates-title" visual="font:[Poppins,sans-serif] font:strong text:ink tracking:tight [font-size:clamp(1.6rem,2.6vw,2.125rem)] [line-height:1.15]">{{t('See them together in a whole homepage.')}}</h2>
<p space="m-t:small max-w:[60ch]" visual="text:body">{{t('Three single-file templates combine the components into complete homepages. Edit the code and watch a live preview, then copy or download the page.')}}</p></div>
<a :href="href('/templates.html')" visual="text:brand font:medium hover:underline">{{t('Open the template gallery →')}}</a>
</div>
<ul layout="grid tab:grid-cols:3" space="g:medium m-t:large">
<li v-for="x in templates" :key="x.id" layout="relative flex col" space="p:medium g:tiny" visual="bg:white border-w:thin border:edge rounded:[12px] hover:border:brand focus-within:border:brand [transition:border-color_.15s]">
<span visual="text:muted text-size:mini">{{x.lang==='ms'?'Bahasa Melayu':'English'}} · {{t('{n} components',{n:x.components.length})}}</span>
<a :href="href('/template-'+x.id+'.html')" visual="font:strong text:ink hover:text:brand after:[content:''] after:[position:absolute] after:[inset:0]">{{tr(x,'title')}}</a>
<span visual="text:body text-size:small">{{tr(x,'desc')}}</span>
</li>
</ul>
</section>

<section space="max-w:[1200px] m-x:auto p-x:medium tab:p-x:large p-t:big-2x tab:p-t:giant" aria-labelledby="copy-title">
<div layout="grid lap:grid-cols:[minmax(0,1fr)_minmax(0,1.4fr)]" space="g:large lap:g:big">
<h2 id="copy-title" visual="font:[Poppins,sans-serif] font:strong text:ink tracking:tight [font-size:clamp(1.6rem,2.6vw,2.125rem)] [line-height:1.15] [text-wrap:balance]">{{t('Copy it as a snippet or as a whole page.')}}</h2>
<div layout="grid tab:grid-cols:2" space="g:large" visual="text:body [line-height:1.65]">
<div><h3 visual="font:strong text:ink" space="m-b:small">{{t('Snippet')}}</h3><p>{{t('Paste the component into a page that already loads the shared theme and the SenangStart libraries. Rename repeated form IDs and their labels.')}}</p></div>
<div><h3 visual="font:strong text:ink" space="m-b:small">{{t('Full HTML')}}</h3><p>{{t('Save it as')}} <code visual="text:ink">index.html</code> {{t('and open it in a browser. Fonts and libraries load from jsDelivr at pinned versions.')}}</p></div>
<p layout="tab:col-span:2" space="p-t:medium" visual="border-t-w:thin border:edge text-size:small text:muted">{{t('Built on')}} <a href="https://bookklik-technologies.github.io/senangstart-css/" target="_blank" rel="noopener noreferrer" visual="text:body underline [text-underline-offset:3px] hover:text:brand">SenangStart CSS {{libs.css}}</a>, <a href="https://bookklik-technologies.github.io/senangstart-actions/" target="_blank" rel="noopener noreferrer" visual="text:body underline [text-underline-offset:3px] hover:text:brand">Actions {{libs.actions}}</a> {{t('and')}} <a href="https://bookklik-technologies.github.io/senangstart-icons/" target="_blank" rel="noopener noreferrer" visual="text:body underline [text-underline-offset:3px] hover:text:brand">Icons {{libs.icons}}</a>.</p>
</div>
</div>
</section>

<section id="independent" space="max-w:[1200px] m-x:auto p-x:medium tab:p-x:large p-y:big-2x tab:p-y:giant" aria-labelledby="independent-title">
<div layout="grid lap:grid-cols:[minmax(0,1.4fr)_auto] lap:items:center" space="p:large tab:p:big g:large" visual="bg:sky rounded:[18px] border-w:thin border:line">
<div>
<h2 id="independent-title" visual="font:[Poppins,sans-serif] font:strong text:ink tracking:tight [font-size:clamp(1.4rem,2.2vw,1.75rem)] [line-height:1.2]">{{t('A community project, not a government site.')}}</h2>
<p space="m-t:small-3x max-w:[62ch]" visual="text:body [line-height:1.65]">{{t('SenangStart MYDS is not an official Malaysian government product, a React port or a complete MYDS implementation. Example data and fees are fictional, and nothing is submitted anywhere. Every replica links to the MYDS source it follows, so you can check it yourself.')}}</p>
</div>
<div layout="flex wrap items:center" space="g:medium">
<a :href="overview" layout="inline-flex items:center" space="p-x:medium-2x p-y:[11px] g:small" visual="bg:brand hover:bg:deep text:white font:medium rounded:control shadow:button focus-visible:[outline:2px_solid_var(--c-brand)] [outline-offset:2px]">{{t('Browse components')}}</a>
<a href="https://github.com/bookklik-technologies/senangstart-myds" target="_blank" rel="noopener noreferrer" visual="text:deep font:medium hover:underline [text-underline-offset:3px]" layout="inline-flex items:center" space="g:tiny">{{t('Source on GitHub')}}<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></a>
</div>
</div>
</section>
</div>
</template>

<style scoped>
.home ::selection{background:color-mix(in srgb,var(--c-brand) 24%,transparent)}
.settle{animation:settle .42s cubic-bezier(.16,1,.3,1)}
@keyframes settle{from{opacity:.35;filter:blur(3px)}to{opacity:1;filter:none}}
@media (prefers-reduced-motion:reduce){.settle{animation:none}}
.code-pane{scrollbar-color:#3a4a68 #111a2b;scrollbar-width:thin}
.code-fade{position:absolute;left:0;right:12px;bottom:0;height:40px;pointer-events:none;background:linear-gradient(to bottom,rgba(17,26,43,0),#111a2b)}
@media (max-width:767px){.find-label{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}
@media (max-width:1023px){.pane-live{order:-1}.pane-source{order:1}}
@media (min-width:1024px){.stage{position:relative;min-height:0}.stage iframe{position:absolute;inset:12px;width:calc(100% - 24px)!important;height:calc(100% - 24px)!important}}
.index-cols{column-gap:32px}
@media (min-width:640px){.index-cols{columns:2}}
@media (min-width:1024px){.index-cols{columns:3}}
</style>
