from __future__ import annotations

import hashlib
import json
import math
import sys
from pathlib import Path

import bpy


def create_material(name: str, color: tuple[float, float, float, float]) -> bpy.types.Material:
    material = bpy.data.materials.new(name)
    material.diffuse_color = color
    material.metallic = 0.0
    material.roughness = 0.78
    return material


def assign_material(obj: bpy.types.Object, material: bpy.types.Material) -> None:
    obj.data.materials.append(material)


def add_box(
    name: str,
    dimensions: tuple[float, float, float],
    location: tuple[float, float, float],
    material: bpy.types.Material,
    rotation_x: float = 0.0,
) -> bpy.types.Object:
    bpy.ops.mesh.primitive_cube_add(location=location, rotation=(rotation_x, 0.0, 0.0))
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    assign_material(obj, material)
    return obj


def add_sphere(
    name: str,
    radius: float,
    location: tuple[float, float, float],
    material: bpy.types.Material,
) -> bpy.types.Object:
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=radius, location=location)
    obj = bpy.context.object
    obj.name = name
    assign_material(obj, material)
    return obj


def join_objects(name: str, objects: list[bpy.types.Object]) -> bpy.types.Object:
    if len(objects) == 1:
        objects[0].name = name
        return objects[0]
    bpy.ops.object.select_all(action='DESELECT')
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.join()
    objects[0].name = name
    return objects[0]


def add_hotspot(name: str, location: tuple[float, float, float], hotspot_id: str) -> None:
    obj = bpy.data.objects.new(name, None)
    obj.empty_display_type = 'SPHERE'
    obj.empty_display_size = 0.16
    obj.location = location
    obj['hotspot_id'] = hotspot_id
    bpy.context.collection.objects.link(obj)


def build_scene() -> None:
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)

    brick = create_material('BrickGrey', (0.19, 0.22, 0.22, 1.0))
    stone = create_material('WarmStone', (0.67, 0.63, 0.55, 1.0))
    dark = create_material('DoorAndRoof', (0.045, 0.055, 0.06, 1.0))
    plaque = create_material('Plaque', (0.42, 0.28, 0.18, 1.0))

    brick_objects = [
        add_box('main_wall', (10.0, 0.72, 3.6), (0.0, 0.0, 2.2), brick),
        add_box('left_low_wall', (2.1, 0.86, 1.7), (-4.05, -0.10, 1.45), brick),
        add_box('right_low_wall', (2.1, 0.86, 1.7), (4.05, -0.10, 1.45), brick),
    ]
    stone_objects = [
        add_box('foundation', (10.7, 1.35, 0.32), (0.0, -0.18, 0.16), stone),
        add_box('lintel', (3.0, 0.22, 0.34), (0.0, -0.48, 3.45), stone),
    ]
    for x in (-4.55, -2.15, 2.15, 4.55):
        stone_objects.extend([
            add_box(f'column_{x}_shaft', (0.42, 0.46, 3.4), (x, -0.52, 2.15), stone),
            add_box(f'column_{x}_base', (0.72, 0.72, 0.34), (x, -0.54, 0.52), stone),
            add_box(f'column_{x}_capital', (0.62, 0.62, 0.22), (x, -0.53, 3.82), stone),
        ])
    for index, (width, depth, height, y, z) in enumerate([
        (5.7, 1.10, 0.22, -1.18, 0.22),
        (5.1, 0.90, 0.22, -1.02, 0.44),
        (4.5, 0.72, 0.22, -0.86, 0.66),
    ]):
        stone_objects.append(add_box(f'step_{index}', (width, depth, height), (0.0, y, z), stone))
    for x in (-3.45, 3.45):
        stone_objects.extend([
            add_box(f'lion_pedestal_{x}', (1.05, 1.05, 0.92), (x, -1.55, 0.46), stone),
            add_sphere(f'lion_body_{x}', 0.48, (x, -1.55, 1.25), stone),
            add_sphere(f'lion_head_{x}', 0.35, (x, -1.67, 1.84), stone),
        ])

    dark_objects = [
        add_box('central_door', (2.15, 0.16, 2.8), (0.0, -0.47, 1.76), dark),
        add_box('front_eave', (11.2, 1.12, 0.30), (0.0, -0.20, 4.16), dark),
        add_box('front_roof_plane', (11.0, 1.85, 0.20), (0.0, -0.22, 4.72), dark, math.radians(18)),
        add_box('rear_roof_plane', (11.0, 1.85, 0.20), (0.0, 0.70, 4.72), dark, math.radians(-18)),
        add_box('roof_ridge', (11.0, 0.20, 0.24), (0.0, 0.24, 5.05), dark),
    ]
    plaque_objects = [
        add_box('main_plaque', (3.0, 0.12, 0.72), (0.0, -0.51, 3.95), plaque),
    ]

    join_objects('facade_brick_mesh', brick_objects)
    join_objects('facade_stone_mesh', stone_objects)
    join_objects('facade_dark_mesh', dark_objects)
    join_objects('facade_plaque_mesh', plaque_objects)

    add_hotspot('hotspot_main_plaque', (0.0, -0.75, 3.95), 'main-plaque')
    add_hotspot('hotspot_colonnade', (-2.15, -0.80, 2.2), 'colonnade')
    add_hotspot('hotspot_stone_lions', (3.45, -1.95, 1.45), 'stone-lions')
    add_hotspot('hotspot_doorway', (0.0, -0.75, 1.85), 'doorway')
    add_hotspot('hotspot_roof_ridge', (0.0, 0.15, 5.15), 'roof-ridge')
    add_hotspot('hotspot_front_steps', (0.0, -1.65, 0.50), 'front-steps')

    scene = bpy.context.scene
    scene['asset_id'] = 'yuehai-customs-original-low-model'
    scene['source_asset_id'] = 'yuehai-customs-gate-01'
    scene['accuracy'] = 'artistic-photo-matched-not-surveyed'


def collect_metrics(output_path: Path) -> dict[str, int | str]:
    meshes = [obj for obj in bpy.context.scene.objects if obj.type == 'MESH']
    triangle_count = sum(
        max(0, len(polygon.vertices) - 2)
        for obj in meshes
        for polygon in obj.data.polygons
    )
    material_names = {
        slot.material.name
        for obj in meshes
        for slot in obj.material_slots
        if slot.material
    }
    digest = hashlib.sha256(output_path.read_bytes()).hexdigest()
    return {
        'byteSize': output_path.stat().st_size,
        'triangleCount': triangle_count,
        'drawCallCount': len(meshes),
        'materialCount': len(material_names),
        'maxTextureDimension': 0,
        'sha256': digest,
    }


def main() -> None:
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    output = Path(args[args.index('--output') + 1]) if '--output' in args else Path('yuehai-customs-low.glb')
    output = output.resolve()
    output.parent.mkdir(parents=True, exist_ok=True)

    build_scene()
    bpy.ops.export_scene.gltf(
        filepath=str(output),
        export_format='GLB',
        export_yup=True,
        export_apply=True,
        export_extras=True,
        export_materials='EXPORT',
    )
    metrics = collect_metrics(output)
    metrics_path = output.with_suffix('.metrics.json')
    metrics_path.write_text(json.dumps(metrics, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(metrics, ensure_ascii=False))


if __name__ == '__main__':
    main()
