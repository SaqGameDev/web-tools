
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function loadBooks(){try{return JSON.parse(localStorage.getItem('wt_books')||'[]');}catch(e){return [];}}
function countBooks(){return loadBooks().length;}
function addBook(){
  var title=document.getElementById('title').value.trim();
  var author=document.getElementById('author').value.trim();
  if(!title||!author){alert('Fill in title and author.');return;}
  var list=loadBooks(); list.push({title:title, author:author});
  localStorage.setItem('wt_books', JSON.stringify(list));
  document.getElementById('out').innerHTML='<h3>BOOK COLLECTION</h3><p style="font-size:24px">'+list.length+' book(s) on your shelf.</p><p>Latest: '+title+' by '+author+'.</p>';
  document.getElementById('out').style.display='block';
}
