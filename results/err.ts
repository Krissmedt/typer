export interface Err {
  kind: "error",
  isError: true,
  error: string
}

export function of(error: string): Err {
  return { kind: "error", isError: true, error: error };
}

export function check(object: any | unknown): object is Err {
  if (typeof object !== "object") return false;
  const cast = object as Err;
  return cast.kind !== undefined && cast.kind === 'error';
}
