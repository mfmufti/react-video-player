import React from 'react';
import { getOffset, getPreviewStylesFromTime, offsetLeft,  getTimeFromMousePosition} from "../utils/video";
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
		var {/*time, */duration, hoveringProgressBar, /*progressBarWidth, */progressBarMousePositionX} = this.props;

		// console.log("-----START-----");
		// //console.log(time.time());
		// console.log(duration);
		// //console.log(progressBarWidth);
		// console.log("-----END-----");

		if (hoveringProgressBar)
		{
			var time = getTimeFromMousePosition(progressBarMousePositionX, progressBarOffsetLeft, progressBarWidth, duration);

			return (
				<div
					className="video-mini-preview"
					style={{left: 10 + getOffset(time, duration, progressBarWidth) - 75}}
				>
					<div className="video-mini-preview-time-display-wrapper">
						<div className="video-mini-preview-time-display">{time.formattedTime()}</div>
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
		duration: state.duration.time(),
		hoveringProgressBar: state.hoveringProgressBar,
		//progressBarWidth: state.progressBarWidth,
		progressBarMousePositionX: state.progressBarMousePositionX
	})
)(MiniPreview);

export default MiniPreview;