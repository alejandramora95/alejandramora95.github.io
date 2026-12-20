/*
  Carga automática de casos.
  Lee casos/casos.json (lista de archivos .md dentro de casos/), descarga cada caso,
  lee su encabezado (front matter) y sus secciones ## ES y ## EN, y arma las tarjetas
  con botones por área o tema y etiqueta de servicio dentro de #casos-dinamicos.
  Cada tarjeta muestra el resumen; el botón "Ver el caso" abre el detalle.
  Si la lista está vacía o no carga, el contenedor queda oculto y la página no cambia.
  Necesita servidor (GitHub Pages o python -m http.server): con doble clic fetch no funciona.
*/
(function(){
  var contenedor = document.getElementById("casos-dinamicos");
  if(!contenedor || !window.fetch) return;

  // Los botones van por área del negocio; el servicio sale como etiqueta en la tarjeta.
  var AREAS = ["Finanzas", "Ventas", "Marketing", "Desarrollo de producto", "Base central de datos", "Informes automáticos", "Gobernanza de datos"];
  var EN = {
    "Arquitectura de datos": "Data architecture",
    "Gobernanza de datos": "Data governance",
    "Analítica e IA": "Analytics and AI",
    "Finanzas": "Finance",
    "Ventas": "Sales",
    "Marketing": "Marketing",
    "Desarrollo de producto": "Product development",
    "Base central de datos": "Data warehouse",
    "Informes automáticos": "Automated reports"
  };

  function esc(t){
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function enlaceSeguro(url){
    url = String(url || "").trim();
    if(/^(https?:)?\/\//i.test(url) || /^[\w.\/#?=&%-]+$/.test(url)) return url;
    return "";
  }

  // Texto en línea: negrita, cursiva, código y enlaces.
  function enLinea(t){
    t = esc(t);
    // "100 %" no se parte entre el número y el signo.
    t = t.replace(/(\d) %/g, "$1&nbsp;%");
    t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
    t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    t = t.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function(m, texto, url){
      var u = enlaceSeguro(url.replace(/&amp;/g, "&"));
      return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + texto + "</a>" : texto;
    });
    return t;
  }

  // Markdown mínimo: títulos ###, párrafos, listas con viñetas y numeradas,
  // y bloques ```mermaid que main.js dibuja como diagrama en el idioma de esa sección.
  function markdown(md, idioma){
    var html = [], parrafo = [], lista = null, diagrama = null, tarjetas = null;
    function cerrarParrafo(){ if(parrafo.length){ html.push("<p>" + enLinea(parrafo.join(" ")) + "</p>"); parrafo = []; } }
    function cerrarLista(){ if(lista){ html.push("<" + lista.tipo + ">" + lista.items.join("") + "</" + lista.tipo + ">"); lista = null; } }
    md.split(/\r?\n/).forEach(function(linea){
      var l = linea.trim(), m;
      if(diagrama){
        if(l === "```"){
          html.push('<div class="diagram-box"><pre class="mmd-' + idioma + '" hidden>' + esc(diagrama.join("\n")) + '</pre><div class="mermaid"></div></div>');
          diagrama = null;
        } else diagrama.push(linea);
        return;
      }
      if(l === "```mermaid"){ cerrarParrafo(); cerrarLista(); diagrama = []; return; }
      // Bloque ```resultados: una tarjeta por línea.
      // "título | antes | ahora | impacto" arma una tarjeta de antes y después;
      // "cifra | qué significa" arma una tarjeta de cifra.
      if(tarjetas){
        if(l === "```"){
          html.push('<div class="result-cards">' + tarjetas.join("") + "</div>");
          tarjetas = null;
        } else if(l){
          var partes = l.split("|").map(function(x){ return x.trim(); });
          if(partes.length >= 4){
            var et = idioma === "en" ? ["Before", "Now", "Impact"] : ["Antes", "Ahora", "Impacto"];
            tarjetas.push('<div class="result-card rc-ba">' +
              '<div class="rc-titulo">' + enLinea(partes[0]) + "</div>" +
              '<div class="rc-fila rc-antes"><span class="rc-et">' + et[0] + "</span><span>" + enLinea(partes[1]) + "</span></div>" +
              '<div class="rc-flecha" aria-hidden="true"></div>' +
              '<div class="rc-fila rc-ahora"><span class="rc-et">' + et[1] + "</span><span>" + enLinea(partes[2]) + "</span></div>" +
              '<div class="rc-impacto"><span class="rc-et">' + et[2] + "</span><span>" + enLinea(partes.slice(3).join(" | ")) + "</span></div>" +
              "</div>");
          } else {
            tarjetas.push('<div class="result-card"><div class="rc-num">' + enLinea(partes[0]) + '</div><div class="rc-txt">' + enLinea(partes.slice(1).join(" | ")) + "</div></div>");
          }
        }
        return;
      }
      if(l === "```resultados"){ cerrarParrafo(); cerrarLista(); tarjetas = []; return; }
      if((m = l.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))){
        var src = enlaceSeguro(m[2]);
        cerrarParrafo(); cerrarLista();
        if(src) html.push('<div class="diagram-box diagram-img"><img src="' + esc(src) + '" alt="' + esc(m[1]) + '" loading="lazy"></div>');
        return;
      }
      if(!l){ cerrarParrafo(); cerrarLista(); return; }
      if((m = l.match(/^#{3,6}\s+(.*)$/))){ cerrarParrafo(); cerrarLista(); html.push("<h4>" + enLinea(m[1]) + "</h4>"); return; }
      if((m = l.match(/^[-*]\s+(.*)$/)) || (m = l.match(/^\d+[.)]\s+(.*)$/))){
        var tipo = /^\d/.test(l) ? "ol" : "ul";
        cerrarParrafo();
        if(lista && lista.tipo !== tipo) cerrarLista();
        if(!lista) lista = { tipo: tipo, items: [] };
        lista.items.push("<li>" + enLinea(m[1]) + "</li>");
        return;
      }
      cerrarLista();
      parrafo.push(l);
    });
    cerrarParrafo(); cerrarLista();
    return html.join("\n");
  }

  // Separa el encabezado entre --- y el cuerpo, y el cuerpo en ## ES y ## EN.
  function leerCaso(texto){
    var meta = {}, cuerpo = texto, m = texto.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if(m){
      cuerpo = m[2];
      m[1].split(/\r?\n/).forEach(function(l){
        var i = l.indexOf(":");
        if(i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim().replace(/^["']|["']$/g, "");
      });
    }
    var secciones = { es: "", en: "" }, actual = null;
    cuerpo.split(/\r?\n/).forEach(function(l){
      var s = l.match(/^##\s+(ES|EN)\s*$/i);
      if(s){ actual = s[1].toLowerCase(); return; }
      if(actual) secciones[actual] += l + "\n";
    });
    return { meta: meta, es: secciones.es, en: secciones.en };
  }

  // "Finanzas, Comercial", "Finanzas | Comercial" o "[Finanzas, Comercial]".
  function lista(valor){
    return String(valor || "").replace(/^\[|\]$/g, "").split(/[,|]/).map(function(x){ return x.trim(); }).filter(Boolean);
  }

  function bilingue(etiqueta, clase, es, en){
    return "<" + etiqueta + ' class="' + clase + ' lang-es">' + es + "</" + etiqueta + ">" +
           "<" + etiqueta + ' class="' + clase + ' lang-en">' + en + "</" + etiqueta + ">";
  }

  function tarjeta(caso){
    var m = caso.meta;
    var tituloEs = esc(m.titulo_es || ""), tituloEn = esc(m.titulo_en || m.titulo_es || "");
    var tags = caso.areas.map(function(e){
      return bilingue("span", "case-tag", esc(e), esc(EN[e] || e));
    }).join("");
    // Un servicio con el mismo nombre de un área ya sale como etiqueta.
    var servicios = caso.servicios.filter(function(a){ return caso.areas.indexOf(a) < 0; }).map(function(a){
      return bilingue("span", "case-area", esc(a), esc(EN[a] || a));
    }).join("");
    var enlaces = "";
    var demo = enlaceSeguro(m.demo), tecnico = enlaceSeguro(m.tecnico);
    if(demo) enlaces += '<a href="' + esc(demo) + '">' + bilingue("span", "", "Ver demo", "See demo") + "</a>";
    if(tecnico) enlaces += '<a href="' + esc(tecnico) + '" target="_blank" rel="noopener">' + bilingue("span", "", "Parte técnica", "Technical details") + "</a>";

    var el = document.createElement("article");
    el.className = "case case-dinamico";
    el.setAttribute("data-areas", caso.areas.join("|"));
    el.innerHTML =
      '<div class="case-head">' +
        '<h3 class="lang-es">' + tituloEs + '</h3><h3 class="lang-en">' + tituloEn + "</h3>" +
        '<div class="case-tags">' + tags + "</div>" +
      "</div>" +
      (servicios ? '<div class="case-areas">' + servicios + "</div>" : "") +
      bilingue("p", "case-resumen", enLinea(m.resumen_es || ""), enLinea(m.resumen_en || m.resumen_es || "")) +
      '<div class="case-links"><button type="button" class="btn btn-linea case-abrir" aria-expanded="false"></button>' + enlaces + "</div>" +
      '<div class="case-detalle" hidden>' +
        '<div class="case-body lang-es">' + markdown(caso.es, "es") + "</div>" +
        '<div class="case-body lang-en">' + (caso.en ? markdown(caso.en, "en") : markdown(caso.es, "es")) + "</div>" +
        '<div class="case-links"><button type="button" class="btn btn-linea case-cerrar">' + bilingue("span", "", "Cerrar el caso", "Close case") + "</button></div>" +
      "</div>";

    var abrir = el.querySelector(".case-abrir"), detalle = el.querySelector(".case-detalle");
    function mostrar(abierto){
      detalle.hidden = !abierto;
      abrir.setAttribute("aria-expanded", abierto ? "true" : "false");
      abrir.innerHTML = abierto ? bilingue("span", "", "Cerrar el caso", "Close case") : bilingue("span", "", "Ver el caso", "See the case");
    }
    abrir.addEventListener("click", function(){ mostrar(detalle.hidden); });
    // Desde el final del caso, cerrar devuelve a la persona al inicio de la tarjeta.
    el.querySelector(".case-cerrar").addEventListener("click", function(){
      mostrar(false);
      abrir.focus({ preventScroll: true });
      el.scrollIntoView({ block: "start" });
    });
    mostrar(false);
    return el;
  }

  function pintar(casos){
    if(!casos.length) return;
    var presentes = AREAS.filter(function(a){
      return casos.some(function(c){ return c.areas.indexOf(a) >= 0; });
    });
    var pestanas = document.createElement("div");
    pestanas.className = "area-tabs";
    pestanas.setAttribute("role", "group");
    pestanas.setAttribute("aria-labelledby", "area-pregunta");
    var pregunta = document.createElement("p");
    pregunta.className = "area-pregunta";
    pregunta.id = "area-pregunta";
    pregunta.innerHTML = bilingue("span", "", "¿Qué área o tema te interesa?", "Which area or topic interests you?");
    var lista = document.createElement("div");
    lista.className = "casos-lista";

    function filtrar(area){
      pestanas.querySelectorAll("button").forEach(function(b){
        var activa = b.getAttribute("data-area") === area;
        b.classList.toggle("activa", activa);
        b.setAttribute("aria-pressed", activa ? "true" : "false");
      });
      lista.querySelectorAll(".case-dinamico").forEach(function(t){
        var areas = t.getAttribute("data-areas").split("|");
        t.hidden = !(area === "todas" || areas.indexOf(area) >= 0);
      });
    }

    [["todas", "Todas", "All"]].concat(presentes.map(function(a){ return [a, a, EN[a] || a]; })).forEach(function(p){
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-area", p[0]);
      b.innerHTML = bilingue("span", "", esc(p[1]), esc(p[2]));
      b.addEventListener("click", function(){ filtrar(p[0]); });
      pestanas.appendChild(b);
    });

    casos.forEach(function(c){ lista.appendChild(tarjeta(c)); });
    contenedor.appendChild(pregunta);
    contenedor.appendChild(pestanas);
    contenedor.appendChild(lista);
    filtrar("todas");
    contenedor.hidden = false;
    if(typeof renderDiagrams === "function") renderDiagrams(document.documentElement.getAttribute("data-lang") || "es");
  }

  fetch("casos/casos.json", { cache: "no-cache" })
    .then(function(r){ return r.ok ? r.json() : []; })
    .then(function(archivos){
      if(!Array.isArray(archivos) || !archivos.length) return [];
      return Promise.all(archivos.map(function(nombre){
        return fetch("casos/" + encodeURIComponent(nombre), { cache: "no-cache" })
          .then(function(r){ return r.ok ? r.text() : null; })
          .then(function(t){
            if(!t) return null;
            var c = leerCaso(t);
            c.areas = lista(c.meta.area);
            c.servicios = lista(c.meta.servicio);
            return c;
          })
          .catch(function(){ return null; });
      }));
    })
    .then(function(casos){ pintar(casos.filter(Boolean)); })
    .catch(function(){ /* sin servidor o sin lista: la página queda como está */ });
})();
