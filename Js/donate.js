document
  .getElementById("donate-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const inputField = document.getElementById("donation-amount");
    const amount = parseFloat(document.getElementById("donation-amount").value);
    const currentDonateAmount = parseFloat(
      document.getElementById("show-donate-amount").innerText
    );
    const accountValue = parseFloat(
      document.getElementById("account-value").innerText
    );
    const transactionContainer = document.getElementById("transaction-history");
    const floodNoakhali = document.getElementById("flood-noakhali").innerText;

    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid donation amount.");
      return;
    }

    if (accountValue >= amount) {
      const donateAmount = currentDonateAmount + amount;
      const afterDonateCurrentAmount = accountValue - amount;
      document.getElementById("show-donate-amount").innerText = donateAmount;
      document.getElementById("account-value").innerText =
        afterDonateCurrentAmount;

      const newDiv = document.createElement("div");
      newDiv.classList.add(
        "border-2",
        "md:w-9/12",
        "mx-auto",
        "mt-10",
        "rounded-xl"
      );
      newDiv.innerHTML = `
        <div class="p-6">
                    <h1 class="py-3 font-bold text-lg">${amount} Taka is ${floodNoakhali}</h1>
                    <h1 class="text-gray-500">Date:  ${updateDateTime()} GMT +0600 (Bangladesh Standard Time)</h1>
                </div>
        `;
      transactionContainer.appendChild(newDiv);
      show();
      inputField.value = "";
    } else {
      alert("You do not have sufficient balance!!");
    }
  });

document
  .getElementById("donate-btn2")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const inputField = document.getElementById("donation-amount2");
    const amount = parseFloat(
      document.getElementById("donation-amount2").value
    );
    const currentDonateAmount = parseFloat(
      document.getElementById("show-donate-amount2").innerText
    );
    const accountValue = parseFloat(
      document.getElementById("account-value").innerText
    );
    const transactionContainer = document.getElementById("transaction-history");
    const floodRelief = document.getElementById("flood-relief").innerText;
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid donation amount.");
      return;
    }

    if (accountValue >= amount) {
      const donateAmount = currentDonateAmount + amount;
      const afterDonateCurrentAmount = accountValue - amount;
      document.getElementById("show-donate-amount2").innerText = donateAmount;
      document.getElementById("account-value").innerText =
        afterDonateCurrentAmount;

      const newDiv = document.createElement("div");
      newDiv.classList.add(
        "border-2",
        "md:w-9/12",
        "mx-auto",
        "mt-10",
        "rounded-xl"
      );
      newDiv.innerHTML = `
        <div class="p-6">
                    <h1 class="py-3 font-bold text-lg">${amount} Taka is ${floodRelief}</h1>
                    <h1 class="text-gray-500">Date:  ${updateDateTime()} GMT +0600 (Bangladesh Standard Time)</h1>
                </div>
        `;
      transactionContainer.appendChild(newDiv);
      show();
      inputField.value = "";
    } else {
      alert("You do not have sufficient balance!!");
    }
  });

document
  .getElementById("donate-btn3")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const inputField = document.getElementById("donation-amount3");
    const amount = parseFloat(
      document.getElementById("donation-amount3").value
    );
    const currentDonateAmount = parseFloat(
      document.getElementById("show-donate-amount3").innerText
    );
    const accountValue = parseFloat(
      document.getElementById("account-value").innerText
    );
    const quotaMovement = document.getElementById("quota-movement").innerText;
    const transactionContainer = document.getElementById("transaction-history");
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid donation amount.");
      return;
    }

    if (accountValue >= amount) {
      const donateAmount = currentDonateAmount + amount;
      const afterDonateCurrentAmount = accountValue - amount;
      document.getElementById("show-donate-amount3").innerText = donateAmount;
      document.getElementById("account-value").innerText =
        afterDonateCurrentAmount;

      const newDiv = document.createElement("div");
      newDiv.classList.add(
        "border-2",
        "md:w-9/12",
        "mx-auto",
        "mt-10",
        "rounded-xl"
      );
      newDiv.innerHTML = `
        <div class="p-6">
                    <h1 class="py-3 font-bold text-lg">${amount} Taka is ${quotaMovement}</h1>
                    <h1 class="text-gray-500">Date:  ${updateDateTime()} GMT +0600 (Bangladesh Standard Time)</h1>
                </div>
        `;
      transactionContainer.appendChild(newDiv);
      show();
      inputField.value = "";
    } else {
      alert("You do not have sufficient balance!!");
    }
  });
