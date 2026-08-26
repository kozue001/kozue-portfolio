const modelData=[
  {id:149039,name:'C萝画风 comic lo takamichi style',type:'LORA',downloads:15539},
  {id:22361,name:'fufu doll (realistic+anime)',type:'LORA',downloads:7245},
  {id:123374,name:'chibi comic style Q版小漫画',type:'LORA',downloads:9318},
  {id:92121,name:'Animal Crossing · human style',type:'LORA',downloads:6632},
  {id:148864,name:'muk style',type:'LORA',downloads:9714},
  {id:1473741,name:'水墨 ink wash painting',type:'LORA',downloads:785},
  {id:147215,name:'Paris Fashion Week 巴黎时装周',type:'LORA',downloads:1626},
  {id:63597,name:'黑板绘 blackboard drawing',type:'LORA',downloads:3155},
  {id:367551,name:'PONY & A3.1 C萝画风',type:'LORA',downloads:6923},
  {id:67707,name:'国风汉服 chinese clothes',type:'LORA',downloads:3479},
  {id:23789,name:'玉器 / 木雕文玩',type:'LORA',downloads:2712},
  {id:178721,name:'novice sketch style 新手草稿',type:'LORA',downloads:3910},
  {id:1176880,name:'anime style 53 chibi meme',type:'LORA',downloads:573},
  {id:475225,name:'yoneyama mai style 米山舞',type:'LORA',downloads:1128},
  {id:269848,name:'Jah',type:'LORA',downloads:645},
  {id:394197,name:'东方幻想万华镜 Style',type:'LORA',downloads:2033},
  {id:198866,name:'复古动漫水彩画风',type:'LORA',downloads:2413}
];
const modelCard=(m)=>`<button class="model-card open-modal" data-type="model" data-name="${m.name}" data-src="assets/images/models/model-${m.id}.webp" data-link="https://civitai.com/models/${m.id}"><img class="model-cover" src="assets/images/models/model-${m.id}.webp" alt="${m.name} 模型封面" loading="lazy"><div class="model-info"><small>${m.type} · ${m.downloads.toLocaleString()} DOWNLOADS</small><h3>${m.name}</h3></div></button>`;
document.querySelector('#rowA').innerHTML=[...modelData,...modelData].map(modelCard).join('');
document.querySelector('#rowB').innerHTML=[...modelData.slice().reverse(),...modelData.slice().reverse()].map(modelCard).join('');
const galleryData=[
  {src:'assets/images/gallery/gallery-01.webp',height:440},
  {src:'assets/images/gallery/gallery-02.webp',height:440},
  {src:'assets/images/gallery/gallery-03.webp',height:510},
  {src:'assets/images/gallery/gallery-04.webp',height:320},
  {src:'assets/images/gallery/gallery-05.webp',height:510},
  {src:'assets/images/gallery/gallery-06.webp',height:310},
  {src:'assets/images/gallery/gallery-07.webp',height:460},
  {src:'assets/images/gallery/gallery-08.webp',height:480}
];
document.querySelector('#galleryGrid').innerHTML=galleryData.map((item,i)=>`<button class="gallery-card open-modal" data-type="gallery" data-src="${item.src}" data-name="精选 AI 图像 ${String(i+1).padStart(2,'0')}"><img class="gallery-image" src="${item.src}" alt="精选 AI 图像 ${String(i+1).padStart(2,'0')}" loading="lazy" style="height:${item.height}px"><div class="gallery-meta"><small>SELECTED AI IMAGE · ${String(i+1).padStart(2,'0')}</small><b>精选视觉作品</b></div></button>`).join('');
const videoData=[
  {name:'AI 叙事短片',meta:'SCRIPT · STORYBOARD · VIDEO',cover:'assets/images/videos/video-01.webp',id:'7678023884746018088',link:'https://v.douyin.com/onDqF06KOqo/'},
  {name:'角色动态演绎',meta:'CONSISTENCY · MOTION',cover:'assets/images/videos/video-02.webp',id:'7678026008347299114',link:'https://v.douyin.com/gU808JjIXqE/'},
  {name:'品牌视觉实验',meta:'ART DIRECTION · AIGC',cover:'assets/images/videos/video-03.webp',id:'7678025142571732265',link:'https://v.douyin.com/cgLxnjsSF3o/'}
];
document.querySelector('#videoGrid').innerHTML=videoData.map((v)=>`<button class="video-card open-modal" data-type="video" data-video-id="${v.id}" data-link="${v.link}" data-name="${v.name}"><div class="video-thumb"><img src="${v.cover}" alt="${v.name}视频封面" loading="lazy"><span class="play">▶</span><small class="video-source">DOUYIN · EMBED READY</small></div><div class="video-info"><small>${v.meta}</small><h3>${v.name}</h3></div></button>`).join('');
document.querySelectorAll('.compare-box').forEach(box=>{
  const range=box.querySelector('input'),after=box.querySelector('.side.after'),handle=box.querySelector('.handle');
  range.addEventListener('input',e=>{after.style.clipPath=`inset(0 0 0 ${e.target.value}%)`;handle.style.left=e.target.value+'%'});
});

