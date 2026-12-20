type PoolStatus = 'learning' | 'comfort' | 'mastered';

type Champion = {
  id: string;
  name: string;
  title: string;
  image: string;
  splash: string;
  archetypes: string[];
  difficulty: string;
  damageType: string;
};

type PoolEntry = {
  id: string;
  championId: string;
  status: PoolStatus;
  tags: string[];
  notes: string;
};

const STORAGE_KEY = 'botlane-academy-pool-v1';
const DEFAULT_POOL: PoolEntry[] = [
  { id: 'smolder', championId: 'smolder', status: 'learning', tags: [], notes: '' },
];
const STATUS_LABELS: Record<PoolStatus, string> = {
  learning: 'En apprentissage',
  comfort: 'Confort',
  mastered: 'Maîtrisé',
};
const STATUS_IDS: PoolStatus[] = ['learning', 'comfort', 'mastered'];

const catalogElement = document.querySelector<HTMLScriptElement>('#pool-catalog')!;
const dialog = document.querySelector<HTMLDialogElement>('#champion-dialog')!;
const form = document.querySelector<HTMLFormElement>('#champion-form')!;
const championSelect = document.querySelector<HTMLSelectElement>('#champion-select')!;
const statusSelect = document.querySelector<HTMLSelectElement>('#status-select')!;
const notesInput = document.querySelector<HTMLTextAreaElement>('#notes-input')!;
const tagInput = document.querySelector<HTMLInputElement>('#tag-input')!;
const tagList = document.querySelector<HTMLDivElement>('#tag-list')!;
const feedback = document.querySelector<HTMLElement>('#pool-feedback')!;

