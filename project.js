const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const project = (window.PROJECTS || []).find((item) => item.id === id) || (window.PROJECTS || [])[0];

const metaRoot = document.querySelector("#project-meta");
const notesRoot = document.querySelector("#project-notes");
const captionsRoot = document.querySelector("#project-captions");
const mediaRoot = document.querySelector("#project-media");

if (project && metaRoot && notesRoot && captionsRoot && mediaRoot) {
  document.title = `${project.title} | Gabriel Imlay Archive`;
  const mediaCount = project.media.length;

  metaRoot.innerHTML = `
    <p class="detail-code">${project.code}</p>
    <h1>${project.title}</h1>
    <p class="detail-sub">${project.artist} - ${project.year}</p>
    <p class="detail-sub">${project.medium}</p>
    <section class="detail-section">
      <p class="detail-label">Records</p>
      <ol class="detail-list">
        ${project.media
          .map(
            (item, index) =>
              `<li>${String(index + 1).padStart(2, "0")} - ${
                item.type === "video" || item.type === "vimeo" || item.type === "youtube"
                  ? "Video"
                  : item.type === "spotify"
                    ? "Audio"
                    : "Still"
              }</li>`,
          )
          .join("")}
      </ol>
      <p class="detail-label">${mediaCount} total item${mediaCount > 1 ? "s" : ""}</p>
    </section>
  `;

  notesRoot.innerHTML = `
    <p class="detail-label">Project Summary</p>
    <p class="detail-summary">${project.summary}</p>
  `;

  captionsRoot.innerHTML = `
    <p class="detail-label">Captions</p>
    <ol class="caption-list">
      ${project.media
        .map(
          (item, index) =>
            `<li>${String(index + 1).padStart(2, "0")} - ${
              item.caption ||
              (item.type === "video" || item.type === "vimeo" || item.type === "youtube"
                ? "Video record."
                : item.type === "spotify"
                  ? "Audio record."
                  : "Still image.")
            }</li>`,
        )
        .join("")}
    </ol>
  `;

  mediaRoot.innerHTML = `<section class="media-lane">${project.media
    .map((item, index) => {
      const cardClass =
        item.type === "spotify"
          ? "media-card is-audio"
          : item.type === "video" || item.type === "vimeo" || item.type === "youtube"
            ? "media-card is-video"
            : "media-card";
      if (item.type === "vimeo") {
        return `
          <figure class="${cardClass}">
            <iframe
              src="${item.src}"
              title="${project.title} Vimeo embed"
              loading="lazy"
              allow="autoplay; fullscreen; picture-in-picture"
              allowfullscreen
            ></iframe>
          </figure>
        `;
      }

      if (item.type === "youtube") {
        return `
          <figure class="${cardClass}">
            <iframe
              src="${item.src}"
              title="${project.title} YouTube embed"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </figure>
        `;
      }

      if (item.type === "video") {
        return `
          <figure class="${cardClass}">
            <video controls preload="metadata" poster="${item.poster || ""}">
              <source src="${item.src}" type="video/mp4" />
              Your browser does not support video playback.
            </video>
          </figure>
        `;
      }

      if (item.type === "spotify") {
        return `
          <figure class="${cardClass}">
            <iframe
              src="${item.src}"
              title="${project.title} Spotify embed"
              loading="lazy"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            ></iframe>
          </figure>
        `;
      }

      return `
        <figure class="${cardClass}">
          <img src="${item.src}" alt="${project.title}" loading="lazy" />
        </figure>
      `;
    })
    .join("")}</section>`;
}
