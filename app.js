document.addEventListener('DOMContentLoaded', function() {
    const tableBody = document.getElementById('barangTable');
    
    async function loadBarang() {
        try {
            console.log('🔄 Loading data from api/barang.php...');
            
            // Ganti dengan endpoint PHP - NAMA FILE BARANG.PHP
            const response = await fetch('./api/barang.php');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
            }
            
            const barang = await response.json();
            console.log('✅ Data loaded:', barang);
            displayBarang(barang);
            
        } catch (error) {
            console.error('❌ Error:', error);
            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" style="color:#f44336;text-align:center;padding:40px">
                        <i class="fas fa-exclamation-triangle" style="font-size:3em"></i><br>
                        <strong>Gagal memuat data</strong><br><br>
                        <code>${error.message}</code><br><br>
                        <small>
                            - Cek XAMPP Apache jalan?<br>
                            - Cek folder api/barang.php ada?<br>
                            - Test: http://localhost/TPplatfom/api/barang.php
                        </small>
                    </td>
                </tr>
            `;
        }
    }
    
    function displayBarang(barang) {
        if (!barang || barang.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="loading" style="text-align:center;padding:40px">
                        <i class="fas fa-inbox" style="font-size:3em;color:#999"></i><br>
                        <strong>Belum ada data barang</strong>
                    </td>
                </tr>
            `;
            return;
        }
        
        tableBody.innerHTML = barang.map((item, index) => {
            const stok = parseInt(item.stok || 0);
            const harga = parseInt(item.harga || 0);
            const tanggal = item.tanggal ? new Date(item.tanggal).toLocaleDateString('id-ID') : '-';
            
            return `
                <tr style="transition: all 0.3s ease;">
                    <td><strong>${item.id || index + 1}</strong></td>
                    <td>${item.nama_barang || '-'}</td>
                    <td>
                        <span style="background:#e3f2fd;padding:6px 12px;border-radius:20px;color:#1976d2;font-size:0.9em">
                            ${item.kategori || 'Umum'}
                        </span>
                    </td>
                    <td>
                        <span class="harga" style="font-weight:bold;color:#2c5aa0;font-size:1.1em">
                            Rp ${harga.toLocaleString('id-ID')}
                        </span>
                    </td>
                    <td>
                        <strong style="color:${stok > 0 ? '#4caf50' : '#f44336'}">
                            ${stok}
                        </strong>
                    </td>
                    <td>
                        <span class="status ${stok > 0 ? 'tersedia' : 'habis'}" 
                              style="padding:8px 16px;border-radius:25px;font-weight:600;font-size:0.9em">
                            ${stok > 0 ? '✅ Tersedia' : '❌ Habis'}
                        </span>
                    </td>
                    <td>${tanggal}</td>
                </tr>
            `;
        }).join('');
    }
    
    // Load data pertama kali
    loadBarang();
    
    // Auto refresh setiap 30 detik
    setInterval(() => {
        console.log('🔄 Auto refresh...');
        loadBarang();
    }, 30000);
    
    console.log('🎉 App.js loaded successfully!');
});