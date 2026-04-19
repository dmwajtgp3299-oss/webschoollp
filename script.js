$(function () {
  $(".faq-question").on("click", function () {
    $(this).next(".faq-answer").slideToggle(300);
  });
});

$(function () {
  $(".faq-question2").on("click", function () {
    $(this).next(".faq-answer2").slideToggle(300);
  });
});

$(function () {
  $(".faq-question3").on("click", function () {
    $(this).next(".faq-answer3").slideToggle(300);
  });
});

$(function () {
  $(".faq-question4").on("click", function () {
    $(this).next(".faq-answer4").slideToggle(300);
  });
});

const topBtn = document.querySelector("#js-button-drawer button");

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
