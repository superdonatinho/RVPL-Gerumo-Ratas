# RVPL 60 sekundžių iššūkis – individualus čempionatas

## Kas paruošta
- Vienas bendras žaidimo puslapis.
- Individuali visų dalyvių lyderių lentelė.
- Dalyvavimas tik su vardu arba slapyvardžiu – skyriaus nurodyti nereikia.
- Vienas rezultatas vienam vardui / slapyvardžiui.
- Jokių prizų ar apdovanojimų – draugiškas individualus iššūkis.
- Rezultatai saugomi bendroje Supabase duomenų bazėje.

## Duomenų bazės prijungimas
1. Sukurk projektą https://supabase.com/ (jei dar nesukūrei).
2. Atidaryk projekto SQL Editor ir paleisk visą `schema.sql` turinį.
3. Atidaryk Project Settings → API (arba Connect) ir nukopijuok Project URL bei anon/public key.
4. Faile `index.html` pakeisk `SUPABASE_PROJECT_URL` ir `SUPABASE_ANON_KEY` į savo projekto reikšmes.
5. Išsaugok GitHub pakeitimus.

Žaidimo adresas:
https://superdonatinho.github.io/RVPL-Gerumo-Ratas/60-sekundziu/

## Pastabos
- Lyderių lentelė vieša visiems, turintiems nuorodą. Rekomenduojama naudoti slapyvardį arba tik vardą, ne pavardę.
- Unikalus vardas / slapyvardis riboja pakartotinį pateikimą, bet nepatvirtina darbuotojo tapatybės.
- Tai draugiškas žaidimas, ne saugus egzaminas: techniškai įgudęs dalyvis gali bandyti manipuliuoti naršyklės pateikiamais taškais. Patikimesniam variantui atsakymus turi tikrinti serverinė funkcija.
- Jei ankstesnėje duomenų bazėje yra keli vienodi vardai, prieš kuriant unikalų indeksą gali reikėti išspręsti dublikatus.
