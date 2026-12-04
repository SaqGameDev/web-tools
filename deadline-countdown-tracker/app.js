
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function countDown(){
  var name=document.getElementById('name').value.trim()||'Deadline';
  var d=document.getElementById('deadline').value;
  if(!d){alert('Enter a deadline date.');return;}
  var now=new Date(); var dl=new Date(d+'T23:59:59');
  var ms=dl-now, days=Math.floor(ms/86400000);
  var hours=Math.floor(ms%86400000/3600000);
  document.getElementById('out').innerHTML='<h3>'+name+'</h3><p style="font-size:24px"><b>'+days+' days, '+hours+' hours left</b></p>'
    +(days<0?'<p>The deadline has passed.</p>':days<=7?'<p>Final week — finish it now.</p>':'<p>'+Math.floor(days/7)+' week(s) to go.</p>');
  document.getElementById('out').style.display='block';
}
