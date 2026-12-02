
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var ZONES={'PKT (Pakistan, UTC+5)':5,'IST (India, UTC+5:30)':5.5,'GST (UAE, UTC+4)':4,'GMT (UK, UTC+0)':0,'CET (Europe, UTC+1)':1,'EST (US East, UTC-5)':-5,'CST (US Central, UTC-6)':-6,'PST (US West, UTC-8)':-8,'JST (Japan, UTC+9)':9,'AEDT (Sydney, UTC+11)':11};
(function(){var mz=document.getElementById('myzone');
  mz.innerHTML=Object.keys(ZONES).map(function(z){return '<option'+(z.indexOf('PKT')===0?' selected':'')+'>'+z+'</option>';}).join('');
  document.getElementById('guests').innerHTML=Object.keys(ZONES).map(function(z){
    return '<label style="display:inline-block;margin:0 14px 8px 0"><input type="checkbox" class="gz" value="'+z+'" style="width:auto"'+(z.indexOf('GMT')===0||z.indexOf('EST')===0?' checked':'')+'> '+z+'</label>';}).join('');
  var d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset());
  document.getElementById('mtime').value=d.toISOString().slice(0,16);})();
function fmt(date){return date.toLocaleString([], {weekday:'short', hour:'2-digit', minute:'2-digit'});}
function planMeeting(){
  var local=document.getElementById('mtime').value; if(!local){alert('Pick a time first.');return;}
  var base=new Date(local); var myOff=ZONES[document.getElementById('myzone').value];
  var utc=base.getTime()-myOff*3600000;
  var rows='<tr><th>Person</th><th>Their local time</th></tr><tr><td><b>You</b></td><td>'+fmt(base)+'</td></tr>';
  document.querySelectorAll('.gz:checked').forEach(function(c){
    var t=new Date(utc+ZONES[c.value]*3600000);
    rows+='<tr><td>'+c.value+'</td><td>'+fmt(t)+'</td></tr>';});
  document.getElementById('out').innerHTML='<table>'+rows+'</table><p class="muted">Tip: if a guest time falls outside 9am–6pm their time, try another slot.</p>';
  document.getElementById('out').style.display='block';
}
