# Heizung

Sollwerte von drei Räumen, − und + in ganzen Grad. Die Befehle gehen an ein
eigenes ntfy-Thema; xhip holt sie ab, prüft sie und stellt das Thermostat.
Jede Nachricht ist mit einem Schlüssel unterschrieben (HMAC-SHA256), der nur
hinter dem `#` des Links steht und im Browser des Handys bleibt – wer nur
das Thema kennt, kann nichts stellen.

Der ntfy-Server steht im Link (`#https://server/thema.schlüssel`); ntfy.sh
nimmt seit 16.12.2026 von Webseiten nichts mehr an, xhip nimmt
`ntfy.adminforge.de`.

Eigenes Repository, nicht unter `xhip-weather/`: Die Wetter-App beansprucht
dort alles unter ihrem Pfad, Android öffnete deshalb statt der Heizung die
Wetter-App (07.12.2026).
