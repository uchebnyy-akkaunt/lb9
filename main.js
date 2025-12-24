const graph = new Graph();

const vertexCountInput = document.getElementById('vertexCount');
const probabilityInput = document.getElementById('probability');
const generateBtn = document.getElementById('generateGraph');
const startVertexInput = document.getElementById('startVertex');
const bfsMatrixStdBtn = document.getElementById('bfsMatrixStd');
const bfsMatrixCustomBtn = document.getElementById('bfsMatrixCustom');
const bfsAdjListBtn = document.getElementById('bfsAdjList');
const clearBtn = document.getElementById('clearResults');
const testVertexCountInput = document.getElementById('testVertexCount');
const testProbabilityInput = document.getElementById('testProbability');
const iterationsInput = document.getElementById('iterations');
const runComparisonBtn = document.getElementById('runComparison');

const adjacencyMatrixDiv = document.getElementById('adjacencyMatrix');
const adjacencyListDiv = document.getElementById('adjacencyList');
const vertexCountDisplay = document.getElementById('vertexCountDisplay');
const edgeCountDisplay = document.getElementById('edgeCountDisplay');
const bfsOrderDiv = document.getElementById('bfsOrder');
const executionTimeDiv = document.getElementById('executionTime');
const comparisonResultsDiv = document.getElementById('comparisonResults');

generateBtn.addEventListener('click', () => {
    const vertexCount = parseInt(vertexCountInput.value);
    const probability = parseFloat(probabilityInput.value);

    if (vertexCount < 2 || vertexCount > 20) {
        alert('Количество вершин должно быть от 2 до 20');
        return;
    }

    if (probability < 0.1 || probability > 0.9) {
        alert('Вероятность должна быть от 0.1 до 0.9');
        return;
    }

    startVertexInput.max = vertexCount - 1;

    graph.genAdjMatrix(vertexCount, probability);

    updateGraphDisplay();

    clearResults();
});

bfsMatrixStdBtn.addEventListener('click', () => {
    if (graph.vertexCount === 0) {
        alert('Сначала сгенерируйте граф!');
        return;
    }

    const startVertex = parseInt(startVertexInput.value);
    if (startVertex < 0 || startVertex >= graph.vertexCount) {
        alert(`Начальная вершина должна быть от 0 до ${graph.vertexCount - 1}`);
        return;
    }

    const result = measureTime(() => graph.BFS_matrix_std(startVertex));

    displayBFSResult('BFS по матрице (стандартная очередь)', result.result, result.time);
});

bfsMatrixCustomBtn.addEventListener('click', () => {
    if (graph.vertexCount === 0) {
        alert('Сначала сгенерируйте граф!');
        return;
    }

    const startVertex = parseInt(startVertexInput.value);
    if (startVertex < 0 || startVertex >= graph.vertexCount) {
        alert(`Начальная вершина должна быть от 0 до ${graph.vertexCount - 1}`);
        return;
    }

    const result = measureTime(() => graph.BFS_matrix_custom(startVertex));

    displayBFSResult('BFS по матрице (собственная очередь)', result.result, result.time);
});

bfsAdjListBtn.addEventListener('click', () => {
    if (graph.vertexCount === 0) {
        alert('Сначала сгенерируйте граф!');
        return;
    }

    const startVertex = parseInt(startVertexInput.value);
    if (startVertex < 0 || startVertex >= graph.vertexCount) {
        alert(`Начальная вершина должна быть от 0 до ${graph.vertexCount - 1}`);
        return;
    }

    const result = measureTime(() => graph.BFS_adj_list(startVertex));

    displayBFSResult('BFS по списку смежности', result.result, result.time);
});

clearBtn.addEventListener('click', clearResults);

runComparisonBtn.addEventListener('click', () => {
    const vertexCount = parseInt(testVertexCountInput.value);
    const probability = parseFloat(testProbabilityInput.value);
    const iterations = parseInt(iterationsInput.value);

    if (vertexCount < 2 || vertexCount > 100) {
        alert('Количество вершин должно быть от 2 до 100');
        return;
    }

    if (probability < 0.1 || probability > 0.9) {
        alert('Вероятность должна быть от 0.1 до 0.9');
        return;
    }

    if (iterations < 1 || iterations > 100) {
        alert('Количество итераций должно быть от 1 до 100');
        return;
    }

    runComparison(vertexCount, probability, iterations);
});

