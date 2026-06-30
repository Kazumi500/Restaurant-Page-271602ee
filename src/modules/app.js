import Home from "./home.js";
import Menu from "./menu.js";
import Contact from "./contact.js";

const App = (function () {
  const content = document.getElementById("content");

  const pages = {
    home: Home,
    menu: Menu,
    contact: Contact,
  };

  function navigate(pageName) {
    content.innerHTML = pages[pageName].render();
  }

  return { navigate };
})();

export default App;