//import a from "./action-types";

const time_update = (new_time) => ({time: new_time});
const volume_change = (new_volume) => ({volume: new_volume});
const fullscreen_enter = () => ({fullscreen: true});
const fullscreen_exit = () => ({fullscreen: false});
const pause = () => ({playing: false});
const play = () => ({playing: true});
const toggle_play = (playing) => ({playing: !playing});
const duration_change = (new_duration) => ({duraion: new_duration});
const set_sources = (sources) => ({sources});

export {time_update, volume_change, fullscreen_enter, fullscreen_exit, pause, play, toggle_play, duration_change, set_sources};