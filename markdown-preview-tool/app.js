
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


function mdPreview(s){
  var html=s;
  html=html.replace(/^### (.*)$/gm,'<h3>$1</h3>').replace(/^## (.*)$/gm,'<h2>$1</h2>').replace(/^# (.*)$/gm,'<h1>$1</h1>');
  html=html.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
  html=html.replace(/\[(.+?)\]\((.+?)\)/g,'<a href="$2">$1</a>');
  html=html.replace(/^- (.*)$/gm,'<li>$1</li>');
  html=html.replace(/\n\n/g,'<br><br>');
  return html;
}
function previewMarkdown(){
  var s=document.getElementById('input').value;
  if(!s.trim()){alert('Write some markdown.');return;}
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">PREVIEW</h3><div>'+mdPreview(s)+'</div>';
  document.getElementById('out').style.display='block';
}
