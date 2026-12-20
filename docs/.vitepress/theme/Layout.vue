<script setup>
import {ref,computed,watch,onMounted} from 'vue'
import {useData,withBase} from 'vitepress'
import entries from './data.json'
import upstream from '../../../upstream.json'
const matrix={id:'coverage',title:'Coverage matrix',group:'Patterns',desc:'Find variants, states and source aliases'}
import templates from '../../../templates.json'
const gallery={id:'templates',group:'Templates',title:'Template gallery',desc:'Complete homepages built from these components',ms:{title:'Galeri templat',desc:'Laman utama lengkap yang dibina daripada komponen ini'}}
const pages=templates.map(x=>({id:'template-'+x.id,group:'Templates',title:x.title,short:x.short,desc:x.desc,ms:x.ms,template:x}))
const data=[entries[0],matrix,gallery,...pages,...entries.slice(1)]
import {copyPage} from '../../../theme.mjs'
import Home from './Home.vue'
import Templates from './Templates.vue'
import {useI18n} from './i18n.js'
import {highlightSource,sourceLines} from '../../../code-view.mjs'
const {frontmatter,isDark}=useData()
const {ms,t,tr,href,altHref}=useI18n()
const mounted=ref(false)
const isHome=computed(()=>frontmatter.value.pattern==='home')
const item=computed(()=>data.find(x=>x.id===frontmatter.value.pattern)||data[0])
const query=ref(''), menu=ref(false),mode=ref('Snippet'),notice=ref(''),frame=ref(),code=ref()
const groups=[...new Set(data.map(x=>x.group))]
const words=x=>[x.title,x.desc,tr(x,'title'),tr(x,'desc'),x.id,...(x.design||[]),...(x.develop||[])].join(' ').toLowerCase().replaceAll('-',' ')
const matches=(x,q)=>words(x).includes(q.trim().toLowerCase().replaceAll('-',' '))
const results=computed(()=>data.filter(x=>matches(x,query.value)))
const search=ref(''), scope=ref('All'), kind=ref('All')
const rows=computed(()=>entries.filter(x=>x.kind).sort((a,b)=>tr(a,'title').localeCompare(tr(b,'title'),ms.value?'ms':'en')))

const subset=x=>x.design.length?(x.develop.length?'Both':'Design only'):'Develop only'
const shown=computed(()=>rows.value.filter(x=>(scope.value==='All'||scope.value===subset(x))&&(kind.value==='All'||kind.value===x.kind)&&(matches(x,search.value)||[x.variants,x.states,x.gap,tr(x,'variants'),tr(x,'states'),tr(x,'gap')].join(' ').toLowerCase().includes(search.value.toLowerCase().trim()))))
const repo='https://github.com/govtechmy/myds/blob/'+upstream.commit+'/apps/docs/content/docs/'
const docURL=(section,slug)=>repo+section+'/'+(section==='design'&&slug==='toggle'?'meta.en.json':'(components)/'+slug+'.mdx')
const refs=x=>['design','develop'].flatMap(section=>x[section].map(slug=>({section,slug,url:docURL(section,slug)})))
const csvURL=computed(()=>withBase(ms.value?'/coverage-ms.csv':'/coverage.csv'))
const link=x=>href(x.id==='index'?'/overview.html':'/'+x.id+'.html')
const resetCount=ref(0)
const specimen=computed(()=>!!item.value.match)
const navExample=computed(()=>specimen.value && item.value.id==='navbar')
const navSize=ref('Desktop'), navWidth=ref(800), previewBox=ref()
const navViewport=computed(()=>navSize.value==='Mobile'?320:navWidth.value>=768?navWidth.value:800)
const navScale=computed(()=>Math.min(1,navWidth.value/navViewport.value))
const markup=computed(()=>specimen.value?item.value.match:item.value.html)
const demoPath=computed(()=>withBase((specimen.value?'/visual-':'/demo-')+item.value.id+'.html'))
const formatted=computed(()=>specimen.value?item.value.formattedMatch:item.value.formatted)
const source=computed(()=>mode.value==='Snippet'?formatted.value:copyPage(formatted.value))
const tokens=computed(()=>highlightSource(source.value))
const wrapCode=ref(true), showLineNumbers=ref(false)
const lines=computed(()=>sourceLines(tokens.value))
const gutterWidth=computed(()=>String(lines.value.length).length+2)
const colors={tag:'#93c5fd',attr:'#fcd68b',utility:'#7ee5dc',action:'#e0b5fc',string:'#b7e5a1',punct:'#aab7cb',comment:'#a8b6cc'}
watch(source,()=>{if(code.value){code.value.parentNode.scrollTop=0;code.value.parentNode.scrollLeft=0}})

