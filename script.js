const grid = document.getElementById("grid");

let mode = "wall";

document.getElementById("wallBtn").onclick = () => {
    mode = "wall";
};

document.getElementById("sourceBtn").onclick = () => {
    mode = "source";
};

document.getElementById("destBtn").onclick = () => {
    mode = "destination";
};

document.getElementById("sourceBtn").onclick = () => {
    mode = "source";
    document.getElementById("currentMode").innerText =
    "Current Mode: Source";
};

document.getElementById("destBtn").onclick = () => {
    mode = "destination";
    document.getElementById("currentMode").innerText =
    "Current Mode: Destination";
};

document.getElementById("wallBtn").onclick = () => {
    mode = "wall";
    document.getElementById("currentMode").innerText =
    "Current Mode: Wall";
};

let source = null;
let destination = null;

let sourceRow, sourceCol;
let destRow, destCol;

let cells = [];

for(let i = 0; i < 20; i++){

    cells[i] = [];

    for(let j = 0; j < 20; j++){

        const cell = document.createElement("div");

        cell.classList.add("cell");

        cell.addEventListener("click", () => {

            if(mode === "source"){

                if(source){
                    source.style.backgroundColor = "white";
                }

                source = cell;
                sourceRow = i;
                sourceCol = j;

                cell.style.backgroundColor = "green";
            }

            else if(mode === "destination"){

                if(destination){
                    destination.style.backgroundColor = "white";
                }

                destination = cell;
                destRow = i;
                destCol = j;

                cell.style.backgroundColor = "red";
            }

            else{

                if(cell !== source && cell !== destination){

                    if(cell.style.backgroundColor === "black"){
                        cell.style.backgroundColor = "white";
                    }
                    else{
                        cell.style.backgroundColor = "black";
                    }
                }
            }

        });

        cell.dataset.row = i;
        cell.dataset.col = j;

        cells[i][j] = cell;

        grid.appendChild(cell);
    }
}

document.getElementById("runBtn").onclick = bfs;
async function bfs(){

    if(source == null || destination == null){
        alert("Select source and destination");
        return;
    }

    let vis = Array(20).fill().map(() => Array(20).fill(false));
    let parent = Array(20).fill().map(() => Array(20).fill(null));

    let q = [];

    q.push([sourceRow, sourceCol]);
    vis[sourceRow][sourceCol] = true;

    let dx = [1,-1,0,0];
    let dy = [0,0,1,-1];

    while(q.length){

        let [x,y] = q.shift();

        if(x === destRow && y === destCol) break;

        for(let k=0;k<4;k++){

            let nx = x + dx[k];
            let ny = y + dy[k];

            if(nx < 0 || ny < 0 || nx >= 20 || ny >= 20)
                continue;

            if(vis[nx][ny])
                continue;

            let cell = cells[nx][ny];

            if(cell.style.backgroundColor === "black")
                continue;

            vis[nx][ny] = true;
            parent[nx][ny] = [x,y];

            q.push([nx,ny]);

            if(cell !== destination){
                cell.style.backgroundColor = "lightblue";
            }

            await sleep(10);
        }
    }

    let curX = destRow;
    let curY = destCol;

    while(parent[curX][curY] != null){

        let cell = cells[curX][curY];

        if(cell !== destination){
            cell.style.backgroundColor = "yellow";
        }

        [curX,curY] = parent[curX][curY];

        await sleep(30);
    }

    source.style.backgroundColor = "green";
    destination.style.backgroundColor = "red";
}

document.getElementById("dfsBtn").onclick = dfs;
async function dfs(){

    if(source == null || destination == null){
        alert("Select source and destination");
        return;
    }

    let vis = Array(20).fill().map(() => Array(20).fill(false));
    let parent = Array(20).fill().map(() => Array(20).fill(null));

    let st = [];

    st.push([sourceRow, sourceCol]);

    let dx = [1,-1,0,0];
    let dy = [0,0,1,-1];

    while(st.length){

        let [x,y] = st.pop();

        if(vis[x][y]) continue;

        vis[x][y] = true;

        if(x === destRow && y === destCol) break;

        for(let k=0;k<4;k++){

            let nx = x + dx[k];
            let ny = y + dy[k];

            if(nx < 0 || ny < 0 || nx >= 20 || ny >= 20)
                continue;

            if(vis[nx][ny])
                continue;

            let cell = cells[nx][ny];

            if(cell.style.backgroundColor === "black")
                continue;

            parent[nx][ny] = [x,y];

            st.push([nx,ny]);

            if(cell !== destination){
                cell.style.backgroundColor = "violet";
            }

            await sleep(10);
        }
    }

    let curX = destRow;
    let curY = destCol;

    while(parent[curX][curY] != null){

        let cell = cells[curX][curY];

        if(cell !== destination){
            cell.style.backgroundColor = "yellow";
        }

        [curX,curY] = parent[curX][curY];

        await sleep(30);
    }

    source.style.backgroundColor = "green";
    destination.style.backgroundColor = "red";
}

