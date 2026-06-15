```javascript id="cxq0gc"
function calculateCGPA() {

    let grades = document.querySelectorAll(".grade");
    let credits = document.querySelectorAll(".credit");

    let totalPoints = 0;
    let totalCredits = 0;

    for(let i = 0; i < grades.length; i++) {

        let grade = parseInt(grades[i].value);
        let credit = parseInt(credits[i].innerText);

        totalPoints += grade * credit;
        totalCredits += credit;
    }

    let cgpa = totalPoints / totalCredits;

    document.getElementById("result").innerHTML =
    "Your Overall CGPA is : " + cgpa.toFixed(2);

    if(cgpa >= 8){
        alert("Excellent Performance");
    }

    else if(cgpa >= 6){
        alert("Good Performance");
    }

    else{
        alert("Need Improvement");
    }
}
```


