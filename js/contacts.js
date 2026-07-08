App.pages.contacts = async () => {

    const list = document.getElementById("contactList");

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

};