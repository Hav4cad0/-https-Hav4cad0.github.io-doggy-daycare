// when the "submit-button" is clicked, the contents of the contact-page are replaced with a single <p> element that reads "Thank you for your message" in size 24 font.

// hint: you can change the style of an element by modifying the value of that element's .style.fontSize, or by updating its .classList.


const contactPage = document.getElementById("contact-page");
const submitBtn = document.getElementById("submit-button");

submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    contactPage.innerHTML = "<p> thank you for your message </p>";
    contactPage.querySelector("p").style.fontSize = "24px";
});