import { createStore } from "redux";
import actions from "./action-types";
import Time from "../utils/time";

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
			new_state.time.real = new Time(action.realTime);
			new_state.time.proposed = NaN;
			break;
		case actions.PROPOSE_TIME_UPDATE:
			new_state.time = {...new_state.time};
			new_state.time.proposed = action.proposedTime;
		case actions.VOLUME_UPDATE:
			new_state.volume = action.volume;
			break;
		case actions.FULLSCREEN_ENTER:
			new_state.fullscreen = {...new_state.fullscreen};
			new_state.fullscreen.engaged = true;
			new_state.fullscreen.attemptingEnter = false;
			new_state.fullscreen.attemptingExit = false;
			break;
		case actions.FULLSCREEN_EXIT:
			new_state.fullscreen = {...new_state.fullscreen};
			new_state.fullscreen.engaged = false;
			new_state.fullscreen.attemptingEnter = false;
			new_state.fullscreen.attemptingExit = false;
			break;
		case actions.ATTEMPT_FULLSCREEN_ENTER:	
			new_state.fullscreen = {...new_state.fullscreen};
			new_state.fullscreen.attemptingExit = false;
			new_state.fullscreen.attemptingEnter = true;
			break;
		case actions.ATTEMPT_FULLSCREEN_EXIT:
			new_state.fullscreen = {...new_state.fullscreen};
			new_state.fullscreen.attemptingExit = false;
			new_state.fullscreen.attemptingEnter = true;
			break;
		case actions.ATTEMPT_FULLSCREEN_TOGGLE:
			new_state.fullscreen = {...new_state.fullscreen};

			if (state.fullscreen.engaged || state.fullscreen.attemptingEnter)
			{
				new_state.fullscreen.attemptingExit = true;
				new_state.fullscreen.attemptingEnter = false;
			}
			else
			{
				new_state.fullscreen.attemptingExit = false;
				new_state.fullscreen.attemptingEnter = true;
			}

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
			new_state.duration = new Time(action.duration);
			break;
		case actions.SOURCES_CHANGE:
			new_state.sources = action.sources;
			break;
		case actions.BUFFERED:
			new_state.bufferedAmount = action.bufferedAmount;
			break;
	}

	window.state=new_state;
	window.action=action;

	return new_state;
};

const initialState = {
	sources: [],
	volume: 1,
	time: {
		proposed: NaN,
		real: new Time(0)
	},
	duration: new Time(1),
	fullscreen: {
		attemptingEnter: false,
		attemptingExit: false,
		engaged: false
	},
	playing: false,
	bufferedIndex: 0,
	bufferedAmount: 0
};

const store = createStore(reducer, initialState);

export default store;