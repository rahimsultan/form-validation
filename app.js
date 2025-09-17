document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".service-form");
  const inputs = {
    url: form.querySelector(".url-input"),
    page: form.querySelector(".page-number-input"),
    message: form.querySelector(".message-input"),
    platform: form.querySelector(".platform-input"),
    name: form.querySelector(".name-input"),
    email: form.querySelector(".email-input"),
  };
  const submitBtn = form.querySelector(".service-f-btn");
  const inputBlocks = form.querySelectorAll(".service-f-input-controll");
  const nameEmailParent = form.querySelector(".service-f-input-row");

  // Flexible URL validation (must contain at least domain + TLD)
  function validateUrl(value) {
    const regex =
      /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(\/[^\s]*)?$/;
    return regex.test(value.trim());
  }

  // Validation rules
  const validators = {
    url: validateUrl,
    page: (v) => v !== "",
    message: (v) => v.trim().length > 5,
    platform: (v) => v !== "",
    name: (v) => v.trim().length > 1,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  };

  function validateInput(input, type) {
    const value = input.value.trim();
    const isValid = validators[type](value);

    input.classList.toggle("input-valid", isValid);
    input.classList.toggle("input-error", !isValid);

    return isValid;
  }

  function resetAfter(index) {
    // Hide all .service-f-input-controll after index
    for (let i = index + 1; i < inputBlocks.length; i++) {
      inputBlocks[i].style.display = "none";
      const field = inputBlocks[i].querySelector("input, select, textarea");
      if (field) {
        field.value = "";
        field.classList.remove("input-valid", "input-error");
      }
    }

    // Reset Name + Email row
    nameEmailParent.style.display = "none";
    nameEmailParent
      .querySelectorAll(".service-f-input-controll")
      .forEach((el) => {
        el.style.display = "none"; // hide children
      });
    nameEmailParent.querySelectorAll("input").forEach((inp) => {
      inp.value = "";
      inp.classList.remove("input-valid", "input-error");
    });

    submitBtn.disabled = true;
  }

  function checkProgress() {
    if (!validateInput(inputs.url, "url")) {
      resetAfter(0);
      return;
    }
    inputBlocks[1].style.display = "flex"; // page

    if (!validateInput(inputs.page, "page")) {
      resetAfter(1);
      return;
    }
    inputBlocks[2].style.display = "flex"; // message

    if (!validateInput(inputs.message, "message")) {
      resetAfter(2);
      return;
    }
    inputBlocks[3].style.display = "flex"; // platform

    if (!validateInput(inputs.platform, "platform")) {
      resetAfter(3);
      return;
    }

    // Show Name + Email row and its children
    nameEmailParent.style.display = "grid";
    nameEmailParent
      .querySelectorAll(".service-f-input-controll")
      .forEach((el) => {
        el.style.display = "flex";
      });

    const nameValid = validateInput(inputs.name, "name");
    const emailValid = validateInput(inputs.email, "email");

    submitBtn.disabled = !(nameValid && emailValid);
  }

  // Attach input listeners
  Object.entries(inputs).forEach(([type, input]) => {
    input.addEventListener("input", () => checkProgress());
  });
});
