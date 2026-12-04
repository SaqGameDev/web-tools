
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function FP(){try{return JSON.parse(localStorage.getItem('wt_floorplan')||'[]');}catch(e){return [];}}
function roomArea(w, l){return Math.round(w*l*100)/100;}
function addRoom(){var name=document.getElementById('room').value.trim();
  var w=parseFloat(document.getElementById('width').value), l=parseFloat(document.getElementById('length').value);
  if(!name||!w||!l){alert('Enter a room name, width and length.');return;}
  var a=FP(); a.push({name:name, w:w, l:l, color:document.getElementById('color').value});
  localStorage.setItem('wt_floorplan', JSON.stringify(a));
  document.getElementById('room').value=''; renderPlan();}
function clearPlan(){if(confirm('Clear the whole plan?')){localStorage.removeItem('wt_floorplan'); renderPlan();}}
function renderPlan(){var a=FP();
  var total=a.reduce(function(n,r){return n+roomArea(r.w, r.l);},0);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">FLOOR PLAN — '+a.length+' room(s), '+total+' sq m total</h3>'
    +a.map(function(r){return '<p><span style="display:inline-block;width:16px;height:16px;background:'+r.color+';border:1px solid #999"></span> <b>'+r.name+':</b> '+r.w+'m x '+r.l+'m = '+roomArea(r.w, r.l)+' sq m</p>';}).join('');
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display=a.length?'inline-block':'none';}
renderPlan();
