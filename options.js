function saveOptions() {
  const url = document.getElementById('resolver-url').value.trim();
  
  chrome.storage.sync.set({
    resolverUrl: url
  }, () => {
    const status = document.getElementById('status');
    status.textContent = 'Saved!';
    setTimeout(() => {
      status.textContent = '';
    }, 2000);
  });
}

function restoreOptions() {
  chrome.storage.sync.get({
    resolverUrl: ''
  }, (items) => {
    document.getElementById('resolver-url').value = items.resolverUrl;
  });
}

document.addEventListener('DOMContentLoaded', restoreOptions);
document.getElementById('save-btn').addEventListener('click', saveOptions);

document.getElementById('resolver-url').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    saveOptions();
  }
});