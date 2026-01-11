let products = JSON.parse(localStorage.getItem('redbird_data')) || [];

function showSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.getElementById('view-title').innerText = id.toUpperCase();
    render(); 
}

function handleSave() {
    const name = document.getElementById('p-name').value;
    const price = document.getElementById('p-price').value;
    const category = document.getElementById('p-category').value;
    const url = document.getElementById('p-url').value || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400';

    if (!name || !price) {
        alert("Please enter Name and Price!");
        return;
    }

   
    const newItem = { id: Date.now(), name, price: Number(price), category, url };
    products.push(newItem);

    
    localStorage.setItem('redbird_data', JSON.stringify(products));
    
    alert("Item Saved to Redbird Database!");

    
    document.getElementById('p-name').value = '';
    document.getElementById('p-price').value = '';
    document.getElementById('p-url').value = '';

    render(); 
    showSection('dashboard');
}

function render() {
    
    if(document.getElementById('kpi-count')) {
        document.getElementById('kpi-count').innerText = products.length;
        const total = products.reduce((sum, item) => sum + item.price, 0);
        document.getElementById('kpi-value').innerText = total + " DH";
    }

    
    const cats = ['pizzas', 'tacos', 'burgers'];
    cats.forEach(cat => {
        const grid = document.getElementById(`${cat}-grid`);
        if (grid) {
            const filtered = products.filter(p => p.category === cat);
            grid.innerHTML = filtered.map(item => `
                <div class="product-card">
                    <img src="${item.url}">
                    <div class="product-info">
                        <h3>${item.name}</h3>
                        <p class="price">${item.price} DH</p>
                        <button class="btn-delete" onclick="deleteItem(${item.id})">Remove</button>
                    </div>
                </div>
            `).join('');
        }
    });
}

function deleteItem(id) {
    products = products.filter(p => p.id !== id);
    localStorage.setItem('redbird_data', JSON.stringify(products)); // تحديث الحفظ بعد الحذف
    render();
}


window.onload = render;