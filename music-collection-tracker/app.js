
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadAlbums(){try{return JSON.parse(localStorage.getItem('wt_albums')||'[]');}catch(e){return [];}}
function countAlbums(){return loadAlbums().length;}
function addAlbum(){
  var artist=document.getElementById('artist').value.trim();
  var album=document.getElementById('album').value.trim();
  if(!artist||!album){alert('Fill in artist and album.');return;}
  var list=loadAlbums(); list.push({artist:artist, album:album});
  localStorage.setItem('wt_albums', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>MUSIC COLLECTION</h3><p style="font-size:24px">'+list.length+' album(s) in your collection.</p><p>Latest: '+artist+' — '+album+'.</p>';
  document.getElementById('out').style.display='block';
}
