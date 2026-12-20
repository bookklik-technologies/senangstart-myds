<script setup>
import {ref,computed,watch,onMounted,onBeforeUnmount,nextTick} from 'vue'
import {withBase} from 'vitepress'
import 'senangwebs-one/dist/swo.min.css'
import entries from './data.json'
import templates from '../../../templates.json'
import {useI18n} from './i18n.js'
const props=defineProps({item:Object,link:Function})
const {ms,t,tr}=useI18n()

const tpl=computed(()=>props.item.template)
const rawURL=x=>withBase('/templates/'+x.file)
const language=x=>x.lang==='ms'?'Bahasa Melayu':'English'
const parts=computed(()=>(tpl.value?.components||[]).map(id=>entries.find(x=>x.id===id)).filter(Boolean))

// Gallery thumbnails: each page renders at 1280 × 800 and is scaled to the card.
const thumbs=ref([]), scales=ref({})
let thumbObserver
function watchThumbs(){
  thumbObserver?.disconnect()
  if(!thumbs.value.length)return
  thumbObserver=new ResizeObserver(list=>{for(const e of list)scales.value={...scales.value,[e.target.dataset.id]:e.contentRect.width/1280}})
  thumbs.value.forEach(el=>{
    thumbObserver.observe(el)
    // A frame can finish loading before hydration attaches @load.
    const f=el.querySelector('iframe');if(f?.contentDocument?.readyState==='complete')quiet({target:f})
  })
}
// The thumbnails are pictures, so the cookie banner is hidden inside them.
function quiet(e){
  try{
    const doc=e.target.contentDocument;if(!doc?.head||doc.getElementById('thumb-quiet'))return
    const st=doc.createElement('style');st.id='thumb-quiet';st.textContent='section[aria-labelledby="cookie-title"]{display:none!important}';doc.head.append(st)
  }catch{}
}

// Template page: senangwebs-one editor with the live preview above the code.
const host=ref(), state=ref('loading'), size=ref(0), notice=ref('')
let editor=null, original='', run=0, timer
async function mountEditor(){
  const id=++run
  editor?.destroy();editor=null;notice.value='';size.value=0
  if(!tpl.value)return
  state.value='loading'
  try{
    const [res,mod]=await Promise.all([fetch(rawURL(tpl.value)),import('senangwebs-one')])
    if(!res.ok)throw Error(res.status)
    const code=await res.text()
    if(id!==run||!host.value)return
    const SWO=[mod.default?.default,mod.default,mod.SWO,mod].find(x=>typeof x==='function')
    original=code;size.value=new Blob([code]).size
    editor=new SWO(host.value,{code,resetOnLoad:true,layout:'vertical',layoutDirection:'reverse',primaryColor:'#60A5FA'})
    // Give the preview the larger share; double-clicking the divider restores 50/50.
    const el=editor.ui?.elements
    if(el?.editorPane){el.editorPane.style.height='calc(40% - 0.25rem)';el.resizeHandle?.setAttribute('aria-valuenow','40')}
    state.value='ready'
  }catch(err){if(id===run)state.value='error'}
}
async function copy(){
  if(!editor)return
  try{await navigator.clipboard.writeText(editor.getCode());notice.value=t('Copied!')}catch{notice.value=t('Copy failed. Download the file instead.')}
  clearTimeout(timer);timer=setTimeout(()=>notice.value='',2600)
}
function reset(){if(editor){editor.setCode(original);notice.value=t('Code reset');clearTimeout(timer);timer=setTimeout(()=>notice.value='',2600)}}

onMounted(()=>{mountEditor();watchThumbs()})
watch(()=>props.item.id,async()=>{await nextTick();mountEditor();watchThumbs()})
onBeforeUnmount(()=>{run++;editor?.destroy();thumbObserver?.disconnect();clearTimeout(timer)})
</script>

<template>
<template v-if="!tpl">
<p visual="text:brand font:strong text-size:mini uppercase tracking:wide">{{t('{n} single-file pages',{n:templates.length})}}</p>
<h1 space="m-t:small m-b:[12px]" visual="font:[Poppins,sans-serif] font:strong text-size:grand tab:text-size:giant tracking:tight">{{t('Homepage templates')}}</h1>
<p visual="text:body text-size:base">{{t('Complete homepages assembled from the components in this guide. Each one is a single HTML file with no build step. Open a template to edit its code and watch the preview update.')}}</p>
<div layout="grid" space="g:medium-3x m-t:medium-3x">
<article v-for="x in templates" :key="x.id" layout="relative overflow:hidden" visual="bg:white border-w:thin border:edge rounded:medium shadow:small hover:border:brand focus-within:border:brand">
<div ref="thumbs" :data-id="x.id" layout="relative overflow:hidden" visual="bg:paper border-b-w:thin border:edge" :style="{aspectRatio:'16 / 9'}">
<iframe :src="rawURL(x)" @load="quiet" loading="lazy" tabindex="-1" aria-hidden="true" :title="t('{title} thumbnail',{title:tr(x,'title')})" width="1280" height="720" layout="absolute block" visual="[top:0] [left:0] [pointer-events:none] [transform-origin:0_0] border-w:none" :style="{width:'1280px',height:'720px',maxWidth:'none',transform:`scale(${scales[x.id]||0})`}"></iframe></div>
<div space="p:medium tab:p:medium-3x">
<div layout="flex wrap items:center" space="g:small m-b:small"><span space="p-x:small p-y:[2px]" visual="bg:sky text:deep text-size:mini font:medium rounded:round">{{language(x)}}</span><span visual="text:muted text-size:mini">{{t('{n} components',{n:x.components.length})}}</span><span v-if="x.rebuild" visual="text:muted text-size:mini">· {{t('Rebuild of a public site')}}</span></div>
<h2 visual="font:[Poppins,sans-serif] font:strong text-size:large text:ink"><a :href="link({id:'template-'+x.id})" visual="hover:text:brand focus-visible:[outline:none] after:[content:''] after:[position:absolute] after:[inset:0]">{{tr(x,'title')}}</a></h2>
<p space="m-t:tiny" visual="text:body">{{tr(x,'desc')}}</p>
<p space="m-t:small" visual="text:brand font:medium" aria-hidden="true">{{t('Open in the editor →')}}</p>
</div></article></div>
<p v-if="ms" space="m-t:medium" visual="text:muted text-size:mini">{{t('The Department of Open Source template is written in English; the ministry templates are in Bahasa Melayu.')}}</p>
</template>

