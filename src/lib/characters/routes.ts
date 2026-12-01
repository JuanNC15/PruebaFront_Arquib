// Los ids de SWAPI son base64 ("cGVvcGxlOjE="). El "=" es válido en una ruta,
// así que lo dejamos tal cual para que la URL quede limpia, pero si algún id
// trae "/" o "+" igual se codifica.
export function characterPath(id: string): string {
  return `/characters/${encodeURIComponent(id).replace(/%3D/g, '=')}`;
}

export function decodeCharacterId(param: string): string {
  try {
    return decodeURIComponent(param);
  } catch {
    return param;
  }
}
