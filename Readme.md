# Reiki study

An Expo app for studying Reiki symbols, hand positions, session timing, and the five precepts.

## Layout

- `src/data` holds the study content. Screens read from here instead of copying text.
- `src/screens` is one screen per task.
- `src/components` holds the shared screen chrome, symbol gallery, and text-size controls.
- `src/navigation` is the sign-in gate, tabs, and study stack.
- `src/context` keeps the signed-in person and the reading size for this session.

## Run

```bash
npm install
npx expo start
```

Sign in with `test@example.com` / `password`, or register an account that lasts until the app process stops.

## Notes

Symbol drawings live in `assets/symbols`. Descriptions are study notes. Schools disagree on stroke order and on which extra symbols belong in a level. This app does not perform attunements, and it is not medical advice.
