/** Shared dynamic import so client lazy() and SSR prefetch resolve the same promise. */
let aiReadyPromise

export function loadAiReady() {
    if (!aiReadyPromise) aiReadyPromise = import('./AiReady.jsx')
    return aiReadyPromise
}
