
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var GITIGNORE={Node:'node_modules/\ndist/\n.env\n*.log', Python:'__pycache__/\n*.pyc\n.venv/\n.env', Flutter:'build/\n.dart_tool/\n*.iml\n.pub-cache/'};
function gitignoreFor(stack){return GITIGNORE[stack]||GITIGNORE.Node;}
function makeGitignore(){
  var stack=document.getElementById('stack').value;
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">.GITIGNORE — '+stack+'</h3><pre>'+gitignoreFor(stack)+'</pre>';
  document.getElementById('out').style.display='block';
}
