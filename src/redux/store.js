import { createStore } from 'redux';
//import a from './action-types';

const reducer = (state, action) =>
{
	return {...state, ...action};

	/*switch (action.type)
	{
		case a.TIME_UPDATE:
			new_state[time] = action.time;
			break;
		case a.VOLUME_UPDATE:
			new_state[volume] = action.volume;
			break;
		case a.FULLSCREEN_ENTER:
			new_state[fullscreen] = true;
			break;
		case a.FULLSCREEN_EXIT:
			new_state[fullscreen] = false;
			break;
		case a.PAUSE:
			new_state[playing] = false;
			break;
		case a.PLAY:
			new_state[playing] = true;
			break;
	}*/
};

const initialState = {
	sources: [],
	volume: 1,
	time: 0,
	fullscreen: false,
	playing: false
};

const store = createStore(reducer, initialState);

export default store;