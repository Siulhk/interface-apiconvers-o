let chart;

export function desenharGrafico(canvas, labels, valores, titulo) {

    if (chart) {
        chart.destroy();
    }
    chart = new Chart(canvas.getContext("2d"), {
        type: "line",
        data: {
            labels,
            datasets: [{
                label: titulo,
                data: valores,
                borderWidth: 2,
                fill: false,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
        }
    });
}