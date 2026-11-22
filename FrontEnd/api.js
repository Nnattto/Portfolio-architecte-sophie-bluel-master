export async function getWorksList() {
    const response = await fetch('http://localhost:5678/api/works');
    if (response.ok) {
        return await response.json();
    } else {
        return;
    }
}

export async function deleteWork(id) {
    const token = localStorage.getItem("token");

    const response = await fetch('http://localhost:5678/api/works/' + id, {
        method: "DELETE",
        headers: { "Authorization": "Bearer " + token }
    });
    return response.ok;
}

export async function getCategoriesList() {
    const response = await fetch('http://localhost:5678/api/categories');
    if (response.ok) {
        return await response.json();
    } else {
        return;
    }
}

export async function addWork(formData) {
    const token = localStorage.getItem("token");

    const response = await fetch('http://localhost:5678/api/works', {
        method: "POST",
        headers: { "Authorization": "Bearer " + token },
        body: formData 
    });
    return response.ok;
}