# Privacy Policy

## UBB

UBB, the Roku app, does not collect any personal information.

UBB does not show advertising, personalized or not.

UBB does not send telemetry, analytics or diagnostics data. Nothing about how
you use the app is sent to the developer of UBB.

Settings and account sign-ins are stored only on your Roku device.

UBB is based on [Playlet](https://github.com/iBicha/playlet). To play videos,
it talks to the third-party services described below.

## Invidious

UBB may request information from one or more [Invidious](https://invidious.io/)
servers, depending on user configuration. With these requests, absolutely no
user data is collected, and only the bare minimum and necessary information
is sent, which is used to enable the viewing of content.

Please note that some of the [Invidious](https://invidious.io/) servers used
could be public instances hosted by volenteers. These instances are available
at [api.invidious.io](https://api.invidious.io/).

While invidious does no data collection by default, and it is in fact built to
be privacy driven, but in theory, from a UBB request it is possible to
know the IP address of a user, the identifiers of watched video, and search
keywords. In case the user has privacy concerns, they can host their own
Invidious instance and use it from UBB.

## Innertube

When the UBB built-in backend is in use, instead of an Invidious instance,
UBB makes requests directly to Innertube instead of Invidious.

Similar to Invidious requests, only the bare minimum and necessary information
is sent, which is used to enable the viewing of content.

Additionally, when a YouTube account is used in UBB, Innertube traffic can
become associated with the account, which further reduces user privacy. This
is necessary to use features associated with YouTube accounts, such as
subscriptions, playlists, and watch history.

## SponsorBlock

UBB may request information from a [SponsorBlock](https://github.com/ajayyy/SponsorBlock)
server, in order to get sponsor sections for requested videos to watch.
With these requests, absolutely no
user data is collected, and only the bare minimum and necessary information
is sent, which is used to enable the viewing of content.

UBB uses hashing when requesting video metadata, which obfuscates
the video id requested. This is a SponsorBlock privacy feature that protects
user privacy.

Additionally, UBB may send a "skipped" event to SponsorBlock, to indicate
that a section of a video has been skipped. This event does not have any
tracking information attached to it, and it is anonymous. It is merely to
indicate to contributors how much their contributions are being used in the wild.

## LeanBack

LeanBack, also known as Lounge API, also known as "cast from phone". Is a feature that UBB implmements as a convenience to allow users to use a separate device to browse and cast videos.
When this feature is used, all traffic related to the videos being watched, added to the queue, and the video player state is routed through YouTube servers.

UBB tries to preserve user privacy, to the best of its ability, by implementing several techniques, such as randomizing device id, using a fresh session on each start, and only providing necessary fields for the feature to function.
Additionally, UBB does not join a session/lounge, until a device is attempting to connect using DIAL (**DI**scovery **A**nd **L**aunch spec) also known as "Connect with Wi-Fi", or when a `Link with TV code` is generated, by visiting the appropriate settings page.

If you have privacy concerns and do not wish to use this functionality, simply do not connect from a local network using the YouTube app or the browser, and do not visit the `Link with TV code` tab.
