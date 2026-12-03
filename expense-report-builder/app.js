
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function ER(){try{return JSON.parse(localStorage.getItem('wt_exp_report')||'[]');}catch(e){return [];}}
function addExpR(){var d=document.getElementById('edate').value, s=document.getElementById('edesc').value.trim();
  var a=+document.getElementById('eamt').value||0;
  if(!s||!a){alert('Enter a description and amount.');return;}
  var e=ER(); e.push({d:d||new Date().toLocaleDateString(), s:s, c:document.getElementById('ecat').value, a:a});
  localStorage.setItem('wt_exp_report', JSON.stringify(e));
  document.getElementById('edesc').value=''; document.getElementById('eamt').value=''; buildReport();}
function buildReport(){var e=ER(), total=e.reduce(function(s,x){return s+x.a;},0), byCat={};
  e.forEach(function(x){byCat[x.c]=(byCat[x.c]||0)+x.a;});
  document.getElementById('preview').innerHTML='<h3>EXPENSE REPORT</h3><p><b>Employee:</b> '+(document.getElementById('emp').value||'—')+'<br><b>Company:</b> '+(document.getElementById('co').value||'—')+'<br><b>Date:</b> '+new Date().toLocaleDateString()+'</p><table><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th></tr>'
    +e.map(function(x){return '<tr><td>'+x.d+'</td><td>'+x.s+'</td><td>'+x.c+'</td><td>$'+x.a.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</td></tr>';}).join('')
    +'</table><p>'+Object.keys(byCat).map(function(c){return c+': $'+byCat[c].toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});}).join(' • ')+'</p><p style="font-size:24px;margin:12px 0 0"><b>Total to reimburse: $'+total.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})+'</b></p>';
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';}
