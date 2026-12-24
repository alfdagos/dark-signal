---
title: "Falla SMB non corretta in Windows: Microsoft fornisce mitigazioni in attesa della patch"
subtitle: "La vulnerabilità CVE-2026-126983 consente a un attaccante in posizione di intercettazione di leggere, modificare o cancellare file condivisi senza credenziali, se la sessione utilizza la firma AES-GMAC."
category: "breach"
date: "2026-12-24"
publishedAt: "2026-12-24T11:46:58Z"
excerpt: "Microsoft ha reso note misure temporanee per un difetto non ancora corretto in SMB 3.1.1 che espone i file condivisi a lettura, modifica e cancellazione da parte di attaccanti non autenticati."
coverImage: "assets/covers/Data_Center.jpeg"
imageAlt: "Immagine illustrativa di un tecnico che lavora con un portatile davanti ai rack aperti di un centro dati"
sources:
  - title: "Microsoft shares mitigations for unpatched Windows SMB flaw"
    url: "https://www.bleepingcomputer.com/news/security/microsoft-shares-mitigations-for-unpatched-windows-smb-flaw/"
    publisher: "BleepingComputer"
    date: "2026-12-24"
tags:
  - "SMB"
  - "Windows"
  - "vulnerabilità"
  - "Microsoft"
  - "Samba"
  - "man-in-the-middle"
---
## Cosa è successo

Il 24 dicembre 2026, BleepingComputer ha riportato che Microsoft ha avvisato i clienti di una vulnerabilità non ancora corretta nel protocollo Server Message Block (SMB), utilizzato per la condivisione di file in rete. Tracciata come CVE-2026-126983, la falla riguarda SMB 3.1.1 e deriva da un problema di riutilizzo del nonce. Secondo quanto documentato da Microsoft, un attaccante non autenticato in grado di intercettare il traffico SMB di una vittima su una sessione che ha negoziato l'algoritmo di firma AES-GMAC potrebbe falsificare firme SMB valide e, di conseguenza, leggere, modificare o cancellare qualsiasi file accessibile all'utente collegato. Non è necessario possedere un account sul server. I sistemi che non negoziano AES-GMAC non sono esposti.

Il difetto è stato segnalato a Microsoft dal team di sicurezza di Samba, che a inizio dicembre ha già rilasciato versioni aggiornate per Linux (4.25.3, 4.24.10 e 4.23.14). Samba ha indicato che il problema riguarda la specifica del protocollo MS-SMB2 e quindi interessa anche altre implementazioni, incluse quelle di Microsoft. Microsoft sta attualmente preparando aggiornamenti di sicurezza per i client Windows 23H2 e versioni successive, nonché per Windows Server 2022 e Windows Server 2025.

## Le mitigazioni temporanee

In attesa della patch, Microsoft suggerisce agli amministratori di applicare una delle seguenti opzioni, ciascuna con un compromesso tra prestazioni e funzionalità.

- Impostare la cifratura SMB: protegge il traffico cifrato dalle firme falsificate. Entra in effetto immediatamente, con riavvio consigliato. I client privi di SMB 3.0 o versioni successive non possono connettersi. È l'opzione indicata per i sistemi che usano SMB over RDMA.
- Rimuovere AES-GMAC dall'ordine degli algoritmi di firma: il sistema negozia AES-CMAC invece di AES-GMAC. Entra in effetto dopo il riavvio. Il compromesso è una riduzione del throughput di firma.
- Disabilitare SMB Multichannel: impedisce il binding della sessione. Entra in effetto immediatamente, con riavvio consigliato. Provoca una perdita significativa di prestazioni in ambienti multi-NIC e RDMA e disabilita SMB Direct.

Microsoft raccomanda inoltre di limitare il traffico SMB sulla porta TCP 445 a segmenti di rete fidati, per rendere più difficile l'intercettazione. Questa misura riduce l'esposizione ma non elimina la vulnerabilità. Una volta rilasciato l'aggiornamento di sicurezza, gli amministratori dovrebbero installarlo e valutare se mantenere le mitigazioni applicate.

## Limiti e incertezze

La fonte non indica una data di rilascio per l'aggiornamento di Microsoft. Non sono riportati dati sul numero di sistemi potenzialmente esposti, né evidenze di sfruttamento attivo della vulnerabilità in attacchi reali. Non è inoltre specificato quali conseguenze concrete la falla possa avere su utenti finali, aziende o enti pubblici oltre alla possibilità teorica di accesso ai file condivisi da parte di un attaccante in grado di intercettare il traffico di rete.

Tutte le dichiarazioni attribuite a Microsoft e Samba provengono dal resoconto di BleepingComputer e non sono state verificate indipendentemente da DARK SIGNAL.
