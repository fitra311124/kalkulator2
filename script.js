function hitung(operator) {
  let angka1 = parseFloat(document.getElementById("angka1").value);
  let angka2 = parseFloat(document.getElementById("angka2").value);
  let hasil = 0;

  // Validasi input
  if (isNaN(angka1) || isNaN(angka2)) {
    document.getElementById("hasil").innerText = "Input tidak valid, harap masukkan angka yang benar";
    document.getElementById("hasil").style.color = "red"; // warna merah biar jelas
    return;
  }

  switch(operator) {
    case '+':
      hasil = angka1 + angka2;
      break;
    case '-':
      hasil = angka1 - angka2;
      break;
    case '*':
      hasil = angka1 * angka2;
      break;
    case '/':
      hasil = angka2 !== 0 ? angka1 / angka2 : "Tidak bisa ÷ 0";
      break;
  }

  document.getElementById("hasil").innerText = hasil;
  document.getElementById("hasil").style.color = "#000"; // reset ke hitam kalau valid
}
