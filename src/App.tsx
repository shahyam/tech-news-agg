import { useState, useEffect, useMemo } from 'react'
import './App.css'
import { Search, X, ChevronRight, Clock, User, RefreshCw, Menu } from 'lucide-react'
import topicsData from './data/topics.json'
import { getAllArticles, refreshArticles } from './services/newsService'
import type { Article } from './services/newsService'

const ALL_TOPICS = ['All', ...topicsData]

function App() {
  const [query, setQuery] = useState('')
  const [selectedTopic, setSelectedTopic] = useState('All')
  const [allArticles, setAllArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const topics = ALL_TOPICS

  const fetchArticles = async () => {
    setLoading(true)
    try {
      const results = await getAllArticles()
      setAllArticles(results)
    } catch (error) {
      console.error('Failed to fetch articles:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    setLoading(true)
    try {
      const results = await refreshArticles()
      setAllArticles(results)
    } catch (error) {
      console.error('Refresh failed:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchArticles() }, [])

  const filteredArticles = useMemo(() => {
    let results = allArticles

    if (selectedTopic !== 'All') {
      if (selectedTopic === 'X Posts') {
        results = results.filter(a => a.type === 'social' || a.source.startsWith('X ('))
      } else {
        const t = selectedTopic.toLowerCase()
        const sourceGroups: Record<string, string[]> = {
          'Web Dev':   ['web.dev', 'css-tricks', 'smashing magazine', 'mdn blog'],
          'Dev Tools': ['github blog', 'stack overflow blog', 'dev.to', 'the changelog', 'product hunt'],
          'Videos':    ['google developers', 'fireship', 'theo', 'aws events'],
        }
        const sourcesForTopic = sourceGroups[selectedTopic]

        const sorted = results
          .filter(a =>
            a.topics.some(tp => tp.toLowerCase() === t) ||
            a.title.toLowerCase().includes(t) ||
            a.summary.toLowerCase().includes(t) ||
            a.source.toLowerCase().includes(t) ||
            (sourcesForTopic?.some(s => a.source.toLowerCase().includes(s)) ?? false)
          )
          .sort((a, b) => {
            const score = (art: typeof a) => {
              if (art.topics.some(tp => tp.toLowerCase() === t)) return 3
              if (art.source.toLowerCase().includes(t) || sourcesForTopic?.some(s => art.source.toLowerCase().includes(s))) return 2
              return 1
            }
            const diff = score(b) - score(a)
            if (diff !== 0) return diff
            return new Date(b.date).getTime() - new Date(a.date).getTime()
          })

        // Interleave by source so no single source floods the top
        const bySource = new Map<string, typeof sorted>()
        for (const a of sorted) {
          if (!bySource.has(a.source)) bySource.set(a.source, [])
          bySource.get(a.source)!.push(a)
        }
        const queues = Array.from(bySource.values())
        const interleaved: typeof sorted = []
        let added = true
        while (added) {
          added = false
          for (const q of queues) {
            if (q.length > 0) { interleaved.push(q.shift()!); added = true }
          }
        }
        results = interleaved
      }
    } else {
      // "All" view: interleave by source so no single source dominates
      const bySource = new Map<string, typeof allArticles>()
      for (const a of allArticles) {
        if (!bySource.has(a.source)) bySource.set(a.source, [])
        bySource.get(a.source)!.push(a)
      }
      const queues = Array.from(bySource.values())
      const interleaved: typeof allArticles = []
      let added = true
      while (added) {
        added = false
        for (const q of queues) {
          if (q.length > 0) { interleaved.push(q.shift()!); added = true }
        }
      }
      results = interleaved
    }

    if (query) {
      const q = query.toLowerCase()
      results = results.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.source.toLowerCase().includes(q)
      )
    }

    return results
  }, [allArticles, selectedTopic, query])

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic)
    setSidebarOpen(false)
  }

  const sidebar = (
    <nav className="sidebar">
      <div className="sidebar-title">Filters</div>
      {topics.map(topic => (
        <button
          key={topic}
          className={`sidebar-item ${selectedTopic === topic ? 'active' : ''}`}
          onClick={() => handleTopicSelect(topic)}
        >
          {topic}
          {selectedTopic === topic && <ChevronRight size={14} />}
        </button>
      ))}
    </nav>
  )

  return (
    <div className="app">
      {/* Top bar */}
      <header className="app-header">
        <div className="header-inner">
          <button className="menu-btn" onClick={() => setSidebarOpen(o => !o)} aria-label="Toggle filters">
            <Menu size={20} />
          </button>
          <div className="search-input-wrapper">
            <Search className="search-icon" size={18} />
            <input
              type="text"
              className="search-input"
              placeholder="Search tech news..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>
          <button className="refresh-btn" onClick={handleRefresh} disabled={loading} aria-label="Refresh">
            <RefreshCw size={18} className={loading ? 'spin' : ''} />
            <span className="refresh-label">Refresh</span>
          </button>
        </div>
      </header>

      <div className="layout">
        {/* Desktop sidebar — always visible */}
        <aside className="sidebar-desktop">{sidebar}</aside>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}>
            <aside className="sidebar-mobile" onClick={e => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span className="sidebar-title" style={{ marginBottom: 0 }}>Filters</span>
                <button className="close-btn" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
              </div>
              {topics.map(topic => (
                <button
                  key={topic}
                  className={`sidebar-item ${selectedTopic === topic ? 'active' : ''}`}
                  onClick={() => handleTopicSelect(topic)}
                >
                  {topic}
                  {selectedTopic === topic && <ChevronRight size={14} />}
                </button>
              ))}
            </aside>
          </div>
        )}

        {/* Main content */}
        <main className="main-content">
          {loading && allArticles.length === 0 ? (
            <div className="loading-state">
              <RefreshCw size={32} className="spin" />
              <p>Loading the latest news...</p>
            </div>
          ) : (
            <div className="news-grid">
              {filteredArticles.length > 0 ? filteredArticles.map(article => (
                <div key={article.id} className="news-card">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="card-image"
                    onError={e => {
                      const img = e.target as HTMLImageElement;
                      img.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(article.source)}&background=1a1a2e&color=7c3aed&size=200`;
                      img.classList.add('fallback');
                    }}
                  />
                  <div className="card-content">
                    <span className="card-topic">{article.topics?.[0] || 'Tech'}</span>
                    <h2 className="card-title">{article.title}</h2>
                    <p className="card-summary">{article.summary}</p>
                    <div className="card-footer">
                      <span style={{ fontWeight: 600 }}>{article.source}</span>
                      <button className="read-more-btn" onClick={() => setSelectedArticle(article)}>
                        Read More <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="empty-state">No articles found matching your criteria.</div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Article modal */}
      {selectedArticle && (
        <div className="modal-overlay" onClick={() => setSelectedArticle(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                <span className="card-topic">{selectedArticle.topics[0] || 'Tech'}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {selectedArticle.source} · {new Date(selectedArticle.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              <button className="close-btn" onClick={() => setSelectedArticle(null)}><X size={24} /></button>
            </div>
            <div className="modal-body">
              <div className="modal-terminal-bar">
                <span className="terminal-dot red" /><span className="terminal-dot yellow" /><span className="terminal-dot green" />
                <span style={{ marginLeft: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{selectedArticle.url}</span>
              </div>
              <h1 className="modal-title">{selectedArticle.title}</h1>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><User size={13} /> {selectedArticle.author}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={13} /> {new Date(selectedArticle.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                <span style={{ fontFamily: 'monospace', color: 'var(--accent-primary)' }}># {selectedArticle.topics.join(' · ')}</span>
              </div>
              <div className="modal-text" dangerouslySetInnerHTML={{ __html: selectedArticle.content || selectedArticle.summary }} />
              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
                <a href={selectedArticle.url} target="_blank" rel="noopener noreferrer" className="read-more-btn"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem', backgroundColor: 'var(--accent-primary)', color: 'white', borderRadius: '6px', textDecoration: 'none', fontFamily: 'monospace', fontSize: '0.875rem' }}>
                  <ChevronRight size={15} /> open full article
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="app-footer">
        <p>© 2026 Tech News Aggregator</p>
      </footer>
    </div>
  )
}

export default App
