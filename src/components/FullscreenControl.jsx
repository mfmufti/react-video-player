import React from "react";
import { connect } from "react-redux";
import { attemptFullscreenToggle } from "../redux/actions";

var FullscreenControl = ({attemptFullscreenToggle, fullscreen}) =>
{
	return (
		<div
			className="video-control material-icons"
			onClick={() => attemptFullscreenToggle()}
		>
			{ fullscreen ? "fullscreen_exit" : "fullscreen" }
		</div>
	);
}

FullscreenControl = connect(
	state => ({
		fullscreen: state.fullscreen.engaged
	}),
	dispatch => ({
		attemptFullscreenToggle: () => {dispatch(attemptFullscreenToggle())}
	})
)(FullscreenControl);

export default FullscreenControl;