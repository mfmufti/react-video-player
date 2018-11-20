//import a from "./action-types";

export const timeUpdate = (new_time) => ({time: new_time});
export const volumeChange = (new_volume) => ({volume: new_volume});
export const fullscreenEnter = () => ({fullscreen: true});
export const fullscreenExit = () => ({fullscreen: false});
export const toggleFullscreen = (fullscreen) => ({fullscreen: !fullscreen});
export const pause = () => ({playing: false});
export const play = () => ({playing: true});
export const togglePlay = (playing) => ({playing: !playing});
export const durationChange = (new_duration) => ({duraion: new_duration});
export const setSources = (sources) => ({sources});