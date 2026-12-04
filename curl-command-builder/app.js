
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function buildCurl(method, url, body){
  var q=String.fromCharCode(39);
  var cmd='curl -X '+method+' '+url;
  if(body){cmd+=' -H "Content-Type: application/json" -d '+q+body+q;}
  return cmd;
}
function buildCurlUI(){
  var method=document.getElementById('method').value;
  var url=document.getElementById('url').value.trim();
  var body=document.getElementById('body').value.trim();
  if(!url){alert('Fill in the URL.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">CURL COMMAND</h3><pre>'+buildCurl(method, url, body)+'</pre>';
  document.getElementById('out').style.display='block';
}
