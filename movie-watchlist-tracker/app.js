
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadMovies(){try{return JSON.parse(localStorage.getItem('wt_movies')||'[]');}catch(e){return [];}}
function countMovies(){return loadMovies().length;}
function addMovie(){
  var title=document.getElementById('title').value.trim();
  var year=document.getElementById('year').value.trim();
  if(!title||!year){alert('Fill in movie and year.');return;}
  var list=loadMovies(); list.push({title:title, year:year});
  localStorage.setItem('wt_movies', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>WATCHLIST</h3><p style="font-size:24px">'+list.length+' movie(s) to watch.</p><p>Latest: '+title+' ('+year+').</p>';
  document.getElementById('out').style.display='block';
}
