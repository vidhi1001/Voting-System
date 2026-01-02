document.getElementById("complaintForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const complaint = {
        studentId: document.getElementById("studentId").value,
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        date: new Date().toLocaleString()
    };

    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
    complaints.push(complaint);
    localStorage.setItem("complaints", JSON.stringify(complaints));

    document.getElementById("message").innerText = "Complaint submitted successfully ✅";
    document.getElementById("complaintForm").reset();
});

