function checkAdmin() {
  const role = localStorage.getItem('role');
  if (role !== 'admin') {
    window.location.href = "login.html";
    return;
  }

  tampilkanProduk();
  tampilkanChart();
}



function logout() {
  localStorage.removeItem('role');
  window.location.href = "login.html";
}


const produkList = [];

function tambahProduk() {
  const nama = document.getElementById("namaProduk").value;
  const stok = parseInt(document.getElementById("stokProduk").value);
  const harga = parseInt(document.getElementById("hargaProduk").value);

  if (nama && stok && harga) {
    produkList.push({ nama, stok, harga });
    tampilkanProduk();
  } else {
    alert("Isi semua field!");
  }
}

function tampilkanProduk() {
  const tbody = document.getElementById("tabelProduk");
  tbody.innerHTML = "";

  produkList.forEach(p => {
    const row = `<tr>
      <td>${p.nama}</td>
      <td>${p.stok}</td>
      <td>Rp ${p.harga.toLocaleString()}</td>
    </tr>`;
    tbody.innerHTML += row;
  });
}

function tampilkanChart() {
  const ctx = document.getElementById('salesChart').getContext('2d');
  const chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'],
      datasets: [{
        label: 'Penjualan (Rp)',
        data: [500000, 700000, 1000000, 850000, 920000],
        backgroundColor: '#3498db'
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}
