/**
 * FILE NOT USED!!!
**/

const actions_array = [
	"TIME_UPDATE",
	"VOLUME_UPDATE",
	"FULLSCREEN_ENTER",
	"FULLSCREEN_EXIT",
	"PAUSE",
	"PLAY",
	"DURATION_CHANGE"
];

const actions = actions_array.reduce((accumulator, action, index) =>
{
	accumulator[action] = index;
});

export default actions;