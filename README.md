# CertView screenshot assets

[![Verify assets](https://github.com/JuanTorchia/certview-assets/actions/workflows/verify-assets.yml/badge.svg)](https://github.com/JuanTorchia/certview-assets/actions/workflows/verify-assets.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Repository-owned, real VS Code captures for CertView documentation and listings.**

These PNGs were captured from the working CertView extension with synthetic test
certificates. They are not mockups and contain no private keys, production
certificates, customer data, tokens, or passwords.

Install CertView from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=gmm.certview)
or [Open VSX](https://open-vsx.org/extension/gmm/certview). IntelliJ users can
install the [sibling JetBrains plugin](https://plugins.jetbrains.com/plugin/30727-x-509-certificate-viewer).
The maintained product overview is at [gmmhub.net](https://gmmhub.net/products/certview-vscode).

## Gallery

### Certificate details and fingerprints

![CertView certificate details with subject, issuer, validity and fingerprints](preview-cert-details.png)

### Expiry warning

![CertView warning for a certificate that expires in five days](preview-expiry-warning.png)

### Certificate chain tabs

![CertView chain bundle with leaf and root tabs](preview-chain-bundle.png)

### CA certificate

![CertView self-signed CA certificate details](preview-ca-certificate.png)

### Certificate revocation list

![CertView CRL viewer](preview-crl-viewer.png)

## Asset catalog

| File | Dimensions | Intended use |
| --- | ---: | --- |
| [`preview-cert-details.png`](preview-cert-details.png) | 1262×942 | Primary certificate-viewer listing image |
| [`preview-expiry-warning.png`](preview-expiry-warning.png) | 1284×967 | Expiry and renewal guidance |
| [`preview-chain-bundle.png`](preview-chain-bundle.png) | 1279×980 | Multi-certificate bundle tabs |
| [`preview-ca-certificate.png`](preview-ca-certificate.png) | 1264×945 | CA and self-signed status |
| [`preview-crl-viewer.png`](preview-crl-viewer.png) | 1263×312 | CRL inspection |

Four assets are byte-identical to images currently consumed by the VS Code
extension repository. The chain image is a retained historical real capture;
the current Marketplace image lives in the extension repository. Current GIF,
Explorer, CSR, key, and Problems-panel captures are maintained in
[`certificate-viewer-open-vscode/images`](https://github.com/JuanTorchia/certificate-viewer-open-vscode/tree/main/images)
and [`docs/images`](https://github.com/JuanTorchia/certificate-viewer-open-vscode/tree/main/docs/images).

## Usage examples

Markdown:

```md
![CertView certificate details](https://raw.githubusercontent.com/JuanTorchia/certview-assets/main/preview-cert-details.png)
```

HTML with an explicit size:

```html
<img
  src="https://raw.githubusercontent.com/JuanTorchia/certview-assets/main/preview-expiry-warning.png"
  width="900"
  alt="CertView warning for a certificate that expires in five days"
>
```

Use descriptive alt text. Link to the raw file only for rendering; link the
surrounding page to the relevant Marketplace or product page.

## Capture and acceptance rules

- Capture only the running extension, never a reconstructed or generated UI.
- Use synthetic fixtures from the product repository's [`examples/`](https://github.com/JuanTorchia/certificate-viewer-open-vscode/tree/main/examples).
- Use a stable dark theme and crop only window chrome or empty margins.
- Do not retouch product behavior, status, dates, or findings.
- Inspect every capture for usernames, paths, notifications, other extensions,
  secrets, private keys, and proprietary data before committing it.
- Keep PNG files below 500 KiB and document their intended use here.

Run `node scripts/verify-assets.cjs` before opening a pull request. CI checks the
PNG signature, dimensions, size, exact inventory, README coverage, and committed
checksums.

## Compatibility and support

PNG assets work in GitHub, VS Code Marketplace, Open VSX, JetBrains Marketplace,
and ordinary web pages. Consumers should preserve aspect ratio and provide alt
text. For product questions use [CertView Discussions](https://github.com/JuanTorchia/certificate-viewer-open-vscode/discussions/categories/q-a);
for an incorrect or unsafe capture, open an issue in this repository.

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and
[CHANGELOG.md](CHANGELOG.md).
