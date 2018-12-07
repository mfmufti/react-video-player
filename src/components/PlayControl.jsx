import React from "react";
import { connect } from "react-redux";
import { togglePlay } from "../redux/actions";

function PlayControl({togglePlay, playing})
{
	return (
		<div className="video-control material-icons" onClick={() => {togglePlay()}}>
			{ playing ? "pause" : "play_arrow" }
		</div>
	);
}

PlayControl = connect(
	state => ({
		playing: state.playing
	}),
	dispatch => ({
		togglePlay: () => {dispatch(togglePlay())} 
	})
)(PlayControl);

export default PlayControl;