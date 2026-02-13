const projects = (window.PROJECTS || []).slice();
const grid = document.querySelector("#index-grid");

function getTimelineYear(value) {
  const matches = String(value || "").match(/\d{4}/g);
  if (!matches || matches.length === 0) return 0;
  return Number(matches[matches.length - 1]);
}

const sorted = projects.sort((a, b) => getTimelineYear(b.year) - getTimelineYear(a.year));

if (grid) {
  grid.innerHTML = sorted
    .map(
      (project) => `
      <a href="project.html?id=${project.id}" class="record record-${project.cardSpan}">
        <span class="thumb-wrap">
          <img src="${project.thumbnail}" alt="${project.title}" loading="lazy" />
        </span>
        <span class="record-body">
          <span class="record-meta">${project.year}</span>
          <span class="record-title">${project.title}</span>
          <span class="record-sub">${project.artist}</span>
          <span class="record-sub">${project.medium}</span>
        </span>
      </a>
    `,
    )
    .join("");
}