if (catalogElement && dialog && form && championSelect && statusSelect && notesInput && tagInput && tagList && feedback) {
  const catalog = JSON.parse(catalogElement.textContent || '[]') as Champion[];
  const championById = new Map(catalog.map((champion) => [champion.id, champion]));
  let pool: PoolEntry[] = loadPool();
  let editingId: string | null = null;
  let pendingTags: string[] = [];
  let feedbackTimeout = 0;

  function loadPool(): PoolEntry[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === null) return DEFAULT_POOL.filter((entry) => championById.has(entry.championId));
      const parsed: unknown = JSON.parse(saved);
      if (!Array.isArray(parsed)) return DEFAULT_POOL.filter((entry) => championById.has(entry.championId));

      return parsed.flatMap((candidate): PoolEntry[] => {
        if (!candidate || typeof candidate !== 'object') return [];
        const entry = candidate as Record<string, unknown>;
        const valid =
          typeof entry.id === 'string' &&
          typeof entry.championId === 'string' &&
          championById.has(entry.championId) &&
          typeof entry.status === 'string' &&
          STATUS_IDS.includes(entry.status as PoolStatus) &&
          Array.isArray(entry.tags) &&
          typeof entry.notes === 'string';
        if (!valid) return [];

        return [{
          id: entry.id as string,
          championId: entry.championId as string,
          status: entry.status as PoolStatus,
          // Legacy mastery values are intentionally ignored; the pool now uses three statuses only.
          tags: (entry.tags as unknown[]).filter((tag): tag is string => typeof tag === 'string').slice(0, 20),
          notes: entry.notes as string,
        }];
      });
    } catch (error) {
      console.warn('Impossible de lire le pool sauvegardé :', error);
      return DEFAULT_POOL.filter((entry) => championById.has(entry.championId));
    }
  }

  function savePool(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pool));
      showFeedback('Pool sauvegardé automatiquement dans ce navigateur.');
    } catch (error) {
      console.error('Impossible de sauvegarder le pool :', error);
      showFeedback('La sauvegarde locale a échoué. Vérifie les paramètres de stockage du navigateur.', true);
    }
  }

  function showFeedback(message: string, isError = false): void {
    feedback.textContent = message;
    feedback.style.color = isError ? '#f08a8a' : 'var(--pool-mastered)';
    window.clearTimeout(feedbackTimeout);
    feedbackTimeout = window.setTimeout(() => { feedback.textContent = ''; }, 4200);
  }

  function escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[character] ?? character);
  }

  function formatCount(value: number): string {
    return String(value).padStart(2, '0');
  }


  function renderCard(entry: PoolEntry): string {
    const champion = championById.get(entry.championId);
    if (!champion) return '';

    const tagsMarkup = entry.tags.length
      ? `<div class="pool-card__tags">${entry.tags.map((tag) => `<span class="pool-card__tag">${escapeHtml(tag)}</span>`).join('')}</div>`
      : '';
    const notesMarkup = entry.notes.trim()
      ? `<p class="pool-card__notes">${escapeHtml(entry.notes.trim())}</p>`
      : '<p class="pool-card__empty-note">Ajoute tes tags et tes notes pour suivre ta progression.</p>';
    const artwork = champion.splash || champion.image;
    const imageMarkup = artwork
      ? `<img src="${escapeHtml(artwork)}" alt="Illustration de ${escapeHtml(champion.name)}" loading="lazy" />`
      : '';

    return `
      <article class="pool-card" data-champion-card="${escapeHtml(entry.championId)}" data-status="${entry.status}">
        <div class="pool-card__art">
          ${imageMarkup}
          <span class="pool-card__status">${STATUS_LABELS[entry.status]}</span>
        </div>
        <div class="pool-card__body">
          <div class="pool-card__identity">
            <div><h3>${escapeHtml(champion.name)}</h3><p>${escapeHtml(champion.title)}</p></div>
          </div>
          ${tagsMarkup}
          ${notesMarkup}
          <div class="pool-card__actions">
            <button type="button" class="pool-card__edit" data-action="edit" data-id="${escapeHtml(entry.id)}">Modifier</button>
            <button type="button" class="pool-card__delete" data-action="delete" data-id="${escapeHtml(entry.id)}" aria-label="Retirer ${escapeHtml(champion.name)} du pool">Retirer</button>
          </div>
        </div>
      </article>`;
  }

  function render(): void {
    STATUS_IDS.forEach((status) => {
      const cards = document.querySelector<HTMLDivElement>(`#cards-${status}`);
      const empty = document.querySelector<HTMLElement>(`#empty-${status}`);
      const count = document.querySelector<HTMLElement>(`#count-${status}`);
      if (!cards || !empty || !count) return;
      const entries = pool.filter((entry) => entry.status === status);
      cards.innerHTML = entries.map(renderCard).join('');
      empty.hidden = entries.length > 0;
      count.textContent = formatCount(entries.length);
    });

    const totals = {
      total: pool.length,
      learning: pool.filter((entry) => entry.status === 'learning').length,
      comfort: pool.filter((entry) => entry.status === 'comfort').length,
      mastered: pool.filter((entry) => entry.status === 'mastered').length,
    };
    const totalElement = document.querySelector<HTMLElement>('#total-count')!;
    const learningElement = document.querySelector<HTMLElement>('#learning-count')!;
    const comfortElement = document.querySelector<HTMLElement>('#comfort-count')!;
    const masteredElement = document.querySelector<HTMLElement>('#mastered-count')!;
    if (totalElement) totalElement.textContent = formatCount(totals.total);
    if (learningElement) learningElement.textContent = formatCount(totals.learning);
    if (comfortElement) comfortElement.textContent = formatCount(totals.comfort);
    if (masteredElement) masteredElement.textContent = formatCount(totals.mastered);
    updateChampionOptions();
  }

  function updateChampionOptions(): void {
    const alreadyAdded = new Set(pool.map((entry) => entry.championId));
    Array.from(championSelect.options).forEach((option) => {
      if (!option.value) return;
      option.disabled = editingId === null && alreadyAdded.has(option.value);
    });
  }


  function renderTags(): void {
    tagList.innerHTML = pendingTags.length
      ? pendingTags.map((tag, index) => `<span class="pool-tag-chip">${escapeHtml(tag)}<button type="button" data-remove-tag="${index}" aria-label="Supprimer le tag ${escapeHtml(tag)}">×</button></span>`).join('')
      : '<span class="pool-tag-list__empty">Aucun tag ajouté.</span>';
  }

  function addTag(): void {
    const value = tagInput.value.trim().replace(/\s+/g, ' ');
    if (!value) return;
    if (pendingTags.some((tag) => tag.toLocaleLowerCase('fr') === value.toLocaleLowerCase('fr'))) {
      showFeedback('Ce tag existe déjà.', true);
      return;
    }
    if (pendingTags.length >= 10) {
      showFeedback('Tu peux ajouter jusqu’à 10 tags par champion.', true);
      return;
    }
    pendingTags.push(value);
    tagInput.value = '';
    renderTags();
    tagInput.focus();
  }

  function openDialog(entry?: PoolEntry): void {
    editingId = entry?.id ?? null;
    pendingTags = entry ? [...entry.tags] : [];
    const title = document.querySelector<HTMLElement>('#dialog-title')!;
    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const championField = document.querySelector<HTMLElement>('#champion-field')!;
    if (title) title.textContent = entry ? 'Modifier le champion' : 'Ajouter un champion';
    if (submit) submit.textContent = entry ? 'Enregistrer les modifications' : 'Ajouter au pool';
    if (championField) championField.hidden = Boolean(entry);

    championSelect.value = entry?.championId ?? '';
    championSelect.disabled = Boolean(entry);
    statusSelect.value = entry?.status ?? 'learning';
    notesInput.value = entry?.notes ?? '';
    tagInput.value = '';
    renderTags();
    updateChampionOptions();
    dialog.showModal();
  }

  document.querySelector<HTMLButtonElement>('#add-champion-button')!?.addEventListener('click', () => openDialog());
  document.querySelector<HTMLButtonElement>('#close-dialog')!?.addEventListener('click', () => dialog.close());
  document.querySelector<HTMLButtonElement>('#cancel-dialog')!?.addEventListener('click', () => dialog.close());
  document.querySelector<HTMLButtonElement>('#add-tag-button')!?.addEventListener('click', addTag);

  tagInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      addTag();
    }
  });


  tagList.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest<HTMLButtonElement>('[data-remove-tag]');
    if (!button) return;
    const index = Number(button.dataset.removeTag);
    pendingTags.splice(index, 1);
    renderTags();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const championId = championSelect.value;
    if (!editingId && (!championId || !championById.has(championId))) {
      showFeedback('Sélectionne un champion du catalogue.', true);
      return;
    }

    if (!editingId && pool.some((entry) => entry.championId === championId)) {
      showFeedback('Ce champion est déjà présent dans ton pool.', true);
      return;
    }

    const nextEntry: PoolEntry = {
      id: editingId ?? `${championId}-${Date.now()}`,
      championId: editingId ? pool.find((entry) => entry.id === editingId)?.championId ?? championId : championId,
      status: statusSelect.value as PoolStatus,
      tags: [...pendingTags],
      notes: notesInput.value.trim(),
    };

    if (editingId) {
      pool = pool.map((entry) => entry.id === editingId ? nextEntry : entry);
      showFeedback('Les informations du champion ont été mises à jour.');
    } else {
      pool = [...pool, nextEntry];
      showFeedback(`${championById.get(championId)?.name ?? 'Champion'} ajouté à ton pool.`);
    }

    savePool();
    render();
    dialog.close();
  });

  document.querySelector<HTMLDivElement>('.pool-board')!?.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const button = target.closest<HTMLButtonElement>('[data-action]');
    if (!button) return;
    const entryId = button.dataset.id;
    if (!entryId) return;
    const entry = pool.find((item) => item.id === entryId);
    if (!entry) return;

    if (button.dataset.action === 'edit') {
      openDialog(entry);
      return;
    }

    if (button.dataset.action === 'delete') {
      const championName = championById.get(entry.championId)?.name ?? 'ce champion';
      if (!window.confirm(`Retirer ${championName} de ton pool ?`)) return;
      pool = pool.filter((item) => item.id !== entryId);
      savePool();
      render();
      showFeedback(`${championName} a été retiré du pool.`);
    }
  });

  render();
}
