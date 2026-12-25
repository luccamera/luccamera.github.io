document.addEventListener("DOMContentLoaded", function () {
  var downloadBtn = document.getElementById("downloadApkBtn");
  var statusEl = document.getElementById("downloadStatus");

  if (downloadBtn && statusEl) {
    downloadBtn.addEventListener("click", function () {
      statusEl.textContent = "Mengunduh LucCamera-1.0.0-DEMO.apk... Buka file setelah unduhan selesai.";
    });
  }
});
