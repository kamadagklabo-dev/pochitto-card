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
  let frontImageBase64 = "";
  let backImageBase64 = "";

  const front = document.getElementById("frontImage");
  const back = document.getElementById("backImage");

  if (front) {
    front.addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();

      reader.onload = () => {
        frontImageBase64 = reader.result;

        document.getElementById("frontPreview").innerHTML = `
          <img src="${reader.result}" class="photo-preview">
        `;
      };

      reader.readAsDataURL(file);
    });
  }

  if (back) {
    back.addEventListener("change", e => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();

      reader.onload = () => {
        backImageBase64 = reader.result;

        document.getElementById("backPreview").innerHTML = `
          <img src="${reader.result}" class="photo-preview">
        `;
      };

      reader.readAsDataURL(file);
    });
  }

  const button = document.getElementById("saveContactButton");

  if (!button) return;
  
  const ocrButton = document.getElementById("ocrButton");

if (ocrButton) {
ocrButton.addEventListener("click", async () => {

  if (!frontImageBase64) {

    alert("先に名刺を撮影してください。");

    return;

  }

  try{

    const result =
      await API.ocrContact(frontImageBase64);

    document.getElementById("company").value =
      result.company || "";

    document.getElementById("name").value =
      result.name || "";

    document.getElementById("tel").value =
      result.phone || "";

    document.getElementById("mail").value =
      result.email || "";

    alert("AI読み取りが完了しました。");

  }catch(err){

    console.error(err);

   alert("AI読み取りに失敗しました。\n" + err.message);

  }

});
}

  button.addEventListener("click", async () => {
    const data = {
      company: document.getElementById("company").value,
      name: document.getElementById("name").value,
      phone: document.getElementById("tel").value,
      email: document.getElementById("mail").value,
      memo: document.getElementById("memo").value,
      frontImageBase64,
      backImageBase64
    };

    if (!data.company || !data.name) {
      alert("会社名と氏名を入力してください。");
      return;
    }

    await API.post("addContact", data);

    alert("名刺を登録しました。");
    Router.show("contacts");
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