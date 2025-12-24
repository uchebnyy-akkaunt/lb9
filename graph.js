class Graph {
    constructor() {
        this.matrix = [];
        this.adjList = [];
        this.visited = [];
        this.vertexCount = 0;
        this.edgeCount = 0;
    }

    genAdjMatrix(n, probability) {
        this.vertexCount = n;
        this.matrix = Array.from({ length: n }, () => new Array(n).fill(0));

        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                if (Math.random() < probability) {
                    this.matrix[i][j] = this.matrix[j][i] = 1;
                }
            }
        }

        this.countEdges();
        this.genAdjList();
    }

    countEdges() {
        this.edgeCount = 0;
        for (let i = 0; i < this.vertexCount; i++) {
            for (let j = i + 1; j < this.vertexCount; j++) {
                if (this.matrix[i][j]) {
                    this.edgeCount++;
                }
            }
        }
    }

    genAdjList() {
        this.adjList = Array.from({ length: this.vertexCount }, () => []);
        for (let i = 0; i < this.vertexCount; i++) {
            for (let j = 0; j < this.vertexCount; j++) {
                if (this.matrix[i][j] !== 0) {
                    this.adjList[i].push(j);
                }
            }
        }
    }

    fArray() {
        this.visited = new Array(this.vertexCount).fill(false);
    }

    BFS_matrix_std(start) {
        this.fArray();
        const queue = [];
        const order = [];

        this.visited[start] = true;
        queue.push(start);

        while (queue.length > 0) {
            const v = queue.shift();
            order.push(v);

            for (let i = 0; i < this.vertexCount; i++) {
                if (this.matrix[v][i] === 1 && !this.visited[i]) {
                    queue.push(i);
                    this.visited[i] = true;
                }
            }
        }

        return order;
    }

    BFS_matrix_custom(start) {
        this.fArray();
        const queue = new Queue();
        const order = [];

        this.visited[start] = true;
        queue.push(start);

        while (!queue.empty()) {
            const v = queue.front();
            queue.pop();
            order.push(v);

            for (let i = 0; i < this.vertexCount; i++) {
                if (this.matrix[v][i] === 1 && !this.visited[i]) {
                    queue.push(i);
                    this.visited[i] = true;
                }
            }
        }

        return order;
    }

    BFS_adj_list(start) {
        this.fArray();
        const queue = [];
        const order = [];

        this.visited[start] = true;
        queue.push(start);

        while (queue.length > 0) {
            const v = queue.shift();
            order.push(v);

            for (const neighbor of this.adjList[v]) {
                if (!this.visited[neighbor]) {
                    this.visited[neighbor] = true;
                    queue.push(neighbor);
                }
            }
        }

        return order;
    }

    getMatrixHTML() {
        if (this.vertexCount === 0) return "<p>Граф не сгенерирован</p>";

        let html = '<div class="matrix-grid">';

        html += '<div class="matrix-row">';
        html += '<div class="matrix-cell header"></div>';
        for (let j = 0; j < this.vertexCount; j++) {
            html += `<div class="matrix-cell header">${j}</div>`;
        }
        html += '</div>';

        for (let i = 0; i < this.vertexCount; i++) {
            html += '<div class="matrix-row">';
            html += `<div class="matrix-cell header">${i}</div>`;
            for (let j = 0; j < this.vertexCount; j++) {
                const cellClass = this.matrix[i][j] ? 'edge' : 'no-edge';
                html += `<div class="matrix-cell ${cellClass}">${this.matrix[i][j]}</div>`;
            }
            html += '</div>';
        }

        html += '</div>';
        return html;
    }

    getAdjListHTML() {
        if (this.vertexCount === 0) return "<p>Граф не сгенерирован</p>";

        let html = '';
        for (let i = 0; i < this.vertexCount; i++) {
            html += `<p><strong>${i}:</strong> `;
            if (this.adjList[i].length === 0) {
                html += 'пусто';
            } else {
                html += this.adjList[i].join(', ');
            }
            html += '</p>';
        }
        return html;
    }
}

function measureTime(func, ...args) {
    const start = performance.now();
    const result = func(...args);
    const end = performance.now();
    return {
        result: result,
        time: (end - start).toFixed(3)
    };
}