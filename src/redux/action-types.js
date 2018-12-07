const actions_array = [
	"TIME_UPDATE",
	"PROPOSE_TIME_UPDATE",
	"VOLUME_UPDATE",
	"FULLSCREEN_ENTER",
	"FULLSCREEN_EXIT",
	"ATTEMPT_FULLSCREEN_ENTER",
	"ATTEMPT_FULLSCREEN_EXIT",
	"ATTEMPT_FULLSCREEN_TOGGLE",
	"PAUSE",
	"PLAY",
	"PLAY_TOGGLE",
	"DURATION_CHANGE",
	"SOURCES_CHANGE",
	"BUFFERED"
];

const actions = actions_array.reduce((accumulator, action, index) =>
	Object.assign(accumulator, {[action]: index})
, {});

export default actions;