const form = document.getElementById('itemForm');
const tableBody = document.querySelector('#inventoryTable tbody');

function loadItems() {
    fetch('fetch_items.php')
        .then(res => res.json())
        .then(data => {
            tableBody.innerHTML = '';
            data.forEach(item => {
                tableBody.innerHTML += `
                    <tr>
                        <td>${item.id}</td>
                        <td>${item.name}</td>
                        <td>${item.quantity}</td>
                        <td>${item.price}</td>
                        <td><button onclick="deleteItem(${item.id})">Delete</button></td>
                    </tr>`;
            });
        });
}

form.addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name.value);
    formData.append('quantity', quantity.value);
    formData.append('price', price.value);

    fetch('add_item.php', { method: 'POST', body: formData })
        .then(() => {
            form.reset();
            loadItems();
        });
});

function deleteItem(id) {
    const formData = new FormData();
    formData.append('id', id);
    fetch('delete_item.php', { method: 'POST', body: formData })
        .then(() => loadItems());
}

loadItems();
