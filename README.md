# Bishan Depot shuttle

Timetable app for the shuttle between Bishan station and Bishan Depot. Installs on a phone and works offline. It shows printed times, not live bus positions.

## Put it online with GitHub Pages

1. Create a repository and upload `README.md` and the `docs` folder.
2. Open Settings > Pages. Choose "Deploy from a branch", branch `main`, folder `/docs`, then Save.
3. Wait a minute or two, then open the link shown on that page.

A GitHub Pages site is public: anyone with the link can open it.

## Install it on a phone

- Android (Chrome): menu > Add to Home screen > Install
- iPhone (Safari): Share > Add to Home Screen

Open it once with internet so it can save itself for offline use.

## Change the times

Edit the `D` block in `docs/index.html`. `wd` is Monday to Friday, `we` is Saturday, Sunday and public holidays. Inside each, `S` is pick-ups at Bishan station and `D` is departures from the depot.

Letters after a time:

- `s` 22-seater (no letter means 44-seater)
- `n` pick-up at Bishan NSL (no letter means CCL)
- `+` leaves from the Depot Building
- `*` leaves from the Admin Building, then the Depot Building
- `#` goes to the Bishan Mosque bus stop on Fridays

Public holidays that fall on a weekday are in the `PH` line. They are filled in to the end of 2027, so add 2028 when the dates are announced.

Phones pick up changes the next time the app is opened with internet.
