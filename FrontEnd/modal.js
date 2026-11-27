import { getWorksList, deleteWork, getCategoriesList, addWork } from "./api.js";
import { selectedWorks } from "./works.js";

const modal = document.querySelector("#modal");
const addPicturesWindow = document.querySelector("#addPicturesWindow");
const picturesGallery = document.querySelector("#picturesGallery");
const openButton = document.querySelector("#openButton");
const closeButton = document.querySelector("#closeButton");
const returnButton = document.querySelector("#returnButton");
const newPictures = document.querySelector("#newPictures");
const imagePushed = document.querySelector("#image");
const logo = document.querySelector(".fa-image");
const pill = document.querySelector(".pill");
const text = document.querySelector(".imageZoneText");
const picturesForm = document.querySelector(".addPicturesForm");
const titleForm = document.querySelector("#title");
const categoryForm = document.querySelector("#category");
const errorMsg = document.querySelector("#errorMsg");
const validate = document.querySelector("#validate");

function showPicturesGallery() {
    picturesGallery.classList.toggle("mask", false);
    addPicturesWindow.classList.toggle("mask", true);
}

function showAddPicturesWindow() {
    addPicturesWindow.classList.toggle("mask", false);
    picturesGallery.classList.toggle("mask", true);
}

function closeModal() {
    modal.classList.toggle("mask", true);
}

function resetPreview() {
    const ancienne = document.querySelector("#imgPreview");
    if (ancienne) {
        ancienne.remove();
    }
    logo.classList.toggle("mask", false);
    pill.classList.toggle("mask", false);
    text.classList.toggle("mask", false);
    errorMsg.classList.toggle("mask", true);
    imagePushed.value = "";
}

function resetForm() {
    resetPreview();
    picturesForm.reset();
    updateValidateButton();
}

function isFormValid() {
    const fichier = imagePushed.files[0];
    if (fichier === undefined) {
        return false;
    }
    if (!fichier.type.includes("image/jpeg") && !fichier.type.includes("image/png")) {      
        return false;
    }
    if (fichier.size > 4194304) {
        return false;
    }
    if (titleForm.value.trim() === "") {
        return false;
    }
    if (categoryForm.value === "") {
        return false;
    }
    return true;
}

function updateValidateButton() {
    const valide = isFormValid();
    if (valide) {
        validate.classList.toggle("ready", true);
        errorMsg.classList.toggle("mask", true);
    } else {
        validate.classList.toggle("ready", false);
    }

}

async function drawGallery() {
    const works = await getWorksList();
    const gallery = document.querySelector("#modalGallery");

    gallery.innerHTML = "";
    for (let i = 0; i < works.length; i++) {
        const article = works[i];

        const worksElement = document.createElement("figure");
        const imageElement = document.createElement("img");
        imageElement.src = article.imageUrl;
        imageElement.alt = article.title;

        const buttonElement = document.createElement("button");
        buttonElement.type = "button";
        buttonElement.classList.add("trash");
        buttonElement.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
        
        gallery.appendChild(worksElement);
        worksElement.appendChild(imageElement);
        worksElement.appendChild(buttonElement);

        buttonElement.addEventListener("click", async function() {
            const isDeleted = await deleteWork(article.id);
            
            if (isDeleted) {
                drawGallery();
                selectedWorks("Tous");
            }
        })
    }
}

async function categoriesList() {
    const categories = await getCategoriesList();
    const list = document.querySelector("#category");
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.innerText = "-- Choisissez une catégorie --"

    list.innerHTML = "";
    list.appendChild(defaultOption);

    for (let i = 0; i < categories.length; i++) {
        const category = categories[i];
        const optionElement = document.createElement("option");
        optionElement.value = category.id;
        optionElement.innerText = category.name;

        list.appendChild(optionElement);
    }
    updateValidateButton();
}

openButton.addEventListener("click", function () {
    drawGallery();
    modal.classList.toggle("mask", false);
});

closeButton.addEventListener("click", function () {
    closeModal();
    resetForm();
    showPicturesGallery();
});

returnButton.addEventListener("click", function () {
    resetForm();
    showPicturesGallery();
});

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeModal();
        resetForm();
        showPicturesGallery();
    }
});

newPictures.addEventListener("click", function () {
    categoriesList();
    showAddPicturesWindow();
});

imagePushed.addEventListener("change", function () {
    const fichier = imagePushed.files[0];
    const oldPreview = document.querySelector("#imgPreview");
    const imageZone = document.querySelector(".imageZone");
    if (!fichier) {
        resetPreview();
        updateValidateButton();
        return;
    }
    const previewElement = document.createElement("img");
    if (oldPreview) {
        oldPreview.remove();
    }
    previewElement.src = URL.createObjectURL(fichier);
    previewElement.alt = "aperçu de l'image";
    previewElement.id = "imgPreview";

    imageZone.appendChild(previewElement);
    logo.classList.toggle("mask", true);
    pill.classList.toggle("mask", true);
    text.classList.toggle("mask", true);
    updateValidateButton();
});

titleForm.addEventListener("input", function () {
    updateValidateButton();
})

categoryForm.addEventListener("change", function () {
    updateValidateButton();
})

picturesForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const filled = isFormValid();
    if (filled === true) {
        errorMsg.classList.toggle("mask", true);
        const formData = new FormData(picturesForm);
        const isAdded = await addWork(formData);
        if (isAdded) {
            drawGallery();
            selectedWorks("Tous");
            resetForm();
            showPicturesGallery();
        } else {
            errorMsg.classList.toggle("mask", false);
        }
    } else {
        errorMsg.classList.toggle("mask", false);
    }
});