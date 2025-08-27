// Navegación de módulos
function showModule(id){
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active', a.dataset.target===id));
  document.querySelectorAll('.module').forEach(m=>m.classList.toggle('active', m.id===id));
}
// Pestañas CRUD por módulo
function wireTabs(scope){
  scope.querySelectorAll('.tabs').forEach(group=>{
    const buttons = group.querySelectorAll('button');
    const tabContents = scope.querySelectorAll('.tab-content');
    function activate(name){
      tabContents.forEach(t=>t.classList.toggle('active', t.id===name));
      buttons.forEach(b=>b.classList.toggle('active', b.dataset.tab===name));
    }
    const first = buttons[0]?.dataset.tab;
    if(first) activate(first);
    buttons.forEach(b=>b.addEventListener('click', ()=>activate(b.dataset.tab)));
  });
}
window.addEventListener('DOMContentLoaded', ()=>{
  // activar inicio
  showModule('clientes');
  // cablear todas las tabs
  document.querySelectorAll('.module').forEach(wireTabs);
});
