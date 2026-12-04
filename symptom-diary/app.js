
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function SY(){try{return JSON.parse(localStorage.getItem('wt_symptoms')||'[]');}catch(e){return [];}}
function addSymptom(){var s=document.getElementById('symptom').value.trim();
  if(!s){alert('Enter a symptom.');return;}
  var d=SY(); d.push({d:document.getElementById('date').value||new Date().toLocaleDateString(), s:s, sev:+document.getElementById('sev').value||0, n:document.getElementById('notes').value});
  localStorage.setItem('wt_symptoms', JSON.stringify(d));
  document.getElementById('symptom').value=''; document.getElementById('notes').value=''; renderSY();}
function clearSymptoms(){if(confirm('Clear the whole diary?')){localStorage.removeItem('wt_symptoms'); renderSY();}}
function renderSY(){var d=SY();
  var avg=d.length?d.reduce(function(s,x){return s+x.sev;},0)/d.length:0;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+d.length+' entr'+(d.length===1?'y':'ies')+' — average severity <b>'+avg.toFixed(1)+'/10</b></h3>'
    +d.map(function(x){return '<p>'+x.d+' — '+x.s+' ('+x.sev+'/10)'+(x.n?' — '+x.n:'')+'</p>';}).join('');
  document.getElementById('out').style.display='block';}
renderSY();
