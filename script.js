
/* =====================================
   ANU LLB SEMESTER 1 SUBJECT DATA
===================================== */

const syllabusPDF = "Pdfs/ANU_LLB_Sem1_Syllabus.pdf";

const subjects = [

    {
        number: "PAPER 01",
        name: "General English and Legal Language",
        description: "English language skills and legal terminology.",
        pdf: "Pdfs/Paper-1_General_English_and_Legal_Language.pdf"
    },

    {
        number: "PAPER 02",
        name: "Information Technology and Artificial Intelligence in Legal Profession",
        description: "Information technology, AI and their applications in the legal profession.",
        pdf: "Pdfs/Paper-2_Information_Technology_and_AI_in_Legal_Profession.pdf"
    },

    {
        number: "PAPER 03",
        name: "Law of Contracts – I",
        description: "Fundamental principles of contract law and the Indian Contract Act.",
        pdf: "Pdfs/Paper-3_Law_of_Contracts-I.pdf"
    },

    {
        number: "PAPER 04",
        name: "Law and Legal System in India",
        description: "Indian legal system, courts and the administration of justice.",
        pdf: "Pdfs/Paper-4_Law_and_Legal_System_in_India.pdf"
    },

    {
        number: "PAPER 05",
        name: "Political Science – I",
        description: "Political concepts, institutions and fundamental political theories.",
        pdf: "Pdfs/Paper-5_Political_Science-I.pdf"
    },

    {
        number: "PAPER 06",
        name: "History – I",
        description: "Historical developments and their relevance to legal studies.",
        pdf: "Pdfs/Paper-6_History-I.pdf"
    }

];


/* =====================================
   GENERATE SUBJECT CARDS
===================================== */

const subjectsContainer = document.getElementById("subjectsContainer");

function displaySubjects(subjectList) {

    subjectsContainer.innerHTML = "";

    subjectList.forEach((subject) => {

        const card = document.createElement("div");

        card.className = "subject-card";

        const number = document.createElement("span");
        number.className = "subject-number";
        number.textContent = subject.number;

        const title = document.createElement("h3");
        title.textContent = subject.name;

        const description = document.createElement("p");
        description.textContent = subject.description;

        const actions = document.createElement("div");
        actions.className = "subject-actions";

        const readButton = document.createElement("button");
        readButton.className = "outline-btn";
        readButton.textContent = "Read PDF";
        readButton.addEventListener("click", () => {
            openPDF(subject.name, subject.pdf);
        });

        const downloadButton = document.createElement("a");
        downloadButton.className = "primary-small-btn";
        downloadButton.textContent = "Download";
        downloadButton.href = subject.pdf;
        downloadButton.setAttribute("download", "");

        actions.appendChild(readButton);
        actions.appendChild(downloadButton);

        card.appendChild(number);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(actions);

        subjectsContainer.appendChild(card);

    });

    document.getElementById("noResults").hidden = subjectList.length !== 0;

}


/* =====================================
   SEARCH SUBJECTS
===================================== */

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

    const searchText = this.value.toLowerCase().trim();

    const filteredSubjects = subjects.filter((subject) => {

        return (
            subject.name.toLowerCase().includes(searchText) ||
            subject.number.toLowerCase().includes(searchText) ||
            subject.description.toLowerCase().includes(searchText)
        );

    });

    displaySubjects(filteredSubjects);

});


/* =====================================
   OPEN PDF READER
===================================== */

function openPDF(title, filePath) {

    const modal = document.getElementById("pdfModal");
    const frame = document.getElementById("pdfFrame");
    const pdfTitle = document.getElementById("pdfTitle");
    const downloadLink = document.getElementById("modalDownload");

    pdfTitle.textContent = title;

    frame.src = filePath;

    downloadLink.href = filePath;
    downloadLink.setAttribute("download", "");

    modal.classList.add("active");

    document.body.style.overflow = "hidden";

}


/* =====================================
   READ SYLLABUS
===================================== */

function readSyllabus() {

    openPDF("ANU LL.B Semester 1 Syllabus", syllabusPDF);

}


/* =====================================
   DOWNLOAD SYLLABUS
===================================== */

function downloadSyllabus() {

    const link = document.createElement("a");

    link.href = syllabusPDF;
    link.download = "ANU_LLB_Sem1_Syllabus.pdf";

    document.body.appendChild(link);

    link.click();

    link.remove();

}


/* =====================================
   CLOSE PDF READER
===================================== */

function closePDF() {

    const modal = document.getElementById("pdfModal");
    const frame = document.getElementById("pdfFrame");

    modal.classList.remove("active");

    frame.src = "";

    document.body.style.overflow = "";

}


/* =====================================
   CLOSE MODAL WHEN CLICKING OUTSIDE
===================================== */

document.getElementById("pdfModal").addEventListener("click", function (event) {

    if (event.target === this) {
        closePDF();
    }

});


/* =====================================
   CLOSE MODAL USING ESCAPE KEY
===================================== */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closePDF();
    }

});


/* =====================================
   INITIALIZE WEBSITE
===================================== */

displaySubjects(subjects);