const next=computed(()=>data[(data.indexOf(item.value)+1)%data.length])
const refURL=computed(()=>item.value.kind?refs(item.value)[0].url:'https://github.com/govtechmy/myds/tree/c7cac053f20abcde66b871e431a937bff4234279/packages/'+(item.value.ref==='theme'?'style/styles/theme':'react/src/components/'+item.value.ref+'.tsx'))
watch(item,()=>{navSize.value='Desktop';menu.value=false;notice.value='';mode.value='Snippet';query.value=''})
let timer,observer,navObserver
onMounted(()=>{mounted.value=true;if(navExample.value && window.innerWidth<640)navSize.value='Mobile';if(frame.value?.contentDocument?.body)resize()})
async function copy(){
 try{await navigator.clipboard.writeText(source.value);notice.value=t('Copied!')}catch{
 const range=document.createRange();range.selectNodeContents(code.value);const s=window.getSelection();s.removeAllRanges();s.addRange(range);notice.value=document.execCommand('copy')?t('Copied!'):t('Selected — press Ctrl/Cmd+C')
 }clearTimeout(timer);timer=setTimeout(()=>notice.value='',2600)
}
function resize(){observer?.disconnect();navObserver?.disconnect();if(navExample.value && previewBox.value){const box=previewBox.value;navWidth.value=box.clientWidth||800;navObserver=new ResizeObserver(()=>{navWidth.value=box.clientWidth||800});navObserver.observe(box)}const el=frame.value;if(!el)return;const body=el.contentDocument?.body;if(!body){el.height=450;return;}observer=new ResizeObserver(()=>{el.height=Math.ceil(body.getBoundingClientRect().height)+2});observer.observe(body)}
</script>
<template>
<div space="min-h:[100vh]" visual="font:[Inter_Variable,sans-serif] text:ink bg:white text-size:small dark:[--c-white:#111113] dark:[--c-ink:#F4F4F5] dark:[--c-body:#D4D4D8] dark:[--c-muted:#A1A1AA] dark:[--c-edge:#3F3F46] dark:[--c-wash:#27272A] dark:[--c-paper:#1C1C1F] dark:[--c-brand:#60A5FA] dark:[--c-deep:#93C5FD] dark:[--c-sky:#172554] dark:[--c-line:#1E3A8A] dark:color-scheme:dark">
<header visual="border-b-w:thin border:edge bg:white">
<div layout="flex items:center justify:between" space="max-w:[1200px] m-x:auto p:medium tab:p-x:large g:small">
<a :href="href('/')" :aria-label="t('SenangStart × MYDS home')" layout="flex items:center" space="g:small"><img :src="withBase('/media/ss-logo.svg')" alt="" width="32" height="32" space="w:[32px] h:[32px]"><span aria-hidden="true" visual="text:muted text-size:base font:strong">×</span><img :src="withBase('/media/myds-logo.svg')" alt="" width="32" height="32" space="w:[32px] h:[32px]"></a>
<div layout="flex items:center" space="g:medium"><div layout="hidden tab:flex items:center" space="g:medium-3x" visual="text:body font:medium"><a target="_blank" rel="noopener noreferrer" href="https://bookklik-technologies.github.io/senangstart-css/" layout="inline-flex items:center" visual="hover:text:brand">SenangStart CSS<svg space="m-l:tiny" aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></a><a target="_blank" rel="noopener noreferrer" href="https://github.com/govtechmy/myds" layout="inline-flex items:center" visual="hover:text:brand">{{t('MYDS source')}}<svg space="m-l:tiny" aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></a><a target="_blank" rel="noopener noreferrer" href="https://github.com/bookklik-technologies/senangstart-myds" layout="inline-flex items:center" visual="hover:text:brand">GitHub<svg space="m-l:tiny" aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></a></div>
<button type="button" @click="isDark=!isDark" :aria-label="t('Dark mode')" :aria-pressed="mounted?isDark:undefined" :title="t('Toggle dark mode')" layout="flex items:center justify:center" space="w:[36px] h:[36px]" visual="text:body rounded:control cursor:pointer hover:bg:wash hover:text:ink focus-visible:[outline:2px_solid_var(--c-brand)]"><svg aria-hidden="true" layout="dark:hidden" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg><svg aria-hidden="true" layout="hidden dark:block" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg></button>
<a :href="altHref" :hreflang="ms?'en':'ms'" :lang="ms?'en':'ms'" :aria-label="ms?'Read in English':'Baca dalam Bahasa Melayu'" :title="ms?'Read in English':'Baca dalam Bahasa Melayu'" layout="flex items:center justify:center" space="h:[36px] p-x:small" visual="text:body font:strong rounded:control hover:bg:wash hover:text:ink focus-visible:[outline:2px_solid_var(--c-brand)]">{{ms?'EN':'BM'}}</a>
<a v-if="isHome" :href="href('/overview.html')" layout="tab:hidden" visual="text:brand font:strong">{{t('Browse')}}</a><button v-else :layout="item.template?'block':'tab:hidden'" :aria-expanded="menu" @click="menu=!menu" visual="text:brand font:strong cursor:pointer">{{menu?t('Close'):t('Browse')}}</button></div>
</div></header>
<template v-if="isHome"><Home/><footer space="max-w:[1200px] m-x:auto p-x:medium tab:p-x:large p-y:medium-3x" visual="border-t-w:thin border:edge text:muted text-size:mini">{{t('Independent light-theme recreation. Not an official government site or a replacement for MYDS React. Built with VitePress and SenangStart. MIT licence.')}}</footer></template>
<div v-else layout="flex items:start" space="max-w:[1200px] m-x:auto p-x:medium tab:p-x:large tab:g:[48px]">
<aside :layout="menu?'block tab:block tab:sticky tab:top:0 tab:overflow-y:auto':item.template?'hidden':'hidden tab:block tab:sticky tab:top:0 tab:overflow-y:auto'" space="w:full tab:w:[224px] tab:max-h:[100vh] p-y:medium-3x">
<nav :aria-label="t('Examples')" layout="flex col" space="g:medium-2x">
<input type="search" v-model="query" :placeholder="t('Find an example…')" :aria-label="t('Find an example')" space="p-x:[12px] p-y:small w:full" visual="rounded:medium border-w:thin border:edge shadow:small focus:border:brand">
<p v-if="!results.length">{{t('No matches. Try “button”.')}}</p>
<template v-for="group in groups" :key="group"><section v-if="results.some(x=>x.group===group)">
<h2 space="p-x:[10px] m-b:tiny" visual="text-size:mini font:strong text:muted uppercase tracking:wide">{{tr({group},'group')}}</h2>
<a v-for="x in results.filter(x=>x.group===group)" :key="x.id" :href="link(x)" @click="menu=false" :aria-current="x.id===item.id?'page':undefined" layout="block" space="p-x:[10px] p-y:[6px]" :visual="x.id===item.id?'bg:sky text:brand font:strong rounded:control':'text:body hover:bg:paper rounded:control'">{{x.id==='index'?t('Overview'):tr(x,x.short?'short':'title')}}</a>
</section></template></nav></aside>
<main :layout="menu?'hidden tab:block flex:1':'block flex:1'" :space="item.template?'min-w:none p-y:medium-3x tab:p-y:large':'min-w:none p-y:medium-3x tab:p-y:large max-w:[800px]'">
<template v-if="item.id==='coverage'">
<p visual="text:brand font:strong text-size:mini uppercase tracking:wide">Design + Develop · {{upstream.commit.slice(0,7)}}</p>
<h1 space="m-y:small" visual="font:[Poppins,sans-serif] font:strong text-size:grand tracking:tight">{{t('Coverage matrix')}}</h1>
<p visual="text:body text-size:base">{{t('39 primary examples from the Develop documentation and nine Design-only illustrations. Open a component to try the replica or compare its linked source.')}}</p>
<nav :aria-label="t('Featured documentation examples')" layout="grid tab:grid-cols:3" space="g:small m-y:medium"><div v-for="g in [{name:'Navigation',ids:['navbar','tabs','footer-logo','skiplink']},{name:'Forms',ids:['search-bar','radio','select','date-field']},{name:'Overlays',ids:['cookies-banner','dialog','dropdown','tooltip']}]" space="p:[14px]" visual="border-w:thin border:edge rounded:medium"><h2 visual="text:ink font:strong text-size:base" space="m-b:small">{{t(g.name)}}</h2><a v-for="id in g.ids" :key="id" :href="link({id})" layout="block" space="p-y:tiny" visual="text:deep hover:underline">{{tr(rows.find(r=>r.id===id),'title')}} →</a></div></nav>
<div layout="grid grid-cols:3" space="g:small m-y:medium">
<div v-for="key in ['Both','Design only','Develop only']" space="p:small" visual="bg:sky rounded:medium text:deep"><strong layout="block" visual="text-size:huge">{{rows.filter(x=>subset(x)===key).length}}</strong>{{t(key)}}</div></div>
<details space="p:[12px]" visual="bg:paper rounded:medium"><summary visual="cursor:pointer font:medium">{{t('How aliases and states are counted')}}</summary>
<p space="m-t:small">{{t('Design text-input → input, skip-link → skiplink, summary-list → summarylist. Develop text-area uses our textarea route. Switch and Toggle share one binary control: Design lists both names but has no separate English toggle file. Its toggle link goes to the index.')}}</p><p space="m-t:small">{{t('Visual = a presentation example. Native = browser behaviour. Actions = local SenangStart state. Only named variants and states are demonstrated; the notes flag selected differences, not every missing combination. Foundations, validation and the service pattern are not counted.')}}</p>
<p space="m-t:small"><a v-for="side in ['design','develop']" :href="repo+side+'/meta.en.json'" target="_blank" rel="noopener noreferrer" visual="text:brand underline" space="m-r:medium">{{t('{side} index ↗',{side})}}</a></p></details>
<div layout="flex wrap items:center" space="g:small m-t:medium"><input v-model="search" type="search" :aria-label="t('Search coverage')" :placeholder="t('Component, alias or state…')" layout="flex:1" space="min-w:[190px] p:small" visual="border-w:thin border:edge rounded:control">
<select v-model="scope" :aria-label="t('Source overlap')" space="p:small" visual="border-w:thin border:edge rounded:control"><option value="All">{{t('All sources')}}</option><option v-for="o in ['Both','Design only','Develop only']" :key="o" :value="o">{{t(o)}}</option></select>
<select v-model="kind" :aria-label="t('Implementation')" space="p:small" visual="border-w:thin border:edge rounded:control"><option value="All">{{t('All types')}}</option><option v-for="o in ['Visual','Native','Actions','Native + Actions']" :key="o" :value="o">{{tr({kind:o},'kind')}}</option></select></div>
<div layout="flex wrap justify:between" space="m-y:medium g:small"><span role="status">{{t('{n} of {total} components',{n:shown.length,total:rows.length})}}</span><button @click="search='';scope='All';kind='All'" visual="text:brand cursor:pointer">{{t('Clear filters')}}</button><a :href="csvURL" :download="ms?'coverage-ms.csv':'coverage.csv'" visual="text:brand font:medium hover:underline">{{t('Download CSV ↓')}}</a></div>
<div layout="hidden tab:grid tab:grid-cols:3" space="g:medium p:[12px]" visual="bg:wash text:body font:strong rounded:control"><span>{{t('Component / source')}}</span><span>{{t('Variants shown')}}</span><span>{{t('States shown')}}</span></div>
<p v-if="!shown.length">{{t('No matches. Try “disabled” or clear the filters.')}}</p>
<article v-for="x in shown" :key="x.id" space="p:[12px]" visual="border-b-w:thin border:edge hover:bg:paper"><div layout="grid tab:grid-cols:3" space="g:small tab:g:medium">
<div><a :href="link(x)" visual="font:strong text:deep hover:underline">{{tr(x,'title')}} →</a><p visual="text:muted text-size:mini">{{t(subset(x))}} · {{tr(x,'kind')}}</p><p visual="text-size:mini font:medium">{{x.develop.length?t('Primary preview'):t('Design illustration')}} · {{tr(x,'revisionAction')}}</p></div>
<p><strong layout="tab:hidden">{{t('Variants: ')}}</strong>{{tr(x,'variants')}}</p><p><strong layout="tab:hidden">{{t('States: ')}}</strong>{{tr(x,'states')}}</p></div>
<details space="m-t:small"><summary visual="text-size:mini text:body cursor:pointer font:medium">{{t('Scope and source names')}}</summary><p space="m-y:small">{{tr(x,'gap')}}</p><div layout="flex wrap" space="g:small"><a v-for="r in refs(x)" :href="r.url" target="_blank" rel="noopener noreferrer" visual="text:brand hover:underline">{{r.section}} / {{r.slug}} ↗</a></div></details></article>
</template><template v-else-if="item.group==='Templates'">
<Templates :item="item" :link="link"/>
<div layout="flex wrap justify:end" space="m-t:large p-y:medium g:medium" visual="border-t-w:thin border:edge text:brand font:medium"><a :href="link(next)" visual="hover:underline">{{t('Next: {title} →',{title:tr(next,'title')})}}</a></div>
</template><template v-else>
<p visual="text:brand font:strong text-size:mini uppercase tracking:wide">{{item.id==='index'?t('Independent guide · {n} components',{n:rows.length}):tr(item,'group')}}</p>
<h1 space="m-t:small m-b:[12px]" visual="font:[Poppins,sans-serif] font:strong text-size:grand tab:text-size:giant tracking:tight">{{item.id==='index'?'SenangStart MYDS':tr(item,'title')}}</h1>
<p visual="text:body text-size:base">{{item.id==='index'?t('Try the primary examples from MYDS documentation, then copy their SenangStart HTML.'):specimen?(item.kind?tr(item,'hint'):t(item.hint)):tr(item,'desc')}}</p>
<div v-if="item.id==='index'" layout="flex wrap" space="g:small m-t:medium"><a v-for="x in data.filter(x=>['coverage','templates','button','input','callout'].includes(x.id))" :href="link(x)" space="p-x:[12px] p-y:[6px]" visual="text:deep font:medium bg:sky rounded:round hover:underline">{{x.id==='coverage'?t(x.title):tr(x,'title')}} →</a></div>
<div v-if="item.match" space="m-t:medium-3x">
<div visual="text-size:small text:body">
<div layout="flex wrap items:center justify:between" space="g:small"><span visual="font:medium text:body">{{item.engine==='Actions'?'SenangStart Actions':t(item.engine)}} · {{!item.kind?t('Button and tag'):item.develop.length?t('Primary documentation preview'):t('Design illustration')}}</span><a v-if="item.kind" :href="item.exampleURL" target="_blank" rel="noopener noreferrer" visual="text:brand hover:underline">{{t('MYDS source ↗')}}</a></div></div></div>

