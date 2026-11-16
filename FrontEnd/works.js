const reponse = await fetch('http://localhost:5678/api/works');
const works = await reponse.json();

selectedWorks("Tous");

const categories = [];

for (let i = 0; i < works.length; i++) {
    const categoryName = works[i].category.name

    if (!categories.includes(categoryName)) {
        categories.push(categoryName);
    }
}

const sectionCategory = document.querySelector(".category");

for (let i = 0; i < categories.length; i++) {
    const button = document.createElement("button");
    button.innerText = categories[i];

    button.addEventListener("click", function() {
        const ancien = document.querySelector(".category .active");
        ancien.classList.remove("active");

        button.classList.add("active");

        selectedWorks(button.innerText);
    });

    sectionCategory.appendChild(button);
}

const buttonAll = document.querySelector("#btn-all");
buttonAll.addEventListener("click", function () {
    const ancien = document.querySelector(".category .active");
    ancien.classList.remove("active");

    buttonAll.classList.add("active");
    selectedWorks("Tous");
});

function selectedWorks(choosedCategory) {
    const sectionGallery = document.querySelector(".gallery");

    sectionGallery.innerHTML = "";

    for (let i = 0; i < works.length; i++) {
        const article = works[i];

        if (choosedCategory === "Tous" || article.category.name === choosedCategory) {
            const worksElement = document.createElement("figure");

            const imageElement = document.createElement("img");
            imageElement.src = article.imageUrl;
            const captionElement = document.createElement("figcaption");
            captionElement.innerText = article.title;

            sectionGallery.appendChild(worksElement);
            worksElement.appendChild(imageElement);
            worksElement.appendChild(captionElement);
        }
    }
}