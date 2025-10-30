const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

const createNodesBtn = document.getElementById("createNodes");
const addEdgeBtn = document.getElementById("addEdge");
const finishEdgesBtn = document.getElementById("finishEdges");
const runDijkstraBtn = document.getElementById("runDijkstra");

const nodeCountInput = document.getElementById("nodeCount");
const edgeSection = document.getElementById("edgeSection");
const runSection = document.getElementById("runSection");

const fromSelect = document.getElementById("fromNode");
const toSelect = document.getElementById("toNode");
const sourceSelect = document.getElementById("sourceNode");
const edgeWeightInput = document.getElementById("edgeWeight");
const outputSection = document.getElementById("outputSection");

let nodes = [];
let edges = [];

// Draw the graph
function drawGraph(highlightedEdges = [], distances = {}) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw edges
  edges.forEach(e => {
    const fromNode = nodes.find(n => n.id === e.from);
    const toNode = nodes.find(n => n.id === e.to);
    const isHighlighted = highlightedEdges.some(
      he => (he.from === e.from && he.to === e.to) || (he.to === e.from && he.from === e.to)
    );

    ctx.beginPath();
    ctx.moveTo(fromNode.x, fromNode.y);
    ctx.lineTo(toNode.x, toNode.y);
    ctx.strokeStyle = isHighlighted ? "#38bdf8" : "#475569";
    ctx.lineWidth = isHighlighted ? 3 : 1.5;
    ctx.stroke();

    const midX = (fromNode.x + toNode.x) / 2;
    const midY = (fromNode.y + toNode.y) / 2;
    ctx.fillStyle = "#fbbf24";
    ctx.font = "13px Poppins";
    ctx.fillText(e.weight, midX + 5, midY - 5);
  });

  // Draw nodes
  nodes.forEach(n => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, 22, 0, Math.PI * 2);
    ctx.fillStyle = "#1e40af";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#38bdf8";
    ctx.stroke();

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 14px Poppins";
    ctx.fillText(n.id, n.x - 5, n.y + 5);

    if (distances[n.id] !== undefined && distances[n.id] !== Infinity) {
      ctx.fillStyle = "#22c55e";
      ctx.font = "12px Poppins";
      ctx.fillText("(" + distances[n.id] + ")", n.x - 10, n.y + 30);
    }
  });
}

// Create nodes
createNodesBtn.addEventListener("click", () => {
  const count = parseInt(nodeCountInput.value);
  if (!count || count <= 1) return alert("Enter at least 2 nodes!");

  nodes = [];
  edges = [];
  outputSection.innerHTML = "";

  const angleStep = (2 * Math.PI) / count;
  const radius = 150;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  for (let i = 0; i < count; i++) {
    const x = centerX + radius * Math.cos(i * angleStep);
    const y = centerY + radius * Math.sin(i * angleStep);
    nodes.push({ id: String.fromCharCode(65 + i), x, y });
  }

  [fromSelect, toSelect, sourceSelect].forEach(sel => {
    sel.innerHTML = "";
    nodes.forEach(n => {
      const opt = document.createElement("option");
      opt.value = n.id;
      opt.textContent = n.id;
      sel.appendChild(opt);
    });
  });

  edgeSection.style.display = "block";
  runSection.style.display = "none";
  drawGraph();
});

// Add edge manually
addEdgeBtn.addEventListener("click", () => {
  const from = fromSelect.value;
  const to = toSelect.value;
  const weight = parseInt(edgeWeightInput.value);
  if (from === to) return alert("Cannot connect a node to itself!");
  if (!weight || weight <= 0) return alert("Enter a valid distance!");

  // Check if edge already exists
  const exists = edges.some(e =>
    (e.from === from && e.to === to) || (e.from === to && e.to === from)
  );
  if (exists) return alert(`Edge between ${from} and ${to} already exists!`);

  edges.push({ from, to, weight });
  drawGraph();
  edgeWeightInput.value = "";
});

// Finish adding edges
finishEdgesBtn.addEventListener("click", () => {
  if (edges.length === 0) return alert("Add at least one edge!");
  runSection.style.display = "block";
  drawGraph();
});

// Dijkstra algorithm
function dijkstra(source) {
  const dist = {};
  const prev = {};
  const unvisited = new Set(nodes.map(n => n.id));

  nodes.forEach(n => (dist[n.id] = Infinity));
  dist[source] = 0;

  while (unvisited.size) {
    let current = [...unvisited].reduce((a, b) =>
      dist[a] < dist[b] ? a : b
    );
    unvisited.delete(current);

    edges
      .filter(e => e.from === current || e.to === current)
      .forEach(e => {
        const neighbor = e.from === current ? e.to : e.from;
        if (!unvisited.has(neighbor)) return;
        const newDist = dist[current] + e.weight;
        if (newDist < dist[neighbor]) {
          dist[neighbor] = newDist;
          prev[neighbor] = current;
        }
      });
  }

  const shortestEdges = [];
  for (let node in prev) {
    shortestEdges.push({ from: prev[node], to: node });
  }

  return { dist, shortestEdges };
}

// Run Dijkstra
runDijkstraBtn.addEventListener("click", () => {
  const source = sourceSelect.value;
  const { dist, shortestEdges } = dijkstra(source);
  drawGraph(shortestEdges, dist);

  // Display results in table
  let html = "<h2>Shortest Distance Table</h2>";
  html += "<table><tr><th>Node</th><th>Distance from " + source + "</th></tr>";
  for (let node of nodes) {
    html += `<tr><td>${node.id}</td><td>${dist[node.id] === Infinity ? "∞" : dist[node.id]}</td></tr>`;
  }
  html += "</table>";
  outputSection.innerHTML = html;
});