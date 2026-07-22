// Shared header/footer markup, injected on every page (see pages/*.html).
// Edit the content here to update it across the whole site.
const SITE_HEADER = `
<header>
    <div id="logo-title">
        <a href="index.html">
            <img src="../src/favicon.svg" alt="Choose Your Starter logo">
        </a>
        <h1>Choose your starter!</h1>
    </div>
    <nav>
        <ul>
            <li><a href="grasstype.html">Bulbasaur</a></li>
            <li><a href="firetype.html">Charmander</a></li>
            <li><a href="watertype.html">Squirtle</a></li>
        </ul>
    </nav>
</header>
`;

const SITE_FOOTER = `
<footer>
    <div class="footer-content">
        <p>2026 Choose Your Starter!</p>
        <p>
            Images and Pokémon data is gathered from <a href="https://pokemondb.net/" target="_blank">Pokémon Database</a> and <a href="https://bulbapedia.bulbagarden.net/wiki/Main_Page" target="_blank">Bulbapedia</a>.
        </p>
        <p> Created by <span lang="sv-se" id="my-name">Jacob Hellström</span>.</p>
    </div>
</footer>
`;

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('[data-include="header"]').forEach(el => { el.outerHTML = SITE_HEADER; });
    document.querySelectorAll('[data-include="footer"]').forEach(el => { el.outerHTML = SITE_FOOTER; });
});
