import actions from "./action-types";
import Time from "../utils/time";

export const timeUpdate = newTime => ({
	type: actions.TIME_UPDATE,
	payload: {time: new Time(newTime)}
});

export const volumeChange = newVolume => ({
	type: actions.VOLUME_UPDATE,
	payload: {volume: newVolume}
});

export const fullscreenEnter = () => ({
	type: actions.FULLSCREEN_ENTER,
	payload: {fullscreen: true}
});

export const fullscreenExit = () => ({
	type: actions.FULLSCREEN_EXIT,
	payload: {fullscreen: false}
});

export const toggleFullscreen = () => ({
	type: actions.FULLSCREEN_TOGGLE,
	payload: {}
});

export const pause = () => ({
	type: actions.PAUSE,
	payload: {playing: false}
});

export const play = () => ({
	type: actions.PLAY,
	payload: {playing: true}
});

export const togglePlay = () => ({
	type: actions.PLAY_TOGGLE,
	payload: {}
});

export const durationChange = newDuration => ({
	type: actions.DURATION_CHANGE,
	payload: {duration: new Time(newDuration)}
});

export const setSources = sources => ({
	type: actions.SOURCES_CHANGE,
	payload: {sources}
});

export const setBufferedIndex = bufferedIndex => ({
	type: actions.BUFFERED_INDEX_CHANGE,
	payload: {bufferedIndex}
});

export const setBuffered = bufferedAmount => ({
	type: actions.BUFFERED,
	payload: {bufferedAmount}
});