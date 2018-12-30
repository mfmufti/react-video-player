import { createStore } from "redux";
import actions from "./action-types";
import getTimeObject from "../utils/time";

const reducer = (state, action) =>
{
	var new_state = {...state};

	console.log(action.type + " has been dispatched.");
	//console.log(action.payload, "is the payload.")

	//window.payload = action.payload;

	// if (action.type === actions.DURATION_CHANGE)
	// {
	// 	alert("Duration changed: " + action.payload.duration.time())
	// }

	switch (action.type)
	{
		case actions.TIME_UPDATE:
			new_state.time = {...new_state.time};
			new_state.time.real = getTimeObject(action.realTime);
			new_state.time.proposed = NaN;
			break;
		case actions.PROPOSE_TIME_UPDATE:
			new_state.time = {...new_state.time};
			new_state.time.proposed = action.proposedTime;
			break;
		case actions.VOLUME_UPDATE:
			new_state.volume = action.volume;
			//console.log("VOLUME:", action.volume);
			break;
		case actions.PREVIEW_DIMENSIONS_CHANGE:
			new_state.previewDimensions = {
				width: action.width,
				height: action.height
			}
			
			break;
		case actions.FULLSCREEN_ENTER:
			new_state.fullscreen = {...new_state.fullscreen};
			new_state.fullscreen.engaged = true;
			new_state.fullscreen.proposedState = true;
			break;
		case actions.FULLSCREEN_EXIT:
			new_state.fullscreen = {...new_state.fullscreen};
			new_state.fullscreen.engaged = false;
			new_state.fullscreen.proposedState = false;
			break;
		case actions.ATTEMPT_FULLSCREEN_ENTER:	
			new_state.fullscreen = {...new_state.fullscreen};
			new_state.fullscreen.proposedState = true;
			break;
		case actions.ATTEMPT_FULLSCREEN_EXIT:
			new_state.fullscreen = {...new_state.fullscreen};
			new_state.fullscreen.proposedState = false;
			break;
		case actions.ATTEMPT_FULLSCREEN_TOGGLE:
			new_state.fullscreen = {...new_state.fullscreen};
			new_state.fullscreen.proposedState = !state.fullscreen.proposedState;

			break;
		case actions.PAUSE:
			new_state.playing = false;
			break;
		case actions.PLAY:
			new_state.playing = true;
			break;
		case actions.PLAY_TOGGLE:
			new_state.playing = !new_state.playing;
			break;
		case actions.DURATION_CHANGE:
			new_state.duration = getTimeObject(action.duration);
			break;
		case actions.SOURCES_CHANGE:
			new_state.sources = action.sources;
			break;
		case actions.BUFFERED:
			new_state.bufferedAmount = action.bufferedAmount;
			break;
		case actions.PROGRESSBAR_WIDTH_CHANGE:
			new_state.progressBar = {...state.progressBar};
			new_state.progressBar.width = action.progressBarWidth || 1;
			break;
		case actions.PROGRESSBAR_HOVER_START:
			new_state.progressBar = {...state.progressBar};
			new_state.progressBar.hovering = true;
			break;
		case actions.PROGRESSBAR_HOVER_END:
			new_state.progressBar = {...state.progressBar};
			new_state.progressBar.hovering = false;
			new_state.progressBar.mouseX = NaN;
			break;
		case actions.PROGRESSBAR_MOUSE_X_CHANGE:
			new_state.progressBar = {...state.progressBar};
			new_state.progressBar.mouseX = action.mouseX - action.progressBarOffsetLeft;
			break;
	}

	window.state=new_state;
	window.action=action;

	return new_state;
};

const initialState = {
	sources: [],
	previewDimensions: {},
	volume: 1,
	time: {
		proposed: NaN,
		real: getTimeObject(0)
	},
	duration: getTimeObject(1),
	fullscreen: {
		state: false,
		proposedState: false
	},
	playing: false,
	bufferedIndex: 0,
	bufferedAmount: 0,
	progressBar: {
		hovering: false,
		mouseX: NaN,
		width: 1
	}
	// //progressBarWidth: 1, // 
	// hoveringProgressBar: false, 
	// progressBarMousePositionX: NaN
};

const store = createStore(reducer, initialState);

export default store;