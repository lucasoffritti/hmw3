let chart;

function genera() {
  const N = 200;
  const x0 = 1000;

  let x = [x0];

  for (let i = 1; i < N; i++) {
    let salto = Math.random() < 0.5 ? -1 : 1;
    x.push(x[i - 1] + salto);
  }

  const labels = x.map((_, i) => i);

  if (chart) {
    chart.destroy();
  }

  const ctx = document.getElementById('grafico').getContext('2d');

  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: 'Random Walk',
        data: x,
        borderWidth: 2,
        fill: false,
        tension: 0.1
      }]
    },
    options: {
      responsive: false
    }
  });
}