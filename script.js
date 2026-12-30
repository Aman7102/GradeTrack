function getGrade(ele) {
    if (ele >= 90) {
        return "A+";
    }
    else if (ele >= 80) {
        return "A";
    }
    else if (ele >= 70) {
        return "B";
    }
    else if (ele >= 60) {
        return "C";
    }
    else if (ele >= 40) {
        return "D";
    }
    else {
        return "F";
    }
}
function calculateGrade() {

    let result = document.getElementById("result");

    // Get values as strings
    let sub1 = document.getElementById("sub1").value;
    let sub2 = document.getElementById("sub2").value;
    let sub3 = document.getElementById("sub3").value;
    let sub4 = document.getElementById("sub4").value;
    let sub5 = document.getElementById("sub5").value;

    // Check empty fields
    if (
        sub1 === "" || sub2 === "" ||
        sub3 === "" || sub4 === "" ||
        sub5 === ""
    ) {
        result.innerText = "Error: Please fill all subject marks!";
        result.style.color = "red";
        return;
    }

    // Convert into numbers
    let marks = [
        Number(sub1),
        Number(sub2),
        Number(sub3),
        Number(sub4),
        Number(sub5)
    ];

    // Check invalid marks
    let invalid = false;

    marks.forEach((ele) => {
        if (ele < 0 || ele > 100) {
            invalid = true;
        }
    });

    if (invalid) {
        result.innerText = "Error: Marks must be between 0 and 100!";
        result.style.color = "red";
        return;
    }

    // Calculate total
    let total = 0;

    marks.forEach((ele) => {
        total += ele;
    });

    // Calculate percentage
    let percent = (total / 500) * 100;

    // Pass or fail
    let pass = true;

    marks.forEach((ele) => {
        if (ele < 33) {
            pass = false;
        }
    });

    // Calculate grade
    let grade = getGrade(percent);

    // Display result
    result.style.color = "green";

    result.innerText =
        "Total: " + total +
        "\nPercentage: " + percent + "%" +
        "\nGrade: " + grade +
        "\nResult: " + (pass ? "PASS" : "FAIL");
}

function resetCalculator() {
    document.getElementById("sub1").value = "";
    document.getElementById("sub2").value = "";
    document.getElementById("sub3").value = "";
    document.getElementById("sub4").value = "";
    document.getElementById("sub5").value = "";

    document.getElementById("result").innerText =
        "Enter your marks to calculate your grade.";
}
