// Online Movie Ticket Booking System (Promise Chaining)

const MOVIE_PRICES = {
    "Interstellar (IMAX)": 450,
    "Inception (Dolby Atmos)": 380,
    "The Dark Knight": 350,
    "Dune: Part Two": 420
};

const movieSelect = document.getElementById("movieSelect");
const seatCountInput = document.getElementById("seatCount");
const availabilitySelect = document.getElementById("availabilitySelect");
const bookBtn = document.getElementById("bookBtn");
const resetBtn = document.getElementById("resetBtn");
const statusPill = document.getElementById("statusPill");
const pipelineLog = document.getElementById("pipelineLog");
const ticketCard = document.getElementById("ticketCard");
const ticketIdEl = document.getElementById("ticketId");
const ticketMovieEl = document.getElementById("ticketMovie");
const ticketMetaEl = document.getElementById("ticketMeta");

function setStatus(state, label) {
    statusPill.className = `status-pill ${state}`;
    statusPill.textContent = label;
}

function appendLog(message, variant = "info") {
    const placeholder = pipelineLog.querySelector(".log-placeholder");
    if (placeholder) {
        pipelineLog.innerHTML = "";
    }

    const item = document.createElement("li");
    if (variant === "success") item.className = "log-success";
    if (variant === "error") item.className = "log-error";
    item.textContent = message;
    pipelineLog.appendChild(item);
}

// ---------------- Step 1: Check Seat Availability ----------------
function checkSeatAvailability(movie, seats, seatsAvailable) {
    const startMsg = `1. Checking Seat Availability for "${movie}" (${seats} seat${seats > 1 ? "s" : ""})...`;
    console.log(startMsg);
    appendLog(startMsg);

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!Number.isInteger(seats) || seats < 1 || seats > 10) {
                reject("Invalid seat count. Please choose between 1 and 10 seats.");
                return;
            }

            if (seatsAvailable) {
                resolve({
                    movie,
                    seats,
                    totalAmount: (MOVIE_PRICES[movie] || 350) * seats,
                    message: "2. Seats are Available"
                });
            } else {
                reject("No Seats Available for the selected show.");
            }
        }, 1500);
    });
}

// ---------------- Step 2: Process Payment ----------------
function processPayment(bookingContext) {
    console.log(bookingContext.message);
    appendLog(bookingContext.message, "success");

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                ...bookingContext,
                paymentRef: `PAY-${Math.floor(100000 + Math.random() * 900000)}`,
                message: `3. Payment Processed Successfully (₹${bookingContext.totalAmount})`
            });
        }, 700);
    });
}

// ---------------- Step 3: Confirm Booking ----------------
function confirmBooking(bookingContext) {
    console.log(bookingContext.message);
    appendLog(bookingContext.message, "success");

    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                ...bookingContext,
                bookingId: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
                message: "4. Booking Confirmed Successfully"
            });
        }, 600);
    });
}

// ---------------- Step 4: Generate Ticket ----------------
function generateTicket(bookingContext) {
    console.log(bookingContext.message);
    appendLog(bookingContext.message, "success");

    return {
        ...bookingContext,
        message: "5. Ticket Generated Successfully"
    };
}

function runBookingFlow({ movie, seats, seatsAvailable }) {
    console.clear();
    pipelineLog.innerHTML = "";
    ticketCard.classList.add("hidden");
    setStatus("pending", "Processing...");
    bookBtn.disabled = true;

    checkSeatAvailability(movie, seats, seatsAvailable)
        .then(processPayment)
        .then(confirmBooking)
        .then(generateTicket)
        .then((finalTicket) => {
            console.log(finalTicket.message);
            appendLog(finalTicket.message, "success");
            setStatus("success", "Confirmed");

            ticketIdEl.textContent = finalTicket.bookingId;
            ticketMovieEl.textContent = finalTicket.movie;
            ticketMetaEl.textContent = `${finalTicket.seats} Seat(s) • Total Paid: ₹${finalTicket.totalAmount} • Ref: ${finalTicket.paymentRef}`;
            ticketCard.classList.remove("hidden");
        })
        .catch((error) => {
            const errorMsg = `Error: ${error}`;
            console.log(errorMsg);
            appendLog(errorMsg, "error");
            setStatus("error", "Failed");
        })
        .finally(() => {
            bookBtn.disabled = false;
        });
}

bookBtn.addEventListener("click", () => {
    runBookingFlow({
        movie: movieSelect.value,
        seats: Number(seatCountInput.value),
        seatsAvailable: availabilitySelect.value === "true"
    });
});

resetBtn.addEventListener("click", () => {
    ticketCard.classList.add("hidden");
    setStatus("idle", "Idle");
    pipelineLog.innerHTML = '<li class="log-placeholder">Click "Start Booking Flow" to run the Promise pipeline.</li>';
});

// Run once on initial page load so browser console output is immediately visible
runBookingFlow({
    movie: movieSelect.value,
    seats: Number(seatCountInput.value),
    seatsAvailable: true
});
