/* Toggle ES/EN y diagramas Mermaid. Se carga al final del body, después de Mermaid. */

mermaid.initialize({ startOnLoad: false, theme: "neutral" });

function renderDiagrams(lang){
  document.querySelectorAll(".diagram-box").forEach(function(box){
    var src = box.querySelector(".mmd-" + lang);
    var target = box.querySelector(".mermaid");
    if(!src || !target) return;
    target.removeAttribute("data-processed");
    target.innerHTML = src.textContent;
  });
  mermaid.run({ querySelector: ".mermaid" });
}

function setLang(lang){
  document.documentElement.setAttribute("data-lang", lang);
  document.documentElement.setAttribute("lang", lang);
  renderDiagrams(lang);
}

document.getElementById("btn-es").addEventListener("click", function(){ setLang("es"); });
document.getElementById("btn-en").addEventListener("click", function(){ setLang("en"); });

renderDiagrams("es");