<template v-else>
<p visual="text:brand font:strong text-size:mini uppercase tracking:wide"><a :href="link({id:'templates'})" visual="hover:underline">{{t('Templates')}}</a> · {{language(tpl)}}</p>
<h1 space="m-t:small m-b:[12px]" visual="font:[Poppins,sans-serif] font:strong text-size:grand tab:text-size:giant tracking:tight">{{tr(item,'title')}}</h1>
<p space="max-w:[720px]" visual="text:body text-size:base">{{tr(item,'desc')}}</p>
<div v-if="tpl.rebuild" space="m-t:medium p:medium max-w:[720px]" visual="bg:paper border-l-w:[4px] border:brand rounded:control text:body">{{t('This template rebuilds the layout of a public government site for study. It is not an official page: its news, dates and figures are placeholders, and every page shows a Template banner. Review the licence before you deploy it.')}}</div>

<section space="m-t:medium-3x" layout="overflow:hidden" visual="border-w:thin border:edge rounded:medium shadow:small">
<div layout="flex items:center justify:between wrap" space="g:small p-x:medium p-y:[12px]" visual="bg:paper border-b-w:thin border:edge">
<div><h2 visual="font:strong">{{t('Code and live preview')}}</h2><p visual="text:muted text-size:mini">{{state==='ready'?t('Single HTML file · {kb} KB',{kb:Math.round(size/1024)}):t('Single HTML file')}}</p></div>
<div layout="flex wrap items:center" space="g:small">
<a :href="rawURL(tpl)" target="_blank" rel="noopener" visual="text:brand font:medium hover:underline">{{t('Open preview ↗')}}</a>
<a :href="rawURL(tpl)" :download="tpl.file" visual="text:brand font:medium hover:underline">{{t('Download HTML ↓')}}</a>
<button type="button" @click="reset" :disabled="state!=='ready'" space="p-x:[12px] p-y:small" visual="bg:white border-w:thin border:edge rounded:control font:medium cursor:pointer hover:bg:wash disabled:[opacity:.5] disabled:[cursor:not-allowed]">{{t('Reset code')}}</button>
<button type="button" @click="copy" :disabled="state!=='ready'" space="p-x:[12px] p-y:small" visual="bg:brand hover:bg:deep text:white rounded:control font:medium cursor:pointer disabled:[opacity:.5] disabled:[cursor:not-allowed]">{{t('Copy code')}}</button>
</div></div>
<div layout="relative" space="h:[86vh] min-h:[600px] max-h:[960px]" visual="bg:[#09090b]">
<div ref="host" :key="item.id" space="h:full w:full" :aria-label="t('{title} editor',{title:tr(item,'title')})" role="region"></div>
<div v-if="state!=='ready'" layout="absolute flex col items:center justify:center" space="g:small p:medium" visual="[inset:0] text:[#d4d4d8] text:center">
<p v-if="state==='loading'" role="status">{{t('Loading the editor…')}}</p>
<template v-else><p role="alert">{{t('The editor could not load.')}}</p><a :href="rawURL(tpl)" target="_blank" rel="noopener" visual="text:[#93c5fd] underline">{{t('Open the template on its own ↗')}}</a></template>
</div></div>
<p role="status" aria-live="polite" space="p-x:medium p-y:small" visual="bg:paper border-t-w:thin border:edge text:body text-size:mini">{{notice||t('Edit the code and the preview updates. Edits stay in this tab: copy the code to keep them. Download HTML saves the original file.')}}</p>
</section>

<h2 space="m-t:medium-3x m-b:small" visual="font:strong text-size:large">{{t('Components used')}}</h2>
<div layout="flex wrap" space="g:small"><a v-for="x in parts" :key="x.id" :href="link(x)" space="p-x:[12px] p-y:[6px]" visual="text:deep font:medium bg:sky rounded:round hover:underline">{{tr(x,'title')}}</a></div>

<details space="m-t:medium-3x p:medium" visual="bg:paper rounded:medium"><summary visual="cursor:pointer font:strong">{{t('How to use a template')}}</summary>
<p space="m-t:small">{{t('Save the file as index.html and open it in a browser, or upload it to any static host. SenangStart CSS, Actions and Icons and the fonts load from jsDelivr at pinned versions.')}}</p>
<p space="m-t:small">{{t('Replace the placeholder text, then point the links that use # at real pages. Until you do, those links show a toast instead of navigating. All page state lives in one ss-data attribute on the outer wrapper.')}}</p></details>
</template>
</template>
