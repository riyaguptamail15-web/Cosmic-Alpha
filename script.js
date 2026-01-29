function openModal() {
  document.getElementById("applyModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("applyModal").classList.add("hidden");
}

const form = document.getElementById("applicationForm");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  try {
    const formData = new FormData(form);

    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbwUaR0P0D-Ic2kFttHPhX3ISqa8tTqrx7zvdedrS4jFiePXHExITV-kIFWDJFq9YFCE_g/exec",
      {
        method: "POST",
        body: formData
      }
    );

    const result = await response.json();

    if (result.status === "success") {
      alert("✅ Application submitted successfully!");
      form.reset();
      closeModal(); // if you have modal
    } else {
      alert("❌ Submission failed. Please retry again.");
    }

  } catch (error) {
    console.error(error);
    alert("❌ Submission failed. Please retry again.");
  }
});

