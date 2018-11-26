import React from "react";
import { connect } from "react-redux";
import { togglePlay } from "../redux/actions";

function PlayControl({togglePlay})
{
	return (
		<div className="video-control material-icons" onClick={() => {togglePlay()}}>
			play_arrow
		</div>
	);
}

PlayControl = connect(
	null,
	dispatch => ({
		togglePlay: playing => {dispatch(togglePlay())} 
	})
)(PlayControl);

export default PlayControl;