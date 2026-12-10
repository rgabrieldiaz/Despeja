document.getElementById('btn-copy').addEventListener('click', () => runExtraction('copy'));
document.getElementById('btn-download').addEventListener('click', () => runExtraction('download'));

async function runExtraction(mode) {
  const statusEl = document.getElementById('status');
  statusEl.style.color = '#94a3b8';
  statusEl.textContent = 'Extrayendo datos...';

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id) {
      throw new Error('No se encontró la pestaña activa.');
    }

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: extractZonapropToMarkdown
    });

    const data = results?.[0]?.result;
    if (!data || !data.markdown) {
      throw new Error('No se pudo extraer contenido de esta página.');
    }

    if (mode === 'copy') {
      await navigator.clipboard.writeText(data.markdown);
      statusEl.style.color = '#34d399';
      statusEl.textContent = '¡Copiado! Pégalo en el chat con tu IA.';
    } else {
      const blob = new Blob([data.markdown], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = data.filename || 'propiedad_zonaprop.md';
      a.click();
      URL.revokeObjectURL(url);
      statusEl.style.color = '#34d399';
      statusEl.textContent = '¡Archivo .md descargado!';
    }
  } catch (err) {
    statusEl.style.color = '#f87171';
    statusEl.textContent = err.message || 'Error al extraer.';
  }
}

function extractZonapropToMarkdown() {
  const clean = (str) => (str || '').replace(/\s+/g, ' ').trim();

  // Título
  const titleEl = document.querySelector('h1');
  const title = clean(titleEl?.innerText) || clean(document.title);

  // Precio y expensas
  const priceEl = document.querySelector('[data-qa="POSTING_CARD_PRICE"], .price-value, [class*="price-value"]');
  const expensesEl = document.querySelector('[data-qa="EXPENSES"], .price-expenses, [class*="expenses"]');
  const price = clean(priceEl?.innerText) || 'No especificado';
  const expenses = clean(expensesEl?.innerText) || 'No especificado';

  // Ubicación
  const locationEl = document.querySelector('.section-location-property h4, [data-qa="POSTING_CARD_LOCATION"], .title-location');
  const location = clean(locationEl?.innerText) || 'No especificada';

  // Características principales (m2, ambientes, baños, etc.)
  const features = [];
  document.querySelectorAll('.icon-feature, [data-qa="POSTING_CARD_FEATURES"] li, ul[class*="section-icon-features"] li').forEach((el) => {
    const text = clean(el.innerText);
    if (text && !features.includes(text)) {
      features.push(text);
    }
  });

  // Descripción
  const descEl = document.querySelector('#longDescription, [data-qa="POSTING_DESCRIPTION"], .section-description--content');
  const description = descEl ? descEl.innerText.trim() : '';

  // Fallback si la estructura de Zonaprop cambió
  const bodyFallback = !description
    ? clean(document.body.innerText).slice(0, 4000)
    : '';

  const slug = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 40) || 'propiedad';

  const lines = [
    `# ${title}`,
    '',
    `- **URL:** ${window.location.href}`,
    `- **Ubicación:** ${location}`,
    `- **Precio:** ${price}`,
    `- **Expensas:** ${expenses}`,
    `- **Fecha de captura:** ${new Date().toISOString().slice(0, 10)}`,
    ''
  ];

  if (features.length > 0) {
    lines.push('## Características Principales');
    features.forEach((f) => lines.push(`- ${f}`));
    lines.push('');
  }

  if (description) {
    lines.push('## Descripción');
    lines.push(description);
    lines.push('');
  } else if (bodyFallback) {
    lines.push('## Contenido Extraído (Texto General)');
    lines.push(bodyFallback);
    lines.push('');
  }

  return {
    filename: `${slug}.md`,
    markdown: lines.join('\n')
  };
}
