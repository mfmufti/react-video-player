import { createStore } from "redux";
import actions from "./action-types";
import Time from "../utils/time";

const reducer = (state, action) =>
{
	var new_state = {...state};

	console.log(action.type + " has been dispatched.");
	console.log(action.payload, "is the payload.")

	window.payload = action.payload;

	// if (action.type === actions.DURATION_CHANGE)
	// {
	// 	alert("Duration changed: " + action.payload.duration.time())
	// }

	switch (action.type)
	{
		case actions.FULLSCREEN_TOGGLE:
			new_state.fullscreen = !new_state.fullscreen;
			break;
		case actions.PLAY_TOGGLE:
			new_state.playing = !new_state.playing;
			break;
		default:
			new_state = Object.assign(new_state, action.payload);
			break;
	}

	window.state=new_state;

	return new_state;
};

const initialState = {
	sources: [],
	volume: 1,
	time: new Time(0),
	duration: new Time(1),
	fullscreen: false,
	playing: false,
	bufferedIndex: 0,
	bufferedAmount: 0
};

const store = createStore(reducer, initialState);

export default store;