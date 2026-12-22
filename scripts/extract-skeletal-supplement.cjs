// Usage: node scripts/extract-skeletal-supplement.cjs skeletal.glb draco_decoder.cjs output-directory
// The decoder is used only in this offline conversion, never bundled in Medora.
const fs = require('node:fs');
const path = require('node:path');

async function main() {
  const [, , input, decoderModule, output, ...requested] = process.argv;
  const file = fs.readFileSync(input);
  const jsonLength = file.readUInt32LE(12);
  const catalog = JSON.parse(file.subarray(20, 20 + jsonLength).toString());
  const binary = file.subarray(28 + jsonLength);
  const draco = await require(path.resolve(decoderModule))();
  const decoder = new draco.Decoder();
  const names = new Set(requested.length ? requested : ['Coccyx', 'Incus.l', 'Incus.r', 'Malleus.l', 'Malleus.r', 'Stapes.l', 'Stapes.r', 'Sacrum', 'Temporal bone.l', 'Temporal bone.r']);
  fs.mkdirSync(output, { recursive: true });
  for (const node of catalog.nodes.filter(node => names.has(node.name))) {
    const { translation = [0, 0, 0], rotation = [0, 0, 0, 1], scale = [1, 1, 1] } = node;
    if (catalog.nodes.some(parent => parent.children?.includes(catalog.nodes.indexOf(node)))) {
      throw new Error(`Unexpected parent transform for ${node.name}`);
    }
    let vertexCount = 0;
    const lines = [];
    const [qx, qy, qz, qw] = rotation;
    for (const object of catalog.meshes[node.mesh].primitives) {
      const ext = object.extensions.KHR_draco_mesh_compression;
      const view = catalog.bufferViews[ext.bufferView];
      const data = binary.subarray(view.byteOffset ?? 0, (view.byteOffset ?? 0) + view.byteLength);
      const buffer = new draco.DecoderBuffer();
      buffer.Init(new Int8Array(data.buffer, data.byteOffset, data.length), data.length);
      const mesh = new draco.Mesh();
      const status = decoder.DecodeBufferToMesh(buffer, mesh);
      if (!status.ok()) throw new Error(status.error_msg());
      const coordinates = new draco.DracoFloat32Array();
      const attribute = decoder.GetAttributeByUniqueId(mesh, ext.attributes.POSITION);
      decoder.GetAttributeFloatForAllPoints(mesh, attribute, coordinates);
      for (let i = 0; i < mesh.num_points(); i++) {
        const x = coordinates.GetValue(i * 3) * scale[0];
        const y = coordinates.GetValue(i * 3 + 1) * scale[1];
        const z = coordinates.GetValue(i * 3 + 2) * scale[2];
        // Rotate the scaled position by the node's quaternion, then bake translation.
        const tx = 2 * (qy * z - qz * y), ty = 2 * (qz * x - qx * z), tz = 2 * (qx * y - qy * x);
        const px = x + qw * tx + qy * tz - qz * ty + translation[0];
        const py = y + qw * ty + qz * tx - qx * tz + translation[1];
        const pz = z + qw * tz + qx * ty - qy * tx + translation[2];
        // Convert from metres (Y up, Z anterior) to the source OBJ coordinates.
        lines.push(`v ${px * 1000} ${-pz * 1000} ${py * 1000}`);
      }
      const face = new draco.DracoInt32Array();
      const reverse = scale[0] * scale[1] * scale[2] < 0;
      for (let i = 0; i < mesh.num_faces(); i++) {
        decoder.GetFaceFromMesh(mesh, i, face);
        const index = n => face.GetValue(n) + vertexCount + 1;
        lines.push(`f ${index(0)} ${index(reverse ? 2 : 1)} ${index(reverse ? 1 : 2)}`);
      }
      vertexCount += mesh.num_points();
      [coordinates, face, mesh, buffer].forEach(value => draco.destroy(value));
    }
    fs.writeFileSync(path.join(output, `${node.name}.obj`), lines.join('\n') + '\n');
    names.delete(node.name);
  }
  draco.destroy(decoder);
  if (names.size) throw new Error(`Missing: ${[...names].join(', ')}`);
}

void main().catch(error => { console.error(error); process.exitCode = 1; });
