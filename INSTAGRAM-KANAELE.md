# Instagram-Kanäle (für die Aufgabe «Instagram: neue Kanäle um 12, 16 und 19 Uhr»)
Alle am 2.1.2027 um 18:20 geprüft. ZeroRulo, TraitFight und ChoiceGoneBad haben eigene Posting-Aufgaben und stehen in ihren STATUS.md.
Ein neues Instagram-Konto macht vermutlich alle Verbindungen ungültig (Code 190); dann muss Tymon neu verbinden. Höchstens 10 Verbindungen.

| Kanal | Composio-Konto | Benutzername | ig_user_id | Ordner und Warteschlange | Branch |
|---|---|---|---|---|---|
| DoomPercent | instagram_bosher-flash | doompercent | 29331228546559063 | doompercent/warteschlange.json | videos-doompercent |
| BothMindset | instagram_beman-refurl | bothmindset | 29799398739730631 | bothmindset/warteschlange.json | videos-bothmindset |
| BrainWhatWhy | instagram_sillon-reiner | brainwhatwhy | 29710137485309084 | brainwhatwhy/warteschlange.json | videos-brainwhatwhy |
| ClimbOrCave | instagram_hoon-heruli | climborcave | 30219514264328078 | climborcave/warteschlange.json | videos-climborcave |
| OneCutToDust | instagram_heling-pleck | onecuttodust | 29598433796518022 | onecuttodust/warteschlange.json | videos-onecuttodust |
| TooFastToRead | instagram_vinal-hoit | toofasttoread | 41361118863486618 | toofasttoread/warteschlange.json | videos-toofasttoread |

Ablauf je Folge: INSTAGRAM_POST_IG_USER_MEDIA mit media_type REELS, video_url und cover_url von https://raw.githubusercontent.com/68gnj86s4z/bloxregel/<Branch>/<Datei>, caption aus dem Feld instagram in angaben.json, share_to_feed true, is_ai_generated true; danach genau einmal INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH mit max_wait_seconds 300.
