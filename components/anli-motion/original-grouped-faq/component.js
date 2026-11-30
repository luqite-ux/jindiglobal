(()=>{
 const tag='original-grouped-faq';if(customElements.get(tag))return;
 let sequence=0;
 const css=` :host{display:block;--faq-accent:#005eb8;--faq-distance:24px;color:#0f172a;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.6}*{box-sizing:border-box}.surface{background:#ffffff;border-radius:0;padding:0;overflow:clip}.layout{max-width:1240px;margin:auto;display:grid;grid-template-columns:minmax(220px,.62fr) minmax(0,1.38fr);gap:clamp(28px,5vw,72px);align-items:start}.intro{position:sticky;top:28px}.eyebrow{color:var(--faq-accent);font-size:12px;font-weight:750;letter-spacing:.14em;margin:0 0 18px}.eyebrow:before{content:"";display:inline-block;width:28px;height:2px;background:currentColor;margin:0 10px 4px 0}h2{font-size:clamp(28px,3vw,40px);line-height:1.2;letter-spacing:-.035em;margin:0 0 20px;text-wrap:balance}.description{color:#475569;font-size:15px;margin:0;max-width:36ch}.note{font-size:12px;color:#475569;margin:24px 0 0}.groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px;align-items:start}.column{display:grid;gap:36px;min-width:0}.group h3{color:var(--faq-accent);font-size:13px;letter-spacing:.06em;margin:0 0 12px}.item{border-top:1px solid #e2e8f0}.item:last-child{border-bottom:1px solid #e2e8f0}h4{margin:0;font-size:inherit}button{font:inherit;line-height:1.5;font-weight:650;font-size:14px;color:inherit;border:0;background:transparent;width:100%;padding:17px 0;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;text-align:left;overflow-wrap:anywhere}button:hover{color:var(--faq-accent)}button:focus-visible{outline:3px solid var(--faq-accent);outline-offset:4px;border-radius:3px}.chevron{width:18px;height:18px;flex:none;transition:transform 200ms ease}.item[data-open=true] .chevron{transform:rotate(180deg)}.panel{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows 280ms ease,visibility 280ms}.item[data-open=true] .panel{grid-template-rows:1fr;visibility:visible}.inner{min-height:0;overflow:hidden}.answer{padding:0 0 20px;font-size:14px;color:#475569;white-space:pre-wrap;overflow-wrap:anywhere;margin:0}[data-reveal]{opacity:1;transform:none;transition:opacity 550ms cubic-bezier(.22,.61,.36,1),transform 550ms cubic-bezier(.22,.61,.36,1)}[data-state=hidden]{opacity:0;transform:translate3d(0,var(--faq-distance),0)}@media(max-width:900px){.layout{grid-template-columns:1fr}.intro{position:static}.description{max-width:64ch}}@media(max-width:640px){:host{--faq-distance:10px}.surface{padding:28px 22px;border-radius:12px}.groups{grid-template-columns:1fr;gap:28px}.column{gap:28px}}@media(prefers-reduced-motion:reduce){[data-reveal],[data-state=hidden]{opacity:1!important;transform:none!important;transition:none!important}.panel,.chevron{transition:none}}
 .surface{overflow:clip}.groups{grid-template-columns:minmax(0,1fr);gap:36px}
 `;
 class GroupedFaq extends HTMLElement{
  static get observedAttributes(){return ['config']}
  constructor(){super();this.attachShadow({mode:'open'});this.observers=[];this.onReduced=()=>{if(this.media.matches)this.showAll()}}
  connectedCallback(){this.render()}
  disconnectedCallback(){this.cleanup()}
  attributeChangedCallback(){if(this.isConnected)this.render()}
  cleanup(){this.observers.forEach(o=>o.disconnect());this.observers=[];this.media?.removeEventListener('change',this.onReduced)}
  showAll(){this.shadowRoot.querySelectorAll('[data-reveal]').forEach(n=>n.dataset.state='shown');this.observers.forEach(o=>o.disconnect());this.observers=[]}
  startReveal(force=false){
   this.observers.forEach(o=>o.disconnect());this.observers=[];
   if(this.media.matches||typeof IntersectionObserver==='undefined'){this.showAll();return}
   for(const node of this.shadowRoot.querySelectorAll('[data-reveal]')){
    if(!force&&node.getBoundingClientRect().top<innerHeight*.92){node.dataset.state='shown';continue}
    node.dataset.state='hidden';void node.offsetWidth;
    const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){node.dataset.state='shown';observer.disconnect()}},{threshold:.12,rootMargin:'0px 0px -6% 0px'});this.observers.push(observer);observer.observe(node);
   }
  }
  replay(){
   if(!this.isConnected)return;
   this.shadowRoot.querySelectorAll('.item').forEach(item=>{item.dataset.open='false';item.querySelector('button').setAttribute('aria-expanded','false');item.querySelector('.panel').setAttribute('aria-hidden','true')});
   this.startReveal(true);
  }
  render(){
   this.cleanup();let config;try{config=JSON.parse(this.getAttribute('config')||'{}')}catch{config={}}
   if(!config||typeof config!=='object')config={};
   const defaults={"eyebrow":"Procurement & Engineering FAQ","title":"Answers before you request a quote","description":"Sizing inputs, delivery terms, testing standards and export logistics.","note":"Expand one question per topic. Keyboard navigation supported.","groups":[]};
   const text=(s,fallback='',max=20000)=>typeof s==='string'?s.slice(0,max):fallback;
   const make=(tag,className,parent,value)=>{const n=document.createElement(tag);if(className)n.className=className;if(value!==undefined)n.textContent=value;parent.append(n);return n};
   const root=this.shadowRoot;root.replaceChildren();make('style','',root,css);
   const surface=make('section','surface',root);surface.setAttribute('aria-label',text(config.title,defaults.title,300));
   const layout=make('div','layout',surface),intro=make('header','intro',layout);intro.dataset.reveal='';intro.dataset.state='shown';
   make('p','eyebrow',intro,text(config.eyebrow,defaults.eyebrow,80));make('h2','',intro,text(config.title,defaults.title,300));make('p','description',intro,text(config.description,defaults.description));make('p','note',intro,text(config.note,defaults.note));
   const groups=make('div','groups',layout);
   const entries=Array.isArray(config.groups)?config.groups:defaults.groups;
   const uid=++sequence;
   entries.slice(0,12).forEach((group,gi)=>{
    if(!group||!Array.isArray(group.items)||!group.items.length)return;
    const section=make('section','group',groups);section.dataset.reveal='';section.dataset.state='shown';const heading=make('h3','',section,text(group.title,'Topic '+(gi+1),200));heading.id=tag+'-'+uid+'-group-'+gi;section.setAttribute('aria-labelledby',heading.id);
    const controls=[];
    const setOpen=(item,button,open)=>{item.dataset.open=String(open);button.setAttribute('aria-expanded',String(open));item.querySelector('.panel').setAttribute('aria-hidden',String(!open))};
    group.items.slice(0,30).forEach((entry,ii)=>{
     if(!entry||typeof entry.question!=='string')return;
     const item=make('div','item',section),h=make('h4','',item),button=make('button','',h);button.type='button';
     button.id=tag+'-'+uid+'-q-'+gi+'-'+ii;const panelId=tag+'-'+uid+'-a-'+gi+'-'+ii;
     button.setAttribute('aria-controls',panelId);make('span','',button,text(entry.question,'',1000));
     const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','chevron');const line=document.createElementNS(svg.namespaceURI,'path');line.setAttribute('d','m6 9 6 6 6-6');line.setAttribute('stroke','currentColor');line.setAttribute('stroke-width','1.8');line.setAttribute('fill','none');line.setAttribute('stroke-linecap','round');line.setAttribute('stroke-linejoin','round');svg.append(line);button.append(svg);
     const panel=make('div','panel',item);panel.id=panelId;panel.setAttribute('role','region');panel.setAttribute('aria-labelledby',button.id);const inner=make('div','inner',panel);make('p','answer',inner,text(entry.answer));setOpen(item,button,false);
     controls.push({item,button});button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';controls.forEach(c=>setOpen(c.item,c.button,false));setOpen(item,button,open)});
     button.addEventListener('keydown',event=>{const index=controls.findIndex(c=>c.button===button);let next;if(event.key==='ArrowDown')next=(index+1)%controls.length;if(event.key==='ArrowUp')next=(index+controls.length-1)%controls.length;if(event.key==='Home')next=0;if(event.key==='End')next=controls.length-1;if(next!==undefined){event.preventDefault();controls[next].button.focus()}});
    });
   });
   this.media=matchMedia('(prefers-reduced-motion: reduce)');this.media.addEventListener('change',this.onReduced);
   this.startReveal();
  }
 }
 customElements.define(tag,GroupedFaq);
})();