
:root {
    --catalog-bg: #090b0e;
    --catalog-card: #12161c;
    --catalog-line: rgba(255,255,255,.09);
    --catalog-muted: #858b96;
    --catalog-white: #f5f6f7;
}

body {
    background: var(--catalog-bg);
    color: var(--catalog-white);
}

.catalog-hero {
    min-height: 390px;
    padding: 155px 7% 55px;
    background:
        radial-gradient(ellipse at 80% 30%, #252b34 0%, transparent 50%),
        linear-gradient(120deg,#090b0e,#141820);
    display: flex;
    flex-direction: column;
    justify-content: center;
    border-bottom: 1px solid var(--catalog-line);
}

.section-label {
    color: #a4aab4;
    font-size: 11px;
    letter-spacing: 3px;
    font-weight: 700;
}

.catalog-hero h1 {
    font-size: clamp(65px, 11vw, 125px);
    line-height: .83;
    letter-spacing: -5px;
    margin: 35px 0 25px;
    font-weight: 900;
}

.catalog-hero h1 span {
    color: #8d96a3;
}

.catalog-hero > p {
    color: #b4bac4;
    letter-spacing: 2px;
    font-size: 12px;
}

.hero-bottom {
    display: flex;
    justify-content: space-between;
    margin-top: 65px;
    padding-top: 20px;
    border-top: 1px solid var(--catalog-line);
    color: var(--catalog-muted);
    font-size: 10px;
    letter-spacing: 2px;
}

.catalog-layout {
    padding: 75px 7% 110px;
}

.catalog-heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px;
}

.catalog-heading h2 {
    font-size: clamp(30px,5vw,55px);
    margin: 15px 0;
    letter-spacing: -2px;
}

.catalog-heading h2 span {
    color: #8e98a6;
}

.catalog-heading p {
    color: var(--catalog-muted);
    font-size: 14px;
}

.catalog-count {
    color: #858d99;
    font-size: 11px;
    letter-spacing: 2px;
    margin: 35px 0 20px;
}

.catalog-products {
    display: grid;
    grid-template-columns: repeat(3,minmax(0,1fr));
    gap: 16px;
}

.club-card {
    position: relative;
    text-align: left;
    min-height: 185px;
    padding: 24px;
    background: linear-gradient(145deg,#171c24,#101318);
    border: 1px solid var(--catalog-line);
    color: white;
    cursor: pointer;
    transition: .25s ease;
    overflow: hidden;
}

.club-card:hover {
    border-color: #9da8b7;
    transform: translateY(-4px);
    background: #1c222b;
}

.club-card::after {
    content: "";
    position: absolute;
    width: 110px;
    height: 110px;
    border: 18px solid var(--club-color);
    opacity: .13;
    border-radius: 50%;
    right: -25px;
    top: 35px;
    pointer-events: none;
}

.club-number {
    color: #747d8a;
    font-size: 11px;
    letter-spacing: 2px;
}

.club-color {
    display: inline-block;
    width: 25px;
    height: 4px;
    margin-top: 20px;
    background: var(--club-color);
}

.club-card h3 {
    font-size: 23px;
    margin: 18px 0 8px;
}

.club-card p {
    font-size: 12px;
    color: #9199a5;
}

.club-arrow {
    position: absolute;
    bottom: 23px;
    right: 24px;
    font-size: 18px;
    color: #aeb7c3;
}

.kit-card {
    background: linear-gradient(145deg,#171c24,#101318);
    border: 1px solid var(--catalog-line);
    padding: 30px;
    transition: .25s;
}

.kit-card:hover {
    border-color: #9da8b7;
}

.kit-symbol {
    height: 180px;
    display: grid;
    place-items: center;
    background: linear-gradient(145deg,#202732,#11151b);
    margin-bottom: 25px;
    position: relative;
    overflow: hidden;
}

.kit-symbol::before {
    content: "";
    width: 105px;
    height: 125px;
    background: var(--club-color);
    clip-path: polygon(25% 0,40% 10%,60% 10%,75% 0,100% 20%,82% 43%,72% 33%,72% 100%,28% 100%,28% 33%,18% 43%,0 20%);
    opacity: .8;
}

.kit-edition {
    color: #a4adba;
    font-size: 10px;
    letter-spacing: 2px;
}

.kit-card h3 {
    font-size: 24px;
    margin: 12px 0;
}

.kit-description {
    color: #929aa6;
    font-size: 12px;
}

.kit-price {
    font-size: 25px;
    font-weight: 800;
    margin: 22px 0;
}

.kit-size {
    width: 100%;
    padding: 13px;
    background: #0c0f13;
    color: white;
    border: 1px solid var(--catalog-line);
    margin-bottom: 12px;
}

.kit-add {
    width: 100%;
    padding: 15px;
    background: #e8ebef;
    color: #101318;
    font-weight: 800;
    letter-spacing: 1px;
    cursor: pointer;
    border: none;
    transition: .2s;
}

.kit-add:hover {
    background: white;
    transform: translateY(-2px);
}

.back-button {
    padding: 13px 20px;
    border: 1px solid var(--catalog-line);
    background: transparent;
    color: white;
    cursor: pointer;
}

@media(max-width:850px) {
    .catalog-products {
        grid-template-columns: repeat(2,minmax(0,1fr));
    }
}

@media(max-width:550px) {
    .catalog-hero {
        padding: 130px 6% 40px;
        min-height: 340px;
    }

    .catalog-hero h1 {
        letter-spacing: -3px;
    }

    .catalog-layout {
        padding: 55px 5% 75px;
    }

    .catalog-products {
        grid-template-columns: 1fr;
    }

    .catalog-heading {
        align-items: flex-start;
        flex-direction: column;
    }

    .hero-bottom {
        font-size: 9px;
    }
}