document.getElementById("dijkstraBtn").onclick = dijkstra;
async function dijkstra(){

    if(source == null || destination == null){
        alert("Select source and destination");
        return;
    }

    let dist = Array(20).fill().map(() => Array(20).fill(Infinity));
    let parent = Array(20).fill().map(() => Array(20).fill(null));

    dist[sourceRow][sourceCol] = 0;

    let pq = [];

    pq.push([0,sourceRow,sourceCol]);

    let dx = [1,-1,0,0];
    let dy = [0,0,1,-1];

    while(pq.length){

        pq.sort((a,b)=>a[0]-b[0]);

        let [d,x,y] = pq.shift();

        if(x===destRow && y===destCol) break;

        for(let k=0;k<4;k++){

            let nx = x + dx[k];
            let ny = y + dy[k];

            if(nx<0 || ny<0 || nx>=20 || ny>=20)
                continue;

            let cell = cells[nx][ny];

            if(cell.style.backgroundColor==="black")
                continue;

            let newDist = d + 1;

            if(newDist < dist[nx][ny]){

                dist[nx][ny] = newDist;

                parent[nx][ny] = [x,y];

                pq.push([newDist,nx,ny]);

                if(cell!==destination){
                    cell.style.backgroundColor="cyan";
                }

                await sleep(5);
            }
        }
    }

    let curX = destRow;
    let curY = destCol;

    while(parent[curX][curY]!=null){

        let cell = cells[curX][curY];

        if(cell!==destination){
            cell.style.backgroundColor="gold";
        }

        [curX,curY] = parent[curX][curY];

        await sleep(20);
    }

    source.style.backgroundColor="green";
    destination.style.backgroundColor="red";
}

document.getElementById("astarBtn").onclick = astar;
async function astar(){

    if(source == null || destination == null){
        alert("Select source and destination");
        return;
    }

    let g = Array(20).fill().map(() => Array(20).fill(Infinity));
    let parent = Array(20).fill().map(() => Array(20).fill(null));
    let closed = Array(20).fill().map(() => Array(20).fill(false));

    g[sourceRow][sourceCol] = 0;

    let pq = [];

    let h = Math.abs(sourceRow - destRow) +
            Math.abs(sourceCol - destCol);

    pq.push([h,0,sourceRow,sourceCol]);

    let dx = [1,-1,0,0];
    let dy = [0,0,1,-1];

    while(pq.length){

        pq.sort((a,b)=>a[0]-b[0]);

        let [f,curG,x,y] = pq.shift();

        if(closed[x][y]) continue;

        closed[x][y] = true;

        if(x===destRow && y===destCol)
            break;

        for(let k=0;k<4;k++){

            let nx = x + dx[k];
            let ny = y + dy[k];

            if(nx<0 || ny<0 || nx>=20 || ny>=20)
                continue;

            if(closed[nx][ny])
            continue;

            let cell = cells[nx][ny];

            if(cell.style.backgroundColor==="black")
                continue;

            let newG = curG + 1;

            if(newG < g[nx][ny]){

                g[nx][ny] = newG;

                parent[nx][ny] = [x,y];

                let newH =
                    Math.abs(nx-destRow) +
                    Math.abs(ny-destCol);

                let newF = newG + newH;

                pq.push([newF,newG,nx,ny]);

                if(
                    cell!==destination &&
                    cell!==source
                ){
                    cell.style.backgroundColor="pink";
                }

                await sleep(5);
            }
        }
    }

    let curX = destRow;
    let curY = destCol;

    while(parent[curX][curY] != null){

        let cell = cells[curX][curY];

        if(cell!==destination){
            cell.style.backgroundColor="orange";
        }

        [curX,curY] = parent[curX][curY];

        await sleep(20);
    }

    source.style.backgroundColor="green";
    destination.style.backgroundColor="red";
}

document.getElementById("resetBtn").onclick = resetGrid;
function resetGrid(){

    for(let i=0;i<20;i++){
        for(let j=0;j<20;j++){
            cells[i][j].style.backgroundColor = "white";
        }
    }

    source = null;
    destination = null;
}

document.getElementById("mazeBtn").onclick = generateMaze;
function generateMaze(){

    clearPath();

    for(let i=0;i<20;i++){

        for(let j=0;j<20;j++){

            let cell = cells[i][j];

            if(cell === source || cell === destination)
                continue;

            if(Math.random() < 0.3){
                cell.style.backgroundColor = "black";
            }
            else{
                cell.style.backgroundColor = "white";
            }
        }
    }
}

document.getElementById("clearBtn").onclick = clearPath;
function clearPath(){

    for(let i=0;i<20;i++){

        for(let j=0;j<20;j++){

            let cell = cells[i][j];

            if(
                cell.style.backgroundColor === "lightblue" ||
                cell.style.backgroundColor === "yellow" ||
                cell.style.backgroundColor === "violet" ||
                cell.style.backgroundColor==="cyan" ||
                cell.style.backgroundColor==="gold"  ||
                cell.style.backgroundColor==="pink" ||
                cell.style.backgroundColor==="orange"
            ){
                cell.style.backgroundColor = "white";
            }
        }
    }

    if(source){
        source.style.backgroundColor = "green";
    }

    if(destination){
        destination.style.backgroundColor = "red";
    }
}

document.getElementById("compareBtn").onclick = compareAlgorithms;

async function compareAlgorithms(){

    clearPath();

    let start = performance.now();
    await bfs();
    let bfsTime = (performance.now() - start).toFixed(2);

    clearPath();

    start = performance.now();
    await dfs();
    let dfsTime = (performance.now() - start).toFixed(2);

    clearPath();

    start = performance.now();
    await dijkstra();
    let dijkstraTime = (performance.now() - start).toFixed(2);

    clearPath();

    start = performance.now();
    await astar();
    let astarTime = (performance.now() - start).toFixed(2);

    document.getElementById("comparisonBox").innerHTML =
    `
    <h3>Algorithm Comparison</h3>

    <p>BFS: ${bfsTime} ms</p>

    <p>DFS: ${dfsTime} ms</p>

    <p>Dijkstra: ${dijkstraTime} ms</p>

    <p>A*: ${astarTime} ms</p>
    `;
    }

function sleep(ms){
    return new Promise(resolve => setTimeout(resolve,ms));
}