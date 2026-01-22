export interface Ok<T> { kind: "ok", isError: false, value: T };

export function of<T>(value: T): Ok<T> {
  return { kind: "ok", isError: false, value: value };
}
