document.addEventListener("DOMContentLoaded", function () {
  var downloadBtn = document.getElementById("downloadApkBtn");

  if (downloadBtn) {
    downloadBtn.addEventListener("click", function () {
      var original = downloadBtn.textContent;
      downloadBtn.textContent = "Mengunduh APK...";
      setTimeout(function () {
        downloadBtn.textContent = original;
      }, 3000);
    });
  }
});
