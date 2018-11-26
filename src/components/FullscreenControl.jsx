import React from "react";
import { connect } from "react-redux";
import { toggleFullscreen } from "../redux/actions";

var FullscreenControl = ({toggleFullscreen}) =>
{
	return (
		<div
			className="video-control material-icons"
			onClick={() => toggleFullscreen()}
		>
			fullscreen
		</div>
	);
}

FullscreenControl = connect(
	null,
	dispatch => ({
		toggleFullscreen: () => {dispatch(toggleFullscreen())}
	})
)(FullscreenControl);

export default FullscreenControl;