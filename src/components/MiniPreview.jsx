import React from 'react';
import { getOffset, getPreviewStylesFromTime, getTimeFromMousePosition } from "../utils/video";
import getTimeObject from "../utils/time";
import { connect } from "react-redux";

class MiniPreview extends React.Component
{
	// constructor(props)
	// {
	// 	super(props);

	// 	this.state = {
	// 		progressBar: null
	// 	}
	// }

	render()
	{
		var {/*time, */duration, hoveringProgressBar, progressBarWidth, progressBarMouseX} = this.props;

		// console.log("-----START-----");
		// //console.log(time.time());
		// console.log(duration);
		// //console.log(progressBarWidth);
		// console.log("-----END-----");

		if (hoveringProgressBar && progressBarMouseX)
		{
			var time = getTimeObject(getTimeFromMousePosition(progressBarMouseX, progressBarWidth, duration));

			return (
				<div
					className="video-mini-preview"
					style={{left: 10 + Math.min(Math.max(0, progressBarMouseX - 75), progressBarWidth - 150) /*10 + getOffset(time, duration, progressBarWidth) - 75*/}}
				>
					<div className="video-mini-preview-time-display-wrapper">
						<div className="video-mini-preview-time-display">{time.formattedTime}</div>
					</div>
				</div>
			);
		}
		else
		{
			return null;
		}
	}
}

MiniPreview = connect(
	state => ({
		duration: state.duration.time,
		hoveringProgressBar: state.progressBar.hovering,
		progressBarWidth: state.progressBar.width,
		progressBarMouseX: state.progressBar.mouseX
	})
)(MiniPreview);

export default MiniPreview;