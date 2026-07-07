const Router = {
  root: null,

  async init() {
    this.root = document.getElementById('pageRoot');

    document.querySelectorAll('[data-page]').forEach(button => {
      button.addEventListener('click', () => {
        this.show(button.dataset.page);
      });
    });

    await this.show('home');
  },

  async show(page) {
    const html = await fetch(`./pages/${page}.html`).then(res => res.text());

    this.root.innerHTML = html;

    document.querySelectorAll('[data-page]').forEach(button => {
      button.classList.toggle('active', button.dataset.page === page);
    });

    if (App.pages[page]) {
      App.pages[page]();
    }
  }
};