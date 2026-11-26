function tinhLaiDon() {
  const P = parseFloat(document.getElementById("principal").value);
  const r = parseFloat(document.getElementById("rate").value);
  const n = parseFloat(document.getElementById("years").value);
  const out = document.getElementById("result311");

  if (isNaN(P) || isNaN(r) || isNaN(n) || P < 0 || n < 0) {
    out.textContent = "Vui lòng nhập đầy đủ và hợp lệ các giá trị.";
    return;
  }

  const tongTien = P + n * P * (r / 100);
  out.textContent = `Tổng số tiền sau ${n} năm là: ${tongTien}`;
}