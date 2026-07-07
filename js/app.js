const App = {
  pages: {
    home() {
      console.log('home loaded');
    },
    contacts() {
      console.log('contacts loaded');
    },
    form() {
      console.log('form loaded');
    },
    follow() {
      console.log('follow loaded');
    },
    settings() {
      console.log('settings loaded');
    }
  },

  init() {
    Router.init();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});