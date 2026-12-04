
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildSummary(){
  var title=document.getElementById('title').value.trim()||'Book';
  var author=document.getElementById('author').value.trim()||'';
  var ideas=[1,2,3].map(function(i){return document.getElementById('i'+i).value.trim();}).filter(function(x){return x;});
  var rating=document.getElementById('rating').value||'';
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">BOOK SUMMARY — '+title+(author?' by '+author:'')+'</h3>'
    +ideas.map(function(x,i){return '<p><b>Idea '+(i+1)+':</b> '+x+'</p>';}).join('')
    +(rating?'<p><b>Rating:</b> '+rating+' / 5</p>':'');
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
