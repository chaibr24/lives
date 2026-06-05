const observer = new IntersectionObserver(
(entries) => {

entries.forEach(entry => {

if (entry.isIntersecting) {

entry.target.classList.add("visible");

}

});

},
{
threshold: 0.15
}
);

document
.querySelectorAll(".reveal")
.forEach(el => observer.observe(el));

const copyBtn = document.getElementById("copyBtn");
const serverIp = document.getElementById("server-ip");

copyBtn.addEventListener("click", async () => {

const ip = serverIp.textContent.trim();

try {

if (navigator.clipboard) {

await navigator.clipboard.writeText(ip);

} else {

const textarea = document.createElement("textarea");

textarea.value = ip;

document.body.appendChild(textarea);

textarea.select();

document.execCommand("copy");

textarea.remove();
}

const originalText = copyBtn.textContent;
const originalBg = copyBtn.style.background;

copyBtn.textContent = "IP Copiado ✓";
copyBtn.style.background = "#16a34a";

setTimeout(() => {

copyBtn.textContent = originalText;
copyBtn.style.background = originalBg;

}, 2500);

} catch (err) {

console.error(err);

}

});