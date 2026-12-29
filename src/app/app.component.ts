import { AfterViewInit, Component, OnInit, inject } from '@angular/core';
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
export class AppComponent implements AfterViewInit, OnInit {
  language: 'de' | 'bs' = 'de';
  private originalText = new WeakMap<Text, string>();
  private translations: Record<string, string> = {"ŽIGA · POUZDAN IZBOR":"ŽIGA · DIE ZUVERLÄSSIGE WAHL","Vozila":"Fahrzeuge","Auto-dijelovi":"Autoteile","Servis":"Werkstatt","O nama":"Über uns","Prijava":"Anmelden","Vaš put.":"Ihr Weg.","Naš posao.":"Unser Anspruch.","Pronađite automobil koji odgovara vašem životu. Uz pouzdanu podršku, servis i dijelove na jednom mjestu.":"Finden Sie das Fahrzeug, das zu Ihrem Leben passt. Mit zuverlässigem Service, Werkstatt und Ersatzteilen an einem Ort.","Istražite vozila":"Fahrzeuge entdecken","Usluge servisa":"Werkstatt-Leistungen","POUZDAN PARTNER NA PUTU":"IHR ZUVERLÄSSIGER PARTNER","DOBRO DOŠLI U AUTOHAUS ŽIGA":"WILLKOMMEN BEI AUTOHAUS ŽIGA","Vi birate pravac.":"Sie bestimmen die Richtung.","Mi brinemo o putu.":"Wir kümmern uns um den Weg.","Od odabira sljedećeg automobila do redovnog održavanja — cilj nam je da svaka vaša vožnja počne s povjerenjem.":"Von der Wahl Ihres nächsten Autos bis zur regelmäßigen Wartung – wir möchten, dass jede Fahrt mit Vertrauen beginnt.","Upoznajte nas":"Lernen Sie uns kennen","Prodaja vozila":"Fahrzeugverkauf","Podrška nakon kupovine":"Betreuung nach dem Kauf","PRONAĐITE SVOJ SLJEDEĆI AUTOMOBIL":"FINDEN SIE IHR NÄCHSTES AUTO","Vozila koja":"Fahrzeuge, die","pokreću.":"bewegen.","PRODAJA VOZILA":"FAHRZEUGVERKAUF","Pravi automobil":"Das passende Auto","za vaš ritam.":"für Ihren Alltag.","Pregledajte ponudu polovnih i novih vozila, detalje, fotografije i cijene.":"Entdecken Sie Neu- und Gebrauchtwagen mit Details, Fotos und Preisen.","Zatražite ponudu":"Angebot anfragen","PROBNA VOŽNJA":"PROBEFAHRT","Osjetite razliku":"Erleben Sie den Unterschied","za volanom.":"am Steuer.","Odaberite vozilo i dogovorite termin probne vožnje.":"Wählen Sie ein Fahrzeug und vereinbaren Sie eine Probefahrt.","Dogovorite termin":"Termin vereinbaren","Online katalog vozila i rezervacija probne vožnje bit će povezani s centralnim SaaS sistemom.":"Der Online-Fahrzeugkatalog und die Probefahrtbuchung werden mit dem zentralen SaaS-System verbunden.","SVE NA JEDNOM MJESTU":"ALLES AN EINEM ORT","Dijelovi koji":"Ersatzteile, die","odgovaraju.":"passen.","Pravi dio čini razliku. Pošaljite upit za auto-dijelove i pronađimo odgovarajuće rješenje za vaše vozilo.":"Das richtige Teil macht den Unterschied. Senden Sie eine Anfrage und wir finden die passende Lösung für Ihr Fahrzeug.","Pošaljite upit":"Anfrage senden","PARTS & ACCESSORIES":"ERSATZTEILE & ZUBEHÖR","BRIGA O VAŠEM VOZILU":"WIR KÜMMERN UNS UM IHR FAHRZEUG","Servis bez":"Werkstatt ohne","neizvjesnosti.":"Unsicherheit.","Dijagnostika":"Diagnose","Prvi korak je jasna dijagnoza i procjena potrebnih radova.":"Der erste Schritt ist eine klare Diagnose und eine Einschätzung der erforderlichen Arbeiten.","Mehaničarski radovi":"Mechanische Arbeiten","Održavanje i popravke uz dogovor o obimu i terminu.":"Wartung und Reparaturen nach Vereinbarung von Umfang und Termin.","Rezervacija termina":"Terminbuchung","Odaberite dan za servis. Prvi dolazak je predviđen za dijagnostiku.":"Wählen Sie einen Werkstatttermin. Der erste Besuch ist für die Diagnose vorgesehen.","VAŠE VRIJEME JE VAŽNO":"IHRE ZEIT IST WERTVOLL","Rezervišite servisni termin.":"Buchen Sie Ihren Werkstatttermin.","Zakažite termin":"Termin buchen","OSTANIMO U KONTAKTU":"BLEIBEN WIR IN KONTAKT","Tu smo za vaš":"Wir sind für Ihren","sljedeći korak.":"nächsten Schritt da.","IMATE PITANJE ILI ZAHTJEV?":"SIE HABEN EINE FRAGE ODER ANFRAGE?","Razgovarajmo o vašem vozilu.":"Sprechen wir über Ihr Fahrzeug.","Kontakt podaci i online obrasci bit će postavljeni kroz postavke Autohaus firme u SaaS administraciji.":"Kontaktdaten und Online-Formulare werden in den Autohaus-Einstellungen der SaaS-Administration hinterlegt.","Administracija firme":"Firmenverwaltung","Nazad na web-stranicu":"Zurück zur Website","SAAS PORTAL":"SAAS-PORTAL","Autohaus administracija":"Autohaus-Verwaltung","Prijava kroz zajednički SaaS sistem.":"Anmeldung über das gemeinsame SaaS-System.","Prijava zaposlenika":"Mitarbeiter-Anmeldung","Koristite korisnički račun koji je kreiran za Autohaus Žiga u Super Admin panelu.":"Verwenden Sie das Benutzerkonto, das für Autohaus Žiga im Super-Admin-Panel angelegt wurde.","Email adresa":"E-Mail-Adresse","Lozinka":"Passwort","Prijava...":"Anmeldung...","Prijavi se":"Anmelden","Uspješno ste prijavljeni.":"Sie sind erfolgreich angemeldet.","Autentifikacija koristi centralni SaaS API. Potrebno je još aktivirati Autohaus tenant tip i poslovne API module da bi se prikazali podaci o vozilima, kupcima, servisima i rezervacijama.":"Die Anmeldung nutzt die zentrale SaaS-API. Der Autohaus-Mandantentyp und die Geschäfts-API-Module müssen noch aktiviert werden, damit Fahrzeug-, Kunden-, Werkstatt- und Buchungsdaten angezeigt werden.","Odjavi se":"Abmelden","Sva prava zadržana.":"Alle Rechte vorbehalten.","Prijava zaposlenika ↗":"Mitarbeiter-Anmeldung ↗","Ovaj korisnički račun nema administratorsku ulogu firme.":"Dieses Benutzerkonto hat keine Administratorrolle für das Unternehmen.","Prijava je uspješna. Autohaus moduli će biti dostupni nakon povezivanja Autohaus API-ja.":"Anmeldung erfolgreich. Die Autohaus-Module sind nach der Verbindung der Autohaus-API verfügbar.","Odjavljeni ste.":"Sie wurden abgemeldet.","Odaberite datum i vrijeme te unesite ime i broj telefona.":"Bitte wählen Sie Datum und Uhrzeit und geben Sie Name und Telefonnummer ein.","Odaberite vozilo, datum i vrijeme te unesite ime i broj telefona.":"Bitte wählen Sie ein Fahrzeug, Datum und Uhrzeit und geben Sie Name und Telefonnummer ein.","Vaš zahtjev je poslan. Termin ćemo potvrditi telefonom.":"Ihre Anfrage wurde übermittelt. Wir bestätigen den Termin telefonisch."};

