/* Project pages: particles, split title, counters/bars, reveal, spotlight */
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // opener word letters
  document.querySelectorAll('#opener .op-word').forEach(w=>{
    const t=w.textContent; w.textContent='';
    [...t].forEach((ch,i)=>{const s=document.createElement('span');s.textContent=ch===' '?'\u00A0':ch;s.style.animationDelay=(i*0.045)+'s';w.appendChild(s);});
  });
  // split h1 plain-text nodes (keep .grad span intact)
  const h1=document.querySelector('h1');
  if(h1&&!reduce){
    [...h1.childNodes].forEach(node=>{
      if(node.nodeType!==3||!node.textContent.trim())return;
      const frag=document.createDocumentFragment();
      [...node.textContent].forEach((ch,i)=>{const s=document.createElement('span');s.className='ch';s.textContent=ch===' '?'\u00A0':ch;s.style.animationDelay=(1.45+i*0.04)+'s';frag.appendChild(s);});
      node.replaceWith(frag);
    });
  }
  // particles (same as home)
  const cvs=document.getElementById('bgc');
  if(cvs&&!reduce){
    const c=cvs.getContext('2d');const rsz=()=>{cvs.width=innerWidth;cvs.height=innerHeight};rsz();addEventListener('resize',rsz);
    const pts=Array.from({length:70},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));
    (function draw(){c.clearRect(0,0,cvs.width,cvs.height);
      pts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>cvs.width)p.vx*=-1;if(p.y<0||p.y>cvs.height)p.vy*=-1;
        c.beginPath();c.arc(p.x,p.y,1.5,0,7);c.fillStyle='rgba(100,255,218,.5)';c.fill();});
      for(let a=0;a<pts.length;a++)for(let b=a+1;b<pts.length;b++){const dx=pts[a].x-pts[b].x,dy=pts[a].y-pts[b].y,d=Math.hypot(dx,dy);
        if(d<140){c.beginPath();c.moveTo(pts[a].x,pts[a].y);c.lineTo(pts[b].x,pts[b].y);c.strokeStyle=`rgba(100,255,218,${(1-d/140)*.22})`;c.stroke();}}
      requestAnimationFrame(draw);})();
  }
  // progress + reveal + bars/counters
  const bar=document.getElementById('scroll-progress');
  addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.width=(m>0?scrollY/m*100:0)+'%';},{passive:true});
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;e.target.classList.add('vis');
    e.target.querySelectorAll('.fill').forEach(f=>f.style.width=f.dataset.w+'%');
    e.target.querySelectorAll('[data-count]').forEach(n=>{
      const target=+n.dataset.count,suffix=n.dataset.suffix||'';let cur=0;
      const iv=setInterval(()=>{cur+=target/45;if(cur>=target){cur=target;clearInterval(iv);}n.textContent=Math.round(cur)+suffix;},30);
    });
    io.unobserve(e.target);
  }),{threshold:.18});
  document.querySelectorAll('.card,.metrics').forEach((el,i)=>{el.style.transitionDelay=(i%3)*0.09+'s';io.observe(el);});
  // spotlight follow
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    document.querySelectorAll('.card').forEach(card=>card.addEventListener('mousemove',e=>{
      const r=card.getBoundingClientRect();
      card.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
      card.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
    }));
  }
})();
