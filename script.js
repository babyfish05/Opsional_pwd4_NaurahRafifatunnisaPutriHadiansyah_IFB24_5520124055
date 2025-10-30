$(document).ready(function() {
  let isShown = true;
  let originalPassword = "";

  $("#password").on("input", function() {
    originalPassword = $(this).val();
  });

  $("#toggleBtn").click(function() {
    const input = $("#password");

    if (isShown) {
      // Ganti jadi bintang
      const masked = "*".repeat(originalPassword.length);
      input.val(masked);
      $(this).text("Show");
      isShown = false;
    } else {
      // Tampilkan teks asli
      input.val(originalPassword);
      $(this).text("Hide");
      isShown = true;
    }
  });
});
