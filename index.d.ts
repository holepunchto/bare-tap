type ExpectedError = RegExp | Function | object | Error

interface TAPOptions {
  /** Where to write each line of output, along with how deeply it is nested. */
  write?: (output: string, level: number) => void
}

declare class TAP {
  constructor(level?: number, opts?: TAPOptions)
  constructor(opts: TAPOptions)

  /** Create a producer whose output is nested one level deeper, plus `offset`. */
  subtest(offset?: number): TAP

  /** Declare how many assertions there will be. */
  plan(n: number): void

  /** End the output, and return whether every assertion passed. */
  end(): boolean

  pass(message?: string): void
  fail(message?: string): void

  ok(value: unknown, message?: string): void
  notOk(value: unknown, message?: string): void

  equal(actual: unknown, expected: unknown, message?: string): void
  notEqual(actual: unknown, expected: unknown, message?: string): void

  strictEqual(actual: unknown, expected: unknown, message?: string): void
  notStrictEqual(actual: unknown, expected: unknown, message?: string): void

  deepStrictEqual(actual: unknown, expected: unknown, message?: string): void
  notDeepStrictEqual(actual: unknown, expected: unknown, message?: string): void

  match(actual: string, regexp: RegExp, message?: string): void
  doesNotMatch(actual: string, regexp: RegExp, message?: string): void

  throws(fn: () => unknown, message?: string): void
  throws(fn: () => unknown, error: ExpectedError, message?: string): void

  doesNotThrow(fn: () => unknown, message?: string): void
  doesNotThrow(fn: () => unknown, error: ExpectedError, message?: string): void

  rejects(
    fn: Promise<unknown> | (() => Promise<unknown>),
    message?: string
  ): Promise<void>
  rejects(
    fn: Promise<unknown> | (() => Promise<unknown>),
    error: ExpectedError,
    message?: string
  ): Promise<void>

  doesNotReject(
    fn: Promise<unknown> | (() => Promise<unknown>),
    message?: string
  ): Promise<void>
  doesNotReject(
    fn: Promise<unknown> | (() => Promise<unknown>),
    error: ExpectedError,
    message?: string
  ): Promise<void>

  ifError(actual: unknown, message?: string): void

  /** Resolve after `ms` milliseconds. */
  sleep(ms: number): Promise<void>
}

interface TestOptions {
  /**
   * How long the test may take, in milliseconds. Defaults to the timeout of its parent, which is
   * 30 seconds at the top.
   */
  timeout?: number
  /** Report the test as skipped instead of running it. */
  skip?: boolean
  /** Run only the tests marked `solo` among this test and the ones declared next to it. */
  solo?: boolean
}

type TestFunction = (t: Test) => unknown

declare class Test extends TAP {
  /** Run `fn` once the test has ended, whether it passed or not, in the reverse order added. */
  teardown(fn: () => unknown): void

  /** Declare a subtest, which resolves with whether it passed. */
  test(name: string, fn: TestFunction): Promise<boolean>
  test(name: string, opts: TestOptions, fn: TestFunction): Promise<boolean>
}

/**
 * Declare a test. Tests run one at a time in the order they were declared, and the process exits
 * once the last one has finished. Resolves with whether the test passed.
 */
declare function test(name: string, fn: TestFunction): Promise<boolean>
declare function test(
  name: string,
  opts: TestOptions,
  fn: TestFunction
): Promise<boolean>

declare namespace test {
  /** Declare a test that is reported as skipped instead of run. */
  function skip(name: string, fn: TestFunction): Promise<boolean>

  /** Declare a test that runs while the tests not marked `solo` are left out. */
  function solo(name: string, fn: TestFunction): Promise<boolean>
}

declare const tap: TAP & {
  TAP: typeof TAP
  Test: typeof Test
  test: typeof test
}

declare namespace tap {
  export {
    type ExpectedError,
    type TAP,
    type TAPOptions,
    type Test,
    type TestOptions,
    type TestFunction
  }
}

export = tap
