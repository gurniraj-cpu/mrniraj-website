(function(){
  var BASE='https://gurniraj-cpu.github.io/mrniraj-website/';
  var V=window.V||[];
  var byId={}; for(var i=0;i<V.length;i++) byId[V[i][0]]=V[i];
  function enc(s){return encodeURIComponent(s)}
  function vurl(id){return BASE+'video.html?v='+id}
  function shareRow(id,title){
    var u=enc(vurl(id)), t=enc(title+' | MR NIRAJ');
    return '<div class="sh">'+
      '<a class="wa" target="_blank" rel="noopener" href="https://wa.me/?text='+t+'%20'+u+'">WhatsApp</a>'+'<a class="vm" target="_blank" rel="noopener" href="https://vidmate.com/">Vidmate</a>'+
      '<a class="ig" target="_blank" rel="noopener" href="https://www.instagram.com/mr.niraj.explains/">Instagram</a>'+
      '<a class="sn" target="_blank" rel="noopener" href="https://www.snapchat.com/add/mr.niraj.explains">Snapchat</a>'+
      '<button data-cp="'+vurl(id)+'">Copy</button></div>';
  }
  var grid=document.getElementById('grid');
  if(grid){
    var cards=[].slice.call(grid.querySelectorAll('.card'));
    cards.forEach(function(a){
      var m=a.getAttribute('href')||'', id=m.split('youtu.be/')[1]||'';
      var t=a.getAttribute('data-title')||'';
      var w=document.createElement('div'); w.className='cw';
      a.parentNode.insertBefore(w,a); w.appendChild(a);
      w.insertAdjacentHTML('beforeend', shareRow(id, t));
    });
    grid.addEventListener('click',function(e){
      var b=e.target.closest('[data-cp]'); if(!b)return;
      navigator.clipboard&&navigator.clipboard.writeText(b.getAttribute('data-cp'));
      b.textContent='Copied'; setTimeout(function(){b.textContent='Copy'},1500);
    });
  }
  var POP=['l40Wc204iVU','m3pdj2tLjTk','Qxpm7Sfj8rE','1GQ19ylYKdc','2t2LXe43kx0','3Sfmc-8twac'];
  var vsec=document.getElementById('videos');
  if(vsec&&POP.length){
    var html='<section id="popular"><div class="wrap"><h2>Sabse zyada dekhi gayi</h2><p class="sub">Channel ki top videos — ek nazar daalo.</p><div class="pop">';
    POP.forEach(function(id){ var v=byId[id]; if(!v)return;
      html+='<a href="video.html?v='+id+'"><img loading="lazy" src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt=""><h3>'+v[1].replace(/</g,'&lt;')+'</h3></a>';
    });
    html+='</div></div></section>';
    vsec.insertAdjacentHTML('beforebegin', html);
  }
  var csec=document.getElementById('community');
  if(csec){
    var opts=['Punjab ke true crime cases','Indian history ke bade kahani','Current affairs aur explainers','Science aur economy'];
    var ph='<div class="wrap" style="padding-bottom:10px"><h2>Poll — agla video kis par?</h2><div class="poll" id="poll"><h3>Aapko kis topic ke videos sabse zyada pasand hain?</h3>';
    opts.forEach(function(o,i){ph+='<button data-i="'+i+'">'+o+'</button>'});
    ph+='<div class="res" id="pollres"></div></div></div>';
    csec.insertAdjacentHTML('beforebegin', ph);
    var poll=document.getElementById('poll'), pres=document.getElementById('pollres');
    var KEY='mrniraj_poll_v1';
    function draw(){
      var d={}; try{d=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
      var total=0; for(var k in d) total+=d[k];
      var mine=localStorage.getItem(KEY+'_me');
      var out='';
      opts.forEach(function(o,i){
        var c=d[i]||0, pc=total?Math.round(c*100/total):0;
        out+='<div class="res"><b>'+o+'</b> — '+pc+'%'+(String(mine)===String(i)?' (aapka vote)':'')+'<div class="bar"><i style="width:'+pc+'%"></i></div></div>';
      });
      pres.innerHTML=out+(total?'Total votes: '+total:'');
    }
    poll.addEventListener('click',function(e){
      var b=e.target.closest('button[data-i]'); if(!b)return;
      if(localStorage.getItem(KEY+'_me')!==null) return;
      var d={}; try{d=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
      var i=b.getAttribute('data-i'); d[i]=(d[i]||0)+1;
      try{localStorage.setItem(KEY,JSON.stringify(d)); localStorage.setItem(KEY+'_me',i)}catch(e){}
      draw();
    });
    draw();
  }
})();

/* Counts sync from window.V */
(function(){
  var V=window.V||[]; if(!V.length) return;
  var total=V.length, shorts=0, byc={};
  for(var i=0;i<V.length;i++){var k=V[i][3]||'Other'; byc[k]=(byc[k]||0)+1; if(k==='Shorts') shorts++;}
  var long=total-shorts;
  var st=document.querySelectorAll('.stats .stat b');
  if(st[0]) st[0].textContent=total;
  var nst=document.querySelectorAll('.nx-stat');
  for(var j=0;j<nst.length;j++){
    var el=nst[j], lbl=el.querySelector('.nx-lbl'), num=el.querySelector('.nx-num');
    if(!lbl||!num) continue; var t=lbl.textContent||'';
    if(/Total videos/i.test(t)) num.textContent=total;
    else if(/Long documentaries/i.test(t)) num.textContent=long;
    else if(/Shorts/i.test(t)) num.textContent=shorts;
  }
  var chips=document.querySelectorAll('.chip');
  for(var a=0;a<chips.length;a++){
    var c=chips[a].getAttribute('data-c'); var b=chips[a].querySelector('b');
    if(c&&c!=='all'&&b&&byc[c]!=null) b.textContent=byc[c];
  }
  var tp=document.querySelectorAll('.nx-topic');
  for(var q=0;q<tp.length;q++){
    var cc=tp[q].getAttribute('data-c'); var cnt=tp[q].querySelector('.nx-count');
    if(cc&&cnt&&byc[cc]!=null) cnt.textContent=byc[cc]+' videos';
  }
  (function walk(n){
    for(var i=0;i<n.childNodes.length;i++){
      var ch=n.childNodes[i];
      if(ch.nodeType===3){ if(ch.nodeValue.indexOf('414')>-1) ch.nodeValue=ch.nodeValue.replace(/414/g,total); }
      else if(ch.nodeName!=='SCRIPT'&&ch.nodeName!=='STYLE') walk(ch);
    }
  })(document.body);
})();
