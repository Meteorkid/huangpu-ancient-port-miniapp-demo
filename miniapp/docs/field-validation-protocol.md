# Field validation protocol

## Release rule

The landmark compass stays in text-only mode until a field report passes `scripts/validate-field-report.js`, is independently reviewed, and is registered in `data/field-validation-reports.js`. A simulator result or a preview QR scan alone is not field evidence.

## Required devices and scenes

- One iOS device and one Android device.
- Waterfront, village lane, and memorial entrance on both platforms.
- Record the GCJ-02 destination used by the Mini Program and the reported location accuracy for each scene.
- Confirm the displayed sector is broadly correct, the text landmark independently reaches the entrance, and the interface never promises a walkable turn-by-turn route.

## Required fallback regression

- Location permission denied.
- Permission revoked after a successful run.
- Precise location disabled.
- Magnetic interference or an unstable compass.

Each case must return to the bilingual text landmark without retaining or uploading a location.

## Evidence and publication

Keep screenshots, device details, timestamps, raw observations, and reviewer sign-off outside the public repository under the reference named by `evidenceReference`. Add only the reviewed aggregate report to `data/field-validation-reports.js`. Then set the guide to `published`, the coordinate to `field-verified`, and `fieldValidationStatus` to `passed` in the same reviewed commit.

Validate before committing:

```bash
node scripts/validate-field-report.js /absolute/path/to/report.json
node --test tests/*.test.js
```
