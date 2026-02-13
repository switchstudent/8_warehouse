import themeSwitcher from "./lib/theme-switcher.js";
import router from "./route.js";
import inventoryAPI from "./api/inventory.mock.server.js";

router.start();

inventoryAPI();

function initializeThemeSwitcher() {
  themeSwitcher();
}
document.addEventListener("DOMContentLoaded", initializeThemeSwitcher);
