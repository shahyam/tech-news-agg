import express from 'express';
import cors from 'cors';
import RSSParser from 'rss-parser';
import fetch from 'node-fetch';

const app = express();
const PORT = process.env.PORT || 3001;
const parser = new RSSParser({ timeout: 10000 });

app.use(cors());

// ── Feed definitions ──────────────────────────────────────────────────────────

const RSS_FEEDS = [
  // News publishers
  { name: 'TechCrunch',         url: 'https://techcrunch.com/feed/' },
  { name: 'The Verge',          url: 'https://www.theverge.com/rss/index.xml' },
  { name: 'Wired',              url: 'https://www.wired.com/feed/rss' },
  { name: 'Ars Technica',       url: 'https://feeds.arstechnica.com/arstechnica/index' },

  // Corporate / Engineering Blogs
  { name: 'Microsoft Blog',     url: 'https://blogs.microsoft.com/feed/',                 forceTopic: 'Microsoft' },
  { name: 'AWS News',           url: 'https://aws.amazon.com/blogs/aws/feed/',             forceTopic: 'Cloud' },
  { name: 'Google Cloud Blog',  url: 'https://blog.google/products/google-cloud/rss/',    forceTopic: 'Cloud' },
  { name: 'Google AI Blog',     url: 'https://blog.google/technology/ai/rss/',            forceTopic: 'Gemini' },
  { name: 'NVIDIA Blog',        url: 'https://blogs.nvidia.com/feed/',                    forceTopic: 'AI' },
  { name: 'OpenAI Blog',        url: 'https://openai.com/news/rss.xml',                   forceTopic: 'AI' },
  { name: 'Kiro Changelog',     url: 'https://kiro.dev/changelog/feed.rss',              forceTopic: 'Kiro' },
  { name: 'Kiro GitHub',        url: 'https://github.com/kirodotdev/Kiro/releases.atom', forceTopic: 'Kiro' },

  // Developer community
  { name: 'GitHub Blog',        url: 'https://github.blog/feed/',                         forceTopic: 'Dev Tools' },
  { name: 'Stack Overflow Blog',url: 'https://stackoverflow.blog/feed/',                  forceTopic: 'Dev Tools' },
  { name: 'Dev.to',             url: 'https://dev.to/feed',                               forceTopic: 'Dev Tools' },
  { name: 'The Changelog',      url: 'https://changelog.com/feed',                        forceTopic: 'Dev Tools' },
  { name: 'Product Hunt',       url: 'https://www.producthunt.com/feed?category=developer-tools', forceTopic: 'Dev Tools' },

  // Web platform
  { name: 'web.dev',            url: 'https://web.dev/feed.xml',                          forceTopic: 'Web Dev' },
  { name: 'CSS-Tricks',         url: 'https://css-tricks.com/feed/',                      forceTopic: 'Web Dev' },
  { name: 'Smashing Magazine',  url: 'https://www.smashingmagazine.com/feed/',            forceTopic: 'Web Dev' },
  { name: 'MDN Blog',           url: 'https://developer.mozilla.org/en-US/blog/rss.xml',  forceTopic: 'Web Dev' },

  // Videos / Webinars (YouTube RSS)
  { name: 'Google Developers',  url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC_x5XG1OV2P6uZZ5FSM9Ttw', forceTopic: 'Videos' },
  { name: 'Fireship',           url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCsBjURrPoezykLs9EqgamOA', forceTopic: 'Videos' },
  { name: 'Theo (t3.gg)',       url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCbRP3c757lWg9M-U7TyEkXA', forceTopic: 'Videos' },
  { name: 'AWS Events',         url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCd6MoB9NC6uYN2grvUNT-Zg', forceTopic: 'Videos' },

  // Medium publications
  { name: 'Medium - Technology',  url: 'https://medium.com/feed/tag/technology' },
  { name: 'Medium - AI',          url: 'https://medium.com/feed/tag/artificial-intelligence', forceTopic: 'AI' },
  { name: 'Medium - Programming', url: 'https://medium.com/feed/tag/programming',             forceTopic: 'Dev Tools' },
  { name: 'Medium - Web Dev',     url: 'https://medium.com/feed/tag/web-development',         forceTopic: 'Web Dev' },
  { name: 'Towards Data Science', url: 'https://towardsdatascience.com/feed',                 forceTopic: 'AI' },
  { name: 'Better Programming',   url: 'https://betterprogramming.pub/feed',                  forceTopic: 'Dev Tools' },

  // Other quality tech blogs
  { name: 'InfoQ',                url: 'https://feed.infoq.com/' },
  { name: 'DZone',                url: 'https://feeds.dzone.com/home' },
  { name: 'Hacker Noon',          url: 'https://hackernoon.com/feed' },
  { name: 'freeCodeCamp',         url: 'https://www.freecodecamp.org/news/rss/',              forceTopic: 'Dev Tools' },
  { name: 'The New Stack',        url: 'https://thenewstack.io/feed/' },
  { name: 'SitePoint',            url: 'https://www.sitepoint.com/feed/',                     forceTopic: 'Web Dev' },
];

const X_HANDLES = [
  { name: 'OpenAI',           handle: 'OpenAI',          forceTopic: 'AI' },
  { name: 'Anthropic',        handle: 'AnthropicAI',     forceTopic: 'AI' },
  { name: 'Gemini (Google)',  handle: 'GeminiApp',       forceTopic: 'Gemini' },
  { name: 'DeepMind',         handle: 'GoogleDeepMind',  forceTopic: 'Gemini' },
  { name: 'Microsoft',        handle: 'Microsoft',       forceTopic: 'Microsoft' },
  { name: 'NVIDIA',           handle: 'nvidia',          forceTopic: 'AI' },
];

const NITTER_INSTANCES = [
  'https://nitter.net',
  'https://nitter.cz',
  'https://nitter.it',
  'https://nitter.privacydev.net',
];

// ── Topic categorisation ──────────────────────────────────────────────────────

const TOPIC_KEYWORDS = {
  'AI':           ['ai', 'artificial intelligence', 'machine learning', 'llm', 'gpt', 'openai', 'anthropic', 'claude', 'gemini', 'deepmind', 'transformer', 'nvidia', 'cuda', 'neural network', 'chatbot', 'generative', 'foundation model', 'inference', 'fine-tun'],
  'Agentic':      ['agentic', 'autonomous agent', 'ai agent', 'swarm', 'multi-agent', 'reasoning agent', 'agent framework', 'autogen', 'crewai', 'kiro'],
  'Microsoft':    ['microsoft', 'azure', 'windows', 'surface', 'copilot', 'office 365', '.net', 'c#', 'visual studio', 'typescript', 'bing', 'xbox', 'teams', 'linkedin', 'github'],
  'Cloud':        ['cloud', 'aws', 'azure', 'gcp', 'serverless', 'google cloud', 'amazon web services', 'kubernetes', 'k8s', 'container', 'docker', 'lambda', 'ec2', 's3 bucket', 'cloud computing', 'iaas', 'paas', 'saas'],
  'Cybersecurity':['security', 'cyber', 'hack', 'vulnerability', 'encryption', 'malware', 'breach', 'ransomware', 'phishing', 'cve', 'exploit', 'zero-day', 'zero day', 'patch', 'threat', 'attack', 'infosec', 'firewall', 'botnet', 'spyware'],
  'Open Source':  ['open source', 'open-source', 'github', 'linux', 'community-driven', 'oss', 'mit license', 'apache license', 'contributor', 'pull request', 'fork', 'repository', 'npm', 'pypi', 'rust crate'],
  'Gemini':       ['gemini', 'google ai', 'bard', 'palm 2', 'deepmind gemini', 'gemini pro', 'gemini ultra', 'google deepmind'],
  'Claude':       ['claude', 'anthropic', 'claude 3', 'claude opus', 'claude sonnet', 'claude haiku', 'constitutional ai'],
  'Kiro':         ['kiro', 'agentic ide', 'spec-driven', 'kiro.dev'],
  'Web Dev':      ['javascript', 'typescript', 'react', 'vue', 'angular', 'svelte', 'css', 'html', 'web api', 'browser', 'frontend', 'next.js', 'remix', 'vite', 'webpack', 'webassembly', 'wasm', 'web platform', 'chrome', 'firefox', 'safari'],
  'Dev Tools':    ['developer tool', 'devtool', 'sdk', 'cli', 'ide', 'vscode', 'plugin', 'extension', 'package', 'library', 'framework', 'release', 'changelog', 'product hunt', 'launch', 'beta', 'v2', 'v3', 'open beta', 'general availability', 'ga release'],
  'Videos':       ['youtube', 'video', 'webinar', 'talk', 'conference', 'keynote', 'show and tell', 'demo', 'tutorial', 'course', 'live stream', 'episode', 'podcast'],
};

function categorize(title = '', summary = '', source = '', forceTopic) {
  const text = `${title} ${summary} ${source}`.toLowerCase();
  const topics = new Set();

  if (forceTopic) topics.add(forceTopic);
  if (source.includes('AWS') || source.includes('Google Cloud')) topics.add('Cloud');
  if (['OpenAI', 'Anthropic', 'DeepMind', 'NVIDIA'].some(s => source.includes(s))) topics.add('AI');
  if (source.includes('Microsoft')) topics.add('Microsoft');
  if (source.includes('Kiro')) topics.add('Kiro');
  if (source.includes('Google AI Blog')) topics.add('Gemini');
  if (['GitHub Blog', 'Stack Overflow', 'Dev.to', 'Changelog', 'Product Hunt'].some(s => source.includes(s))) topics.add('Dev Tools');
  if (['web.dev', 'CSS-Tricks', 'Smashing', 'MDN'].some(s => source.includes(s))) topics.add('Web Dev');
  if (['Fireship', 'Google Developers', 'Theo', 'AWS Events'].some(s => source.includes(s))) topics.add('Videos');

  for (const [topic, kws] of Object.entries(TOPIC_KEYWORDS)) {
    if (kws.some(kw => text.includes(kw))) topics.add(topic);
  }

  return topics.size > 0 ? [...topics] : ['Tech'];
}

// ── Fetchers ──────────────────────────────────────────────────────────────────

async function fetchHackerNews() {
  try {
    const res = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
    const ids = await res.json();
    const stories = await Promise.all(
      ids.slice(0, 30).map(id =>
        fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
          .then(r => r.json())
          .catch(() => null)
      )
    );
    return stories.filter(s => s?.title).map(s => ({
      id: `hn-${s.id}`,
      title: s.title,
      summary: `${s.score} points · ${s.descendants || 0} comments on Hacker News`,
      content: `Read the full discussion at ${s.url || `https://news.ycombinator.com/item?id=${s.id}`}`,
      source: 'Hacker News',
      author: s.by,
      date: new Date(s.time * 1000).toISOString(),
      topics: categorize(s.title, '', 'Hacker News'),
      imageUrl: 'https://news.ycombinator.com/y18.svg',
      url: s.url || `https://news.ycombinator.com/item?id=${s.id}`,
      type: 'news',
    }));
  } catch (e) {
    console.warn('HN fetch failed:', e.message);
    return [];
  }
}

async function fetchRSSFeeds() {
  const results = await Promise.all(RSS_FEEDS.map(async feed => {
    try {
      const parsed = await parser.parseURL(feed.url);
      return parsed.items.slice(0, 20).map(item => {
        const summary = (item.contentSnippet || item.summary || '').slice(0, 200);
        return {
          id: item.guid || item.link,
          title: item.title || 'Untitled',
          summary: summary + (summary.length === 200 ? '...' : ''),
          content: item.content || item.summary || '',
          source: feed.name,
          author: item.creator || item.author || feed.name,
          date: item.isoDate || item.pubDate || '1970-01-01T00:00:00.000Z',
          topics: categorize(item.title, summary, feed.name, feed.forceTopic),
          imageUrl: item.enclosure?.url || `https://ui-avatars.com/api/?name=${encodeURIComponent(feed.name)}&background=random&color=fff`,
          url: item.link || '#',
          type: 'news',
        };
      });
    } catch (e) {
      console.warn(`Feed failed [${feed.name}]:`, e.message);
      return [];
    }
  }));
  return results.flat();
}

async function fetchXFeeds() {
  const results = await Promise.all(X_HANDLES.map(async x => {
    for (const instance of NITTER_INSTANCES) {
      try {
        const parsed = await parser.parseURL(`${instance}/${x.handle}/rss`);
        if (!parsed.items?.length) continue;
        return parsed.items.slice(0, 10).map(item => {
          const content = (item.contentSnippet || item.summary || '').replace(/<[^>]*>/g, '');
          return {
            id: item.guid || item.link,
            title: `@${x.handle}`,
            summary: content.slice(0, 280),
            content: item.content || content,
            source: `X (@${x.handle})`,
            author: x.name,
            date: item.isoDate || item.pubDate || '1970-01-01T00:00:00.000Z',
            topics: categorize('', content, x.name, x.forceTopic),
            imageUrl: `https://unavatar.io/twitter/${x.handle}`,
            url: item.link || `https://x.com/${x.handle}`,
            type: 'social',
          };
        });
      } catch (_) {}
    }
    return [];
  }));
  return results.flat();
}

// ── Cache & background refresh ────────────────────────────────────────────────

let cache = { articles: [], lastUpdated: null };

async function refreshCache() {
  console.log('[news] Refreshing feeds...');
  try {
    const [hn, rss, x] = await Promise.all([fetchHackerNews(), fetchRSSFeeds(), fetchXFeeds()]);
    const articles = [...hn, ...rss, ...x].sort((a, b) => new Date(b.date) - new Date(a.date));
    cache = { articles, lastUpdated: new Date().toISOString() };
    console.log(`[news] Cache updated: ${articles.length} articles`);
  } catch (e) {
    console.error('[news] Refresh failed:', e.message);
  }
}

// Initial fetch + refresh every 15 minutes
refreshCache();
setInterval(refreshCache, 15 * 60 * 1000);

// ── Routes ────────────────────────────────────────────────────────────────────

app.get('/api/news', (_req, res) => {
  res.json({ articles: cache.articles, lastUpdated: cache.lastUpdated });
});

app.post('/api/news/refresh', async (_req, res) => {
  await refreshCache();
  res.json({ articles: cache.articles, lastUpdated: cache.lastUpdated });
});

app.listen(PORT, () => console.log(`[server] Running on http://localhost:${PORT}`));