function updateGraphDisplay() {
    adjacencyMatrixDiv.innerHTML = graph.getMatrixHTML();
    adjacencyListDiv.innerHTML = graph.getAdjListHTML();
    vertexCountDisplay.textContent = graph.vertexCount;
    edgeCountDisplay.textContent = graph.edgeCount;
}

function displayBFSResult(method, order, time) {
    let orderHTML = `<h4>${method}</h4>`;
    orderHTML += '<div class="order-visualization">';
    order.forEach((vertex, index) => {
        orderHTML += `<span class="vertex-item">${vertex}</span>`;
        if (index < order.length - 1) {
            orderHTML += ' → ';
        }
    });
    orderHTML += '</div>';
    orderHTML += `<p><strong>Всего вершин:</strong> ${order.length}</p>`;

    bfsOrderDiv.innerHTML = orderHTML;

    let timeHTML = `<div class="time-item">
                      <strong>${method}:</strong> ${time} мс
                    </div>`;

    const previousTime = executionTimeDiv.innerHTML;
    if (previousTime) {
        timeHTML = previousTime + timeHTML;
    }

    executionTimeDiv.innerHTML = timeHTML;
}

function clearResults() {
    bfsOrderDiv.innerHTML = '<p>Результаты обхода будут отображены здесь</p>';
    executionTimeDiv.innerHTML = '<p>Время выполнения будет отображено здесь</p>';
}

function runComparison(vertexCount, probability, iterations) {
    comparisonResultsDiv.innerHTML = 'Запуск сравнения...';

    let totalStdTime = 0;
    let totalCustomTime = 0;
    let totalAdjTime = 0;

    let results = `Сравнение времени выполнения для графа с ${vertexCount} вершинами (вероятность связи: ${probability})\n`;
    results += '=================================================================\n\n';

    for (let i = 0; i < iterations; i++) {
        const testGraph = new Graph();
        testGraph.genAdjMatrix(vertexCount, probability);

        const startVertex = Math.floor(Math.random() * vertexCount);

        const stdResult = measureTime(() => testGraph.BFS_matrix_std(startVertex));
        const customResult = measureTime(() => testGraph.BFS_matrix_custom(startVertex));
        const adjResult = measureTime(() => testGraph.BFS_adj_list(startVertex));

        totalStdTime += parseFloat(stdResult.time);
        totalCustomTime += parseFloat(customResult.time);
        totalAdjTime += parseFloat(adjResult.time);

        results += `Итерация ${i + 1}:\n`;
        results += `  Стандартная очередь: ${stdResult.time} мс\n`;
        results += `  Собственная очередь: ${customResult.time} мс\n`;
        results += `  Список смежности:    ${adjResult.time} мс\n\n`;
    }

    const avgStdTime = (totalStdTime / iterations).toFixed(3);
    const avgCustomTime = (totalCustomTime / iterations).toFixed(3);
    const avgAdjTime = (totalAdjTime / iterations).toFixed(3);

    results += '=================================================================\n';
    results += 'СРЕДНЕЕ ВРЕМЯ ВЫПОЛНЕНИЯ:\n';
    results += `  Стандартная очередь: ${avgStdTime} мс\n`;
    results += `  Собственная очередь: ${avgCustomTime} мс\n`;
    results += `  Список смежности:    ${avgAdjTime} мс\n\n`;

    results += 'РАЗНИЦА ВО ВРЕМЕНИ:\n';
    results += `  Собственная очередь / Стандартная: ${(avgCustomTime / avgStdTime).toFixed(3)}x\n`;
    results += `  Список смежности / Стандартная: ${(avgAdjTime / avgStdTime).toFixed(3)}x\n`;

    comparisonResultsDiv.innerHTML = results;
}

document.addEventListener('DOMContentLoaded', () => {
    const initialVertexCount = parseInt(vertexCountInput.value);
    const initialProbability = parseFloat(probabilityInput.value);
    startVertexInput.max = initialVertexCount - 1;

    graph.genAdjMatrix(initialVertexCount, initialProbability);
    updateGraphDisplay();
});