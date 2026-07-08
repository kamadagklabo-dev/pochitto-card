const API = {
  async post(action, data = {}) {
    if (!CONFIG.apiUrl) {
      console.warn('API URLが未設定です。');
      return null;
    }

    const res = await fetch(CONFIG.apiUrl, {
      method: 'POST',
      body: JSON.stringify({
        action,
        ...data
      })
    });

    const json = await res.json();

    if (!json.success) {
      throw new Error(json.message || 'APIエラー');
    }

    return json.data;
  }
};

const ocrButton = document.getElementById("ocrButton");

if (ocrButton) {
  ocrButton.addEventListener("click", async () => {
    if (!frontImageBase64) {
      alert("先に名刺の表面を撮影してください。");
      return;
    }

    alert("次にAI読み取り処理をつなぎます。");
  });
}