// Shared header/footer markup, injected on every page (see index.html and */index.html).
// Edit the content here to update it across the whole site.

// Pages live at different depths (index.html at the root, the type pages one
// folder down as e.g. firetype/index.html). Derive the path back to the site
// root from how this script itself was referenced, so the links below work
// no matter which depth includes it.
const scriptSrc = document.currentScript.getAttribute("src");
const rootPath = scriptSrc.replace(/includes\.js$/, "");

const SITE_HEADER = `
<header>
    <div id="logo-title">
        <a href="${rootPath || "./"}">
            <img src="${rootPath}src/favicon.svg" alt="Choose Your Starter logo">
        </a>
        <h1>Choose your starter!</h1>
    </div>
    <nav>
        <ul>
            <li><a href="${rootPath}grasstype/">Bulbasaur</a></li>
            <li><a href="${rootPath}firetype/">Charmander</a></li>
            <li><a href="${rootPath}watertype/">Squirtle</a></li>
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
