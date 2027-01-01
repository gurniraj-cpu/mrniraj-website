(function(){
  var els=[].slice.call(document.querySelectorAll('.nx-rev'));
  if(!('IntersectionObserver' in window)){
    els.forEach(function(e){e.classList.add('in')});
  }else{
    var io=new IntersectionObserver(function(ent){
      ent.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } });
    },{threshold:.12});
    els.forEach(function(e){io.observe(e)});
  }
  var nums=[].slice.call(document.querySelectorAll('[data-count]'));
  function run(el){
    var to=+el.getAttribute('data-count'), t0=null, dur=1400;
    function step(ts){
      if(!t0)t0=ts;
      var p=Math.min((ts-t0)/dur,1);
      var v=Math.floor(to*(1-Math.pow(1-p,3)));
      el.textContent=v.toLocaleString('en-IN');
      if(p<1){requestAnimationFrame(step);} else {el.textContent=to.toLocaleString('en-IN');}
    }
    requestAnimationFrame(step);
  }
  if('IntersectionObserver' in window){
    var io2=new IntersectionObserver(function(ent){
      ent.forEach(function(x){ if(x.isIntersecting){ run(x.target); io2.unobserve(x.target); } });
    },{threshold:.4});
    nums.forEach(function(e){io2.observe(e)});
  }else{ nums.forEach(run); }
  document.querySelectorAll('.nx-topic').forEach(function(a){
    a.addEventListener('click',function(){
      var c=a.getAttribute('data-c');
      var chip=document.querySelector('.chip[data-c="'+c+'"]');
      if(chip){ chip.click(); }
    });
  });
})();
