# Contributing to CertView assets

Open an issue before adding a new capture so its product state, fixture, and
listing use are clear. Captures must come from a running CertView build and use
synthetic data. Never include private keys, production/customer certificates,
passwords, tokens, personal paths, or proprietary PKI material.

For a pull request:

1. Capture the feature at a readable size with a stable theme.
2. Inspect the full image for unrelated UI and sensitive data.
3. Keep the original aspect ratio and PNG size below 500 KiB.
4. Add the image to the README gallery and catalog with descriptive alt text.
5. Add its dimensions and SHA-256 to `scripts/verify-assets.cjs`.
6. Run `node scripts/verify-assets.cjs`.

Do not use generated, composited, or retouched product UI. Cropping empty chrome
and lossless PNG optimization are allowed when they do not alter the interface.
