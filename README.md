# UBB

UBB is an unofficial video client for Roku TVs, with support for Persian and Arabic text.

UBB is a third-party app and is not affiliated with, endorsed by, or sponsored by YouTube or Google.

## Features

- No ads
- No tracking or telemetry
- Persian and Arabic video titles and channel names render correctly
- Optional [Invidious](https://invidious.io/) backend
- YouTube and Invidious accounts
- [SponsorBlock](https://sponsor.ajay.app/) integration
- Browse, search and cast from your phone
- Picture-in-picture

## Privacy

See [PRIVACY.md](./PRIVACY.md).

## Building

Requires Node.js 22.

```bash
npm ci
cd playlet-web && npm ci && cd ..
npm run build:dev
```

The sideloadable app is written to `dist/playlet-app.zip`. See [docs](./docs/README.md) for development details.

## Credits and license

UBB is a modified version of [Playlet](https://github.com/iBicha/playlet) by Brahim Hadriche.

Licensed under the [GNU Affero General Public License v3.0](./LICENSE), like Playlet.
