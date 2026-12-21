/* Purane purple/navy colors ko dark mode me nayi palette par map karta hai, aur journal banner light me dikhata hai. */
(function(){
var root=document.documentElement,done=new WeakSet();
var SKIP=/theme-light|timer-full|tf-|data-wall|cam-stk|jg-galaxy|jg-hero|igStyleBtn/;
var COL=/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b|rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*(?:,\s*[\d.]+\s*)?\)/gi;
function parse(c){var v;if(c[0]==='#'){var h=c.slice(1);if(h.length<5)h=h.replace(/./g,'$&$&');v=[0,2,4].map(function(i){return parseInt(h.substr(i,2),16)});v.push(h.length===8?parseInt(h.slice(6),16)/255:1)}else{v=c.match(/[\d.]+/g).map(Number);if(v.length<4)v.push(1)}return v}
function hsl(v){var r=v[0]/255,g=v[1]/255,b=v[2]/255,M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2,h=0;if(d)h=60*(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4);return[h,d?d/(1-Math.abs(2*l-1)):0,l]}
function purple(x){return x[0]>=225&&x[0]<=300&&x[1]>.35&&x[2]>.24&&x[2]<.89}
function tok(n,a){return 'rgb(var(--ig-'+n+'-rgb)'+(a<1?' / '+(+a.toFixed(3)):'')+')'}
function map(c,bg){var v=parse(c),x=hsl(v),h=x[0],s=x[1],l=x[2],a=v[3];
 if(purple(x))return !bg?tok('acc',a):a<.6?tok('acc',a*.8):l>.72?tok('acc',a):tok('deep',a);
 if(bg){if(l<.24&&a>.4&&(s<.12||h>=200&&h<=335))return tok(l<.055?'bg':l<.1?'side':l<.17?'card':'el',a)}
 else if(h>=220&&h<=320&&a>.5){if(l>.86&&s>.05)return tok('text',a);if(l>.45&&l<=.75&&s>.05&&s<=.35)return tok('mut',a)}
 return c}
function split(s,ch){var o=[],d=0,q='',p=0;for(var i=0;i<s.length;i++){var k=s[i];if(q){if(k===q)q=''}else if(k==='"'||k==="'")q=k;else if(k==='(')d++;else if(k===')')d--;else if(k===ch&&!d){o.push(s.slice(p,i));p=i+1}}o.push(s.slice(p));return o}
function glow(t){return (t.match(COL)||[]).some(function(c){var x=hsl(parse(c));return x[0]>=225&&x[0]<=345&&x[1]>.35&&x[2]>.24})}
function convert(css){var out='',clip=/background-clip:\s*text/.test(css);
 split(css,';').forEach(function(d){var i=d.indexOf(':');if(i<0)return;var p=d.slice(0,i).trim(),v=d.slice(i+1).trim(),imp=/!important$/.test(v)?' !important':'';v=v.replace(/\s*!important$/,'');var n=v;
  if(/url\(/.test(v))return;
  if(/shadow$|^filter$/.test(p)){if(!glow(v))return;
   n=p!=='box-shadow'?'none':split(v,',').map(function(l){var blur=(l.replace(COL,'').match(/-?[\d.]+(px)?(?=\s|$)/g)||[])[2];return parseFloat(blur||0)>4?'0 4px 14px rgb(0 0 0 / .25)':l.replace(COL,function(c){return map(c)})}).join(',')}
  else if(p.slice(0,2)==='--'){n=/^139,\s*92,\s*246$/.test(v)?'var(--ig-acc-c)':v.replace(COL,function(c){return map(c,/bg|in|card|panel/.test(p))})}
  else if(/^(background|color|border|outline|fill|stroke|caret|accent|-webkit-text)/.test(p)){var bg=/^background/.test(p)&&!clip;n=v.replace(COL,function(c){return map(c,bg)})}
  if(n!==v)out+=p+':'+n+imp+';'});
 return out}
function scope(sel){return split(sel,',').map(function(s){s=s.trim();return /^(html|:root)/.test(s)?s.replace(/^(html|:root)/,'$1:where(.theme-dark)'):':where(html.theme-dark) '+s}).join(',')}
/* override usi jagah ke turant baad dalte hain, isliye cascade order same rehta hai */
function walk(box){var r=box.cssRules;for(var i=r.length-1;i>=0;i--){var u=r[i];
 if(u.selectorText){if(SKIP.test(u.selectorText))continue;var c=convert(u.style.cssText);if(c)try{box.insertRule(scope(u.selectorText)+'{'+c+'}',i+1)}catch(e){}}
 else if(u.cssRules&&!u.name)walk(u)}}
function journal(sheet){var css='';(function f(rs){[].forEach.call(rs,function(u){
 if(u.selectorText){if(/jg-/.test(u.selectorText)&&!/theme-light/.test(u.selectorText)&&/url\(/.test(u.style.cssText)){
  var sel=split(u.selectorText,',').map(function(s){return /theme-dark/.test(s)?s.replace(/theme-dark/g,'theme-light'):'html.theme-light '+s.trim()}).join(',');
  var body=split(u.style.cssText,';').filter(function(d){return d.trim()}).map(function(d){return d.replace(/\s*!important/,'').replace(/url\(["']?(?!data:)([^"')]+)["']?\)/g,function(m,p){return 'url("'+new URL(p,sheet.href||location.href).href+'")'})+' !important'}).join(';');
  css+=sel+'{'+body+'}'}}
 else if(u.cssRules)f(u.cssRules)})})(sheet.cssRules);
 if(css){var st=document.createElement('style');st.className='igJournalLight';st.textContent=css;document.head.appendChild(st)}}
function run(){[].slice.call(document.styleSheets).forEach(function(s){var o=s.ownerNode;if(done.has(s)||(o&&o.className==='igJournalLight')||/theme-dark\.css/.test(s.href||''))return;try{s.cssRules}catch(e){return}done.add(s);try{journal(s);walk(s)}catch(e){console.warn('theme',e)}})}
function meta(){var m=document.querySelector('meta[name="theme-color"]');if(m&&root.classList.contains('theme-dark'))m.content=root.dataset.theme==='cozy-amber'?'#08080a':'#08080a'}
var b=document.createElement('button');b.id='igStyleBtn';b.type='button';b.className='icon-btn';b.textContent='🎨';b.title='Dark theme style: Mist / Amber';
b.onclick=function(){var n=root.dataset.theme==='cozy-amber'?'igris-mist':'cozy-amber';root.dataset.theme=n;try{localStorage.setItem('igris-theme',n)}catch(e){}if(window.toast)toast(n==='cozy-amber'?'Cozy Amber 🧡':'IGRIS Mist 🩵')};
var t=document.getElementById('themeBtn');if(t)t.before(b);
new MutationObserver(meta).observe(root,{attributes:true,attributeFilter:['class','data-theme']});
new MutationObserver(function(){setTimeout(run)}).observe(document.head,{childList:true,subtree:true});
document.addEventListener('load',function(e){if(e.target.tagName==='LINK')run()},true);
window.addEventListener('load',run);run();meta();
})();