document.querySelectorAll('.project-tabs button').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.project-tabs button').forEach(item=>{item.classList.toggle('active',item===button);item.setAttribute('aria-selected',item===button?'true':'false')});
  document.querySelectorAll('.project-panel').forEach(panel=>panel.classList.toggle('active',panel.id===button.dataset.project));
}));

const workflowExamples={
  a:{before:'assets/images/workflows/workflow-01.webp',style:'assets/images/workflows/workflow-02.webp',after:'assets/images/workflows/workflow-03.webp',label:'A / 可爱线稿风格'},
  b:{before:'assets/images/workflows/workflow-04.webp',style:'assets/images/workflows/workflow-05.webp',after:'assets/images/workflows/workflow-06.webp',label:'B / 绘画气球风格'}
};
document.querySelectorAll('[data-example]').forEach(button=>button.addEventListener('click',()=>{
  const item=workflowExamples[button.dataset.example];
  document.querySelectorAll('[data-example]').forEach(entry=>entry.classList.toggle('active',entry===button));
  document.querySelector('#beforeImage').src=item.before;
  document.querySelector('#styleImage').src=item.style;
  document.querySelector('#afterImage').src=item.after;
  document.querySelector('#styleLabel').textContent=item.label;
  resetComparison(button.closest('.project-panel'));
}));
const coloringExamples={
  a:{palette:'assets/images/workflows/workflow-07.webp',before:'assets/images/workflows/workflow-08.webp',after:'assets/images/workflows/workflow-09.webp',label:'A / 蓝黄配色'},
  b:{palette:'assets/images/workflows/workflow-10.webp',before:'assets/images/workflows/workflow-11.webp',after:'assets/images/workflows/workflow-12.webp',label:'B / 橙红配色'}
};
document.querySelectorAll('[data-coloring-example]').forEach(button=>button.addEventListener('click',()=>{
  const item=coloringExamples[button.dataset.coloringExample];
  document.querySelectorAll('[data-coloring-example]').forEach(entry=>entry.classList.toggle('active',entry===button));
  document.querySelector('#paletteImage').src=item.palette;
  document.querySelector('#lineartImage').src=item.before;
  document.querySelector('#coloredImage').src=item.after;
  document.querySelector('#paletteLabel').textContent=item.label;
  resetComparison(button.closest('.project-panel'));
}));
function resetComparison(panel){
  const box=panel.querySelector('.compare-box'),range=box.querySelector('input'),after=box.querySelector('.side.after'),handle=box.querySelector('.handle');
  range.value=50;after.style.clipPath='inset(0 0 0 50%)';handle.style.left='50%';
}
const modal=document.querySelector('#modal'),modalBody=document.querySelector('#modalBody');document.addEventListener('click',e=>{const t=e.target.closest('.open-modal');if(!t)return;if(t.dataset.type==='wechat'){modalBody.innerHTML='<div class="wechat-modal"><img src="assets/images/contact/wechat-qr.webp" alt="刘多奎的微信二维码"><h3>微信 · cbjr4212</h3><p>扫描二维码添加好友</p></div>';modal.showModal();return}if(t.dataset.type==='model'){modalBody.innerHTML=`<div class="model-modal"><img src="${t.dataset.src}" alt="${t.dataset.name} 模型封面"><div><small>CIVITAI · STYLE MODEL</small><h3>${t.dataset.name}</h3><a href="${t.dataset.link}" target="_blank" rel="noreferrer">查看模型详情 ↗</a></div></div>`;modal.showModal();return}if(t.dataset.type==='gallery'){modalBody.innerHTML=`<div class="gallery-modal"><img src="${t.dataset.src}" alt="${t.dataset.name}"><p>${t.dataset.name}</p></div>`;modal.showModal();return}if(t.dataset.type==='video'){modalBody.innerHTML=`<div class="video-modal"><div class="player-wrap"><iframe src="https://open.douyin.com/player/video?vid=${t.dataset.videoId}&autoplay=0" title="${t.dataset.name}" frameborder="0" referrerpolicy="unsafe-url" allowfullscreen></iframe></div><div class="video-modal-info"><small>DOUYIN · OFFICIAL PLAYER</small><h3>${t.dataset.name}</h3><p>如播放器受浏览器或地区策略限制，请在抖音中打开原视频。</p><a href="${t.dataset.link}" target="_blank" rel="noreferrer">前往抖音观看 ↗</a></div></div>`;modal.showModal();return}if(t.dataset.type==='honor'){modalBody.innerHTML=`<div class="honor-modal"><img src="${t.dataset.src}" alt="${t.dataset.name}"><p>${t.dataset.name}</p></div>`;modal.showModal();return}});document.querySelector('.close').onclick=()=>{modal.close();modalBody.innerHTML=''};modal.onclick=e=>{if(e.target===modal){modal.close();modalBody.innerHTML=''}};
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')}),{threshold:.07});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.addEventListener('pointermove',e=>{const glow=document.querySelector('.glow');glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
