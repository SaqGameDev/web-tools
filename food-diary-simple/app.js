
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FD(){try{return JSON.parse(localStorage.getItem('wt_food_diary')||'[]');}catch(e){return [];}}
function addDiary(){var w=document.getElementById('what').value.trim();
  if(!w){alert('Enter what you ate.');return;}
  var d=FD(); d.push({t:document.getElementById('when').value, w:w, f:document.getElementById('feel').value});
  localStorage.setItem('wt_food_diary', JSON.stringify(d));
  document.getElementById('what').value=''; renderFD();}
function clearDiary(){if(confirm('Clear the whole diary?')){localStorage.removeItem('wt_food_diary'); renderFD();}}
function renderFD(){var d=FD();
  document.getElementById('out').innerHTML='<p style="font-size:24px;font-weight:700;margin:12px 0 4px">'+d.length+' entr'+(d.length===1?'y':'ies')+' today</p>'
    +d.map(function(x){return '<p>'+x.t+' — '+x.w+' — '+x.f+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderFD();
