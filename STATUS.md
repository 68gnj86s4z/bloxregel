# Status (von Claude gepflegt, vor jedem Lauf lesen)
- Kanalname: ZeroRulo, Handle: zerorulostory
- YouTube: Upload GEPRÜFT am 2.1.2027 um 09:08 (Kanal UC-LJ6SdDQEK702p03vS_l9Q, Composio-Konto `youtube_kmet-hazard`, IMMER als account angeben; Standardkonto ist TraitFight). Ablauf:
  1. Kurz nach 09:00 Zürich (macht die tägliche Aufgabe «YouTube: Videos für heute hochladen» um 09:06; der Produktionslauf um 05:37 lädt nichts hoch und wartet nicht darauf): in der Composio-Workbench Datei vom Branch videos laden, Prüfsumme (Git-Blob) vergleichen, `upload_local_file`, dann `run_composio_tool("YOUTUBE_MULTIPART_UPLOAD_VIDEO", {title, description, tags, categoryId "1", privacyStatus "private", videoFile {name, mimetype, s3key}}, account="youtube_kmet-hazard")`. Mit YOUTUBE_GET_VIDEO_DETAILS_BATCH (parts status, contentDetails, fileDetails) warten, bis uploadStatus «processed» ist und fileSize stimmt (etwa 1 Minute).
  (Danach Thumbnail mit YOUTUBE_UPDATE_THUMBNAIL setzen: thumbnailUrl = raw-Link teil-N.jpg, Branch videos, gleiches Konto. Geprüft am 2.1.)
  2. Video-ID in warteschlange.json eintragen: youtube «offen, privat hochgeladen: <ID>».
  3. AB 3.1.2027: Die Aufgabe um 09:06 veröffentlicht die drei Teile selbst am Vormittag (sofort, 10:00, 10:45, siehe YOUTUBE-KANAELE.md). Die Posting-Aufgabe um 12, 16 und 19 Uhr macht auf YouTube NICHTS mehr, nur Instagram. YouTube-Texte und gesprochene Aufrufe deshalb OHNE Uhrzeit schreiben («Teil 2 kommt heute noch»); in den Instagram-Texten bleiben 16 und 19 Uhr.
  - publishAt ist mit diesen Werkzeugen nicht möglich. Das Veröffentlichen per Werkzeug ist noch nicht erprobt (erstmals 2.1. um 12:00).
  - NICHT YOUTUBE_UPLOAD_VIDEO verwenden: Damit scheiterte die Verarbeitung vermutlich am 1.1. COMPOSIO_PROXY_EXECUTE hat keine Kontowahl und zeigt auf TraitFight.
- Das gemeinsame YouTube-Tageskontingent von Composio wird um 09:00 Zürich frei und war am 1.1. um 13:16 bereits aufgebraucht: immer kurz nach 09:00 hochladen. Das Veröffentlichen um 16 und 19 Uhr kann deshalb scheitern; Tymon kann die privaten Videos zur Sicherheit selbst in YouTube Studio planen.
- Name überall ZeroRulo, Handle auf YouTube und Instagram @zerorulostory (von Tymon bestätigt am 1.1.2027). Die alte Schreibweise mit «e» nirgends mehr verwenden. In YouTube-Texten weiterhin «Abonniere» statt Handle.
- TikTok: vorerst NICHT gewünscht (nur YouTube und Instagram)
- Instagram: GEPRÜFT verbunden, Konto zerorulostory (Composio-Konto `instagram_connie-warish` seit 2.1.2027, ältere sind ungültig; ig_user_id 30421369900793611, Creator). Ablauf: INSTAGRAM_POST_IG_USER_MEDIA mit media_type REELS, video_url und cover_url von raw.githubusercontent.com (Branch videos), caption, share_to_feed true, is_ai_generated true (Sprecherstimme ist KI); danach INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH mit max_wait_seconds 300
- Angabe «speziell für Kinder»: BEANTWORTET am 31.12.2026: NEIN (allgemeines Publikum, nicht nur Kinder)
- Veröffentlichen erlaubt: ja, vom Kanalinhaber gewünscht um 12:00, 16:00 und 19:00 (Zürich); auf YouTube erst, wenn der Upload GEPRÜFT ist
- Laufende Story: 2.1.2027 «Die Schlange» (folgen/2027-01-02-schlange-1 bis -3), alle 3 Teile fertig und auf Branch videos; in sich ABGESCHLOSSEN. Zahlen-Story ebenfalls abgeschlossen. Jeden Tag eine neue Welt
- Was wann gepostet wird, steht in warteschlange.json; Status je Plattform dort nachführen
