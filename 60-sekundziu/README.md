# RVPL 60 sekundžių iššūkis – bendras čempionatas

## Kas jau paruošta
- Vienas bendras žaidimo puslapis.
- Individuali rezultatų lentelė.
- Skyrių reitingas pagal dalyvių rezultatų vidurkį (kad didesni skyriai neturėtų automatinio pranašumo).
- Vienas rezultatas vienam vardui/slapyvardžiui ir skyriui.
- Viešas skaitymas ir rezultatų pateikimas per Supabase.

## Kad čempionatas veiktų visiems, reikia Supabase projekto
1. Sukurk nemokamą projektą https://supabase.com/.
2. Atidaryk projekto SQL Editor.
3. Paleisk failo `schema.sql` turinį.
4. Atidaryk Project Settings → API (arba Connect) ir nukopijuok Project URL bei anon/public key.
5. Faile `index.html` pakeisk:
   - `SUPABASE_PROJECT_URL` į savo Project URL;
   - `SUPABASE_ANON_KEY` į anon/public key.
6. Išsaugok GitHub pakeitimus. Puslapis bus pasiekiamas:
   https://superdonatinho.github.io/RVPL-Gerumo-Ratas/60-sekundziu/

## Svarbu prieš viešinant darbuotojams
- Suderink tikslų skyrių/padalinių sąrašą ir įrašyk jį į select lauką faile index.html.
- Naudok vardą arba slapyvardį, ne pavardę. Rezultatai matomi visiems, kas turi nuorodą.
- Šis paprastas viešas variantas skirtas draugiškam vidiniam žaidimui, ne saugiam egzaminui: dalyvis teoriškai gali manipuliuoti naršyklės pateikiamais taškais. Jei reikalingas patikimas, nuo klastojimo apsaugotas čempionatas, reikėtų serverinės funkcijos, kuri pati tikrina atsakymus.
- Unikalus vardas + skyrius riboja pakartotinį pateikimą, bet nepatvirtina darbuotojo tapatybės. Jei reikia tik darbuotojams skirto dalyvavimo, naudokite prisijungimą arba administratoriaus patvirtintą dalyvių sąrašą.
