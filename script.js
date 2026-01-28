

const contactForm = document.getElementById("contact-form");
const successToast = document.getElementById("success-toast");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  let isFormValid = true;

  const validateTextGroup = (id) => {
    const input = document.getElementById(id);
    const parentGroup = input.closest(".field__group");
    const value = input.value.trim();

    if (value === "") {
      parentGroup.classList.add("error");
      isFormValid = false;
    } else {
      parentGroup.classList.remove("error");
    }
    return value;
  };

  validateTextGroup("first-name");
  validateTextGroup("last-name");
  validateTextGroup("message");

  const emailInput = document.getElementById("email-address");
  const emailGroup = emailInput.closest(".field__group");
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailValue)) {
    emailGroup.classList.add("error");
    isFormValid = false;
  } else {
    emailGroup.classList.remove("error");
  }

  const queryRadios = document.getElementsByName("query");
  const queryGroup = document.querySelector(".query-group-container");
  let queryChecked = false;

  queryRadios.forEach((radio) => {
    if (radio.checked) queryChecked = true;
  });

  if (!queryChecked) {
    queryGroup.classList.add("error");
    isFormValid = false;
  } else {
    queryGroup.classList.remove("error");
  }

  // 5. Validate Consent Checkbox
  const consentCheckbox = document.getElementById("consent");
  const consentGroup = document.querySelector(".consent-group-container");

  if (!consentCheckbox.checked) {
    consentGroup.classList.add("error");
    isFormValid = false;
  } else {
    consentGroup.classList.remove("error");
  }

  if (isFormValid) {
    successToast.classList.add("show");

    window.scrollTo({ top: 0, behavior: "smooth" });

    contactForm.reset();

    setTimeout(() => {
      successToast.classList.remove("show");
    }, 5000);
  }
});
