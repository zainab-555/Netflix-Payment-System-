const steps = [...document.querySelectorAll(".step")];

function showStep(index) {
  steps.forEach(step => step.classList.remove("active"));
  steps[index].classList.add("active");
}

let selectedPlan = "Standard";
let selectedPrice = 499;

// Plan selection
document.querySelectorAll(".plan").forEach(plan => {
  plan.addEventListener("click", () => {
    document.querySelectorAll(".plan").forEach(p => {
      p.classList.remove("selected");
    });

    plan.classList.add("selected");

    selectedPlan = plan.dataset.name;
    selectedPrice = Number(plan.dataset.price);
  });
});

// Review page
document.getElementById("next1").addEventListener("click", () => {
  const gst = selectedPrice * 0.18;
  const total = selectedPrice + gst;

  document.getElementById("review").innerHTML =
    `Plan: <strong>${selectedPlan}</strong><br>
     Price: ₹${selectedPrice}<br>
     GST (18%): ₹${gst.toFixed(2)}<br>
     <strong>Total: ₹${total.toFixed(2)}</strong>`;

  showStep(1);
});

// Payment page
document.getElementById("next2").addEventListener("click", () => {
  showStep(2);
});

// Processing and success
document.getElementById("pay").addEventListener("click", () => {
  showStep(3);

  setTimeout(() => {
    document.getElementById("success").innerHTML =
      `✅ Payment Successful!<br>
       Your <strong>${selectedPlan}</strong> plan is now active.`;

    showStep(4);
  }, 2500);
});