<section space="m-t:medium" layout="overflow:hidden" visual="border-w:thin border:edge rounded:medium shadow:small">
<div layout="flex items:center justify:between wrap" space="g:small p-x:medium p-y:[12px]" visual="bg:paper border-b-w:thin border:edge"><h2 visual="font:strong">{{t('Live preview')}}</h2><button type="button" @click="resetCount++" visual="text:brand font:medium cursor:pointer hover:underline">{{t('Reset preview')}}</button><a :href="demoPath" target="_blank" rel="noopener" visual="text:brand font:medium hover:underline">{{t('Open preview ↗')}}</a></div>
<div v-if="navExample" layout="flex wrap items:center justify:between" space="g:tiny p-x:medium p-y:small" visual="border-b-w:thin border:edge">
<span visual="text:body text-size:mini">{{t('Preview width')}}</span><div layout="flex" space="g:tiny"><button v-for="size in ['Desktop','Mobile']" :key="size" type="button" :aria-pressed="navSize===size" @click="navSize=size; resetCount++" space="p-x:[10px] p-y:[6px]" visual="rounded:control cursor:pointer text:body aria-pressed:text:deep aria-pressed:bg:sky hover:bg:paper">{{t(size)}}</button></div></div>
<div ref="previewBox" :style="navExample?{overflow:'hidden',height:(navSize==='Desktop'?285:410)*navScale+'px'}:undefined">
<iframe ref="frame" :style="navExample?{width:navViewport+'px',maxWidth:'none',height:navSize==='Desktop'?'285px':'410px',margin:'0 auto',transformOrigin:'left top',transform:`scale(${navScale})`}:undefined" :key="demoPath+resetCount" @load="resize" :title="t('{title} preview',{title:tr(item,'title')})" :src="demoPath" width="100%" height="250" layout="block"></iframe></div>
<div layout="flex wrap items:center justify:between" space="g:small p:[12px]" visual="border-t-w:thin border:edge bg:paper">
<div layout="flex" space="g:tiny"><button v-for="m in ['Snippet','Full HTML']" :key="m" :aria-pressed="m===mode" @click="mode=m;notice=''" space="p-x:small p-y:[6px]" :visual="mode===m?'bg:white shadow:small border-w:thin border:edge rounded:control cursor:pointer font:medium':'cursor:pointer text:muted hover:text:ink'">{{t(m)}}</button></div>
<button @click="copy" space="p-x:[12px] p-y:small" visual="bg:brand hover:bg:deep text:white rounded:control font:medium cursor:pointer" aria-live="polite">{{notice||t('Copy code')}}</button></div>
<div layout="flex items:center justify:between" space="p-x:medium p-y:tiny g:small" visual="bg:[#1c2840] border-b-w:thin border:[#39465c] text:[#c3cee0] text-size:mini">
<span visual="font:strong tracking:wide">HTML</span><div layout="flex items:center wrap justify:end" space="g:tiny"><button type="button" :aria-pressed="showLineNumbers" @click="showLineNumbers=!showLineNumbers" space="p-x:small p-y:tiny" visual="rounded:control cursor:pointer hover:bg:[#33415a] aria-pressed:bg:[#344863] focus-visible:[outline:2px_solid_#93c5fd]">{{t('Line numbers')}}</button><button type="button" :aria-label="t('Wrap long lines')" :aria-pressed="wrapCode" @click="wrapCode=!wrapCode" space="p-x:small p-y:tiny" visual="rounded:control cursor:pointer hover:bg:[#33415a] aria-pressed:bg:[#344863] focus-visible:[outline:2px_solid_#93c5fd]">{{t('Wrap lines')}}</button></div></div>
<pre tabindex="0" :aria-label="t('Example HTML source')" layout="overflow:auto" space="p:medium max-h:[450px]" visual="bg:[#111a2b] text:[#e4ebf7] [font-size:13px] [line-height:1.65] focus-visible:[outline:2px_solid_#93c5fd] [outline-offset:-2px]" :data-wrap="wrapCode ? 'on' : 'off'"><code ref="code" layout="block relative" :style="{whiteSpace:wrapCode?'pre-wrap':'pre',overflowWrap:wrapCode?'anywhere':'normal',paddingInlineStart:showLineNumbers?gutterWidth+'ch':undefined}"><template v-for="(line,n) in lines" :key="n"><span v-if="showLineNumbers" aria-hidden="true" :data-line="n+1" layout="absolute" visual="[inset-inline-start:0] before:[content:attr(data-line)] text:[#a8b6cc] [user-select:none] text:right" :style="{width:(gutterWidth-2)+'ch'}"></span><span v-for="(token,i) in line" :key="i" :data-token="token.type" :style="{color:colors[token.type]}">{{token.text}}</span>{{n+1<lines.length?'\n':''}}</template></code></pre>
</section>
<p space="m-t:[12px]" visual="text:body">{{mode==='Snippet'?t('Snippet requires the shared theme and libraries. Choose Full HTML for a ready-to-run file.'):t('Save as index.html and open in a browser. The fonts and libraries load from jsDelivr.')}}</p>
<p v-if="ms" space="m-t:tiny" visual="text:muted text-size:mini">{{t('Example text inside the preview stays in the original language of the MYDS documentation.')}}</p>
<details v-if="specimen && item.kind" space="m-t:medium p:medium" visual="border-w:thin border:edge rounded:control"><summary visual="cursor:pointer font:medium">{{t('Scope and source')}}</summary><p space="m-y:small">{{tr(item,'scopeNote')}}</p><a :href="item.exampleURL" target="_blank" rel="noopener noreferrer" visual="text:deep hover:underline">{{t('Read the official example ↗')}}</a><a v-if="item.helperURL" :href="item.helperURL" target="_blank" rel="noopener noreferrer" space="m-l:medium" visual="text:deep hover:underline">{{t('Preview implementation ↗')}}</a></details>
<template v-if="!specimen"><h2 space="m-t:medium-3x m-b:small" visual="font:strong text-size:large">{{t('Notes')}}</h2><p visual="text:body text-size:base">{{item.tip===item.desc+' '+item.gap?tr(item,'gap'):tr(item,'tip')}}</p></template>
<details space="m-t:medium p:medium" visual="bg:paper rounded:medium"><summary visual="cursor:pointer font:strong">{{t('How to use the snippets')}}</summary><p space="m-t:small">{{t('Start with Full HTML. Keep its head and body attributes, then paste snippets inside the body. Include the Actions script for ss-data and the Icons script for ss-icon. Copy each library only once. Rename repeated form IDs and their labels.')}}</p><p space="m-t:small">{{t('The layout attribute controls placement, space sets dimensions and gaps, and visual sets colour, type and borders. Edit the JSON theme before the CSS runtime loads.')}}</p></details>
<div layout="flex wrap justify:between" space="m-t:large p-y:medium g:medium" visual="border-t-w:thin border:edge text:brand font:medium"><a target="_blank" rel="noopener noreferrer" :href="refURL" visual="hover:underline">{{t('MYDS reference ↗')}}</a><a :href="link(next)" visual="hover:underline">{{t('Next: {title} →',{title:next.id==='coverage'?t(next.title):tr(next,'title')})}}</a></div>
</template><footer visual="text:muted text-size:mini">{{t('Independent light-theme recreation. Not an official government site or a replacement for MYDS React. Built with VitePress and SenangStart.')}}</footer>
</main></div></div>
</template>
