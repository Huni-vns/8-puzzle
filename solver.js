// Cấu hình bài toán
const GOAL = [1, 2, 3, 4, 5, 6, 7, 8, 0];
let currentState = [1, 2, 3, 4, 0, 6, 7, 5, 8];
let solutionPath = [];
let currentStep = 0;
let playInterval = null;

// --- HEURISTIC & UTILS ---
function getManhattan(state) {
    return state.reduce((dist, val, i) => {
        if (val === 0) return dist;
        let goalIdx = val - 1;
        return dist + Math.abs(Math.floor(i/3) - Math.floor(goalIdx/3)) + 
                      Math.abs(i%3 - goalIdx%3);
    }, 0);
}

function getNeighbors(state) {
    let neighbors = [];
    let z = state.indexOf(0);
    let moves = [-3, 3, -1, 1];
    for (let m of moves) {
        let nz = z + m;
        if (nz >= 0 && nz < 9 && (Math.abs(Math.floor(z/3) - Math.floor(nz/3)) + Math.abs(z%3 - nz%3) === 1)) {
            let ns = [...state];
            [ns[z], ns[nz]] = [ns[nz], ns[z]];
            neighbors.push(ns);
        }
    }
    return neighbors;
}

// --- ALGORITHMS ---
function solveAStar(start) {
    let pq = [{f: getManhattan(start), g: 0, state: start, parent: null}];
    let visited = new Map();
    let expanded = 0;

    while (pq.length > 0) {
        pq.sort((a, b) => a.f - b.f);
        let curr = pq.shift();
        let sStr = curr.state.join('');

        if (sStr === GOAL.join('')) return { path: reconstruct(curr), expanded };
        if (visited.has(sStr) && visited.get(sStr) <= curr.g) continue;
        
        visited.set(sStr, curr.g);
        expanded++;

        for (let nb of getNeighbors(curr.state)) {
            let ng = curr.g + 1;
            pq.push({f: ng + getManhattan(nb), g: ng, state: nb, parent: curr});
        }
        if (expanded > 10000) break;
    }
    return null;
}

function reconstruct(node) {
    let p = [];
    while(node) { p.push(node.state); node = node.parent; }
    return p.reverse();
}

// --- UI FUNCTIONS ---
function renderMainBoard() {
    const container = document.getElementById('main-board');
    container.innerHTML = '';
    currentState.forEach((val, i) => {
        const div = document.createElement('div');
        div.className = `tile ${val === 0 ? 'empty' : ''}`;
        div.innerText = val === 0 ? '' : val;
        div.onclick = () => {
            let z = currentState.indexOf(0);
            if (Math.abs(Math.floor(z/3) - Math.floor(i/3)) + Math.abs(z%3 - i%3) === 1) {
                [currentState[z], currentState[i]] = [currentState[i], currentState[z]];
                renderMainBoard();
            }
        };
        container.appendChild(div);
    });
}

async function runSolver() {
    const algo = document.querySelector('input[name="algo"]:checked').value;
    log(`> Chạy ${algo}...`);
    // Ở đây bạn có thể thêm switch-case cho BFS/DFS tương tự A*
    let result = solveAStar(currentState); 
    if(result) {
        solutionPath = result.path;
        currentStep = 0;
        renderPlayback();
        log(`> Xong! ${solutionPath.length - 1} bước.`);
    }
}

function log(msg) {
    const console = document.getElementById('log-console');
    console.innerHTML += msg + "<br>";
    console.scrollTop = console.scrollHeight;
}

// Khởi tạo board khi load file
renderMainBoard();