const Router = {
  root: null,

  async init() {
    this.root = document.getElementById('pageRoot');

    this.bindGlobalNav();

    await this.show('home');
  },

  bindGlobalNav() {
    document.querySelectorAll('.bottom-nav [data-page]').forEach(button => {
      button.addEventListener('click', () => {
        this.show(button.dataset.page);
      });
    });
  },

  bindPageLinks() {
    this.root.querySelectorAll('[data-page]').forEach(button => {
      button.addEventListener('click', () => {
        this.show(button.dataset.page);
      });
    });
  },

  async show(page) {
    const html = await fetch(`./pages/${page}.html`).then(res => res.text());

    this.root.innerHTML = html;

    document.querySelectorAll('.bottom-nav [data-page]').forEach(button => {
      button.classList.toggle('active', button.dataset.page === page);
    });

    this.bindPageLinks();

    if (App.pages[page]) {
      App.pages[page]();
    }
  }
};