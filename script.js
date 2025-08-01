const btn = document.querySelector("#btn");
const text = document.querySelector("#text");

btn.addEventListener("click", () => {
   btn.disabled = true;
   let count = 30;
   text.textContent = `Your Time Left: ${count} sec`;

   let timer = setInterval(() => {
      count--;
      if (count > 0) {
         text.textContent = `Your Time Left: ${count} sec`;
      } else {
         clearInterval(timer);
         text.textContent = "Time's up! Click below to resend OTP.";
         btn.disabled = false;
         btn.textContent = "Resend OTP";
         btn.classList.remove("bg-blue-600");
         btn.classList.add("bg-green-600", "hover:bg-green-700");
      }
   }, 1000);
});

