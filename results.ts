export interface Err {
  kind: "error",
  isError: true,
  error: string
}

export const $Err = {
  of(error: string): Err {
    return { kind: "error", isError: true, error: error };
  },

  check(object: any | unknown): object is Err {
    if (typeof object !== "object") return false;
    const cast = object as Err;
    return cast.kind !== undefined && cast.kind === 'error';
  }
}

export interface Errs {
  kind: "errors",
  isError: true,
  errors: string[]
}

export const $Errs = {
  of(errors: string[]): Errs {
    return { kind: "errors", isError: true, errors: errors };
  },

  check(object: any | unknown): object is Errs {
    if (typeof object !== "object") return false;
    const cast = object as Errs;
    return cast.kind !== undefined && cast.kind === 'errors';
  }
}

export interface Ok<T> { kind: "ok", isError: false, value: T };

  export const $Ok = {
    of<T>(value: T): Ok<T> {
      return { kind: "ok", isError: false, value: value };
    }
  }