const dropArea = document.getElementById("dropArea");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");

// Click to open file dialog
dropArea.addEventListener("click", () => {
    fileInput.click();
});

// Drag events
dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.classList.add("active");
});

dropArea.addEventListener("dragleave", () => {
    dropArea.classList.remove("active");
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.classList.remove("active");
    displayFiles(e.dataTransfer.files);
});

// File input change
fileInput.addEventListener("change", () => {
    displayFiles(fileInput.files);
});

// Display selected files
function displayFiles(files) {
    fileList.innerHTML = "";
    for (let file of files) {
        const div = document.createElement("div");
        div.classList.add("file-item");
        div.innerText = `${file.name} (${(file.size / 1024).toFixed(2)} KB)`;
        fileList.appendChild(div);
    }
}
