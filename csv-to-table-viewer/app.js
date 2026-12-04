
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function csvToTable(csv){
  var rows=csv.trim().split('\n').map(function(r){return r.split(',');});
  var html='<table><tr>'+rows[0].map(function(c){return '<th>'+c.trim()+'</th>';}).join('')+'</tr>';
  rows.slice(1).forEach(function(r){html+='<tr>'+r.map(function(c){return '<td>'+c.trim()+'</td>';}).join('')+'</tr>';});
  return html+'</table>';
}
function showCsvTable(){
  var csv=document.getElementById('input').value;
  if(!csv.trim()){alert('Paste some CSV.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">TABLE</h3>'+csvToTable(csv);
  document.getElementById('out').style.display='block';
}
