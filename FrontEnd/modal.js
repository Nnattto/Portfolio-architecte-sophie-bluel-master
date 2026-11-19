import { getWorksList, deleteWork } from "./api.js";
import { selectedWorks } from "./works.js";

const modal = document.querySelector("#modal");
const addPicturesWindow = document.querySelector("#addPicturesWindow");
const picturesGallery = document.querySelector("#picturesGallery");
const openButton = document.querySelector("#openButton");
const closeButton = document.querySelector("#closeButton");
const returnButton = document.querySelector("#returnButton");
const newPictures = document.querySelector("#newPictures");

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

openButton.addEventListener("click", function () {
    drawGallery();
    modal.classList.toggle("mask", false);
});

closeButton.addEventListener("click", function () {
    closeModal();
    showPicturesGallery();
});

returnButton.addEventListener("click", function () {
    showPicturesGallery();
});

modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeModal();
        showPicturesGallery();
    }
});

newPictures.addEventListener("click", function () {
    showAddPicturesWindow();
});