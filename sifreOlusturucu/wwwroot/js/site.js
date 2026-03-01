document.addEventListener("DOMContentLoaded", function () {
    const output = document.getElementById("passwordOutput");
    const lenRange = document.getElementById("lenRange");
    const lenLabel = document.getElementById("lenLabel");
    const generateBtn = document.getElementById("generateBtn");
    const copyBtn = document.getElementById("copyBtn");

    lenRange.addEventListener("input", () => {
        lenLabel.textContent = lenRange.value;
    });

    function generatePassword() {
        const length = lenRange.value;
        const upper = document.getElementById("incUpper").checked;
        const nums = document.getElementById("incNumbers").checked;
        const syms = document.getElementById("incSymbols").checked;

        let charset = "abcdefghijklmnopqrstuvwxyz";
        if (upper) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (nums) charset += "0123456789";
        if (syms) charset += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

        let password = "";
        for (let i = 0; i < length; i++) {
            password += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        output.value = password;
    }

    copyBtn.addEventListener("click", () => {
        if (!output.value) return;
        navigator.clipboard.writeText(output.value);

        // Basit geri bildirim
        copyBtn.innerHTML = '<i class="bi bi-check-lg"></i>';
        setTimeout(() => {
            copyBtn.innerHTML = '<i class="bi bi-clipboard-check"></i>';
        }, 1500);
    });

    generateBtn.addEventListener("click", generatePassword);
    generatePassword(); // Sayfa açılınca ilk şifreyi üret
});