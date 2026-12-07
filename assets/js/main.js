(function(){
  'use strict';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.querySelector('.bar'), pbar=document.getElementById('bar');
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(pbar) pbar.style.transform='scaleX('+Math.min(h>0?scrollY/h:0,1)+')';
    if(bar) bar.classList.toggle('on',scrollY>8);
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var h1=document.querySelector('.hero__h');
  if(h1) requestAnimationFrame(function(){h1.classList.add('in')});

  var rev=$$('.reveal');
  if(!('IntersectionObserver' in window)||reduce){rev.forEach(function(e){e.classList.add('in')})}
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{rootMargin:'0px 0px -6% 0px',threshold:.1});
    rev.forEach(function(e){io.observe(e)});
  }

  $$('.ledger__row').forEach(function(row){
    var btn=row.querySelector('button');
    btn.addEventListener('click',function(){
      var open=row.classList.contains('open');
      $$('.ledger__row').forEach(function(o){o.classList.remove('open');var b=o.querySelector('button');if(b)b.setAttribute('aria-expanded','false')});
      if(!open){row.classList.add('open');btn.setAttribute('aria-expanded','true')}
    });
  });

  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(!id||id.length<2)return;
      var t=document.querySelector(id); if(!t)return;
      e.preventDefault();
      scrollTo({top:t.getBoundingClientRect().top+scrollY-70,behavior:reduce?'auto':'smooth'});
    });
  });
})();
