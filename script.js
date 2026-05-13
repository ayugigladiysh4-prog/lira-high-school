// function toggleAnswer(element) {
    // let answer = element.nextElementSibling;
    // answer.style.display =
        // answer.style.display === "block" ? "none" : "block";
// }

function toggleAnswer(el) {
    let ans = el.nextElementSibling;
    ans.style.display = ans.style.display === "block" ? "none" : "block";
}

function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);


let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");

    index = (index + 1) % slides.length;
}

setInterval(showSlide, 4000);

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        if(answer.style.maxHeight) {
            answer.style.maxHeight = null;
        } else {
            answer.style.maxHeight =
                answer.scrollHeight + "px";
        }

    });

});