document.querySelectorAll("li:has(ul)").forEach(function(e){var n=document.createElement("span"),r=e.firstChild;n.append(r),e.prepend(n),n.style.cursor="pointer",n.addEventListener("click",function(){var n=e.querySelector("ul");n&&(n.hidden=!n.hidden)})});
//# sourceMappingURL=index.a02aeab0.js.map
