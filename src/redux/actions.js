import actions from "./action-types";

export const timeUpdate = newTime => ({
	type: actions.TIME_UPDATE,
	realTime: newTime
});

export const proposeTimeUpdate = newTime => ({
	type: actions.PROPOSE_TIME_UPDATE,
	proposedTime: newTime
});

export const volumeChange = newVolume => ({
	type: actions.VOLUME_UPDATE,
	volume: newVolume
});

export const fullscreenEnter = () => ({
	type: actions.FULLSCREEN_ENTER
});

export const fullscreenExit = () => ({
	type: actions.FULLSCREEN_EXIT
});

export const attemptFullscreenEnter = () => ({
	type: actions.ATTEMPT_FULLSCREEN_ENTER
});

export const attemptFullscreenExit = () => ({
	type: actions.ATTEMPT_FULLSCREEN_EXIT
});

export const attemptFullscreenToggle = () => ({
	type: actions.ATTEMPT_FULLSCREEN_TOGGLE
});

export const pause = () => ({
	type: actions.PAUSE
});

export const play = () => ({
	type: actions.PLAY
});

export const togglePlay = () => ({
	type: actions.PLAY_TOGGLE
});

export const durationChange = newDuration => ({
	type: actions.DURATION_CHANGE,
	duration: newDuration
});

export const setSources = sources => ({
	type: actions.SOURCES_CHANGE,
	sources
});

/*export const setBufferedIndex = bufferedIndex => ({
	type: actions.BUFFERED_INDEX_CHANGE,
	payload: {bufferedIndex}
});*/

export const setBuffered = bufferedAmount => ({
	type: actions.BUFFERED,
	bufferedAmount
});