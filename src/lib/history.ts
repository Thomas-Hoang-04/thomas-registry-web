type Navigation = EventTarget & { traverseTo: (key: string) => void };

type NavigateEvent = Event & {
  navigationType: string;
  destination: { key: string; sameDocument: boolean };
};

export function onTraverse(ask: (event: Event, go: () => void) => void) {
  const { navigation } = window as { navigation?: Navigation };

  function stop(event: Event) {
    const { navigationType, destination } = event as NavigateEvent;
    const inHub = navigationType === "traverse" && destination.sameDocument;
    if (!inHub || !event.cancelable) return;
    ask(event, () => navigation?.traverseTo(destination.key));
  }

  navigation?.addEventListener("navigate", stop);
  return () => navigation?.removeEventListener("navigate", stop);
}
