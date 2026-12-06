// Draws each ```mermaid block. The Markdown plugin leaves the diagram's source
// in a <figure class="diagram">, and this replaces it with the drawing in the
// reader's theme. Mermaid is large, so it loads only on pages with a diagram.

const FONT = 'Instrument Sans, ui-sans-serif, system-ui, sans-serif';

const DARK = {
  darkMode: true,
  background: 'transparent',
  primaryColor: '#24252c',
  primaryTextColor: '#f1efec',
  primaryBorderColor: '#7d9bff',
  secondaryColor: '#1d1e24',
  tertiaryColor: '#16171c',
  lineColor: '#9a9792',
  edgeLabelBackground: '#1b1c22',
  textColor: '#c9c6c1',
  clusterBkg: '#1d1e24',
  clusterBorder: '#4a4b55',
  noteBkgColor: '#2a2c36',
  noteTextColor: '#f1efec',
  noteBorderColor: '#7d9bff',
  actorBkg: '#24252c',
  actorBorder: '#7d9bff',
  actorTextColor: '#f1efec',
  signalColor: '#c9c6c1',
  signalTextColor: '#f1efec',
};

const LIGHT = {
  background: 'transparent',
  primaryColor: '#ffffff',
  primaryTextColor: '#171614',
  primaryBorderColor: '#3960d5',
  secondaryColor: '#f1efe9',
  tertiaryColor: '#f7f6f2',
  lineColor: '#68645b',
  edgeLabelBackground: '#fbfaf7',
  textColor: '#33312c',
  clusterBkg: '#f1efe9',
  clusterBorder: '#b9b3a6',
  noteBkgColor: '#dfe6fa',
  noteTextColor: '#171614',
  noteBorderColor: '#3960d5',
  actorBkg: '#ffffff',
  actorBorder: '#3960d5',
  actorTextColor: '#171614',
  signalColor: '#33312c',
  signalTextColor: '#171614',
};

let run = 0;

async function draw() {
  const figures = [...document.querySelectorAll<HTMLElement>('figure.diagram')];
  if (figures.length === 0) return;
  const mine = ++run;

  const { default: mermaid } = await import('mermaid');
  // Mermaid sizes each box from measured text, so the font has to be ready
  // first or labels get clipped once it swaps in.
  await document.fonts.load('400 16px "Instrument Sans"').catch(() => {});

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    flowchart: { wrappingWidth: 260, padding: 14 },
    fontFamily: FONT,
    theme: 'base',
    themeVariables: document.documentElement.dataset.theme === 'light' ? LIGHT : DARK,
  });

  for (const [index, figure] of figures.entries()) {
    const source = figure.querySelector('.diagram-source')?.textContent;
    if (!source) continue;
    try {
      const { svg } = await mermaid.render(`diagram-${mine}-${index}`, source);
      // A theme switch can overtake a slower earlier pass. Only the latest wins.
      if (mine !== run) return;
      figure.querySelector('.diagram-drawing')?.remove();
      const drawing = document.createElement('div');
      drawing.className = 'diagram-drawing';
      drawing.innerHTML = svg;
      figure.append(drawing);
      figure.dataset.drawn = '';
    } catch {
      // The source stays visible, which is still readable.
      delete figure.dataset.drawn;
    }
  }
}

draw();
new MutationObserver(draw).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-theme'],
});
