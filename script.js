// 1. แสดงเวลาปัจจุบัน (Clock)
function updateClock() {
    const clockElement = document.getElementById("clock");
    if (clockElement) {
        const now = new Date();
        clockElement.textContent = "เวลาปัจจุบัน: " + now.toLocaleTimeString('th-TH');
    }
}
setInterval(updateClock, 1000);
updateClock();

// 2. ปุ่มเปลี่ยนธีมมืด/สว่าง (Event Handling)
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
}

// 3. ตรวจสอบข้อมูลฟอร์มในหน้า contact.html (Form Validation)
function validateForm(event) {
    event.preventDefault(); // ป้องกันการรีเฟรชหน้าเว็บ

    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const resultBox = document.getElementById("form-result");

    if (name === "" || email === "" || message === "") {
        resultBox.style.color = "red";
        resultBox.textContent = "กรุณากรอกข้อมูลให้ครบทุกช่อง!";
        return false;
    }

    resultBox.style.color = "green";
    resultBox.textContent = "ขอบคุณคุณ " + name + " ทางร้านได้รับข้อความ/คำสั่งจองเรียบร้อยแล้ว!";
    document.getElementById("contactForm").reset();
    return true;
}