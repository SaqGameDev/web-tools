
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function BX(){try{return JSON.parse(localStorage.getItem('wt_boxes')||'[]');}catch(e){return [];}}
function findBox(boxes, query){var q=query.toLowerCase(); return boxes.filter(function(b){return b.items.toLowerCase().indexOf(q)>=0||b.box.toLowerCase().indexOf(q)>=0;});}
function addBox(){var box=document.getElementById('box').value.trim();
  var items=document.getElementById('items').value.trim();
  if(!box||!items){alert('Enter a box label and what is inside.');return;}
  var a=BX(); a.push({box:box, items:items});
  localStorage.setItem('wt_boxes', JSON.stringify(a));
  document.getElementById('box').value=''; document.getElementById('items').value=''; renderBoxes();}
function searchBoxes(){var q=document.getElementById('search').value.trim();
  if(!q){alert('Enter what to search for.');return;}
  var found=findBox(BX(), q);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">STORAGE SEARCH — "'+q+'"</h3>'
    +(found.length?found.map(function(b){return '<p><b>'+b.box+':</b> '+b.items+'</p>';}).join(''):'<p>Not in any box you logged.</p>');
  document.getElementById('out').style.display='block';}
function clearBoxes(){if(confirm('Clear all boxes?')){localStorage.removeItem('wt_boxes'); renderBoxes();}}
function renderBoxes(){var a=BX();
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">STORAGE INVENTORY — '+a.length+' box(es)</h3>'
    +a.map(function(b){return '<p><b>'+b.box+':</b> '+b.items+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderBoxes();
