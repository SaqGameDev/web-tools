
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function VT(){try{return JSON.parse(localStorage.getItem('wt_vits')||'[]');}catch(e){return [];}}
function addVit(){var v=document.getElementById('vit').value.trim();
  if(!v){alert('Enter a vitamin name.');return;}
  var d=VT(); d.push({v:v, taken:false}); localStorage.setItem('wt_vits', JSON.stringify(d));
  document.getElementById('vit').value=''; renderVT();}
function clearVits(){if(confirm('Clear all vitamins?')){localStorage.removeItem('wt_vits'); renderVT();}}
function renderVT(){var d=VT();
  var taken=d.filter(function(x){return x.taken;}).length;
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+taken+' of '+d.length+' taken today</p>'
    +d.map(function(x,i){return '<p><label><input type="checkbox" class="vitc" data-i="'+i+'" style="width:auto" aria-label="Vitamin taken: '+x.v+'" '+(x.taken?'checked':'')+'> '+x.v+'</label></p>';}).join('');
  document.getElementById('out').style.display='block';
  document.querySelectorAll('.vitc').forEach(function(box){box.addEventListener('change',function(){var dd=VT(); dd[+box.getAttribute('data-i')].taken=box.checked; localStorage.setItem('wt_vits', JSON.stringify(dd)); renderVT();});});
}
renderVT();
