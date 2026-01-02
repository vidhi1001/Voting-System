const complaintList = document.getElementById("complaintList");

let complaints = JSON.parse(localStorage.getItem("complaints")) || []

function showComplaints() {
    complaintList.innerHTML = "";

    if (complaints.length === 0) {
        complaintList.innerHTML = "<p>No complaints available.</p>";
        return;
    }

    complaints.forEach((c, index) => {
        const div = document.createElement("div");
        div.style.border = "1px solid #ccc";
        div.style.padding = "10px";
        div.style.marginTop = "10px";
        div.style.borderRadius = "8px";

        div.innerHTML = `
            <p><b>Student ID:</b> ${c.studentId}</p>
            <p><b>Title:</b> ${c.title}</p>
            <p><b>Description:</b> ${c.description}</p>
            <p><b>Date:</b> ${c.date}</p>
        `;

        complaintList.appendChild(div);
    });
}

showComplaints();

document.getElementById("refreshBtn").addEventListener("click", function () {
    if (confirm("Are you sure you want to clear all complaints?")) {
        localStorage.removeItem("complaints");
        complaints = [];
        showComplaints();
    }
});
