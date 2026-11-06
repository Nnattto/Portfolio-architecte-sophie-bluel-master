const reponse = await fetch('http://localhost:5678/api/works');
const works = await reponse.json();

const sectionGallery = document.querySelector(".gallery");

for (let i = 0; i < works.length; i++) {
    const article = works[i];

    const worksElement = document.createElement("figure");

    const imageElement = document.createElement("img");
    imageElement.src = article.imageUrl;
    const captionElement = document.createElement("figcaption");
    captionElement.innerText = article.title;

    sectionGallery.appendChild(worksElement);
    worksElement.appendChild(imageElement);
    worksElement.appendChild(captionElement);
}
