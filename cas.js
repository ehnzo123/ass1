
const poems = document.querySelectorAll('.poem');


const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

            // Stop observing after animation
            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


poems.forEach((poem) => {
    observer.observe(poem);
});



console.log("ina mo");