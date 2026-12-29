# Autohaus Žiga — SaaS frontend

Zaseban Angular frontend za Autohaus Žiga. Frontend koristi zajednički SaaS backend iz repozitorija [saas-platform](https://github.com/maiddipa/saas-platform); ne sadrži vlastitu bazu, autentifikaciju ni poslovni backend.

## Stack
- Angular 21 / TypeScript
- Zajednički .NET 10 SaaS API
- PostgreSQL / Neon preko centralnog API-ja
- Tenant identitet: `autohaus-ziga`

## Lokalni razvoj

Potrebni su Node.js 22.12+ i npm.

```bash
npm install
npm start
```

Frontend se otvara na http://localhost:4203.

## Konfiguracija

U `src/app/config.ts` podesiti:
- `apiUrl`: URL centralnog SaaS API-ja
- `companySlug`: slug firme kreiran u Super Adminu
- `companyName`: javni naziv auto-kuće

Ne unositi API tajne, lozinke ili connection stringove u frontend.

## SaaS arhitektura

Ovaj projekat je odvojen frontend i zasebno se deploya (npr. Cloudflare Pages), ali koristi zajednički backend. Tenant izolacija mora se provoditi na backendu preko provjerenog JWT CompanyId, a ne preko vrijednosti koju šalje browser.

## Integracija koja slijedi

Trenutni centralni API podržava tipove firmi `Shop` i `Booking`, ali još nema jedinstveni `Autohaus` tenant tip niti module za vozila, probne vožnje i servisne naloge. Za potpuno funkcionalan Autohaus potrebno je proširiti `saas-platform` backend prije povezivanja ovih ekrana s pravim podacima.

Planirani moduli:
- vozila: katalog, fotografije, cijene, stanje i detalji;
- auto-dijelovi: katalog i upiti/narudžbe;
- radionica: usluge, dijagnostika i rezervacije;
- probna vožnja: odabir vozila i termina;
- CRM: kupci, upiti i historija kontakata;
- administracija: zaposleni, uloge i pregled aktivnosti.

## Status

Početni zasebni Angular frontend i vizuelni kostur. Nije još povezan s Autohaus API endpointima jer oni još nisu implementirani u centralnom SaaS backendu.
