export async function getWorksList() {
    const response = await fetch('http://localhost:5678/api/works');
    if (response.ok) {
        return await response.json();
    } else {
        return;
    }
}