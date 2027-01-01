import type LinkData from "./data/LinkData"

const base = import.meta.env.BASE_URL

export const pageUrls = {
    inicio: base,
    sobre: `${base}sobre/`,
    api: `${base}starforge/`,
    versoes: `${base}versoes/`
}

export const pageLinks: LinkData[] = [
    { href: pageUrls.api, label: "StarForge" },
    { href: pageUrls.sobre, label: "Sobre o jogo" },
    { href: pageUrls.versoes, label: "Versões" }
]

export function getCurrentPage(pathname: string) {
    const normalize = (path: string) => path.replace(/\/+$/, "")
    return (Object.keys(pageUrls) as (keyof typeof pageUrls)[]).find(
        page => normalize(pageUrls[page]) === normalize(pathname)
    )
}
