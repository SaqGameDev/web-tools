
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function RL(){try{return JSON.parse(localStorage.getItem('wt_reading')||'[]');}catch(e){return [];}}
function m(v,a,b){return v.toLocaleString('en-US',{minimumFractionDigits:a,maximumFractionDigits:b});}
function totalPages(books){return books.reduce(function(n,b){return n+b.pages;},0);}
function addBook(){var book=document.getElementById('book').value.trim();
  var pages=parseInt(document.getElementById('pages').value,10);
  if(!book||!pages){alert('Enter a book title and pages.');return;}
  var a=RL(); a.push({book:book, pages:pages});
  localStorage.setItem('wt_reading', JSON.stringify(a));
  document.getElementById('book').value=''; document.getElementById('pages').value=''; renderBooks();}
function clearBooks(){if(confirm('Clear the whole log?')){localStorage.removeItem('wt_reading'); renderBooks();}}
function renderBooks(){var a=RL();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">READING LOG — '+a.length+' book(s), '+m(totalPages(a),0,0)+' pages</h3>'
    +a.map(function(b){return '<p>'+b.book+' — '+b.pages+' pages</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBooks();
