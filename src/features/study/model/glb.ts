type Accessor = { bufferView: number; byteOffset?: number; count: number; componentType: number };
type Model = {
  accessors: Accessor[];
  bufferViews: { byteOffset?: number; byteStride?: number }[];
  nodes: { name: string; mesh: number }[];
  meshes: { primitives: { attributes: { POSITION: number; NORMAL: number }; indices: number; material: number }[] }[];
  materials: { pbrMetallicRoughness: { baseColorFactor: [number, number, number, number] } }[];
};

export function decodeModel(bytes: ArrayBuffer) {
  const header = new DataView(bytes);
  if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(4, true) !== 2) {
    throw new Error('Invalid GLB model');
  }
  const length = header.getUint32(12, true);
  const encoded = Array.from(new Uint8Array(bytes, 20, length), byte => '%' + byte.toString(16).padStart(2, '0')).join('');
  const document = JSON.parse(decodeURIComponent(encoded)) as Model;
  const binary = 28 + length;
  function offset(accessor: Accessor) {
    return binary + (document.bufferViews[accessor.bufferView].byteOffset ?? 0) + (accessor.byteOffset ?? 0);
  }
  function vectors(accessor: Accessor) {
    const result = new Float32Array(accessor.count * 3);
    const stride = document.bufferViews[accessor.bufferView].byteStride ?? 12;
    const base = offset(accessor);
    for (let index = 0; index < accessor.count; index++) {
      for (let axis = 0; axis < 3; axis++) {
        result[index * 3 + axis] = header.getFloat32(base + index * stride + axis * 4, true);
      }
    }
    return result;
  }

  return document.nodes.map(node => {
    const primitive = document.meshes[node.mesh].primitives[0];
    const position = document.accessors[primitive.attributes.POSITION];
    const normal = document.accessors[primitive.attributes.NORMAL];
    const index = document.accessors[primitive.indices];
    return {
      id: node.name,
      color: document.materials[primitive.material].pbrMetallicRoughness.baseColorFactor,
      position: vectors(position),
      normals: vectors(normal),
      indices: index.componentType === 5125 ? new Uint32Array(bytes, offset(index), index.count)
        : new Uint16Array(bytes, offset(index), index.count)
    };
  });
}

