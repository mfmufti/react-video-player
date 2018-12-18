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
	"BUFFERED",
	//"PROGRESSBAR_WIDTH_CHANGE",
	"PROGRESSBAR_HOVER_START",
	"PROGRESSBAR_HOVER_END",
	"PROGRESSBAR_MOUSE_POSITION_X_CHANGE"
];

const actions = actions_array.reduce((accumulator, action, index) =>
	Object.assign(accumulator, {[action]: index})
, {});

export default actions;