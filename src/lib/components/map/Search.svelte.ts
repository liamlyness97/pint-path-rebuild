export function createSearch<T>(
    fetcher: (term: string, signal: AbortSignal) => Promise<T[]>,
    delay = 300
) {
    let term = $state('');
    let results = $state<T[]>([]);
    let timer: ReturnType<typeof setTimeout>;
    let controller: AbortController | undefined;

    function input() {
        clearTimeout(timer);
        controller?.abort();

        if (term.trim() === '') {
            results = [];
            return
        }

        timer = setTimeout(async () => {
			controller = new AbortController();
			try {
				results = await fetcher(term, controller.signal);
			} catch (error) {
				if (!(error instanceof DOMException && error.name === 'AbortError')) throw error;
			}
		}, delay);
    }

    function clear() {
        clearTimeout(timer);
        controller?.abort()
        term = '';
        results = []
    }

	return {
		get term() {
			return term;
		},
		set term(value: string) {
			term = value;
		},
		get results() {
			return results;
		},
		input,
		clear
	};
}