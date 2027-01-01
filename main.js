// 1. Извлечение чисел из строки
const extractNumbers = (str) => {
    return (str.match(/\d+/g) || []).map(Number);
};
console.log('Задание 1:', extractNumbers('a1fg5hj6'));

// 2. Рекурсия: числа Фибоначчи до 144
const fibonacci = (a = 0, b = 1) => {
    if (a > 144) return;
    console.log('Фибоначчи:', a);
    if (b <= 144) {
        setTimeout(() => fibonacci(b, a + b), 1000);
    }
};
fibonacci();

// 3. Получение названий товаров
const API = 'https://fakestoreapi.com/products';
const getTitles = async () => {
    try {
        const response = await fetch(API);
        if (!response.ok) throw new Error(`Ошибка ${response.status}`);
        const products = await response.json();
        products.forEach(product => console.log(product.title));
    } catch (error) {
        console.error('Задание 3:', error.message);
    }
};
getTitles();

// 4. Делегирование событий
const colors = document.querySelector('#colors');
colors.addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') {
        document.body.style.backgroundColor = event.target.textContent;
    }
});

// 5. Меню и активный пункт через classList
const menu = document.querySelector('#menu');
const toggle = document.querySelector('#toggle');
toggle.addEventListener('click', () => {
    menu.classList.toggle('hidden');
});
menu.addEventListener('click', (event) => {
    if (event.target.tagName !== 'BUTTON') return;
    menu.querySelectorAll('button').forEach(button => {
        button.classList.remove('active');
    });
    event.target.classList.add('active');
});

// 6. Счётчик от 0 до 100
const counter = document.querySelector('#counter');
let count = 0;
const interval = setInterval(() => {
    count++;
    counter.textContent = count;
    if (count >= 100) clearInterval(interval);
}, 1);

// Общая функция вывода карточек
const renderProducts = (products, container, showRating = false) => {
    container.replaceChildren();
    products.forEach(product => {
        const card = document.createElement('article');
        card.classList.add('product');
        const name = document.createElement('h3');
        name.textContent = product.title || product.name;
        const price = document.createElement('p');
        price.textContent = `Цена: ${product.price} ${showRating ? '$' : 'сом'}`;
        card.append(name, price);
        if (showRating) {
            const rating = document.createElement('p');
            rating.textContent = `Рейтинг: ${product.rating.rate}`;
            card.append(rating);
        }
        container.append(card);
    });
};

// 7. Получение товаров из локального JSON
const getLocalProducts = async () => {
    try {
        const response = await fetch('./products.json');
        if (!response.ok) throw new Error(`Ошибка ${response.status}`);
        const products = await response.json();
        const available = products.filter(product => product.inStock === true);
        renderProducts(available, document.querySelector('#local-products'));
    } catch (error) {
        document.querySelector('#local-status').textContent = error.message;
    }
};
getLocalProducts();

// 8. GET-запрос и поиск в реальном времени
const load = document.querySelector('#load');
const search = document.querySelector('#search');
const status = document.querySelector('#status');
const apiProducts = document.querySelector('#api-products');
let allProducts = [];
const filterProducts = () => {
    const query = search.value.trim().toLowerCase();
    const filtered = allProducts.filter(product => product.title.toLowerCase().includes(query));
    renderProducts(filtered, apiProducts, true);
    status.textContent = filtered.length ? `Найдено: ${filtered.length}` : 'Товары не найдены';
};
load.addEventListener('click', async () => {
    load.disabled = true;
    status.textContent = 'Загрузка...';
    try {
        const response = await fetch(API);
        if (!response.ok) throw new Error(`Ошибка ${response.status}`);
        allProducts = await response.json();
        filterProducts();
    } catch (error) {
        status.textContent = `Не удалось загрузить товары: ${error.message}`;
    } finally {
        load.disabled = false;
    }
});
search.addEventListener('input', filterProducts);
