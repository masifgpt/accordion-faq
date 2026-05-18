const faqItems =
  document.querySelectorAll(".faq-item");

/* Accordion */

faqItems.forEach(item => {

  const question =
    item.querySelector(".faq-question");

  question.addEventListener("click", () => {

    const activeItem =
      document.querySelector(".faq-item.active");

    // Close previous
    if(activeItem && activeItem !== item){

      activeItem.classList.remove("active");

    }

    // Toggle current
    item.classList.toggle("active");

  });

});