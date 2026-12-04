
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildCalendar(){
  var v=document.getElementById('month').value;
  if(!v){alert('Pick a month.');return;}
  var parts=v.split('-'); var y=+parts[0], m=+parts[1]-1;
  var first=new Date(y,m,1).getDay();
  var days=new Date(y,m+1,0).getDate();
  var names=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  var html='<table style="width:100%;border-collapse:collapse"><tr>'+names.map(function(n){return '<th style="border:1px solid var(--line);padding:4px">'+n+'</th>';}).join('')+'</tr><tr>';
  for(var i=0;i<first;i++){html+='<td style="border:1px solid var(--line);padding:8px"></td>';}
  for(var d=1;d<=days;d++){var col=(first+d-1)%7; if(d>1&&col===0){html+='</tr><tr>';} html+='<td style="border:1px solid var(--line);padding:8px;vertical-align:top;height:48px"><b>'+d+'</b></td>';}
  html+='</tr></table>';
  var monthName=new Date(y,m,1).toLocaleString('en-US',{month:'long', year:'numeric'});
  document.getElementById('preview').innerHTML='<h3 style="font-size:24px">'+monthName+'</h3>'+html;
  document.getElementById('preview').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
