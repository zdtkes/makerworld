(() => {
  'use strict';

  const ICONS = {
    folder: `<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>`,
    image: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
    arrowUpRight: `<svg class="icon icon-sm link-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>`
  };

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

    const title = (config.title || '活動相簿與成果').replace(/^[^\w\u4e00-\u9fff]+/, '').trim();
    const description = config.description || '';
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
        `<a class="btn btn-primary" href="${escapeHtml(driveFolderUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.folder}<span>開啟 Google Drive 資料夾</span>${ICONS.arrowUpRight}</a>`
      );
    } else if (hasDriveEmbed) {
      actionButtons.push(
        `<a class="btn btn-primary" href="https://drive.google.com/drive/folders/${escapeHtml(driveEmbedId)}" target="_blank" rel="noopener noreferrer">${ICONS.folder}<span>開啟 Google Drive 資料夾</span>${ICONS.arrowUpRight}</a>`
      );
    }

    if (photosAlbumUrl && !hasAlbumCards) {
      actionButtons.push(
        `<a class="btn btn-outline" href="${escapeHtml(photosAlbumUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(photosTitle)}${ICONS.arrowUpRight}</a>`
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
                ? `<img src="${escapeHtml(thumb)}" alt="${escapeHtml(label)}" loading="lazy" referrerpolicy="no-referrer" data-fallback-thumb />`
                : `<span class="album-thumb-fallback" aria-hidden="true">${ICONS.image}</span>`;
              return `
                <a class="album-card" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" title="開啟 ${escapeHtml(label)}">
                  <div class="album-thumb">${thumbHtml}</div>
                  <div class="album-info">
                    <strong>${escapeHtml(label)}</strong>
                    ${ICONS.arrowUpRight}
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
        <div class="showcase-embed-wrap">
          <div class="showcase-embed-label">
            <span>Scratch 學生作品存放展示區</span>
            <span class="tabular-nums">Google Drive 格線預覽</span>
          </div>
          <div class="showcase-embed">
            <iframe
              src="https://drive.google.com/embeddedfolderview?id=${escapeHtml(driveEmbedId)}#grid"
              title="${escapeHtml(title)} Google Drive 預覽"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      `
      : '';

    const emptyHtml = !hasAny
      ? `
        <div class="showcase-empty">
          目前尚未設定相簿或雲端資料夾，請於 <code>showcase-config.js</code> 的 <code>${escapeHtml(key)}</code> 區塊新增連結。
        </div>
      `
      : '';

    container.innerHTML = `
      <div class="showcase-divider">
        <div class="showcase-head">
          <div>
            <h2>${escapeHtml(title)}</h2>
            ${description ? `<p class="section-desc">${escapeHtml(description)}</p>` : ''}
          </div>
          ${actionButtons.length ? `<div class="showcase-actions">${actionButtons.join('')}</div>` : ''}
        </div>
        ${albumsHtml}
        ${embedHtml}
        ${emptyHtml}
      </div>
    `;

    container.querySelectorAll('img[data-fallback-thumb]').forEach((img) => {
      img.addEventListener('error', () => {
        const fallback = document.createElement('span');
        fallback.className = 'album-thumb-fallback';
        fallback.setAttribute('aria-hidden', 'true');
        fallback.innerHTML = ICONS.image;
        img.replaceWith(fallback);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-showcase-key]').forEach(renderShowcase);
  });
})();
