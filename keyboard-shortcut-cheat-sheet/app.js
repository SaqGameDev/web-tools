
// ---- Free for XPlay subscribers (payment gate removed 2026-11-10):
// tools are free to use for XPlay Web Tools subscribers ($18/month).
// WT.guard survives ONLY as a pass-through — the tools' buttons call
// onclick="WT.guard(fn)", so removing it would break every tool.
// It just runs the function. ----
window.WT = {
  guard: function(fn){ fn(); },
  isUnlocked: function(){ return true; }
};


var SHORTCUTS={Windows:['Ctrl+C — Copy','Ctrl+V — Paste','Ctrl+Z — Undo','Ctrl+S — Save','Alt+Tab — Switch window'], Mac:['Cmd+C — Copy','Cmd+V — Paste','Cmd+Z — Undo','Cmd+S — Save','Cmd+Tab — Switch app'], 'VS Code':['Ctrl+S — Save file','Ctrl+P — Quick open','Ctrl+Shift+P — Command palette','Ctrl+D — Select next match','Ctrl+/ — Toggle comment']};
function shortcutsFor(app){return SHORTCUTS[app]||SHORTCUTS.Windows;}
function showShortcuts(){
  var app=document.getElementById('app').value;
  var list=shortcutsFor(app);
  document.getElementById('out').innerHTML='<h3 style="font-size:24px">SHORTCUTS — '+app+'</h3><ul><li>'+list.join('</li><li>')+'</li></ul>';
  document.getElementById('out').style.display='block';
}
showShortcuts();
