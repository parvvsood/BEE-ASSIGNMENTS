// Online Exam Result System (Promise + Async/Await)

const studentNameInput = document.getElementById("studentName");
const subjectSelect = document.getElementById("subjectSelect");
const simulationModeSelect = document.getElementById("simulationMode");
const checkBtn = document.getElementById("checkBtn");
const resetBtn = document.getElementById("resetBtn");
const statusPill = document.getElementById("statusPill");
const statusMessage = document.getElementById("statusMessage");
const scoreCard = document.getElementById("scoreCard");
const scoreStudent = document.getElementById("scoreStudent");
const scoreSubject = document.getElementById("scoreSubject");
const scoreMarks = document.getElementById("scoreMarks");
const scoreGrade = document.getElementById("scoreGrade");

function setStatus(state, label) {
    statusPill.className = `status-pill ${state}`;
    statusPill.textContent = label;
}

// ---------------- Step 1: Asynchronous Result Calculation ----------------
function calculateResult(studentName, subject, mode) {
    // Returns a Promise that resolves after a 3-second simulated evaluation delay
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!studentName) {
                reject("Please enter a valid student name before checking the result.");
                return;
            }

            if (mode === "fail") {
                reject(`Result for "${subject}" is not published yet. Please try again later.`);
                return;
            }

            const marks = mode === "distinction" ? 94 : 85;
            const grade = marks >= 90 ? "Grade A+ (Distinction)" : "Grade A (First Class)";

            resolve({
                studentName,
                subject,
                marks,
                grade,
                message: `Your result is ready! ${studentName} scored ${marks} marks in ${subject}.`
            });
        }, 3000);
    });
}

// ---------------- Step 2: Async / Await Result Handler ----------------
async function checkResult() {
    const studentName = studentNameInput.value.trim();
    const subject = subjectSelect.value;
    const mode = simulationModeSelect.value;

    checkBtn.disabled = true;
    scoreCard.classList.add("hidden");
    setStatus("pending", "Calculating...");
    statusMessage.className = "status-message";
    statusMessage.innerText = "Calculating your result...";
    console.log("Calculating your result...");

    try {
        // await pauses only checkResult() until calculateResult() settles
        const result = await calculateResult(studentName, subject, mode);

        setStatus("success", "Published");
        statusMessage.className = "status-message success";
        statusMessage.innerText = result.message;
        console.log(result.message);

        scoreStudent.textContent = result.studentName;
        scoreSubject.textContent = result.subject;
        scoreMarks.textContent = `${result.marks} / 100`;
        scoreGrade.textContent = result.grade;
        scoreCard.classList.remove("hidden");
    } catch (error) {
        setStatus("error", "Error");
        statusMessage.className = "status-message error";
        statusMessage.innerText = `Error: ${error}`;
        console.error("Error:", error);
    } finally {
        checkBtn.disabled = false;
    }
}

function resetResult() {
    scoreCard.classList.add("hidden");
    setStatus("idle", "Idle");
    statusMessage.className = "status-message";
    statusMessage.innerText = 'Click "Check Result" to calculate your exam score.';
}

checkBtn.addEventListener("click", checkResult);
resetBtn.addEventListener("click", resetResult);
