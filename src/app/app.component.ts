import { AfterViewInit, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, errorText } from './api';
import { config } from './config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements AfterViewInit {
  language: 'de' | 'bs' = 'de';
  private originalText = new WeakMap<Text, string>();
  private translations: Record<string, string> = {"ŽIGA · POUZDAN IZBOR":"ŽIGA · DIE ZUVERLÄSSIGE WAHL","Vozila":"Fahrzeuge","Auto-dijelovi":"Autoteile","Servis":"Werkstatt","O nama":"Über uns","Prijava":"Anmelden","Vaš put.":"Ihr Weg.","Naš posao.":"Unser Anspruch.","Pronađite automobil koji odgovara vašem životu. Uz pouzdanu podršku, servis i dijelove na jednom mjestu.":"Finden Sie das Fahrzeug, das zu Ihrem Leben passt. Mit zuverlässigem Service, Werkstatt und Ersatzteilen an einem Ort.","Istražite vozila":"Fahrzeuge entdecken","Usluge servisa":"Werkstatt-Leistungen","POUZDAN PARTNER NA PUTU":"IHR ZUVERLÄSSIGER PARTNER","DOBRO DOŠLI U AUTOHAUS ŽIGA":"WILLKOMMEN BEI AUTOHAUS ŽIGA","Vi birate pravac.":"Sie bestimmen die Richtung.","Mi brinemo o putu.":"Wir kümmern uns um den Weg.","Od odabira sljedećeg automobila do redovnog održavanja — cilj nam je da svaka vaša vožnja počne s povjerenjem.":"Von der Wahl Ihres nächsten Autos bis zur regelmäßigen Wartung – wir möchten, dass jede Fahrt mit Vertrauen beginnt.","Upoznajte nas":"Lernen Sie uns kennen","Prodaja vozila":"Fahrzeugverkauf","Podrška nakon kupovine":"Betreuung nach dem Kauf","PRONAĐITE SVOJ SLJEDEĆI AUTOMOBIL":"FINDEN SIE IHR NÄCHSTES AUTO","Vozila koja":"Fahrzeuge, die","pokreću.":"bewegen.","PRODAJA VOZILA":"FAHRZEUGVERKAUF","Pravi automobil":"Das passende Auto","za vaš ritam.":"für Ihren Alltag.","Pregledajte ponudu polovnih i novih vozila, detalje, fotografije i cijene.":"Entdecken Sie Neu- und Gebrauchtwagen mit Details, Fotos und Preisen.","Zatražite ponudu":"Angebot anfragen","PROBNA VOŽNJA":"PROBEFAHRT","Osjetite razliku":"Erleben Sie den Unterschied","za volanom.":"am Steuer.","Odaberite vozilo i dogovorite termin probne vožnje.":"Wählen Sie ein Fahrzeug und vereinbaren Sie eine Probefahrt.","Dogovorite termin":"Termin vereinbaren","Online katalog vozila i rezervacija probne vožnje bit će povezani s centralnim SaaS sistemom.":"Der Online-Fahrzeugkatalog und die Probefahrtbuchung werden mit dem zentralen SaaS-System verbunden.","SVE NA JEDNOM MJESTU":"ALLES AN EINEM ORT","Dijelovi koji":"Ersatzteile, die","odgovaraju.":"passen.","Pravi dio čini razliku. Pošaljite upit za auto-dijelove i pronađimo odgovarajuće rješenje za vaše vozilo.":"Das richtige Teil macht den Unterschied. Senden Sie eine Anfrage und wir finden die passende Lösung für Ihr Fahrzeug.","Pošaljite upit":"Anfrage senden","PARTS & ACCESSORIES":"ERSATZTEILE & ZUBEHÖR","BRIGA O VAŠEM VOZILU":"WIR KÜMMERN UNS UM IHR FAHRZEUG","Servis bez":"Werkstatt ohne","neizvjesnosti.":"Unsicherheit.","Dijagnostika":"Diagnose","Prvi korak je jasna dijagnoza i procjena potrebnih radova.":"Der erste Schritt ist eine klare Diagnose und eine Einschätzung der erforderlichen Arbeiten.","Mehaničarski radovi":"Mechanische Arbeiten","Održavanje i popravke uz dogovor o obimu i terminu.":"Wartung und Reparaturen nach Vereinbarung von Umfang und Termin.","Rezervacija termina":"Terminbuchung","Odaberite dan za servis. Prvi dolazak je predviđen za dijagnostiku.":"Wählen Sie einen Werkstatttermin. Der erste Besuch ist für die Diagnose vorgesehen.","VAŠE VRIJEME JE VAŽNO":"IHRE ZEIT IST WERTVOLL","Rezervišite servisni termin.":"Buchen Sie Ihren Werkstatttermin.","Zakažite termin":"Termin buchen","OSTANIMO U KONTAKTU":"BLEIBEN WIR IN KONTAKT","Tu smo za vaš":"Wir sind für Ihren","sljedeći korak.":"nächsten Schritt da.","IMATE PITANJE ILI ZAHTJEV?":"SIE HABEN EINE FRAGE ODER ANFRAGE?","Razgovarajmo o vašem vozilu.":"Sprechen wir über Ihr Fahrzeug.","Kontakt podaci i online obrasci bit će postavljeni kroz postavke Autohaus firme u SaaS administraciji.":"Kontaktdaten und Online-Formulare werden in den Autohaus-Einstellungen der SaaS-Administration hinterlegt.","Administracija firme":"Firmenverwaltung","Nazad na web-stranicu":"Zurück zur Website","SAAS PORTAL":"SAAS-PORTAL","Autohaus administracija":"Autohaus-Verwaltung","Prijava kroz zajednički SaaS sistem.":"Anmeldung über das gemeinsame SaaS-System.","Prijava zaposlenika":"Mitarbeiter-Anmeldung","Koristite korisnički račun koji je kreiran za Autohaus Žiga u Super Admin panelu.":"Verwenden Sie das Benutzerkonto, das für Autohaus Žiga im Super-Admin-Panel angelegt wurde.","Email adresa":"E-Mail-Adresse","Lozinka":"Passwort","Prijava...":"Anmeldung...","Prijavi se":"Anmelden","Uspješno ste prijavljeni.":"Sie sind erfolgreich angemeldet.","Autentifikacija koristi centralni SaaS API. Potrebno je još aktivirati Autohaus tenant tip i poslovne API module da bi se prikazali podaci o vozilima, kupcima, servisima i rezervacijama.":"Die Anmeldung nutzt die zentrale SaaS-API. Der Autohaus-Mandantentyp und die Geschäfts-API-Module müssen noch aktiviert werden, damit Fahrzeug-, Kunden-, Werkstatt- und Buchungsdaten angezeigt werden.","Odjavi se":"Abmelden","Sva prava zadržana.":"Alle Rechte vorbehalten.","Prijava zaposlenika ↗":"Mitarbeiter-Anmeldung ↗","Ovaj korisnički račun nema administratorsku ulogu firme.":"Dieses Benutzerkonto hat keine Administratorrolle für das Unternehmen.","Prijava je uspješna. Autohaus moduli će biti dostupni nakon povezivanja Autohaus API-ja.":"Anmeldung erfolgreich. Die Autohaus-Module sind nach der Verbindung der Autohaus-API verfügbar.","Odjavljeni ste.":"Sie wurden abgemeldet."};

  ngAfterViewInit(): void { this.applyLanguage(); }
  setLanguage(language: 'de' | 'bs'): void { this.language = language; this.applyLanguage(); }
  tr(bosnian: string): string { return this.language === 'de' ? (this.translations[bosnian] ?? bosnian) : bosnian; }
  private applyLanguage(): void {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      const textNode = node as Text;
      if (!this.originalText.has(textNode)) this.originalText.set(textNode, textNode.textContent ?? '');
      const original = this.originalText.get(textNode) ?? '';
      const trimmed = original.trim();
      if (!trimmed) continue;
      const translated = this.language === 'de' ? (this.translations[trimmed] ?? trimmed) : trimmed;
      textNode.textContent = original.replace(trimmed, translated);
    }
  }

  private api = inject(ApiService);
  company = config.companyName;
  year = new Date().getFullYear();
  activeView: 'site' | 'admin' = 'site';
  loggedIn = this.api.isLoggedIn();
  email = '';
  password = '';
  busy = false;
  error = '';
  notice = '';

  openAdmin(): void {
    this.error = '';
    this.notice = '';
    this.activeView = 'admin';
  }

  openSite(): void {
    this.error = '';
    this.notice = '';
    this.activeView = 'site';
  }

  login(): void {
    this.error = '';
    this.notice = '';
    this.busy = true;
    this.api.login(this.email, this.password).subscribe({
      next: result => {
        this.busy = false;
        if (result.role !== 'CompanyAdmin') {
          this.error = this.tr('Ovaj korisnički račun nema administratorsku ulogu firme.');
          return;
        }
        this.api.setToken(result.token);
        this.loggedIn = true;
        this.password = '';
        this.notice = this.tr('Prijava je uspješna. Autohaus moduli će biti dostupni nakon povezivanja Autohaus API-ja.');
      },
      error: err => {
        this.busy = false;
        this.error = errorText(err);
      }
    });
  }

  logout(): void {
    this.api.clearToken();
    this.loggedIn = false;
    this.notice = this.tr('Odjavljeni ste.');
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}