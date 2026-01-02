document.getElementById("feedbackForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const feedback = {
        name: document.getElementById("name").value,
        text: document.getElementById("feedbackText").value,
        date: new Date().toLocaleString()
    };

    let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];
    feedbacks.push(feedback);
    localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

    document.getElementById("message").innerText =
        "Thank you for your feedback 😊";

    document.getElementById("feedbackForm").reset();
});
