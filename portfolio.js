const layout = new URLSearchParams(window.location.search).get("v");

if (layout === "b") {
  document
    .getElementById("portfolio-content")
    .append(document.getElementById("projects"));
}
