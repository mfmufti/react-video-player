import React from 'react';
import { getPreviewStylesFromTime, generatePreviewSettings } from "../utils/preview";
import { getTimeFromMousePosition } from "../utils/math";
import getTimeObject from "../utils/time";
import { previewDimensionsChange } from "../redux/actions";
import { connect } from "react-redux";

class MiniPreview extends React.Component
{
	componentDidUpdate({duration: oldDuration})
	{
		var {duration, baseUrl} = this.props;

		if (duration !== oldDuration)
		{
			generatePreviewSettings({
				gridSize: [5, 5],
				nextWidth: 150,
				duration,
				baseUrl
			}, (previewSettings) =>
			{
				this.setState({previewSettings});
			})
		}
	}

	render()
	{
		var {duration, hoveringProgressBar, progressBarWidth, progressBarMouseX, baseUrl} = this.props;

		if (hoveringProgressBar && progressBarMouseX && this.state.previewSettings)
		{
			var time = getTimeObject(getTimeFromMousePosition(progressBarMouseX, progressBarWidth, duration));

			return (
				<div
					className="video-mini-preview"
					style={
						Object.assign(
							{left: 10 + Math.min(Math.max(-5, progressBarMouseX - 75), progressBarWidth - 145)},
							getPreviewStylesFromTime(time.time, this.state.previewSettings)
						)
					}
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
		progressBarMouseX: state.progressBar.mouseX,
		baseUrl: state.sources.previewsBaseName,
		previewWidth: state.previewDimensions.width,
		previewHeight: state.previewDimensions.height
	}),
	dispatch => ({
		changePreviewDimensions: (width, height) => {dispatch(previewDimensionsChange(width, height))}
	})
)(MiniPreview);

export default MiniPreview;