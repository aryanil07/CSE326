
function filterCars(category) {
    let cars = document.querySelectorAll(".car");

    cars.forEach(function(car) {
        if (category == "all" || car.dataset.cat == category) {
            car.style.display = "block";
        } else {
            car.style.display = "none";
        }
    });
}
document.querySelectorAll(".thumbs img").forEach(function(img) {
    img.addEventListener("click", function() {
        let main = this.parentElement.parentElement.querySelector(".main");
        main.src = this.src;
    });
});
document.querySelectorAll(".choose").forEach(function(btn) {
    btn.addEventListener("click", function() {
        document.getElementById("car").value = this.dataset.car;
        calculate();
    });
});
function requestBooking() {
    let car = document.getElementById("car");
    let pack = document.querySelector('input[name="package"]:checked');
    let ribbon = document.getElementById("ribbon");

    let hours = Number(pack.value);
    let rate = Number(car.selectedOptions[0].dataset.rate);
    let extra = ribbon.checked ? 3500 : 0;

    let booking = {
        car: car.options[car.selectedIndex].text,
        package: pack.parentElement.innerText.trim(),
        hours: hours,
        rate: rate,
        decoration: extra,
        total: rate * hours + extra
    };

    sessionStorage.setItem("booking", JSON.stringify(booking));
    window.location.href = "booking.html";
}   
function calculate() {
    let car = document.getElementById("car");
    let selected = car.options[car.selectedIndex];

    let rate = Number(selected.dataset.rate);
    let hours = Number(document.querySelector('input[name="package"]:checked').value);
    let decoration = document.getElementById("ribbon").checked;

    let total = rate * hours;

    if (decoration) {
        total = total + 3500;
    }

    document.getElementById("s-car").innerText = selected.text;
    document.getElementById("s-pack").innerText = hours + " Hour Package";
    document.getElementById("s-hours").innerText = hours;
    document.getElementById("s-ribbon").innerText = decoration ? "₹3,500" : "No";
    document.getElementById("total").innerText = total.toLocaleString("en-IN");
}
let booking = JSON.parse(sessionStorage.getItem("booking"));
if (document.getElementById("bill-car") && booking) {
    document.getElementById("bill-car").innerText = booking.car;
    document.getElementById("bill-package").innerText = booking.package;
    document.getElementById("bill-hours").innerText = booking.hours + " Hours";
    document.getElementById("bill-rate").innerText = "₹" + booking.rate;
    document.getElementById("bill-decoration").innerText =
        booking.decoration ? "₹" + booking.decoration : "Not selected";
    document.getElementById("bill-total").innerText = "₹" + booking.total;
}
document.getElementById("car").addEventListener("change", calculate);
document.getElementById("ribbon").addEventListener("change", calculate);

document.querySelectorAll('input[name="package"]').forEach(function(input) {
    input.addEventListener("change", calculate);
});
calculate();
