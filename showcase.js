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
    const photosAlbums = Array.isArray(config.photosAlbums)
      ? config.photosAlbums.filter((item) => item && (item.url || '').trim())
      : [];

    const hasDriveLink = Boolean(driveFolderUrl);
    const hasDriveEmbed = Boolean(driveEmbedId);
    const hasAlbumCards = photosAlbums.length > 0;
    const hasPhotos = Boolean(photosAlbumUrl) || hasAlbumCards;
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

    if (photosAlbumUrl && !hasAlbumCards) {
      actionButtons.push(
        `<a class="btn btn-outline" href="${escapeHtml(photosAlbumUrl)}" target="_blank" rel="noopener noreferrer">🖼️ ${escapeHtml(photosTitle)} ↗</a>`
      );
    }

    const albumsHtml = hasAlbumCards
      ? `
        <div class="album-grid">
          ${photosAlbums
            .map((album, idx) => {
              const url = album.url.trim();
              const label = (album.title || `Google 相簿 ${idx + 1}`).trim();
              const thumb = (album.thumbnail || '').trim();
              const thumbHtml = thumb
                ? `<img src="${escapeHtml(thumb)}" alt="${escapeHtml(label)}" loading="lazy" referrerpolicy="no-referrer" />`
                : `<span class="album-thumb-fallback" aria-hidden="true">🖼️</span>`;
              return `
                <a class="album-card" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
                  <div class="album-thumb">${thumbHtml}</div>
                  <div class="album-info">
                    <strong>${escapeHtml(label)}</strong>
                    <span class="album-link-text">開啟相簿 ↗</span>
                  </div>
                </a>
              `;
            })
            .join('')}
        </div>
      `
      : '';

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
            <code>driveFolderUrl</code>、<code>driveEmbedId</code> 或 <code>photosAlbums</code>，即可立即顯示學生作品與活動照片。
          </p>
        </div>
      `
      : '';

    const sectionTag = hasAny ? '活動相簿與成果' : '成果設定預留區';

    container.innerHTML = `
      <div class="showcase-card">
        <div class="showcase-head">
          <div>
            <span class="section-tag">${sectionTag}</span>
            <h2>${escapeHtml(title)}</h2>
            <p class="section-desc">${escapeHtml(description)}</p>
          </div>
          ${actionButtons.length ? `<div class="showcase-actions">${actionButtons.join('')}</div>` : ''}
        </div>
        ${albumsHtml}
        ${embedHtml}
        ${placeholderHtml}
      </div>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-showcase-key]').forEach(renderShowcase);
  });
})();
