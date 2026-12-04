
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function GP(){try{return JSON.parse(localStorage.getItem('wt_grid')||'[]');}catch(e){return [];}}
function addPost(){var c=document.getElementById('caption').value.trim();
  if(!c){alert('Enter a caption first.');return;}
  var a=GP(); if(a.length>=9){alert('The grid holds 9 posts. Clear it to start again.');return;}
  a.push({c:c, color:document.getElementById('color').value});
  localStorage.setItem('wt_grid', JSON.stringify(a));
  document.getElementById('caption').value=''; renderGrid();}
function clearGrid(){if(confirm('Clear the whole grid?')){localStorage.removeItem('wt_grid'); renderGrid();}}
function renderGrid(){var a=GP();
  var cells='';
  for(var i=0;i<9;i++){var p=a[i];
    cells+=p?'<div style="background:'+p.color+';color:#fff;aspect-ratio:1;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;font-size:12px">'+p.c+'</div>'
            :'<div style="border:1px dashed #ccc;aspect-ratio:1;display:flex;align-items:center;justify-content:center;color:#999">Empty</div>';
  }
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">INSTAGRAM GRID — '+a.length+' of 9 planned</h3>'
    +'<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-width:320px">'+cells+'</div>';
  document.getElementById('out').style.display='block';}
renderGrid();
