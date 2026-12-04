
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
  var month=parseInt(document.getElementById('month').value,10);
  var year=parseInt(document.getElementById('year').value,10)||2026;
  var title=document.getElementById('title').value.trim()||'Calendar';
  var days=new Date(year, month+1, 0).getDate();
  var first=new Date(year, month, 1).getDay();
  var names=['January','February','March','April','May','June','July','August','September','October','November','December'];
  var cells='';
  ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(function(d){cells+='<div style="font-weight:bold;text-align:center;padding:4px">'+d+'</div>';});
  for(var i=0;i<first;i++){cells+='<div></div>';}
  for(var d=1;d<=days;d++){cells+='<div style="border:1px solid #ddd;padding:8px;text-align:center">'+d+'</div>';}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+title+' — '+names[month]+' '+year+'</h3>'
    +'<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;max-width:420px">'+cells+'</div>';
  document.getElementById('out').style.display='block';
  document.getElementById('printBtn').style.display='inline-block';
}
