# Jablonski Optic e.K. – Statische Website

Modernisierte, 100 % statische Website für **Jablonski Optic e.K.** in Bremen-Vegesack, gebaut mit **Astro** und **Tailwind CSS v4**.

- **DSGVO-freundlich & cookie-frei:** Keine Tracker, kein Cookie-Banner, lokal eingebundene Schriftarten und 2-Klick-Zustimmung für Google Maps.
- **Alte Links bleiben gültig:** Alle bisherigen `.htm`-URLs (z. B. `wowannwie.htm` → `/kontakt/`, `polaskop.htm` → `/polaskop/`, `dsgvo.htm` → `/datenschutz/`) leiten per statischer HTML-Weiterleitung mit `rel="canonical"` auf die neuen Adressen weiter.
- **Einfach pflegbar:** Öffnungszeiten, Kontaktdaten, Hinweismeldungen und Brillenmarken liegen zentral in `src/data/`.

## Lokale Entwicklung

```bash
npm install
npm run dev       # Lokaler Entwicklungsserver
npm run build     # Statischer Produktions-Build nach dist/
npm run preview   # Vorschau des fertigen Builds
```

## Inhalte schnell anpassen

### Aktuelle Hinweise (z. B. geänderte Öffnungszeiten oder Telefonstörung)
In [`src/data/site.ts`](src/data/site.ts) im Array `notices` einfach `enabled: true` setzen und den Text anpassen. Sobald die Änderungen gepusht werden, erscheint der Hinweis automatisch oben auf der Seite sowie auf Start- und Kontaktseite.

### Brillenlabels ergänzen
In [`src/data/labels.ts`](src/data/labels.ts) einen neuen Eintrag hinzufügen und das zugehörige Foto in `src/assets/` ablegen.

## GitHub Pages Deployment & Domain-Wechsel

### 1. GitHub Pages aktivieren
In den Repository-Einstellungen unter **Settings → Pages → Build and deployment** als Quelle **GitHub Actions** auswählen.

Solange noch keine Datei `public/CNAME` existiert, baut der Workflow (`.github/workflows/deploy.yml`) die Website automatisch für die Vorschau-URL:
`https://kpj.github.io/jablonski-optic/`

### 2. Später auf `jablonski-optic.de` umschalten
1. Eine Datei `public/CNAME` mit genau einer Zeile anlegen:
   ```text
   jablonski-optic.de
   ```
2. Änderungen committen und auf `main` pushen – der Workflow erkennt `public/CNAME` automatisch und baut alle Links, Bilder, Weiterleitungen, `robots.txt` und die Sitemap auf `https://jablonski-optic.de/` um.
3. Beim Domain-Registrar die GitHub-Pages-DNS-Einträge setzen (`A`/`AAAA` für die Apex-Domain sowie optional `CNAME` von `www` auf `kpj.github.io`) und in den GitHub-Pages-Einstellungen HTTPS aktivieren.
