type Primitive = string | number | boolean | null | undefined;
type QuerySafe<T> = {
  [K in keyof T]:
  T[K] extends Primitive | Primitive[]
  ? T[K]
  : never;
};

function createMultipleParameter<
  T extends Record<string, any>,
  M extends 'query' | 'body'
>(
  params: M extends 'query' ? QuerySafe<T> : T,
  mode: M
): M extends 'query' ? string : Record<string, any> {
  if (!params) return (mode === 'query' ? '' : {}) as any;

  if (mode === 'query') {
    const searchParams = new URLSearchParams();

    Object.keys(params).forEach(key => {
      const value = params[key];

      if (value === undefined || value === null) return;

      if (Array.isArray(value)) {
        value.forEach(v => searchParams.append(key, String(v)));
      } else {
        searchParams.append(key, String(value));
      }
    });

    const queryString = searchParams.toString();
    return (queryString ? `?${queryString}` : '') as any;
  }

  const body: Record<string, any> = {};
  Object.keys(params).forEach(key => {
    const value = params[key];
    if (value !== undefined && value !== null) {
      body[key] = value;
    }
  });

  return body as any;
}
