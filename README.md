# Routing Protocol Simulation using Dijkstra's Algorithm

An interactive, browser-based visualization of shortest path routing using Dijkstra's algorithm. Build a custom network graph, assign edge weights (distances/costs), and compute shortest paths from a selected source. Designed as a Computer Networks project by Khushi & Krish.

## Features
- Interactive node creation (A, B, C, …) arranged in a circle
- Manual edge creation with positive weights (distance/cost)
- Visual canvas rendering of nodes, edges, and highlighted shortest-path tree
- Live distance table from the chosen source node
- Clean, responsive UI with accessible controls

## Demo (Local)
You can run it locally without any backend:
- Option 1: Double‑click `index.html` to open in your browser
- Option 2: Serve via a simple static server (recommended for consistent behavior)

```bash
# Python 3
cd "/Users/krish/Documents/B Tech/CN/innovative"
python3 -m http.server 8080
# Then open http://localhost:8080 in your browser
```

## Getting Started
1. Open `index.html` in a modern browser (Chrome, Edge, Firefox, or Safari)
2. In "Enter Number of Nodes", input at least 2 (e.g., 5) and click "Create Nodes"
3. In the edge section:
   - Pick `From` and `To` nodes
   - Enter a positive integer `Distance`
   - Click "Add Edge" (duplicates and self-loops are prevented)
   - Repeat to add all needed links
4. Click "Finish Adding Edges" to enable running the algorithm
5. Choose a `Source Node` and click "Find Shortest Paths"
6. Observe:
   - Highlighted edges forming the shortest-path tree from the source
   - A table listing the shortest distance to every node (∞ if unreachable)

## Project Structure
- `index.html`: App shell, UI layout, and element ids used by the script
- `style.css`: Styling for layout, cards, buttons, canvas, and table
- `script.js`: Logic for graph creation, rendering, and Dijkstra's algorithm

## How It Works
### Graph Model
- Nodes: `{ id, x, y }` where `id` is a capital letter (A, B, C, …)
- Edges: `{ from, to, weight }` treated as undirected

### Rendering
- Canvas draws:
  - Edges with weight labels at midpoints
  - Nodes as circles with ids; distances drawn under nodes after running
  - Shortest-path edges highlighted with accent color

### Dijkstra's Algorithm
- Initializes `dist[node] = Infinity` for all nodes, `dist[source] = 0`
- Maintains `unvisited` as a set of node ids
- Repeatedly selects the unvisited node with minimum tentative distance
- Relaxes distances of neighbors via current node
- Builds `prev[]` (predecessors) for reconstructing the shortest-path tree
- Returns:
  - `dist`: map of shortest distances from the source to each node
  - `shortestEdges`: edges derived from `prev[]` used for highlighting

Time complexity (current implementation):
- Selection of min-distance node uses a linear scan of `unvisited`
- Overall complexity: O(V² + E) ≈ O(V²) for dense graphs

Assumptions/Constraints:
- Edge weights must be positive (Dijkstra requires non-negative weights)
- Graph is treated as undirected
- No parallel duplicate edges between the same pair (app prevents duplicates)

## Usage Tips
- Add enough edges to keep the graph connected; otherwise some distances remain ∞
- For clarity, keep weights small positive integers (1–20)
- If the canvas looks cluttered, try fewer nodes or fewer edges

## Troubleshooting
- Buttons disabled or sections hidden:
  - Ensure you clicked "Create Nodes" first
  - Add at least one edge before clicking "Finish Adding Edges"
- Distances show as ∞:
  - The destination node is not connected to the source via any path
- Nothing appears on the canvas:
  - Check browser console for errors
  - Try serving via a local server (see Demo section)
- Text looks off or fonts differ:
  - The app uses system fonts; styling may vary slightly by OS/browser

## Browser Support
- Tested on current versions of Chrome and Edge
- Should work on modern Firefox and Safari

## Extending the Project
Ideas to enhance functionality:
- Directed edges and one-way links
- Delete/undo edges and nodes
- Weighted, labeled links with units (ms, km, cost)
- Import/export topology as JSON
- Use a priority queue (binary heap) to improve Dijkstra to O((V+E) log V)
- Path highlighting between specific source/target pairs
- Multiple algorithms: Bellman–Ford, Floyd–Warshall, A*

## Development Notes
- No build tools or frameworks are required
- Plain HTML/CSS/JS; open `index.html` directly or serve statically
- Keep DOM element ids in `index.html` in sync with selectors used in `script.js`

## Acknowledgments
Developed by Khushi & Krish | Computer Networks Project

## License
Specify your project license here (e.g., MIT). If omitted, all rights reserved by default.
