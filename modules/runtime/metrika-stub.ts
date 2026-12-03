const noop = (..._args: unknown[]) => {};

export function useYandexMetrika() {
  return {
    reachGoal: noop,
    hit: noop,
    params: noop,
    userParams: noop,
    extLink: noop,
    file: noop,
    notBounce: noop,
    addFileExtension: noop,
    setUserID: noop,
    getClientID: noop,
  };
}
