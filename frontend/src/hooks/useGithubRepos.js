import { useEffect } from 'react'
import {
  FALLBACK_REPOS,
  GITHUB_USER,
  HIDDEN_REPOS,
  PRETTY_NAMES,
  guildRaids,
} from '../data/profile'
import { createSignal, useSignal } from '../lib/store'

const CACHE_KEY = 'gh-repos-v1'
const CACHE_TTL = 1000 * 60 * 30

export function prettyName(name) {
  if (PRETTY_NAMES[name]) return PRETTY_NAMES[name]
  return name
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function rarity(r) {
  if (r.raid) return 'RAID'
  if (r.homepage && r.description) return 'LEGENDARY'
  if (r.homepage) return 'EPIC'
  if (r.description) return 'RARE'
  return 'COMMON'
}

function shape(list) {
  const own = list
    .filter((r) => !r.fork && !HIDDEN_REPOS.has(r.name.toLowerCase()))
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
  return [...own, ...guildRaids].map((r, i) => ({
    id: r.name,
    title: r.title || prettyName(r.name),
    description: r.description,
    language: r.language,
    homepage: r.homepage || null,
    url: r.html_url,
    pushed: r.pushed_at ? new Date(r.pushed_at) : null,
    stars: r.stargazers_count || 0,
    rarity: rarity(r),
    index: i,
  }))
}

export const repoState = createSignal({
  status: 'loading',
  repos: shape(FALLBACK_REPOS),
})

let started = false
async function load() {
  if (started) return
  started = true
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null')
    if (cached && Date.now() - cached.t < CACHE_TTL) {
      repoState.set({ status: 'live', repos: shape(cached.data) })
      return
    }
  } catch {
    /* ignore bad cache */
  }
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`,
      { headers: { Accept: 'application/vnd.github+json' } },
    )
    if (!res.ok) throw new Error(`GitHub ${res.status}`)
    const data = await res.json()
    const slim = data.map(
      ({ name, description, language, homepage, html_url, pushed_at, stargazers_count, fork }) => ({
        name, description, language, homepage, html_url, pushed_at, stargazers_count, fork,
      }),
    )
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data: slim }))
    repoState.set({ status: 'live', repos: shape(slim) })
  } catch {
    repoState.set((s) => ({ ...s, status: 'offline' }))
  }
}

export function useGithubRepos() {
  useEffect(() => {
    load()
  }, [])
  return useSignal(repoState)
}
