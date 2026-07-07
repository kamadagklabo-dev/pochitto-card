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