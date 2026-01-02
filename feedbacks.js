const feedbackList = document.getElementById("feedbackList");
let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

function showFeedback() {
    feedbackList.innerHTML = "";

    if (feedbacks.length === 0) {
        feedbackList.innerHTML = "<p>No feedback available.</p>";
        return;
    }

    feedbacks.forEach(f => {
        const div = document.createElement("div");
        div.style.border = "1px solid #ccc";
        div.style.padding = "10px";
        div.style.marginTop = "10px";
        div.style.borderRadius = "8px";

        div.innerHTML = `
            <p><b>Name:</b> ${f.name}</p>
            <p><b>Feedback:</b> ${f.text}</p>
            <p><b>Date:</b> ${f.date}</p>
        `;

        feedbackList.appendChild(div);
    });
}

showFeedback();


document.getElementById("clearFeedback").addEventListener("click", function () {
    if (confirm("Clear all feedback?")) {
        localStorage.removeItem("feedbacks");
        feedbacks = [];
        showFeedback();
    }
});
