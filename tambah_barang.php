<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

// koneksi database
$conn = new mysqli("localhost", "root", "", "db_toko");

if ($conn->connect_error) {
    echo json_encode([
        "status" => "error",
        "message" => "Koneksi gagal"
    ]);
    exit;
}

// ambil data JSON dari fetch
$data = json_decode(file_get_contents("php://input"), true);

$nama = $data['nama_barang'] ?? '';
$harga = $data['harga'] ?? 0;
$stok = $data['stok'] ?? 0;

// validasi sederhana
if ($nama == "" || $harga <= 0 || $stok < 0) {
    echo json_encode([
        "status" => "error",
        "message" => "Data tidak valid"
    ]);
    exit;
}

// insert ke database
$query = "INSERT INTO barang (nama_barang, harga, stok) 
          VALUES ('$nama', '$harga', '$stok')";

if ($conn->query($query)) {
    echo json_encode([
        "status" => "success",
        "message" => "Data berhasil ditambahkan"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Gagal menambahkan data"
    ]);
}

$conn->close();
?>