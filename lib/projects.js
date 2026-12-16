const covers = '/assets/images/covers';
const orangoImages = '/assets/images/projects/orango-branding';

export const orangoGames = [
  { title: 'Unripe', kind: 'Mock trial party game', year: 2026, tags: ['Games'], href: '/projects/unripe', image: '/assets/images/play/orango-unripe.webp', video: '/assets/images/play/orango-unripe.mp4', description: 'Argue a case, present evidence, and see whether the judges change their verdict.' },
  { title: 'Go With The Crow', kind: 'Unity action game', year: 2026, tags: ['Games'], href: '/projects/go-with-the-crow', image: '/assets/images/covers/go-with-the-crow.png', video: '/assets/images/covers/go-with-the-crow.mp4', description: 'Use your phone to move and attack in a game running on the shared screen.' },
  { title: 'Ortris', kind: 'Multiplayer falling-block game', year: 2026, tags: ['Games'], href: '/projects/ortris', image: '/assets/images/play/orango-ortris.webp', video: '/assets/images/play/orango-ortris.mp4', description: 'Take turns placing pieces in one shared well, with a score for each player.' }
];

// Titles match each project page; `tags` drive the sidebar filters.
export const projects = [
  { title: 'Agent Desk', kind: 'Mixed reality · AI agents', year: 2026, tags: ['XR', 'AI'], href: '/projects/agentdesk', image: `${covers}/agentdesk.webp`, video: `${covers}/agentdesk.mp4` },
  { title: 'interTabs', coverLabel: 'AI Web Manager', kind: 'Chrome extension · 1st Place', year: 2025, tags: ['AI', 'Product'], href: '/projects/intertabs', image: `${covers}/intertabs.webp`, video: `${covers}/intertabs.mp4` },
  { title: 'AI Brand Kit', kind: 'AI agent · TikTok', year: 2026, tags: ['AI'], href: '/projects/ai-brand-kit', image: `${covers}/ai-brand-kit.webp`, video: `${covers}/ai-brand-kit.mp4` },
  { title: 'AIGC Video Automation', kind: 'AIGC video · TikTok', year: 2026, tags: ['AI'], href: '/projects/aigc-video-automation', image: `${covers}/aigc-video-automation.webp`, video: `${covers}/aigc-video-automation.mp4` },
  { title: 'Cosma Sense', coverLabel: 'AI Semantic Search', kind: 'AI Semantic Search', year: 2026, tags: ['AI', 'Product'], href: '/projects/cosmasense', image: `${covers}/cosmasense.webp`, video: `${covers}/cosmasense.mp4` },
  { title: 'WeChat Channels × AI', kind: 'AI product · Tencent challenge', year: 2026, tags: ['AI', 'Product'], href: '/projects/wechatchannels', image: `${covers}/wechat.webp`, video: `${covers}/wechat.mp4` },
  { title: 'Albert Plus', kind: 'Course planning · Tech@NYU', year: 2025, tags: ['Product'], href: '/projects/albertplus', image: `${covers}/albertplus.webp`, video: `${covers}/albertplus.mp4` },
  { title: 'Orango Branding', kind: 'Brand identity', year: 2026, tags: ['Branding'], href: '/projects/orangobranding', image: `${covers}/orango_branding.webp`, video: `${covers}/orango_branding.mp4` },
  { title: 'Palette U', coverLabel: '3D Memory Web App', kind: '3D memory web app', year: 2025, tags: ['Product'], href: '/projects/paletteu', image: `${covers}/paletteu.webp`, video: `${covers}/paletteu.mp4` },
  orangoGames[0],
  { title: 'Everstream', kind: '2D game · Unity', year: 2025, tags: ['Games'], href: '/projects/everstream', image: `${covers}/everstream.webp`, video: `${covers}/everstream.mp4` },
  { title: 'MBTI Ideal Partner', kind: 'WeChat Mini Program', year: 2025, tags: ['Product'], href: '/projects/mbtiidealpartner', image: `${covers}/mbti.webp`, video: `${covers}/mbti.mp4` },
  { title: 'Mixed Reality Coffee Chat', kind: 'Mixed reality', year: 2026, tags: ['XR'], href: '/projects/mixed-reality-coffee-chat', image: `${covers}/mixed-reality-coffee-chat.webp`, video: `${covers}/mixed-reality-coffee-chat.mp4` },
  orangoGames[2],
  { title: 'DREAMMAIL', kind: 'AR interface · MIT Reality Hack', year: 2026, tags: ['XR', 'AI'], href: '/projects/dreammail', image: `${covers}/dreamail.webp`, video: `${covers}/dreamail.mp4` },
  orangoGames[1]
];

