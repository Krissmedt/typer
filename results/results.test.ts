import { describe, expect, test } from 'vitest';
import * as $Ok from "./ok.ts";
import type { Ok } from "./ok.ts";
import * as $Err from "./err.ts";
import type { Err } from "./err.ts";
import * as $Errs from "./errs.ts";
import type { Errs } from "./errs.ts";

describe('Results', () => {
	test('Ok indicates no error and contains success value', () => {
		const testValue = { text: "someText", num: 42 };

		const result = $Ok.of(testValue) as Ok<TestType> | Err;

		if (!result.isError && result.kind === "ok") {
			expect(result.value).toStrictEqual(testValue);
		} else {
			throw new Error("Should not happen");
		}
	});

	test('Err indicates error and contains error message', () => {
		const testError = "someError: someReason";

		const result = $Err.of(testError) as Ok<TestType> | Err;

		if (result.isError && result.kind === "error") {
			expect(result.error).toStrictEqual(testError);
		} else {
			throw new Error("Should not happen");
		}
	});

	test('Ok<T> | Err switches on error indicator and contains either value or error', () => {
		const testValue = { text: "someText", num: 42 };
		const testError = "someError: someReason";

		const successResult = $Ok.of(testValue) as Ok<TestType> | Err;

		if (!successResult.isError && successResult.kind === "ok") {
			expect(successResult.value).toStrictEqual(testValue);
		} else {
			throw new Error("Should not happen");
		}

		const failureResult = $Err.of(testError) as Ok<TestType> | Err;

		if (failureResult.isError && failureResult.kind === "error") {
			expect(failureResult.error).toBe(testError);
		} else {
			throw new Error("Should not happen");
		}
	});

	test('T | Err switches on error indicator and contains either unwrapped value or error', () => {
		const testValue = { text: "someText", num: 42 };
		const testError = "someError: someReason";

		const successResult = testValue as TestType | Err;

		if ($Err.check(successResult)) {
			throw new Error("Should not happen");
		} else {
			expect(successResult).toStrictEqual(testValue);
		}

		const failureResult = $Err.of(testError) as TestType | Err;

		if ($Err.check(failureResult)) {
			expect(failureResult.error).toBe(testError);
		} else {
			throw new Error("Should not happen");
		}
	});

	test('Ok<T> | Errs switches on error indicator and contains either value or error list', () => {
		const testValue = { text: "someText", num: 42 };
		const testErrors = ["error1: reason1", "error2: reason2"];

		const successResult = $Ok.of(testValue) as Ok<TestType> | Errs;

		if (!successResult.isError && successResult.kind === "ok") {
			expect(successResult.value).toStrictEqual(testValue);
		} else {
			throw new Error("Should not happen");
		}

		const failureResult = $Errs.of(testErrors) as Ok<TestType> | Errs;

		if (failureResult.isError && failureResult.kind === "errors") {
			expect(failureResult.errors.length).toBe(2);
			expect(failureResult.errors[0]).toBe("error1: reason1");
			expect(failureResult.errors[1]).toBe("error2: reason2");
		} else {
			throw new Error("Should not happen");
		}
	});

	test('T | Errs switches on error indicator and contains either unwrapped value or error list', () => {
		const testValue = { text: "someText", num: 42 };
		const testErrors = ["error1: reason1", "error2: reason2"];

		const successResult = testValue as TestType | Errs;

		if ($Errs.check(successResult)) {
			throw new Error("Should not happen");
		} else {
			expect(successResult).toStrictEqual(testValue);
		}

		const failureResult = $Errs.of(testErrors) as TestType | Errs;

		if ($Errs.check(failureResult)) {
			expect(failureResult.errors.length).toBe(2);
			expect(failureResult.errors[0]).toBe("error1: reason1");
			expect(failureResult.errors[1]).toBe("error2: reason2");
		} else {
			throw new Error("Should not happen");
		}
	});
});

interface TestType { text: string, num: number };