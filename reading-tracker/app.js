
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BK(){try{return JSON.parse(localStorage.getItem('wt_books')||'[]');}catch(e){return [];}}
function m(n,mn,mx){return n.toLocaleString('en-US',{minimumFractionDigits:mn,maximumFractionDigits:mx});}
function addBook(){var b=document.getElementById('book').value.trim(), total=+document.getElementById('total').value||0, page=+document.getElementById('page').value||0;
  if(!b||!total){alert('Enter a book and total pages.');return;}
  var books=BK(); var found=books.find(function(x){return x.b===b;});
  if(found){found.total=total; found.page=page;} else {books.push({b:b, total:total, page:page});}
  localStorage.setItem('wt_books', JSON.stringify(books)); renderBK();}
function clearBooks(){if(confirm('Clear all books?')){localStorage.removeItem('wt_books'); renderBK();}}
function renderBK(){var books=BK();
  document.getElementById('out').innerHTML='<h3>'+books.length+' book(s) on the go</h3>'
    +books.map(function(x){var pct=Math.min(100,Math.round(x.page/x.total*100)); return '<p><b>'+x.b+'</b> — page '+m(x.page,0,0)+' of '+m(x.total,0,0)+' (<span style="font-size:26px">'+pct+'%</span>) — '+m(x.total-x.page,0,0)+' pages left</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBK();
