# CLAUDE.md – TPB-B-hnenplan (öffentlich, GitHub Pages)

Bühnenplaner unter https://thephilharmonicbrass.github.io/TPB-B-hnenplan/ (ab dem Umzug C1 in die Organisation; bis dahin https://leouli23.github.io/TPB-B-hnenplan/, danach dort nur noch eine Weiterleitung): eine Seite (`index.html`) mit eigenen Bibliotheken in `bibliothek/` (jsPDF, pdf.js mit Worker, supabase-js). Gemeinsame Aufstellungen speichert er in Supabase über den Login der TPB-App (`tpb-auth`, gleiche Adresse wie die App, deshalb eine gemeinsame Anmeldung). Sicherheitsregeln: `SICHERHEIT.md`.

## Prüfung

Die Prüfskripte liegen im privaten Repository TPB-Backup (`app-werkzeug/pruefung/buehnen-test.js`, 29 Prüfungen; Pfad zu diesem Repository in `BUEHNE_DIR`). Sie laufen bei jedem Pull Request als „Release Prüfung“, dazu Gitleaks (`.gitleaks.toml`) und die Schutzkopf-Prüfung `.github/pruefung/schutzkopf.js` (Härtungsplan B2: CSP als `<meta http-equiv>` vor allen Dateien, kein Inline-Skript, kein `<style>`, keine `style=`-/`on…=`-Attribute, auch nicht in HTML-Bausteinen in `buehnenplan.js`; Positionen und Farben setzt das Skript über `element.style`, das erlaubt der Schutzkopf). Geprüft werden auch: kein Abruf bei fremden Servern, 375 px ohne seitliches Scrollen.

## Regeln

- Änderungen nur nach Leos Go als Pull Request; Leo mergt, Claude mergt nie.
- Keine Geheimwerte, keine personenbezogenen Daten in diesem öffentlichen Repository. Bibliotheken nur aus `bibliothek/`, nie von CDNs laden.
- Gedächtnis-Dokumente schreibt nur der App-Chat (siehe CLAUDE.md der TPB-App).
