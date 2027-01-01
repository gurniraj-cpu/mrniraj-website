(function(){
  var V = window.V || [];
  var grid = document.getElementById('grid');
  var out = [];
  for (var i = 0; i < V.length; i++) {
    var id = V[i][0], t = V[i][1], d = V[i][2], c = V[i][3];
    var safeT = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    out.push('<a class="card" href="https://youtu.be/' + id + '" target="_blank" rel="noopener" data-cat="' + c + '" data-title="' + safeT.toLowerCase() + '"><div class="thumb"><img loading="lazy" src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg?v=2" alt="" width="480" height="360"><span class="dur">' + d + '</span><span class="play" aria-hidden="true">&#9654;</span></div><div class="ct"><span class="tag">' + c + '</span><h3>' + safeT + '</h3></div></a>');
  }
  grid.innerHTML = out.join('');
  var cards=[].slice.call(grid.children),
      q=document.getElementById('q'), more=document.getElementById('more'),
      chips=[].slice.call(document.querySelectorAll('.chip'));
  var cat='all', shown=9999;
  function apply(){
    var t=q.value.trim().toLowerCase(), n=0;
    cards.forEach(function(c){
      var ok=(cat==='all'||c.dataset.cat===cat)&&(!t||c.dataset.title.indexOf(t)>-1);
      var vis=ok&&n<shown; if(ok)n++;
      c.style.display=vis?'':'none';
    });
    more.style.display=(n>shown)?'':'none';
  }
  chips.forEach(function(ch){ch.addEventListener('click',function(){
    chips.forEach(function(x){x.classList.remove('on')});
    ch.classList.add('on'); cat=ch.dataset.c; shown=9999; apply();
  })});
  more.addEventListener('click',function(){shown+=24;apply();});
  q.addEventListener('input',function(){shown=9999;apply();});
  apply();
  var KP='mrniraj_posts_v1', KC='mrniraj_comments_v1', OWN='mrniraj_owner', PASS='niraj123';
  function ls(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return []}}
  function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function when(t){var d=new Date(t);return d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})+' · '+d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}
  var posts=ls(KP);
  if(!posts.length){posts=[{t:Date.now(),text:'Welcome to MR NIRAJ — naye video aur updates yahin post honge.'}];}
  var postsEl=document.getElementById('posts');
  function drawPosts(){
    postsEl.innerHTML=posts.map(function(p){
      return '<div class="post"><div class="who">MR NIRAJ <span class="when">'+when(p.t)+'</span></div><p>'+esc(p.text)+'</p></div>';
    }).join('');
  }
  drawPosts();
  var ownerBtn=document.getElementById('ownerBtn'), postForm=document.getElementById('postForm'),
      postText=document.getElementById('postText'), postBtn=document.getElementById('postBtn'), logoutBtn=document.getElementById('logoutBtn');
  function isOwner(){return localStorage.getItem(OWN)==='1';}
  function syncOwner(){
    if(isOwner()){ownerBtn.style.display='none'; postForm.style.display='';}
    else {ownerBtn.style.display=''; postForm.style.display='none';}
  }
  syncOwner();
  ownerBtn.addEventListener('click',function(){
    var p=prompt('Owner passcode daalo:');
    if(p===PASS){localStorage.setItem(OWN,'1');syncOwner();}
    else if(p!==null){alert('Galat passcode');}
  });
  logoutBtn.addEventListener('click',function(){localStorage.removeItem(OWN);syncOwner();});
  postBtn.addEventListener('click',function(){
    var t=postText.value.trim(); if(!t)return;
    posts.unshift({t:Date.now(),text:t}); sv(KP,posts); postText.value=''; drawPosts();
  });
  var cmts=ls(KC), clist=document.getElementById('clist');
  function drawCmts(){
    if(!cmts.length){clist.innerHTML='<div class="comment"><p>Abhi koi comment nahi — pehla comment aap karo.</p></div>';return;}
    clist.innerHTML=cmts.map(function(c){
      return '<div class="comment"><b>'+esc(c.n||'Guest')+'</b><span class="when">'+when(c.t)+'</span><p>'+esc(c.x)+'</p></div>';
    }).join('');
  }
  drawCmts();
  document.getElementById('cbtn').addEventListener('click',function(){
    var n=document.getElementById('cname').value.trim()||'Guest', x=document.getElementById('ctext').value.trim();
    if(!x)return;
    cmts.unshift({n:n,x:x,t:Date.now()}); sv(KC,cmts); document.getElementById('ctext').value=''; drawCmts();
  });
})();
