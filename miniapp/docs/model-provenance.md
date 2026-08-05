# Yuehai First Customs original low-poly model

## Rights and source

- Output: `assets/approved/models/yuehai-customs-low.glb`
- Source reference: `assets/approved/yuehai-customs-gate-01.jpg`
- Source rights: project-team original photography, recorded as `approved-original`
- Creator and rights owner: Huangpu Ancient Port Smart Guide project team
- Method: original geometric reconstruction authored by `scripts/generate-original-model.py`
- Excluded material: no third-party model, texture, icon, font, scanned geometry, or generated image
- Accuracy: simplified artistic facade for recognition and teaching; not survey data or a historical reconstruction

## Reproducible build

```bash
/Applications/Blender.app/Contents/MacOS/Blender \
  --background \
  --python scripts/generate-original-model.py \
  -- --output assets/approved/models/yuehai-customs-low.glb
```

Blender 5.2.0 LTS produced the reviewed artifact with these measurements:

- 61,460 bytes
- 656 triangles
- 4 draw calls
- 4 materials
- no textures
- SHA-256 `9d773d6a65f3f7d011e9db0fe465c35dd57c9bc31380b05367dcffee0b3c2bde`

Six named hotspot nodes are included for the plaque, colonnade, stone lions, doorway, roof ridge, and front steps.

## Release boundary

The GLB is allowed in the public repository but is explicitly excluded from the Mini Program base package. It remains unavailable at runtime until an approved China-accessible HTTPS CDN, host allowlist, runtime viewer, integrity check, and iOS/Android performance report all pass. The UI must continue showing the bilingual text-landmark fallback until then.
