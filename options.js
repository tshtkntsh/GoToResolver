// 設定をブラウザに保存する処理
function saveOptions() {
  const url = document.getElementById('resolver-url').value.trim();
  
  // chrome.storage.sync に 'resolverUrl' というキーで保存
  chrome.storage.sync.set({
    resolverUrl: url
  }, () => {
    // 保存完了メッセージを画面に2秒間表示する
    const status = document.getElementById('status');
    status.textContent = '設定を保存しました！';
    setTimeout(() => {
      status.textContent = '';
    }, 2000);
  });
}

// 保存されている設定を読み込んで画面に表示する処理
function restoreOptions() {
  // デフォルト値は空文字（''）に設定
  chrome.storage.sync.get({
    resolverUrl: ''
  }, (items) => {
    document.getElementById('resolver-url').value = items.resolverUrl;
  });
}

// 画面が読み込まれたら保存データを復元、ボタンが押されたら保存を実行
document.addEventListener('DOMContentLoaded', restoreOptions);
document.getElementById('save-btn').addEventListener('click', saveOptions);

// 入力欄でEnterキーが押されたら保存する処理を追加
document.getElementById('resolver-url').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    saveOptions();
  }
});