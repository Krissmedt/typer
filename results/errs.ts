export interface Errs {
  kind: "errors",
  isError: true,
  errors: string[]
}

export function of(errors: string[]): Errs {
  return { kind: "errors", isError: true, errors: errors };
}

export function check(object: any | unknown): object is Errs {
  if (typeof object !== "object") return false;
  const cast = object as Errs;
  return cast.kind !== undefined && cast.kind === 'errors';
}