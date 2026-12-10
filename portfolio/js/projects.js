/*
  projects.js
  -----------
  The list of projects shown in the Projects section. To add, remove or
  reorder a project, edit this list only; main.js builds the cards from it.
  Wording follows the Projects section of the CV.

  Fields
    title       card title
    category    'software' | 'ml' | 'game'  (used by the filter buttons)
    image       thumbnail, 16:9 works best
    badge       optional label shown on the image (e.g. 'MSc project')
    summary     one or two sentences
    metrics     optional list of { value, label } shown as highlight numbers
    tech        list of technologies, shown as tags
    links       list of { type: 'live' | 'code' | 'report', url, label? }
    featured    true = wider card, listed first
*/

const PROJECTS = [
  {
    title: 'Surgical instrument segmentation in laparoscopic video',
    category: 'ml',
    featured: true,
    badge: 'MSc project · KCL',
    // TODO: replace with a frame + predicted mask from the project.
    image: 'images/background.jpeg',
    summary: 'A PyTorch U-Net pipeline that segments surgical instruments in laparoscopic video frames. I compared baseline, higher-resolution and augmented models, and evaluated them with IoU, empty-frame accuracy and failure analysis.',
    metrics: [
      { value: '0.6995', label: 'mean IoU on tool-present frames' },
      { value: '0.7010', label: '± 0.0026 across five folds' },
      { value: '4,998', label: 'curated video frames' }
    ],
    tech: ['Python', 'PyTorch', 'U-Net', 'Computer vision'],
    links: [
      // TODO: add the report and code links, e.g.
      // { type: 'report', url: 'https://...' },
      // { type: 'code', url: 'https://github.com/Renzo-Moises/...' }
    ]
  },
  {
    title: 'Electrical J',
    category: 'software',
    featured: true,
    image: 'images/electricalJ.jpeg',
    summary: 'Prototype website for a London electrician and handyman business, with an instant quote calculator, an online booking calendar, a filterable gallery and a validated contact form, all in plain JavaScript.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    links: [
      { type: 'live', url: 'https://renzo-moises.github.io/ElectricalJ/' },
      { type: 'code', url: 'https://github.com/Renzo-Moises/ElectricalJ' }
    ]
  },
  {
    title: 'Food calories tracker',
    category: 'software',
    image: 'images/food-app.jpeg',
    summary: 'Dynamic website for tracking the calories you eat. Users register, then add, update, delete and search their own food entries.',
    tech: ['Node.js', 'MongoDB', 'HTML'],
    links: [
      // Heroku's free tier closed in Nov 2022, so the old live link no longer works.
      // Redeploy (e.g. Render or Railway) and add { type: 'live', url: '...' }.
      { type: 'code', url: 'https://github.com/Renzo-Moises/food-app' }
    ]
  },
  {
    title: 'Tic Tac Toe (3x3 & 5x5)',
    category: 'game',
    image: 'images/tictactoe.jpeg',
    summary: 'Two-player browser game with a classic 3x3 mode and an uneven 5x5 variant where O moves twice per turn but needs 5 in a row.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    links: [
      { type: 'live', url: 'https://renzo-moises.github.io/Tictactoe/' },
      { type: 'code', url: 'https://github.com/Renzo-Moises/Tictactoe' }
    ]
  },
  {
    title: 'Space Adventure',
    category: 'game',
    image: 'images/unitygame.jpg',
    summary: 'Platform game with multiple levels, each with its own assets and mechanics.',
    tech: ['C#', 'Unity'],
    links: [
      { type: 'live', url: 'https://play.unity.com/mg/other/my-new-microgame-7233' }
    ]
  },
  {
    title: 'Credit card default prediction',
    category: 'ml',
    image: 'images/Data-mining1.jpg',
    summary: 'Predicting whether a client is likely to default from 23 input variables, comparing random forest, decision tree and KNN models.',
    tech: ['Python', 'scikit-learn', 'pandas', 'Matplotlib'],
    links: [
      { type: 'report', url: 'https://drive.google.com/file/d/1KuLpdRvhzb8dy1n9FY-usvic8OTZcAMk/view?usp=sharing' }
    ]
  },
  {
    title: 'Deep learning classifiers',
    category: 'ml',
    image: 'images/Art-intell.jpg',
    summary: 'Neural networks for two tasks: classifying movie reviews as positive or negative, and recognising handwritten digits 0–9. Models were chosen on accuracy and loss across training and validation sets.',
    tech: ['Python', 'TensorFlow', 'Keras', 'Matplotlib'],
    links: [
      { type: 'report', label: 'Movie reviews', url: 'https://drive.google.com/file/d/1LcBrYcNxoDhyy2RpKnDmA_aCAWiowbE8/view?usp=sharing' },
      { type: 'report', label: 'Digits 0–9', url: 'https://drive.google.com/file/d/1X_ytMcEazEAC1PVEXHzg89057jTlG5j1/view?usp=sharing' }
    ]
  },
  {
    title: 'Violence in the UK, 2021',
    category: 'ml',
    image: 'images/Data-vis.jpg',
    summary: 'Analysis and maps of 2021 UK violence data to draw conclusions about where and how it happens.',
    tech: ['Python', 'pandas', 'Matplotlib', 'GeoPandas'],
    links: [
      { type: 'report', url: 'https://drive.google.com/file/d/1ZeSQG1n7-rcD4qIws69SkMHEsXXhs3CI/view?usp=sharing' }
    ]
  },
  {
    // Not on the CV. Kept for now; decide later whether to drop it.
    title: 'Metal or rock?',
    category: 'ml',
    image: 'images/data-mining.jpg',
    summary: 'Classifying sound recordings with k-nearest neighbours, comparing Minkowski, Manhattan and Euclidean distance.',
    tech: ['Python', 'NumPy', 'pandas', 'Jupyter'],
    links: [
      { type: 'report', url: 'https://drive.google.com/file/d/1-Ogw-QoLKH0otZZr18NL2yzNOfxLis-Z/view?usp=sharing' }
    ]
  }
];

// Filter buttons, in display order. `id` matches project.category.
const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'ml', label: 'Machine learning & data' },
  { id: 'software', label: 'Software & web' },
  { id: 'game', label: 'Games' }
];