  private germanToBosnian: Record<string, string> = {
    "Autos": "Auta", "Autoteile": "Auto-dijelovi", "Werkstatt": "Servis", "Über uns": "O nama", "Kontakt": "Kontakt",
    "Termin buchen": "Zakaži termin", "Gute Gebrauchtwagen": "Kvalitetna polovna vozila", "zu fairen Preisen.": "po poštenim cijenama.",
    "Autovertrieb Ziga – Ihr zuverlässiger Partner für Autos, Autoteile und Werkstatt in Bochum.": "Autovertrieb Ziga – vaš pouzdan partner za automobile, autodijelove i servis u Bochumu.",
    "Fahrzeuge entdecken": "Pogledajte vozila", "✓ Geprüfte Fahrzeuge": "✓ Provjerena vozila", "↔ Faire Preise": "↔ Poštene cijene", "★ Top Service": "★ Vrhunska usluga",
    "UNSER ANGEBOT": "NAŠA PONUDA", "Alles rund ums Auto.": "Sve za vaš automobil.", "Entdecken Sie unsere Leistungen und finden Sie den passenden Service.": "Upoznajte naše usluge i pronađite ono što vam treba.",
    "Entdecken Sie unsere Auswahl an hochwertigen Gebrauchtwagen.": "Pogledajte naš izbor kvalitetnih polovnih automobila.", "Zu den Fahrzeugen": "Pogledajte vozila",
    "Original- und Ersatzteile für viele Marken und Modelle.": "Originalni i zamjenski dijelovi za mnoge marke i modele.", "Autoteile ansehen": "Pogledajte autodijelove",
    "Reparatur, Diagnose und professioneller Service.": "Popravke, dijagnostika i profesionalan servis.", "Werkstatttermin buchen": "Zakažite servis",
    "Lernen Sie unser Team und unsere Leistungen kennen.": "Upoznajte naš tim i naše usluge.", "Mehr über uns": "Više o nama",
    "ONLINE-SERVICE": "ONLINE USLUGE", "Einfach Termin vereinbaren.": "Jednostavno zakažite termin.", "Wählen Sie den passenden Termin – wir kümmern uns um den Rest.": "Odaberite termin – za ostalo ćemo se pobrinuti mi.",
    "Wählen Sie einfach den gewünschten Tag für Ihre Reparatur. Die erste Buchung ist immer ein Diagnosetermin.": "Odaberite željeni dan za popravku. Prvi termin je uvijek predviđen za dijagnostiku.",
    "Reparaturtag wählen": "Odaberite dan popravke", "Termin für Werkstatt anfragen": "Pošaljite upit za servis",
    "Wählen Sie Ihr Wunschfahrzeug und einen Termin. Eine Probefahrt dauert 60 Minuten.": "Odaberite željeno vozilo i termin. Probna vožnja traje 60 minuta.",
    "Fahrzeug wählen": "Odaberite vozilo", "Fahrzeug auswählen …": "Odaberite vozilo …", "Tag wählen": "Odaberite dan", "Probefahrt buchen": "Zakažite probnu vožnju",
    "FAIR. ZUVERLÄSSIG. PERSÖNLICH.": "POŠTENO. POUZDANO. LIČNO.", "Ihr zuverlässiger Partner": "Vaš pouzdan partner", "rund ums Auto.": "za sve vezano za automobil.",
    "Ob Fahrzeugkauf, Ersatzteile oder Werkstatt – bei Autovertrieb Ziga stehen persönliche Beratung und faire Preise im Mittelpunkt.": "Bilo da kupujete vozilo, tražite dijelove ili servis – u Autovertrieb Ziga u fokusu su lični pristup i poštene cijene.",
    "Wir sind für Sie da.": "Tu smo za vas.", "Besuchen Sie uns in Bochum oder rufen Sie uns direkt an.": "Posjetite nas u Bochumu ili nas direktno nazovite.",
    "und nach Vereinbarung": "i po dogovoru", "Zurück zur Website": "Nazad na stranicu", "Autohaus Verwaltung": "Administracija auto-kuće",
    "Mitarbeiter-Anmeldung": "Prijava zaposlenika", "Erfolgreich angemeldet.": "Uspješno ste prijavljeni.", "Abmelden": "Odjava", "Datum und Uhrzeit": "Datum i vrijeme", "Name": "Ime", "E-Mail (optional)": "E-mail (opcionalno)", "Nachricht (optional)": "Poruka (opcionalno)", "Der erste Termin ist immer ein Diagnosetermin.": "Prvi termin je uvijek dijagnostika.", "Wählen Sie den gewünschten Tag und die Uhrzeit.": "Odaberite željeni dan i vrijeme.", "Eine Probefahrt dauert 45 Minuten.": "Probna vožnja traje 45 minuta.", "Aktuell sind noch keine Fahrzeuge online. Bitte kontaktieren Sie uns telefonisch.": "Trenutno nema objavljenih vozila. Molimo kontaktirajte nas telefonom.", "Bitte wählen Sie Datum und Uhrzeit und geben Sie Name und Telefonnummer ein.": "Odaberite datum i vrijeme te unesite ime i broj telefona.", "Bitte wählen Sie ein Fahrzeug, Datum und Uhrzeit und geben Sie Name und Telefonnummer ein.": "Odaberite vozilo, datum i vrijeme te unesite ime i broj telefona.", "Ihre Anfrage wurde übermittelt. Wir bestätigen den Termin telefonisch.": "Vaš zahtjev je poslan. Termin ćemo potvrditi telefonom.", "Wird gesendet …": "Slanje …"
  };

