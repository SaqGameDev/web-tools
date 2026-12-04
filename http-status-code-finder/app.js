
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var HTTP_STATUS={200:'OK — the request worked.',201:'Created — a new resource was made.',204:'No Content — it worked, nothing to return.',301:'Moved Permanently — the page moved for good.',302:'Found — the page moved for now.',400:'Bad Request — the server could not understand the request.',401:'Unauthorized — sign in first.',403:'Forbidden — the server understood the request but refuses to authorize it.',404:'Not Found — the page or resource does not exist.',429:'Too Many Requests — slow down, you are rate limited.',500:'Internal Server Error — something broke on the server.',502:'Bad Gateway — the server got a bad reply from the server behind it.',503:'Service Unavailable — the server is down or overloaded.',504:'Gateway Timeout — the server behind it took too long.'};
function httpStatus(code){return HTTP_STATUS[code]||'Unknown status code — check the number and try again.';}
function findStatus(){
  var code=parseInt(document.getElementById('code').value,10);
  if(isNaN(code)){alert('Fill in the status code.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">'+code+' — '+httpStatus(code)+'</h3>';
  document.getElementById('out').style.display='block';
}
