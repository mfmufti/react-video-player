const actions_array = [
	"TIME_UPDATE",
	"VOLUME_UPDATE",
	"FULLSCREEN_ENTER",
	"FULLSCREEN_EXIT",
	"FULLSCREEN_TOGGLE",
	"PAUSE",
	"PLAY",
	"PLAY_TOGGLE",
	"DURATION_CHANGE",
	"SOURCES_CHANGE",
	"BUFFERED_INDEX_CHANGE",
	"BUFFERED"
];

const actions = actions_array.reduce((accumulator, action, index) =>
	Object.assign(accumulator, {[action]: index})
, {});

export default actions;