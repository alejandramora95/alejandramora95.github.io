/* Toggle ES/EN y diagramas Mermaid. Se carga al final del body, después de Mermaid. */

mermaid.initialize({ startOnLoad: false, theme: "neutral" });

function renderDiagrams(lang){
  var nodos = [];
  document.querySelectorAll(".diagram-box").forEach(function(box){
    var src = box.querySelector(".mmd-" + lang);
    var target = box.querySelector(".mermaid");
    if(!src || !target) return;
    target.removeAttribute("data-processed");
    target.innerHTML = src.textContent;
    nodos.push(target);
  });
  // Solo los diagramas del idioma activo; los contenedores vacíos del otro idioma daban error.
  if(nodos.length) mermaid.run({ nodes: nodos });
}

function setLang(lang){
  document.documentElement.setAttribute("data-lang", lang);
  document.documentElement.setAttribute("lang", lang);
  renderDiagrams(lang);
}

document.getElementById("btn-es").addEventListener("click", function(){ setLang("es"); });
document.getElementById("btn-en").addEventListener("click", function(){ setLang("en"); });

renderDiagrams("es");
