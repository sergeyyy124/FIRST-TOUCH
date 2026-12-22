
(() => {
    const grid = document.getElementById("catalogProducts");
    if (!grid) return;

    const clubs = [
        ["Реал Мадрид","Испания","#FFFFFF"],
        ["Барселона","Испания","#A50044"],
        ["Атлетико Мадрид","Испания","#CB3524"],
        ["Бавария","Германия","#DC052D"],
        ["Боруссия Дортмунд","Германия","#FDE100"],
        ["Манчестер Сити","Англия","#6CABDD"],
        ["Ливерпуль","Англия","#C8102E"],
        ["Арсенал","Англия","#EF0107"],
        ["Челси","Англия","#034694"],
        ["Манчестер Юнайтед","Англия","#DA291C"],
        ["ПСЖ","Франция","#004170"],
        ["Интер","Италия","#00529F"],
        ["Милан","Италия","#FB090B"],
        ["Ювентус","Италия","#FFFFFF"],
        ["Наполи","Италия","#00AEEF"],
        ["Аякс","Нидерланды","#D2122E"],
        ["Бенфика","Португалия","#E83030"],
        ["Порту","Португалия","#0066B3"]
    ];

    const money = value =>
        Number(value).toLocaleString("ru-RU") + " ₽";

    const title = document.getElementById("catalogTitle");
    const description = document.getElementById("catalogDescription");
    const label = document.getElementById("catalogLabel");
    const count = document.getElementById("catalogCount");
    const back = document.getElementById("backToClubs");

    function renderClubs() {
        grid.innerHTML = clubs.map((club,i) => `
            <button class="club-card" data-club="${i}"
                style="--club-color:${club[2]}">
                <span class="club-number">CLUB ${String(i+1).padStart(2,"0")}</span>
                <div class="club-color"></div>
                <h3>${club[0]}</h3>
                <p>${club[1]} · SEASON 2026/27</p>
                <span class="club-arrow">↗</span>
            </button>
        `).join("");

        title.innerHTML = 'ВЫБЕРИ КЛУБ<span>.</span>';
        description.textContent = "18 клубов. Домашняя и гостевая форма.";
        label.textContent = "01 / CLUB COLLECTION";
        count.textContent = "18 CLUBS";
        back.hidden = true;
    }

    function renderKits(index) {
        const club = clubs[index];

        const kits = [
            {name:"Домашняя форма",type:"HOME"},
            {name:"Гостевая форма",type:"AWAY"}
        ];

        grid.innerHTML = kits.map((kit,i) => {
            const id = `ft-${index}-${kit.type}`;

            return `
                <article class="kit-card" style="--club-color:${club[2]}">
                    <div class="kit-symbol"></div>
                    <span class="kit-edition">
                        ${kit.type} / 2026–27
                    </span>
                    <h3>${club[0]}</h3>
                    <p class="kit-description">${kit.name}</p>
                    <div class="kit-price">${money(2590)}</div>

                    <select class="kit-size" data-size="${id}">
                        <option value="">ВЫБЕРИ РАЗМЕР</option>
                        ${["S","M","L","XL","XXL"].map(s =>
                            `<option value="${s}">${s}</option>`
                        ).join("")}
                    </select>

                    <button class="kit-add" data-add="${id}">
                        ДОБАВИТЬ В КОРЗИНУ +
                    </button>
                </article>
            `;
        }).join("");

        title.innerHTML = `${club[0].toUpperCase()}<span>.</span>`;
        description.textContent = `${club[1]} · Коллекция 2026/27`;
        label.textContent = "02 / TEAM COLLECTION";
        count.textContent = "2 KITS";
        back.hidden = false;
    }

    grid.addEventListener("click",event => {
        const clubButton = event.target.closest("[data-club]");
        const addButton = event.target.closest("[data-add]");

        if (clubButton) {
            renderKits(Number(clubButton.dataset.club));
            return;
        }

        if (addButton) {
            const id = addButton.dataset.add;
            const size = grid.querySelector(`[data-size="${id}"]`);

            if (!size || !size.value) {
                alert("Сначала выбери размер.");
                return;
            }

            const index = Number(id.split("-")[1]);
            const type = id.split("-")[2];
            const club = clubs[index];

            const product = (window.products || []).find(p =>
                p.team === club[0] && p.type === type
            );

            if (!product) {
                alert("Товар пока не найден в базе магазина. Нужно синхронизировать его с корзиной.");
                return;
            }

            if (typeof window.addToCart === "function") {
                window.addToCart(product.id,size.value);
            } else {
                alert("Корзина не подключена.");
            }
        }
    });

    back.addEventListener("click",renderClubs);

    renderClubs();
})();
