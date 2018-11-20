import React from "react";
import { connect } from "react-redux";
import { toggleFullscreen } from "../utilities/fullscreen";

var FullscreenControl = ({fullscreen, toggleFullscreen}) =>
{
	return (
		<div className="video-control video-control-go_fullscreen" onclick={() => toggleFullscreen(fullscreen)}></div>
	);
}

FullscreenControl = connect(
	FullscreenControl,
	state => ({
		fullscreen: state.fullscreen
	}),
	dispatch => ({
		toggleFullscreen: fullscreen => {dispatch(toggleFullscreen(fullscreen))}
	})
);

export default FullscreenControl;