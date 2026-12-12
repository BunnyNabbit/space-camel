# Change Log

## [2.1.0]

_Modest upgrades and housekeeping. Maybe._

- Widen editor version support from v1.104.0+ to v1.90.0+. This targets the legacy _Haystack Editor_ fork of _Visual Studio Code_.
- Updates the regular expression to ignore literals based on hexadecimal `0x00DEAF`, color codes `#00F0F0`, Base64 data URI identifiers and prefixed SHA hashes.
- Added support for translations.
  - As of now, this only includes support for the `furry` language provided by [_Furry Language Pack_](https://marketplace.visualstudio.com/items?itemName=Avoonix.furry-language).
  - [Help translate _space Camel_ to other languages](https://translate.codeberg.org/engage/space-camel/).

## [2.0.0]

- Updates the regular expression to ignore fully upper-case words (i.e.: SCREAMING_SNAKE_CASE) and better handle abbreviations.

## [1.0.0]

- Initial release