  ngAfterViewInit(): void { this.applyLanguage(); this.loadPublicData(); }
  setLanguage(language: 'de' | 'bs'): void { this.language = language; this.applyLanguage(); }
  tr(bosnian: string): string { return this.language === 'de' ? (this.translations[bosnian] ?? bosnian) : bosnian; }
  private applyLanguage(): void {
    const reverseTranslations = Object.fromEntries(Object.entries(this.translations).map(([bs, de]) => [de, bs]));
    const bosnianTranslations = { ...reverseTranslations, ...this.germanToBosnian };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      const textNode = node as Text;
      if (!this.originalText.has(textNode)) this.originalText.set(textNode, textNode.textContent ?? '');
      const original = this.originalText.get(textNode) ?? '';
      const trimmed = original.trim();
      if (!trimmed) continue;
      const translated = this.language === 'de' ? (this.translations[trimmed] ?? trimmed) : (bosnianTranslations[trimmed] ?? trimmed);
      textNode.textContent = original.replace(trimmed, translated);
    }
  }


  vehicles: Array<{id:string;title:string;make:string;model:string;year:number;price:number;currency:string}> = [];
  workshopDate = '';
  workshopTime = '10:00';
  testDriveDate = '';
  testDriveTime = '10:00';
  selectedVehicleId = '';
  customerName = '';
  customerPhone = '';
  customerEmail = '';
  customerMessage = '';
  bookingBusy = false;
  bookingNotice = '';
  bookingError = '';

  ngOnInit(): void {
    this.api.get<typeof this.vehicles>(`/api/public/${config.companySlug}/autohaus/vehicles`).subscribe({
      next: vehicles => this.vehicles = vehicles ?? [],
      error: () => this.vehicles = []
    });
  }

  get minBookingDate(): string {
    const d = new Date(); d.setDate(d.getDate() + 1);
    return this.localDate(d);
  }

  get maxBookingDate(): string {
    const d = new Date(); d.setDate(d.getDate() + 60);
    return this.localDate(d);
  }

  private localDate(d: Date): string {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private bookingStart(date: string, time: string): string {
    return new Date(`${date}T${time}:00`).toISOString();
  }

  submitWorkshopBooking(): void {
    this.bookingNotice = ''; this.bookingError = '';
    if (!this.workshopDate || !this.workshopTime || !this.customerName.trim() || !this.customerPhone.trim()) {
      this.bookingError = this.tr('Bitte füllen Sie Name, Telefonnummer und Wunschtermin aus.');
      return;
    }
    this.bookingBusy = true;
    this.api.post(`/api/public/${config.companySlug}/autohaus/workshop-bookings`, {
      startUtc: this.bookingStart(this.workshopDate, this.workshopTime),
      customerName: this.customerName, customerPhone: this.customerPhone,
      customerEmail: this.customerEmail || null, message: this.customerMessage || null
    }).subscribe({
      next: () => { this.bookingBusy = false; this.bookingNotice = this.tr('Ihre Anfrage wurde übermittelt. Wir melden uns zur Bestätigung.'); this.resetCustomer(); },
      error: err => { this.bookingBusy = false; this.bookingError = errorText(err); }
    });
  }

  submitTestDriveBooking(): void {
    this.bookingNotice = ''; this.bookingError = '';
    if (!this.selectedVehicleId || !this.testDriveDate || !this.testDriveTime || !this.customerName.trim() || !this.customerPhone.trim()) {
      this.bookingError = this.tr('Bitte wählen Sie ein Fahrzeug, einen Termin und geben Sie Ihre Kontaktdaten ein.');
      return;
    }
    this.bookingBusy = true;
    this.api.post(`/api/public/${config.companySlug}/autohaus/test-drives`, {
      vehicleId: this.selectedVehicleId, startUtc: this.bookingStart(this.testDriveDate, this.testDriveTime),
      customerName: this.customerName, customerPhone: this.customerPhone,
      customerEmail: this.customerEmail || null, message: this.customerMessage || null
    }).subscribe({
      next: () => { this.bookingBusy = false; this.bookingNotice = this.tr('Ihre Probefahrt-Anfrage wurde übermittelt. Wir melden uns zur Bestätigung.'); this.resetCustomer(); },
      error: err => { this.bookingBusy = false; this.bookingError = errorText(err); }
    });
  }

  private resetCustomer(): void {
    this.customerName = ''; this.customerPhone = ''; this.customerEmail = ''; this.customerMessage = '';
  }

  private api = inject(ApiService);
  company = config.companyName;
  year = new Date().getFullYear();
  vehicles: any[] = [];
  workshopDateTime = '';
  testDriveDateTime = '';
  workshopCustomerName = '';
  workshopCustomerPhone = '';
  workshopCustomerEmail = '';
  workshopMessage = '';
  testCustomerName = '';
  testCustomerPhone = '';
  testCustomerEmail = '';
  testMessage = '';
  selectedVehicleId = '';
  bookingBusy = false;
  bookingNotice = '';
  bookingError = '';
  minDateTime = new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16);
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

  loadPublicData(): void {
    this.api.get<any[]>(`/api/public/${config.companySlug}/autohaus/vehicles`).subscribe({
      next: items => this.vehicles = Array.isArray(items) ? items : [],
      error: () => this.vehicles = []
    });
  }

  private toUtc(value: string): string {
    return new Date(value).toISOString();
  }

  submitWorkshop(): void {
    this.bookingNotice = ''; this.bookingError = '';
    if (!this.workshopDateTime || !this.workshopCustomerName.trim() || !this.workshopCustomerPhone.trim()) {
      this.bookingError = this.tr('Odaberite datum i vrijeme te unesite ime i broj telefona.');
      return;
    }
    this.bookingBusy = true;
    this.api.post<any>(`/api/public/${config.companySlug}/autohaus/workshop-bookings`, {
      startUtc: this.toUtc(this.workshopDateTime), customerName: this.workshopCustomerName,
      customerPhone: this.workshopCustomerPhone, customerEmail: this.workshopCustomerEmail || null,
      message: this.workshopMessage || null
    }).subscribe({
      next: () => { this.bookingBusy = false; this.bookingNotice = this.tr('Vaš zahtjev je poslan. Termin ćemo potvrditi telefonom.'); this.workshopDateTime = ''; },
      error: err => { this.bookingBusy = false; this.bookingError = errorText(err); }
    });
  }

  submitTestDrive(): void {
    this.bookingNotice = ''; this.bookingError = '';
    if (!this.selectedVehicleId || !this.testDriveDateTime || !this.testCustomerName.trim() || !this.testCustomerPhone.trim()) {
      this.bookingError = this.tr('Odaberite vozilo, datum i vrijeme te unesite ime i broj telefona.');
      return;
    }
    this.bookingBusy = true;
    this.api.post<any>(`/api/public/${config.companySlug}/autohaus/test-drives`, {
      vehicleId: this.selectedVehicleId, startUtc: this.toUtc(this.testDriveDateTime),
      customerName: this.testCustomerName, customerPhone: this.testCustomerPhone,
      customerEmail: this.testCustomerEmail || null, message: this.testMessage || null
    }).subscribe({
      next: () => { this.bookingBusy = false; this.bookingNotice = this.tr('Ihre Anfrage wurde übermittelt. Wir bestätigen den Termin telefonisch.'); this.testDriveDateTime = ''; },
      error: err => { this.bookingBusy = false; this.bookingError = errorText(err); }
    });
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}