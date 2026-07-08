const App = {
  pages: {
    home() {
      console.log('home loaded');
    },
contacts() {
  const list = document.getElementById('contactList');

  list.innerHTML = `
    <div class="contact-item">
      <h3>山田 太郎</h3>
      <p>株式会社〇〇</p>
    </div>

    <div class="contact-item">
      <h3>佐藤 花子</h3>
      <p>△△商事</p>
    </div>
  `;
},
form() {
  const button = document.getElementById('saveContactButton');

  if (!button) return;

  button.addEventListener('click', async () => {
    const data = {
      company: document.getElementById('company').value,
      name: document.getElementById('name').value,
      phone: document.getElementById('tel').value,
      email: document.getElementById('mail').value,
      memo: document.getElementById('memo').value
    };

    if (!data.company || !data.name) {
      alert('会社名と氏名を入力してください。');
      return;
    }

    try {
      await API.post('addContact', data);

      alert('名刺を登録しました。');

      Router.show('contacts');

    } catch (err) {
      alert('登録に失敗しました。');
      console.error(err);
    }
  });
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