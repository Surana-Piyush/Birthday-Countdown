document.getElementById("start-btn").addEventListener("click", function () {
      const birthdayInput = document.getElementById("birthday").value;

      if (!birthdayInput) {
        alert("Please select your birthday");
        return;
      }
      const card = document.querySelector(".birthday-card");
      const container = document.querySelector(".container");

      card.classList.add("fade-out");

      setTimeout(() => {
        card.style.display = "none";
        container.style.display = "block";
      }, 500);
    });

    setInterval(function () {

      const birthdayInput = document.getElementById("birthday").value;
      if (!birthdayInput) return;

      const now = new Date();
      const nowTime = now.getTime();

      const userBirthday = new Date(birthdayInput);

      const month = userBirthday.getMonth();
      const day = userBirthday.getDate();

      const currentYear = now.getFullYear();

      let target = new Date(currentYear, month, day);

      if (target < now) {
        target = new Date(currentYear + 1, month, day);
      }

      const difference = target.getTime() - nowTime;

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      document.getElementById("day-time").textContent = days;
      document.getElementById("hour-time").textContent = hours;
      document.getElementById("min-time").textContent = minutes;
      document.getElementById("sec-time").textContent = seconds;

    }, 1000);