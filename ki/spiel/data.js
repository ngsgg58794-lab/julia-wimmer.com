// Inhalte KI-Aufstieg. src: "I" = IHK-Lehrgang KI-Transformation, "S" = KI-Snack Week 2026 (/ki)
// case-Optionen: [Text, Punkte 0..2, Feedback]
window.KIA = [
{
 s:"Grundlagen", t:"Wie KI funktioniert und wie man sie führt",
 cards:[
  ["Welche Art von KI gibt es heute, schwache oder starke?","Nur schwache KI: auf Aufgaben spezialisiert, auch große Sprachmodelle. Starke KI wäre allgemein so vielseitig wie ein Mensch.","I"],
  ["Nenne die drei Lernarten des maschinellen Lernens.","Überwacht (Beispiele mit richtiger Antwort), unüberwacht (findet selbst Gruppen ohne Labels), bestärkend (Belohnung und Strafe).","I"],
  ["Was leistet Backpropagation?","Sie verteilt den Fehler rückwärts durchs Netz und passt die Gewichte an. Erst damit wurden mehrschichtige Netze effizient trainierbar.","I"],
  ["Wofür steht GPT?","Generative Pre-trained Transformer. Die Transformer-Architektur stammt von 2017.","I"],
  ["Was ist eine Halluzination und was hilft dagegen?","Eine plausibel formulierte, aber erfundene Ausgabe, etwa eine Quelle, die es nicht gibt. Hilft: Fakten, Studien und Rechtsbezüge selbst prüfen.","S"],
  ["Was ist das Kontextfenster und warum startet man bei neuem Thema einen neuen Chat?","Alles, was das Modell gerade gleichzeitig berücksichtigen kann. Ist es überfüllt, werden Antworten schlechter und Vorgaben fallen aus dem Blick.","S"],
  ["Was ist der Unterschied zwischen RAG und Fine-Tuning?","RAG holt zur Laufzeit passende Dokumentstellen in die Antwort. Fine-Tuning trainiert das Modell nach, damit es sich dauerhaft anders verhält.","S"],
  ["Was sind Token?","Kleine Textstücke, mit denen Modelle Eingaben verarbeiten. Kontextgrenzen und Kosten werden in Token gezählt.","S"],
  ["Welches Modell nimmst du für eine einfache Routineaufgabe?","Nicht automatisch das stärkste. Für einfache Schritte reichen oft kleinere, günstigere Modelle.","S"],
  ["Was ist multimodale KI?","KI, die mehrere Formate wie Text, Bild und Ton als Eingabe und Ausgabe verarbeitet.","I"],
  ["Warum Regeln extern festhalten statt im Chat erklären?","Wiederkehrende Anweisungen, Vorlieben und Verbote als Regeln oder Dateien gelten in jeder Sitzung, ohne dass man sie neu erklären muss.","S"]
 ],
 sort:{t:"Bring die Meilensteine in die zeitliche Reihenfolge.",items:["ELIZA antwortet auf Text (1966)","Deep Blue schlägt Kasparow (1997)","AlexNet gewinnt die Bilderkennung (2012)","Transformer-Architektur erscheint (2017)","ChatGPT wird veröffentlicht (2022)"],why:"AlexNet gilt als Durchbruch für Deep Learning auf Grafikkarten. Deep Blue rechnete vor allem schnell, lernte aber nicht wie ein tiefes Netz.",hideYears:true},
 match:{t:"Welcher Ansatz passt zur Aufgabe?",cats:["Vorhersage (ML)","Generative KI","Clustering"],items:[["Vorhersagen, welche Kundschaft bald kündigt",0],["Entwürfe für Produkttexte schreiben",1],["Kundengruppen finden, ohne Gruppen vorzugeben",2],["Ausfall einer Pumpe aus Sensordaten vorhersagen",0],["Ein Bild für einen Social-Media-Post erzeugen",1],["Ähnliche Support-Anfragen automatisch bündeln",2]],why:"Vorhersage aus strukturierten Daten ist klassisches überwachtes Lernen. Clustering ist unüberwacht: Die KI findet Gruppen, was sie bedeuten, entscheidet der Mensch."},
 fall:{type:"case",t:"Der schwache Entwurf",intro:"Eine Kollegin aus der Pressestelle bekommt von der KI nur mittelmäßige Pressemitteilungen und bittet dich um Hilfe.",steps:[
  {q:"Was änderst du zuerst?",o:[["Ziel, Zielgruppe, Material und Format mitgeben",2,"Kontext schlägt Modell. Ein klarer Auftrag bringt meist mehr als jeder Trick."],["Auf das größte und teuerste Modell umsteigen",0,"Ein stärkeres Modell rät die fehlenden Infos nur eloquenter."],["Den Prompt mit „Du bist ein Top-Texter“ einleiten",1,"Rollen-Tricks helfen heute wenig. Was fehlt, ist das Material."]]},
  {q:"Nach zwei Stunden im selben Chat vergisst die KI Vorgaben. Was jetzt?",o:[["Vorgaben alle paar Nachrichten erneut einfügen",1,"Hilft kurz, aber der Chat bleibt überfüllt."],["Neuer Chat, Dauerregeln in eine Projektdatei",2,"Frischer Kontext plus Regeln, die jedes Mal gelten."],["Weitermachen, das Modell sortiert sich selbst",0,"Überfüllter Kontext wird nicht besser, nur schlechter."]]},
  {q:"Der Entwurf nennt eine Studie mit einer konkreten Zahl. Was tust du?",o:[["Die KI fragen, ob die Studie wirklich existiert",0,"KI bestätigt zu leicht. Sie kann ihre eigene Erfindung bekräftigen."],["Studie selbst suchen und die Zahl prüfen",2,"Fakten und Quellen prüft ein Mensch, bevor etwas rausgeht."],["Zahl streichen, den Rest ungeprüft freigeben",1,"Besser als nichts, aber der restliche Text ist auch ungeprüft."]]}
 ]}
},
{
 s:"Anwendungen", t:"KI-Anwendungen, Agenten und Marketing",
 cards:[
  ["Was ist laut Kurs der häufigste Grund für gescheiterte KI-Projekte?","Eine fehlende umfassende KI-Strategie. Insellösungen ohne Blick aufs Ganze wirken nicht nachhaltig.","I"],
  ["Wonach priorisiert man KI-Ideen in der Konzeptphase?","Nach Nutzen und Machbarkeit, dazu Datenverfügbarkeit, Akzeptanz und Ethik. Nicht nur nach Kosten.","I"],
  ["Was meint das Risiko „Abhängigkeit“?","Ausfälle, Preisänderungen und ungewisse Zukunft eines Cloud-Anbieters, an dem das eigene System hängt.","I"],
  ["Daten sind durch Datenschutz eingeschränkt, etwa in der Medizin. Welche Wege gibt es?","Anonymisierte oder synthetische Daten und datenschutzfreundliche Verfahren wie Federated Learning. Weder ignorieren noch automatisch aufgeben.","I"],
  ["Wo findest du KI-Projekte aus Deutschland als Inspiration?","Auf der KI-Landkarte der Plattform Lernende Systeme, filterbar nach Branche und Region.","I"],
  ["Was ist ein Skill und woher sollte er kommen?","Eine wiederverwendbare Anleitung für eine konkrete Aufgabe. Aus dem eigenen Workflow bauen, fremde Skills nur als Inspiration.","S"],
  ["Was ist ein Konnektor?","Die Verbindung einer KI zu Mail, Kalender, CRM oder Dateien.","S"],
  ["Was bedeutet Loop Engineering?","Ein Agent arbeitet in Schleifen: planen, handeln, prüfen, neu ansetzen.","S"],
  ["Was ist GEO und was eine Grounding Page?","GEO optimiert die Sichtbarkeit in KI-Antworten. Eine Grounding Page ist eine Faktenseite mit klar auslesbaren Daten zu Marke oder Produkt.","S"],
  ["Warum sollte man Drittquellen aktiv pflegen?","KI-Antworten stützen sich stark auf externe Profile, Bewertungen, Siegel und Erwähnungen durch Dritte.","S"],
  ["Was ist Zero-Touch-Resolution?","Ein Anliegen wird komplett ohne Übergabe an einen Menschen gelöst.","S"]
 ],
 sort:{t:"Wie führst du einen KI-Agenten ein? Bring die Schritte in Reihenfolge.",items:["Wiederkehrende, risikoarme Aufgabe auswählen","Ziel, Daten, Rechte und Grenzen festlegen","Ablauf mehrfach manuell mit KI testen","Daraus einen Skill oder Agenten bauen","Prüfer und menschliche Freigaben einbauen","Erst dann automatisieren und skalieren"],why:"Erst manuell, dann automatisch. In den Zeitplan kommt nur, was mehrfach fehlerfrei lief."},
 match:{t:"Was darf ein neuer Agent allein, was nur mit Freigabe?",cats:["Allein ok","Nur mit Freigabe"],items:[["Posteingang sortieren und Antworten entwerfen",0],["Rechnungen bezahlen",1],["Terminvorschläge im Kalender eintragen",0],["Angebote an Kunden versenden",1],["Dateien im Projektordner zusammenfassen",0],["Alte Kundendaten löschen",1],["Einen Social-Media-Post veröffentlichen",1],["Rechercheergebnisse in einer Tabelle sammeln",0]],why:"Erst lesen, dann schreiben. Alles Externe, Teure oder nicht Umkehrbare (Senden, Bezahlen, Löschen, Zusagen) braucht eine menschliche Freigabe."},
 fall:{type:"spot",t:"Der Agenten-Plan der Kanzlei",intro:"Eine Steuerkanzlei hat ihren Plan für den ersten KI-Agenten aufgeschrieben. Tippe die Sätze an, die du so nicht stehen lassen würdest.",items:[
  ["Wir starten gleich mit dem ganzen Mandantenservice, damit sich der Aufwand lohnt.",1,"Zu groß. Besser ein häufiger, nerviger, risikoarmer Vorgang."],
  ["Erster Fall: eingehende Belege vorsortieren, das kommt täglich vor und ist risikoarm.",0,"Guter Start: häufig, klar, prüfbar."],
  ["Der Agent darf vom ersten Tag an selbst Mails an Mandanten verschicken.",1,"Senden ist extern und nicht umkehrbar: nur mit Freigabe."],
  ["Vor dem Start messen wir, wie lange das Sortieren heute dauert.",0,"Ohne Ausgangswert gibt es später keinen Nachweis."],
  ["Wir installieren zwanzig fertige Skills aus dem Netz, dann ist alles abgedeckt.",1,"Skills sammeln statt aus dem eigenen Ablauf bauen ist ein typischer Fehler."],
  ["Die ersten Wochen prüft ein Mensch jedes Ergebnis des Agenten.",0,"Human in the Loop, bis Vertrauen aufgebaut ist."]
 ]}
},
{
 s:"Daten", t:"Datenmanagement als Basis für KI",
 cards:[
  ["Data Engineer, Data Scientist, Data Steward: wer macht was?","Engineer baut Pipelines und Infrastruktur. Scientist baut Modelle und Prognosen. Steward verantwortet Datenqualität und Regeln.","I"],
  ["Was unterscheidet deskriptive und prädiktive Analyse?","Deskriptiv beschreibt vorhandene Daten, etwa mit Mittelwert und Median. Prädiktiv sagt Künftiges voraus.","I"],
  ["Was sind Metadaten? Nenne ein Beispiel.","Informationen über Daten, nicht deren Inhalt. Beispiel: Aufnahmedatum und Ort eines Fotos.","I"],
  ["Wofür nutzt man SQL, wofür Power BI oder Tableau?","SQL zum Abfragen, Filtern, Verknüpfen und Verwalten von Daten. Power BI oder Tableau zum Visualisieren.","I"],
  ["Was ist das Hauptproblem vieler Datenquellen und was hilft?","Unterschiedliche Formate. Harmonisieren und transformieren, danach machen vielfältige Daten Modelle sogar robuster.","I"],
  ["Was braucht eine transparente Data Governance?","Klare Rollen und Verantwortung, Kommunikation und Dokumentation, sodass alle wissen, wer wofür zuständig ist.","I"],
  ["Welche Ebene des Eisbergmodells sprichst du an, um Datenkultur zu verankern?","Werte und Normen. Artefakte allein ändern wenig, Grundannahmen sind kaum direkt erreichbar.","I"],
  ["Was ist ein Second Brain für die KI?","Geordnete Dateien mit dauerhaftem Projektwissen, auf die die KI zugreift, statt alles im Chat neu zu erklären.","S"],
  ["Nenne drei Techniken für datensparsame KI.","Anonymisieren, pseudonymisieren, synthetische Daten. Und nur die Daten nutzen, die wirklich nötig sind.","S"],
  ["Wie hilft Sentimentanalyse im Krisenmanagement?","Sie erkennt negative Stimmung in Social Media früh, sodass man reagieren kann, bevor sich Kritik ausbreitet.","I"]
 ],
 sort:{t:"Ordne die Analyse-Stufen von einfach nach anspruchsvoll.",items:["Deskriptiv: Was ist passiert?","Diagnostisch: Warum ist es passiert?","Prädiktiv: Was wird passieren?","Präskriptiv: Was sollten wir tun?"],why:"Jede Stufe baut auf der vorherigen auf. Der Kurs nennt vor allem deskriptiv und prädiktiv."},
 match:{t:"Welche Rolle übernimmt die Aufgabe?",cats:["Engineer","Scientist","Analyst","Steward"],items:[["Datenpipeline für die neue Plattform bauen",0],["Ein Kündigungsmodell trainieren",1],["Monatsbericht mit Dashboard für den Vertrieb",2],["Regeln für Datenqualität festlegen und überwachen",3],["Schnittstelle zum CRM anbinden",0],["Die Umsatzentwicklung des Quartals erklären",2],["Definitionen der Kennzahlen pflegen",3],["Ein Prognosemodell testen und verbessern",1]],why:"Engineering sorgt für stabile Daten, Data Science für Modelle, Analyse für Berichte und Erklärungen, der Steward für Qualität und Regeln."},
 fall:{type:"case",t:"Der Chatbot der Stadtwerke",intro:"Die Stadtwerke wollen einen Chatbot, der Kundenfragen beantwortet. Du sollst die Datenseite klären.",steps:[
  {q:"Alte Support-Mails sollen als Trainingsdaten dienen. Wie gehst du vor?",o:[["Nur die Mails des letzten Jahres als Daten verwenden",1,"Weniger Daten, aber das Grundproblem bleibt: Personenbezug und neuer Zweck."],["Personenbezug und Zweck prüfen, pseudonymisieren",2,"Training ist ein neuer Zweck. Ohne Prüfung oder Rechtsgrundlage geht es nicht."],["Alles direkt nutzen, es sind ja eigene Daten",0,"Eigene Daten heißt nicht freie Daten. In Mails stecken Personendaten."]]},
  {q:"Die Daten liegen in drei Systemen mit verschiedenen Formaten. Was jetzt?",o:[["Felder vereinheitlichen und transformieren",2,"Harmonisierte Daten machen das Modell robuster."],["Nur das größte der drei Systeme nehmen",1,"Geht schnell, aber wichtige Informationen fehlen dann."],["Die KI soll mit den Rohformaten klarkommen",0,"Uneinheitliche Daten führen zu unzuverlässigen Antworten."]]},
  {q:"Wer verantwortet die Datenqualität nach dem Start?",o:[["Das Projektteam, bis der Bot live ist",1,"Danach ist niemand zuständig, und die Qualität sinkt."],["Niemand speziell, der Bot meldet Fehler ja selbst",0,"Der Bot erkennt seine Datenfehler nicht selbst."],["Eine feste Rolle mit dokumentierten Regeln",2,"Governance heißt: klare Verantwortung, für alle sichtbar."]]}
 ]}
},
{
 s:"Strategie", t:"KI-Projekte strategisch umsetzen",
 cards:[
  ["Wie ist eine User Story aufgebaut?","Als <Rolle> möchte ich <Ziel>, damit <Nutzen>. Anforderungen aus Sicht der Nutzenden.","I"],
  ["Warum sind KI-Projekte nach der Stacey-Matrix meist komplex?","Was genau gebraucht wird und wie es technisch geht, ist beides unklar. Komplex heißt: agil vorgehen.","I"],
  ["Heißt Risikomanagement, alle Risiken zu vermeiden?","Nein: erkennen, bewerten, steuern. Manche Risiken trägt man bewusst, positive Risiken (Chancen) nutzt man.","I"],
  ["Was ist an der SWOT-Analyse intern, was extern?","Stärken und Schwächen sind intern, Chancen und Bedrohungen extern. Kombiniert ergeben sie Strategien.","I"],
  ["Wie verhindert die Delphi-Methode Gruppendruck?","Durch Anonymität und mehrere Schätzrunden mit Rückmeldung. Niemand weiß, wer was geschätzt hat.","I"],
  ["Ishikawa und Pareto: was macht welches Werkzeug?","Ishikawa sammelt Ursachen systematisch (Mensch, Maschine, Methode …). Pareto priorisiert die wenigen Ursachen mit der größten Wirkung.","I"],
  ["Wofür steht PDCA?","Plan, Do, Check, Act: planen, umsetzen, Ergebnis prüfen, übernehmen oder verwerfen. Dann von vorn.","I"],
  ["Woran koppelt man KI-Vorhaben, damit sie nicht versanden?","An messbaren Geschäftswert, etwa Kosten pro Neukunde oder Prozesswert. Nicht an Tool-Neugier.","S"],
  ["Was misst du vor einem KI-Pilot?","Zeit, Kosten und Qualität als Ausgangswert. Sonst fehlt später der Nachweis der Wirkung.","S"],
  ["Was ist ein Target Operating Model?","Das Zielbild, wie Aufbau, Rollen und Zusammenarbeit der Organisation künftig aussehen.","S"],
  ["Wie plant man Datenbeschaffung in einem agilen KI-Projekt?","In jedem Sprint prüfen und anpassen, nicht einmal vorab abschließen.","I"]
 ],
 sort:{t:"Wie führt eine Organisation KI ein? Bring die Schritte in Reihenfolge.",items:["Zielbild und Geschäftsziele festlegen","Einen konkreten, häufigen Vorgang wählen","Daten, Tools und Verantwortung absichern","Alle schulen, Champions benennen","Pilot messen, Wirkung belegen, verbreitern","Rollen und Zusammenarbeit dauerhaft neu ordnen"],why:"Erst das Warum, dann ein kleiner Fall, dann das Fundament. Skalieren erst mit Nachweis."},
 match:{t:"Welches Werkzeug passt?",cats:["Ishikawa","Pareto","Delphi","SWOT"],items:[["Ursachen für fehlerhafte Prognosen sammeln",0],["Die drei Fehlerquellen mit der meisten Wirkung zuerst angehen",1],["Fachleute schätzen anonym über mehrere Runden",2],["Eigene Stärken gegen Marktbedrohungen stellen",3],["Kategorien Mensch, Maschine, Methode durchgehen",0],["20 % der Ursachen erklären 80 % der Fehler",1],["Lautstarke Meinungen sollen die Schätzung nicht prägen",2],["Interne und externe Faktoren gegenüberstellen",3]],why:"Ishikawa sammelt, Pareto priorisiert, Delphi schätzt ohne Gruppendruck, SWOT verbindet innen und außen."},
 fall:{type:"case",t:"„Irgendwas mit KI“",intro:"Die Geschäftsführung eines Maschinenbauers mit 300 Leuten will „bis zum Quartal irgendwas mit KI“. Du übernimmst.",steps:[
  {q:"Womit beginnst du?",o:[["Ideenworkshop mit allen Abteilungen",1,"Gute Beteiligung, aber ohne Ziel fehlt der Maßstab für die Ideen."],["Geschäftsziel und messbaren Nutzen klären",2,"Mit Geschäftswert starten. Erst das Warum, dann der Use Case."],["Lizenzen für ein großes KI-Tool für alle kaufen",0,"Toolprojekt ohne Geschäftsbezug: der klassische Fehlstart."]]},
  {q:"Am Ende stehen zwölf Ideen auf der Liste. Wie wählst du aus?",o:[["Die innovativste zuerst, wegen der Außenwirkung in der Presse",0,"Aufmerksamkeit ist kein Nutzen."],["Nach Nutzen und Machbarkeit, regelmäßig neu prüfen",2,"Und die Reihenfolge bleibt beweglich."],["Die günstigste zuerst, das Risiko ist klein",1,"Kosten sind ein Kriterium, aber nicht das einzige."]]},
  {q:"Unklar ist, ob das Know-how im Haus reicht. Was tust du?",o:[["Eine erfahrene Agentur übernimmt das Projekt komplett",1,"Schnell, aber das Wissen bleibt draußen."],["Loslegen, das Wissen kommt nebenbei",0,"Ohne Befähigung versanden Piloten."],["Eigene Leute weiterbilden, extern punktuell ergänzen",2,"Der Kurs empfiehlt, zuerst das eigene Know-how auszubauen."]]}
 ]}
},
{
 s:"Kultur & Change", t:"Kultur, Teams und Wandel",
 cards:[
  ["Nenne die drei Ebenen im Eisbergmodell von Edgar Schein.","Artefakte (sichtbar, etwa Büros, Tools), Werte und Normen, Grundannahmen (unbewusst, ganz unten).","I"],
  ["Wofür stehen Kopf, Bauch und Hand im 3K-Modell?","Kopf: rationale Einsicht. Bauch: Gefühle. Hand: Fähigkeiten, es auch zu können.","I"],
  ["Nenne die Phasen nach Tuckman.","Forming, Storming, Norming, Performing, dazu Adjourning. Im Storming werden Konflikte ausgehandelt.","I"],
  ["Welche vier Seiten hat eine Nachricht nach Schulz von Thun?","Sachinhalt, Selbstkundgabe, Beziehung, Appell. Das Modell erklärt Missverständnisse.","I"],
  ["Bis zu welcher Stufe können nach Glasl noch beide Seiten gewinnen?","Bis Stufe 3: Verhärtung, Debatte, Taten statt Worte. Danach verliert mindestens eine Seite.","I"],
  ["In welche drei Gruppen ordnet Belbin die Teamrollen?","Denkorientiert, menschorientiert, handlungsorientiert. Ein gutes Team deckt alle drei ab.","I"],
  ["Was ist ein KI-Champion und was braucht er?","Eine erfahrene Person, die KI im eigenen Bereich vorantreibt. Sie braucht Zeit und Mandat, kein Ehrenamt nebenbei.","S"],
  ["Was bedeutet psychologische Sicherheit?","Ein Klima, in dem Menschen offen lernen und Fehler ansprechen, ohne Nachteile zu fürchten.","S"],
  ["Wie sieht Befähigung in drei Stufen aus?","Grundschulung für alle, vertiefte Praxis für Teams, Champions mit Zeit und Mandat.","S"],
  ["Warum Prozesse vor der KI-Automatisierung aufräumen?","Sonst automatisiert man unnötige Schritte. Besser noch: Abläufe rund um KI neu denken.","I"],
  ["Was unterscheidet Transformation von Optimierung?","Optimierung macht das Alte schneller. Transformation baut ein neues System mit neuen Regeln.","S"]
 ],
 sort:{t:"Bring die Teamphasen nach Tuckman in Reihenfolge.",items:["Forming: kennenlernen, vorsichtig","Storming: Interessen prallen aufeinander","Norming: Regeln und Rollen klären sich","Performing: das Team arbeitet eingespielt","Adjourning: Abschluss und Auflösung"],why:"Storming ist normal und kein Zeichen für ein schlechtes Team. Wer es überspringt, holt es später nach."},
 match:{t:"Auf welcher Ebene des Eisbergs liegt das?",cats:["Artefakt","Werte und Normen","Grundannahme"],items:[["Ein KI-Tool ist auf allen Rechnern installiert",0],["Gelebte Regel: Fehler darf man offen zugeben",1],["Unbewusste Überzeugung: Technik nimmt uns Arbeit weg",2],["Leitfaden zur KI-Nutzung im Intranet",0],["Im Team wird erwartet, dass man Ergebnisse prüft",1],["Tief verankert: Erfahrung zählt mehr als Daten",2],["Ein KI-Tag mit Vorträgen und Demos",0]],why:"Artefakte sieht man. Werte und Normen sind die geteilten Erwartungen. Grundannahmen sind so selbstverständlich, dass niemand sie ausspricht."},
 fall:{type:"case",t:"Angst im Kundenservice",intro:"Ein Versorger führt einen KI-Assistenten im Kundenservice ein. In der Kaffeeküche heißt es: „Die KI ersetzt uns.“",steps:[
  {q:"Wie reagierst du?",o:[["Eine Präsentation über die Vorteile von KI halten",1,"Erreicht den Kopf, aber nicht den Bauch."],["Offen sagen, was sich ändert, und Betroffene einbinden",2,"Kopf und Bauch: erklären und beteiligen."],["Das Thema ruhen lassen, bis der Pilot läuft",0,"Schweigen füttert Gerüchte."]]},
  {q:"Wer soll KI im Service vorantreiben?",o:[["Freiwillige, die es neben dem Job machen",1,"Motiviert, aber ohne Zeit und Mandat schläft es ein."],["Die IT-Abteilung, der Service bleibt beim Tagesgeschäft",0,"Ohne Fachbereich fehlen Akzeptanz und Praxiswissen."],["Ein Champion aus dem Service mit Zeit und Mandat",2,"Kennt die Arbeit und darf etwas bewegen."]]},
  {q:"Wie schulst du?",o:[["Grundschulung für alle, Vertiefung im Team",2,"Breitenbefähigung plus Praxis, wo gearbeitet wird."],["Intensivkurs nur für die Pilotgruppe",1,"Gut für den Pilot, aber der Rest bleibt außen vor."],["Einen Link zu einem Online-Tutorial verschicken",0,"Laut Snack Week schulen nur wenige Firmen gezielt. So bleibt es dabei."]]}
 ]}
},
{
 s:"Ethik & Recht", t:"Ethik, Datenschutz und Verantwortung",
 cards:[
  ["Was unterscheidet Anonymisierung von Pseudonymisierung?","Anonyme Daten lassen sich keiner Person mehr zuordnen. Pseudonyme hängen an einer ID mit Schlüssel und bleiben personenbezogen.","I"],
  ["Warum ist echte Anonymisierung schwer?","Mehrere harmlose Merkmale zusammen, etwa PLZ, Geburtsdatum und Geschlecht, können eine Person verraten.","I"],
  ["Wie wird KI bei Krediten oder Versicherungen ungerecht?","Sie lernt aus historischen Daten, in denen Gruppen benachteiligt wurden, auch über Ersatzmerkmale (Proxy-Falle).","I"],
  ["Was antwortet eine KI auf die Frage nach ihren Vorurteilen?","Eine wahrscheinlich klingende Antwort, meist „ich bin neutral“. Eine echte Selbstanalyse ist das nicht.","I"],
  ["Wer haftet für Fehler einer KI?","Nicht das Modell: das Unternehmen, die Führung oder die Person, die es nutzt.","S"],
  ["Was ist Schatten-KI und was hilft wirklich?","Nicht freigegebene KI-Nutzung mit privaten Tools. Hilft: eine sichere Firmenlösung bereitstellen, nicht nur verbieten.","S"],
  ["Was ist eine automatisierte Einzelfallentscheidung?","Eine KI entscheidet allein mit rechtlicher oder ähnlich erheblicher Wirkung über eine Person. Die DSGVO (Art. 22) schränkt das stark ein.","S"],
  ["Was ist ein Deepfake?","Realistisch wirkender, KI-erzeugter oder manipulierter Inhalt, der für echt gehalten werden kann. Muss gekennzeichnet werden.","S"],
  ["Eine KI in der Qualitätssicherung schlägt zu oft Alarm. Was ist abzuwägen?","Die Empfindlichkeit: Fehlalarme kosten Stopps, übersehene Fehler kosten Reklamationen.","I"],
  ["Warum kann zu frühe Automatisierung problematisch sein?","Hohe Investitionen und Hürden. Manchmal ist das bestehende Team die bessere Lösung, erst prüfen, ob es sich lohnt.","I"],
  ["Was ist bei Kennzeichnung der wichtigste Zeitpunkt?","Vor der Veröffentlichung. Kennzeichnung gehört von Anfang an in den Ablauf, nicht hinterher.","S"]
 ],
 sort:{t:"Wie setzt man KI rechtlich sauber ein? Bring die Schritte in Reihenfolge.",items:["Anwendungsfall und Risikoklasse einstufen","Sichere Plattform wählen (EU oder lokal)","Datenflüsse und Rechtsgrundlage klären","Mitarbeitende zur Nutzung schulen","Ausgaben prüfen und kennzeichnen","Kontrollen und Notfallablauf etablieren"],why:"Erst einstufen, dann die Technik wählen. Sicherheit gehört ins System, nicht nur in die Köpfe der Mitarbeitenden."},
 match:{t:"Anonym, pseudonym oder personenbezogen?",cats:["Anonym","Pseudonym","Personenbezogen"],items:[["Kundennummer statt Name, Zuordnungstabelle liegt in der IT",1],["Durchschnittsalter aller Kunden pro Bundesland",0],["Ein Lebenslauf mit Namen",2],["Patientendaten mit Fallnummer, Schlüssel liegt in der Praxis",1],["Anzahl der Anfragen pro Tag",0],["E-Mail-Verlauf mit einem Kunden",2],["PLZ, Geburtsdatum und Geschlecht aus einem kleinen Dorf",2]],why:"Solange irgendwo ein Schlüssel existiert, ist es pseudonym und damit personenbezogen im Sinne der DSGVO. Wenige Merkmale zusammen können wieder auf eine Person zeigen."},
 fall:{type:"spot",t:"Die KI-Regel der Agentur",intro:"Eine Werbeagentur hat ihre erste KI-Regel geschrieben. Tippe die Sätze an, die problematisch sind.",items:[
  ["Kundenverträge dürfen zum Zusammenfassen in den kostenlosen Chatbot.",1,"Vertrauliche Daten gehören nicht in Gratis-Tools."],
  ["Wir stellen ein freigegebenes Firmentool mit EU-Hosting bereit.",0,"Sichere Lösung statt Schatten-KI."],
  ["KI-Bilder kennzeichnen wir, sobald sich jemand beschwert.",1,"Kennzeichnung gehört vor die Veröffentlichung."],
  ["Für Fehler in KI-Texten haftet der Anbieter des Tools.",1,"Verantwortlich bleibt, wer veröffentlicht."],
  ["Vor jeder Veröffentlichung prüft ein Mensch Fakten, Rechte und Ton.",0,"KI liefert Entwürfe, Menschen geben frei."],
  ["Alle bekommen eine Schulung zu erlaubten und verbotenen Eingaben.",0,"Schulung gehört dazu, auch als Pflicht zur KI-Kompetenz."]
 ]}
},
{
 s:"Sicherheit", t:"Cybersicherheit und KI",
 cards:[
  ["Warum funktioniert Phishing, obwohl es so einfach ist?","Es wird massenhaft verschickt. Wenn einer von hundert klickt, reicht das.","I"],
  ["Was schützt am besten vor Ransomware?","Backups, die vom Netz getrennt sind. Ein automatisch synchronisierter Cloud-Ordner wird gleich mitverschlüsselt.","I"],
  ["Ein Anruf mit der Stimme der Chefin verlangt eine Eilüberweisung. Was schützt?","Rückruf auf bekanntem Weg und Bestätigung durch eine zweite Person. Stimmen lassen sich leicht klonen.","I"],
  ["Was ist Prompt Injection und wie begrenzt man den Schaden?","Versteckte Anweisungen in Inhalten, die das Modell ausführt. Rechte knapp halten und Aktionen bestätigen lassen.","I"],
  ["Warum sind KI-veränderte Viren schwer zu erkennen?","Der Code wird bei jeder Generation umgeschrieben, die Signatur passt nicht mehr. Verhaltensanalyse erkennt sie eher.","I"],
  ["Warum kann KI-generierter Code unsicher sein und wer sollte ihn nutzen?","Die KI lernt auch aus fehlerhaftem Code. Sicherheitskritisch nur Leute, die Fehler und Lücken erkennen.","I"],
  ["Was ist Spear-Phishing und warum hilft die Rechtschreibung nicht mehr?","Personalisierter Betrug aus öffentlichen Infos (Social Media, Website). KI schreibt fehlerfrei.","S"],
  ["Welche Botschaft gehört in jede Sicherheitsschulung?","Es kann jedem passieren. Melde dich sofort, du bekommst keinen Ärger.","I"],
  ["Was meldet eine KI-Sicherheitslösung typischerweise als möglichen Angriff?","Abweichungen vom Normalen, etwa ungewöhnlich große Datenmengen, die hoch- oder heruntergeladen werden.","I"],
  ["Was gilt für die Rechte eines neuen KI-Agenten?","Erst lesen, dann schreiben. Rechte schrittweise geben, Senden, Zahlen, Löschen nur mit Freigabe.","S"]
 ],
 sort:{t:"Wie gibst du einem KI-Assistenten schrittweise mehr Rechte?",items:["Nur lesen und zusammenfassen","Entwürfe und Vorschläge machen","Schreiben, aber jede Aktion bestätigen lassen","Umkehrbare Schritte allein nach fehlerfreien Läufen"],why:"Autonomie wächst mit Vertrauen. Irreversibles wie Senden, Bezahlen oder Löschen bleibt am längsten bei der Freigabe."},
 match:{t:"Welche Abwehr passt am besten?",cats:["Getrenntes Backup","Rückruf","Rechte knapp","Sofort updaten"],items:[["Ransomware verschlüsselt den Dateiserver",0],["„Der Chef“ ruft an und will eine Überweisung",1],["Versteckter Text auf einer Webseite steuert den KI-Assistenten",2],["Eine bekannte Lücke im VPN wird massenhaft gescannt",3],["Mail vom „Lieferanten“ mit neuer Kontonummer",1],["Die Verschlüsselung erreicht auch den Cloud-Sync",0],["Ein Agent liest Mails und könnte manipuliert werden",2],["Angreifer nutzen ungepatchte Browser aus",3]],why:"Gegen jeden Angriff hilft eine andere Ebene: Technik, Prozess oder Rechte. Schulung allein reicht nie."},
 fall:{type:"case",t:"Der Klick",intro:"Ein Kollege meldet sich zehn Minuten nach dem Klick auf einen Link in einer täuschend echten Mail. Er schämt sich sichtlich.",steps:[
  {q:"Wie reagierst du?",o:[["Abmahnen, damit es nicht wieder passiert",0,"Dann meldet sich beim nächsten Mal niemand mehr."],["Eine Warn-Rundmail an alle schicken, sonst nichts weiter",1,"Warnt andere, aber das Konto ist weiter offen."],["Danken, Passwort ändern, die IT prüft das Gerät",2,"Je schneller gemeldet, desto weniger Schaden."]]},
  {q:"Die Geschäftsführung will mehr Awareness-Training. Deine Empfehlung?",o:[["Training plus Mailfilter, MFA und klare Prozesse",2,"Schulung ergänzt Technik, ersetzt sie aber nicht."],["Häufiger Test-Phishing-Mails verschicken",1,"Übt, aber KI-Phishing ist oft nicht zu erkennen."],["Training reicht, Phishing erkennt man an Fehlern",0,"KI schreibt fehlerfrei und persönlich."]]},
  {q:"Ein KI-Assistent soll das Postfach der Geschäftsführung bearbeiten. Welche Rechte?",o:[["Senden erlaubt, aber nur an interne Adressen",1,"Begrenzt, aber Prompt Injection kann intern Schaden anrichten."],["Lesen und Entwürfe, Senden nur mit Freigabe",2,"Erst lesen, dann schreiben."],["Voller Zugriff, sonst bringt es keine Entlastung",0,"Ein manipulierter Assistent mit vollen Rechten ist ein offenes Tor."]]}
 ]}
},
{
 s:"KI-Verordnung", t:"Fit für die KI-Verordnung (AI Act)",
 cards:[
  ["Welche vier Risikostufen kennt die KI-Verordnung?","Verboten, Hochrisiko, Transparenzpflicht, minimales Risiko.","I"],
  ["Anbieter oder Betreiber: was ist der Unterschied?","Anbieter bringt ein KI-System unter eigenem Namen in Verkehr oder Betrieb. Betreiber nutzt es beruflich in eigener Verantwortung.","S"],
  ["Wer ist für die Konformitätsbewertung verantwortlich?","Der Anbieter. Betreiber haben eigene Pflichten wie Aufsicht und Überwachung, aber nicht diese.","I"],
  ["Ist eine Konformitätsbewertung auch bei rein interner Nutzung Pflicht?","Ja, bei Hochrisiko-Systemen zählt auch die Inbetriebnahme für den Eigenbedarf.","I"],
  ["Wann braucht es eine benannte Stelle?","Nur bei bestimmten Hochrisiko-Systemen, etwa Biometrie oder KI in Medizinprodukten. Meist reicht die interne Kontrolle.","I"],
  ["Was verlangt Art. 50 und seit wann?","Transparenz: Chatbots erkennbar machen, Deepfakes und bestimmte KI-Inhalte kennzeichnen, teils maschinenlesbar. Gilt seit August 2026.","S"],
  ["Was verlangt Art. 4 (KI-Kompetenz)?","Anbieter und Betreiber sorgen dafür, dass ihr Personal ausreichend KI-kompetent ist. Gilt seit Februar 2025.","I"],
  ["Was ist die Rolle von Importeuren?","Sie prüfen vor dem Marktstart, ob Konformität, Dokumentation und CE-Kennzeichnung stimmen.","I"],
  ["Kann sich ein Betreiber bei einem Vorfall ganz auf den Anbieter berufen?","Nein, er muss seine eigenen Pflichten nachweisen. Geteilte Verantwortung.","I"],
  ["Wann darfst du Daten aus einem alten System für KI weiterverwenden?","Wenn der ursprüngliche Zweck passt oder eine neue Rechtsgrundlage vorliegt (Zweckbindung, DSGVO).","I"],
  ["Was gehört in eine KI-Richtlinie, was nicht?","Ziel, Begriffe, Ethik, Risiko, Datenschutz, Transparenz, Rollen, Meldewege, Schulung. Preise von KI-Lösungen nicht.","I"]
 ],
 sort:{t:"Die Antrags-KI lehnt seit zwei Tagen alles ab. Bring die Reaktion in Reihenfolge.",items:["Meldung aufnehmen und den Fehler bestätigen","Automatik pausieren, betroffene Teams informieren","Ursache analysieren","Korrektur testen und im Team freigeben","Lessons Learned festhalten"],why:"Erst bestätigen, dann eingreifen, dann analysieren. Dokumentiert wird durchgehend: alle Schritte, Entscheidungen und Beteiligten."},
 match:{t:"Welche Risikoklasse nach KI-Verordnung?",cats:["Verboten","Hochrisiko","Transparenz","Minimal"],items:[["Social Scoring von Bürgerinnen und Bürgern",0],["Emotionserkennung bei Beschäftigten am Arbeitsplatz",0],["KI sortiert Bewerbungen vor",1],["Prüfung der Kreditwürdigkeit",1],["Bewertung von Prüfungsleistungen",1],["Chatbot auf der Firmenwebsite",2],["Realistisches KI-Video einer Person für Werbung",2],["Spamfilter im Postfach",3],["KI-Gegner in einem Videospiel",3]],why:"Hochrisiko betrifft Entscheidungen mit großer Wirkung auf Leben und Chancen von Menschen, etwa Personal, Kredit, Bildung. Transparenz heißt: Man muss erkennen, dass KI im Spiel ist."},
 fall:{type:"case",t:"Die Recruiting-KI",intro:"Du übernimmst ein Projekt: Eine zugekaufte KI soll Bewerbungen vorsortieren. Der interne Test startet nächste Woche. Eine Einstufung gibt es noch nicht.",steps:[
  {q:"Was tust du zuerst?",o:[["Den Test starten und die Einstufung parallel anfragen",1,"Besser als nichts, aber der Test läuft ohne Leitplanken."],["Sofort einstufen, HR-KI ist meist Hochrisiko",2,"Personal-KI steht in Anhang III. Pflichten vor dem Einsatz klären."],["Intern testen, bewertet wird beim Livegang",0,"Auch interne Inbetriebnahme zählt."]]},
  {q:"Welche Rolle hat euer Unternehmen?",o:[["Keine Pflichten, der Anbieter haftet für alles",0,"Betreiber haben eigene Pflichten."],["Betreiber: Aufsicht, Überwachung, Schulung, Logs",2,"Geteilte Verantwortung mit dem Anbieter."],["Nur Datenschutz prüfen, der Rest ist Anbietersache",1,"Datenschutz gehört dazu, reicht aber nicht."]]},
  {q:"Im Test benachteiligt die KI Frauen über bestimmte Schlagwörter. Wer ist verantwortlich?",o:[["Anbieter und Betreiber gemeinsam",2,"Der Anbieter prüft Daten und Logik, der Betreiber testet und überwacht."],["Allein der Anbieter, er hat trainiert",1,"Er trägt viel, aber der Betreiber muss überwachen."],["Niemand, es war ein unbeabsichtigter Effekt",0,"Unbeabsichtigt heißt nicht folgenlos."]]}
 ]}
}
];
