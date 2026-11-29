(() => {
  'use strict';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractDriveId(urlOrId) {
    const val = (urlOrId || '').trim();
    if (!val) return '';
    const match = val.match(/\/folders\/([a-zA-Z0-9_-]+)/);
    return match ? match[1] : val;
  }

  function renderShowcase(container) {
    const key = container.dataset.showcaseKey || 'overall';
    const config = (window.SHOWCASE_CONFIG && window.SHOWCASE_CONFIG[key]) || {};

    const title = config.title || '📸 課程成果展示';
    const description = config.description || '已預留 Google Drive 與 Google 相簿成果連結設定。';
    const driveFolderUrl = (config.driveFolderUrl || '').trim();
    const driveEmbedId = extractDriveId(config.driveEmbedId || '');
    const photosAlbumUrl = (config.photosAlbumUrl || '').trim();
    const photosTitle = config.photosTitle || '開啟 Google 相簿';

    const hasDriveLink = Boolean(driveFolderUrl);
    const hasDriveEmbed = Boolean(driveEmbedId);
    const hasPhotos = Boolean(photosAlbumUrl);
    const hasAny = hasDriveLink || hasDriveEmbed || hasPhotos;

    const actionButtons = [];
    if (hasDriveLink) {
      actionButtons.push(
        `<a class="btn btn-primary" href="${escapeHtml(driveFolderUrl)}" target="_blank" rel="noopener noreferrer">📁 開啟 Google Drive 成果資料夾 ↗</a>`
      );
    } else if (hasDriveEmbed) {
      actionButtons.push(
        `<a class="btn btn-primary" href="https://drive.google.com/drive/folders/${escapeHtml(driveEmbedId)}" target="_blank" rel="noopener noreferrer">📁 開啟 Google Drive 成果資料夾 ↗</a>`
      );
    }

    if (hasPhotos) {
      actionButtons.push(
        `<a class="btn btn-outline" href="${escapeHtml(photosAlbumUrl)}" target="_blank" rel="noopener noreferrer">🖼️ ${escapeHtml(photosTitle)} ↗</a>`
      );
    }

    const embedHtml = hasDriveEmbed
      ? `
        <div class="showcase-embed">
          <iframe
            src="https://drive.google.com/embeddedfolderview?id=${escapeHtml(driveEmbedId)}#grid"
            title="${escapeHtml(title)} Google Drive 預覽"
            loading="lazy"
          ></iframe>
        </div>
      `
      : '';

    const placeholderHtml = !hasAny
      ? `
        <div class="showcase-placeholder">
          <div class="placeholder-badges">
            <span class="placeholder-pill">📁 Google Drive 資料夾（已預留）</span>
            <span class="placeholder-pill">🖼️ Google 相簿共用連結（已預留）</span>
          </div>
          <p class="placeholder-hint">
            老師可於 <code>showcase-config.js</code> 中的 <code>${escapeHtml(key)}</code> 區塊填入
            <code>driveFolderUrl</code>、<code>driveEmbedId</code> 或 <code>photosAlbumUrl</code>，即可立即顯示學生作品與活動照片。
          </p>
        </div>
      `
      : '';

    container.innerHTML = `
      <div class="showcase-card">
        <div class="showcase-head">
          <div>
            <span class="section-tag">成果設定預留區</span>
            <h2>${escapeHtml(title)}</h2>
            <p class="section-desc">${escapeHtml(description)}</p>
          </div>
          ${actionButtons.length ? `<div class="showcase-actions">${actionButtons.join('')}</div>` : ''}
        </div>
        ${embedHtml}
        ${placeholderHtml}
      </div>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-showcase-key]').forEach(renderShowcase);
  });
})();
