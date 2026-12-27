// 複数ページで使う画面部品（モーダル・絞り込みボタン・ラベルと値の組）

/**
 * モーダルの開閉をまとめて設定する。×ボタンと背景クリックで閉じる。
 * escape: true のときは Esc キーでも閉じる。
 */
function setupModal(overlayId, closeId, { escape = false } = {}) {
  const overlay = document.getElementById(overlayId);
  const open = () => {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };
  document.getElementById(closeId).addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  if (escape) document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  return { open, close };
}

/** 絞り込みボタン群：押したボタンだけを active にし、その dataset を onSelect に渡す */
function setupFilterButtons(selector, onSelect) {
  const buttons = document.querySelectorAll(selector);
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      onSelect(btn.dataset);
    });
  });
}

/** 「ラベル＋値」の HTML。classes は { item, label, value } のクラス名 */
function labelValue(classes, label, value) {
  return `
    <div class="${classes.item}">
      <span class="${classes.label}">${label}</span>
      <span class="${classes.value}">${value}</span>
    </div>`;
}
