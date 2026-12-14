// Drill Search Feature
const searchInput = document.getElementById("searchInput");

if (searchInput) {
	searchInput.addEventListener("keyup", function () {
		const searchValue = searchInput.value.toLowerCase();
		const drillCards = document.querySelectorAll(".drill-card");

		drillCards.forEach(card => {
			const text = card.textContent.toLowerCase();
			card.style.display = text.includes(searchValue) ? "block" : "none";
		});
	});
}
// Schedule Filter

function filterSchedule(type) {

    const items = document.querySelectorAll(".schedule-item");

    items.forEach(item => {

        if (type === "all") {
            item.style.display = "block";
        }
        else if (item.classList.contains(type)) {
            item.style.display = "block";
        }
        else {
            item.style.display = "none";
        }

    });

}
// Contact Form Validation

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {
            formMessage.textContent = "Please complete all fields.";
            formMessage.style.color = "red";
        } else {
            formMessage.textContent = "Thank you! Your message has been submitted.";
            formMessage.style.color = "green";

            contactForm.reset();
        }

    });

}

// Baseball Tips

const baseballTips = [
    "Stay focused on fundamentals and practice with purpose.",
    "Keep your eye on the ball from release to contact.",
    "Communicate loudly and clearly on defense.",
    "Always hustle on and off the field.",
    "Practice good sportsmanship and support teammates."
];

function newTip() {

    const tipElement = document.getElementById("baseballTip");

    if (tipElement) {

        const randomTip =
            baseballTips[Math.floor(Math.random() * baseballTips.length)];

        tipElement.textContent = randomTip;
    }

} 
