# Release Notes

Im Folgenden finden Sie die Release Notes für das User Management. 

Technische Details zu einem Release finden Sie im zugehörigen [Changelog](https://docs.cloudogu.com/de/ecosystem/operations-manual/dogus/user-management/changelog).

## [Unreleased]
- Es wurden nur technische Änderungen durchgeführt in Vorbereitung für die Integration des Usermgt in die LOP-IdP-Komponente.

## [v1.25.0-3] - 2026-12-28
Wir haben nur technische Änderungen vorgenommen. Näheres finden Sie in den Changelogs.

## [v1.25.0-2] - 2026-11-27
### Hinzugefügt
- Dokumentation der Beschreibungstexte für PATs und technische Konten

## [v1.25.0-1] - 2026-11-25
### Hinzugefügt
- Persönliche Zugriffschlüssel und Technische Konten können nun eine Beschreibung erhalten.
- Benachrichtigungsmail für den Ersteller eines technischen Accounts, bevor dieser abläuft oder wenn er erneuert wird.

## [v1.24.0-1] - 2026-11-12
### Hinzugefügt
- Technische Konten können nun wie personalisierte Zugriffsschlüssel verwaltet werden
  - Diese Funktionalität steht nur Nutzern der Manager-Gruppe zur Verfügung 

## [v1.23.2-1] - 2026-11-02
### Changed
- Die Zwei-Faktor-Authentifizierung (2FA) mit einer Authenticator-App steht jetzt als vollständig unterstützte Funktion zur Verfügung.

## [v1.23.1-2] - 2026-10-26
Wir haben nur technische Änderungen vorgenommen. Näheres finden Sie in den Changelogs.

## [v1.23.1-1] - 2026-10-06
### Hinzugefügt
- Die Verwaltung von persönlichen Zugriffsschlüsseln wurde der Benutzerverwaltung hinzugefügt

## [v1.22.2-1] - 2026-09-23
### Behoben
- Die API-Endpunkte zur Gruppenzugehörigkeit (z. B. `POST /api/users/{benutzer}/groups/{gruppe}`) antworteten mit einer Weiterleitung auf die CAS-Anmeldung statt die Anfrage zu verarbeiten.

## [v1.22.1-5] - 2026-09-16
### Changed
- Die Dokumentation veralteter Versionen wurde entfernt. Referenzen auf Classic-CES wurden durch MN-CES ersetzt.

### Security
- Sicherheitslücke [CVE-2026-56854](https://avd.aquasec.com/nvd/2026/cve-2026-56854/) geschlossen

## [v1.22.1-4] - 2026-08-28
### Security
- Dieses Release behebt Tomcat WID-SEC-2026-3007 (CVE-2026-65182, CVE-2026-65183, CVE-2026-65637, CVE-2026-65905, CVE-2026-65927, CVE-2026-66422, CVE-2026-68525, CVE-2026-68569, CVE-2026-68763, CVE-2026-73180).

## [v1.22.1-3] - 2026-07-16
### Fixed
- Das Caching wurde erweitert, um Fehler im CAS-Authentifizierungs-Flow zu beheben.

## [v1.22.1-2] - 2026-07-10
- Es wurden nur technische Änderungen durchgeführt in Vorbereitung für die Integration des Usermgt in die LOP-IdP-Komponente.

## [v1.22.1-1] - 2026-07-09
- Dieses Release behebt ein Problem mit dem Mailversand, das gelegentlich auftreten kann. Außerdem wurden einige CVEs behoben. 

## [v1.22.0-1] - 2026-07-02
- Multifaktor-Management: Admin-User können über eine neue UI den zweiten Faktor eines Benutzers deaktivieren.
- Externer LDAP: externe LDAPs können an das Usermgt angeschlossen werden, haben aber nur READ-Access.

## [v1.21.0-5] - 2026-06-26
- Es wurden nur technische Änderungen durchgeführt in Vorbereitung für die Integration des Usermgt in die LOP-IdP-Komponente.

## [v1.21.0-4] - 2026-04-17
Wir haben nur technische Änderungen vorgenommen. Näheres finden Sie in den Changelogs.

## [v1.21.0-3] - 2026-04-14
Dieses Release behebt Tomcat CVE-2026-29145.

## [v1.21.0-2] - 2026-04-10
- Es wurden nur technische Änderungen durchgeführt in Vorbereitung für die Integration des Usermgt in die LOP-IdP-Komponente.

## [v1.21.0-1] - 2026-03-25
- Das UserMgt-Dogu kann durch Nutzung des Helm-Charts mittels Helm installiert werden.

## [v1.20.1-5] - 2026-03-13
- Wir haben nur technische Änderungen vorgenommen. Näheres finden Sie in den Changelogs.

## [v1.20.1-4] - 2026-02-18
- Wir haben nur technische Änderungen vorgenommen. Näheres finden Sie in den Changelogs. 

## [v1.20.1-3] - 2026-02-13
### Security
- [#212] Sicherheitslücke geschlossen [cve-2025-68121](https://avd.aquasec.com/nvd/2025/cve-2025-68121/)
- [#204] Sicherheitslücke geschlossen [cve-2026-24515](https://avd.aquasec.com/nvd/2026/cve-2026-24515/)

## [v1.20.1-2] - 2026-01-29
### Security
- [#204] Sicherheitslücke geschlossen [cve-2025-15467](https://avd.aquasec.com/nvd/2025/cve-2025-15467/)

## [v1.20.1-1] - 2025-12-12
- Als fälschlich ausgewiesene Authentifizierungsfehler werden von der User-REST-API nun korrekt als interne Serverfehler gemeldet. Dies könnten z. B. mangelnde CAS-Konnektivität, Throttling oder LDAP-Zeitüberschreitungen sein.

## [v1.20.0-5] - 2025-04-25
### Changed
- Die Verwendung von Speicher und CPU wurden für die Kubernetes-Multinode-Umgebung optimiert.

## [v1.20.0-4] - 2025-04-10
### Security
* Das Release behebt die kritische Sicherheitslücke [CVE-2025-24813](https://avd.aquasec.com/nvd/2025/cve-2025-24813/).
  Ein Update ist daher empfohlen.

## [v1.20.0-3] - 2025-02-21
### Changed
- Der Tabellenheader "Datum" wurde in "Importdatum" umbenannt

## [v1.20.0-2] - 2025-02-13
Wir haben nur technische Änderungen vorgenommen. Näheres finden Sie in den Changelogs.

## [v1.20.0-1] - 2025-01-27
Wir haben nur technische Änderungen vorgenommen. Näheres finden Sie in den Changelogs.

## [v1.19.0-1] - 2025-01-22
* Alle Pflichtfelder im Formular zum Anlegen/Editieren von Nutzern sind jetzt als verpflichtend markiert und es ist 
  nicht mehr möglich, das Formular abzusenden, wenn nicht alle verpflichtenden Felder ausgefüllt sind

## [v1.18.0-1] - 2025-01-17
### Changed
* Die internen Makefiles wurden aktualisiert um die Versionierung der Release-Notes zu vereinheitlichen.
### Added
* Optionaler sync-Queryparameter am create-User Endpunkt
    * Benutzer und Gruppen werden synchron angelegt, wenn der Parameter angegeben wird
    * Eine Anleitung befindet sich in create_users_synced.md

## Release 1.17.2-1
* In der Benutzerliste werden nun keine Mail-To Links mehr angezeigt 

## Release 1.17.1-1
* Behebung eines Bugs: In der 1.17.0-1 werden fälschlicherweise auch nicht-externe Nutzer als externe Nutzer markiert. Ab dieser Version werden nur externe Nutzer als externe Nutzer angegeben.

## Release 1.17.0-1
* Externe Nutzer werden als solche in der Übersicht markiert
  * In der Übersichtstabelle der Nutzer wird eine weitere Spalte angezeigt, die angibt ob ein Nutzer extern oder intern ist
    * Diese Spalte wird nur angezeigt, wenn mindestens ein externer Benutzer vorhanden ist
  * Externe Nutzer können nicht editiert werden. Alle Felder werden entweder ausgeblendet oder deaktiviert
  * Gruppen können weiterhin zu externen Nutzern hinzugefügt und entfernt werden

## Release 1.16.4-1
* Auf der Nutzerimport-Vorschauseite sind nun 25 Einträge pro Seite statt der vorherigen 8 Einträge
* Mails mit mehr als einem '@' sind nun nicht mehr zulässig

## Release 1.16.3-1
* Die Fehler der Nutzer-Importergebnisse sind jetzt korrekt aufsteigend nach der Zeilennummer sortiert.

## Release 1.16.2-1
* Behebung eines Rechtschreibfehlers in den Fehlernachrichten des Imports

## Release 1.16.1-1
* Verbesserung von Fehlernachrichten im CSV-Import-Prozess.

## Release 1.16.0-1
* Die Cloudogu-eigenen Quellen werden von der MIT-Lizenz auf die AGPL-3.0-only relizensiert.

## Release 1.15.4-1
* Verbesserung der Benutzerfreundlichkeit des User-Imports
  * Die Fehlermeldungen in den Importübersichten sind jetzt aussagekräftiger und ähneln mehr denen bei der normalen Benutzererstellung

## Release 1.15.3-1
* Verbesserung von Fehlernachrichten sowohl in manuellen Kontenbearbeitungen als auch CSV-Import-Prozessen.
* Die Überschrift der Seite zur Änderung der eigenen Daten ("Account") wird zu "Mein Account" umbenannt
* Bezeichner rund um die Zuordnung von Benutzer:innen zu Gruppen werden so umbenannt, das klar wird, dass damit keine neuen Konten oder Gruppen angelegt werden.

## Release 1.15.2-1
* Behebung des kritischen CVEs CVE-2024-41110 in Bibliotheksabhängigkeiten. Diese Schwachstelle konnte im Usermanagement jedoch nicht aktiv ausgenutzt werden. 

## Release 1.15.1-1
* Optionale Felder sind nun beim Anlegen bzw. Bearbeiten von Accounts oder Gruppen als "optional" markiert.

## Release 1.15.0-1

Wir haben nur technische Änderungen vorgenommen. Näheres finden Sie in den Changelogs.

## Release 1.14.3-2

* Verbesserung der Usability: Bei Eingaben zum Anlegen oder Bearbeiten von Gruppen bzw. Accounts wird beim Speichern Rückmeldung gegeben, wenn diese inkorrekt sind.

## Release 1.14.3-1

* Erweiterung der E-Mail-Validierung: Es können nun auch E-Mail-Adressen mit Zahlen für Accounts hinterlegt werden.
* Anpassung des Gruppen-Managements: Gruppen dürfen keine Leerzeichen enthalten. Durch alte Versionen können Gruppen mit Leerzeichen im System vorhanden sein. Diese können nun wieder bearbeitet werden.
