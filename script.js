// ===== Simple JavaScript to show/hide Work Experience =====
function toggleExperience() {
    const exp = document.getElementById("experience");
    if (exp.style.display === "none") {
      exp.style.display = "block";
    } else {
      exp.style.display = "none";
    }
  }
  
  // Hide experience section by default when page loads
  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("experience").style.display = "none";
  });
  