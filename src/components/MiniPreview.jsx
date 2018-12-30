import React from 'react';
import { /*getOffset,*/ getPreviewStylesFromTime, getTimeFromMousePosition, generatePreviewSettings } from "../utils/video";
import getTimeObject from "../utils/time";
import { previewDimensionsChange } from "../redux/actions";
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

	// constructor(props)
	// {
	// 	super(props);

	// 	this.state = {
	// 		previewSettings: generatePreviewSettings({
	// 			gridSize: [5, 5]
	// 		}, {})
	// 	}

	// 	generatePreviewSettings({
	// 		gridSize,
	// 		currentWidth,
	// 		currentHeight,
	// 		nextWidth,
	// 		duration,
	// 		baseUrl
	// 	})
	// }

	// componentDidMount()
	// {
	// 	this.setState({
	// 		previewSettings: generatePreviewSettings({
	// 			duration: this.props.duration,
	// 		}, this.state.previewSettings)
	// 	});

	// 	console.log("Am I here???");
	// }

	componentDidUpdate({duration: oldDuration/*, width: oldWidth, height: oldHeight*/})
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
				console.log(previewSettings);
			})
		}

		// var {duration, baseUrl, width, height, changePreviewDimensions} = this.props;

		// if (duration !== oldDuration)
		// {
		// 	this.componentDidMount();

		// 	console.log(this.state.previewSettings.lastGridSize);

		// 	getImageDimensions(baseUrl + "0.jpg", (width, height) =>
		// 	{
		// 		var previewWidth, previewHeight;
		// 		var gridSize = this.state.previewSettings.gridSize;

		// 		previewWidth = width / gridSize[0];

		// 		if (duration < gridSize[0] * gridSize[1])
		// 		{
		// 			previewHeight = height / this.state.previewSettings.lastGridSize[1];
		// 		}
		// 		else
		// 		{
		// 			previewHeight = height / gridSize[1];
		// 		}

		// 		changePreviewDimensions(previewWidth, previewHeight);
		// 	});
		// }

		// if (width !== oldWidth || height !== oldHeight)
		// {
		// 	this.setState({
		// 		previewSettings: generatePreviewSettings({
		// 			videoWidth: width,
		// 			videoHeight: height
		// 		}, this.state.previewSettings)
		// 	});
		// }
	}

	render()
	{
		var {/*time, */duration, hoveringProgressBar, progressBarWidth, progressBarMouseX, baseUrl} = this.props;

		// console.log("-----START-----");
		// //console.log(time.time());
		// console.log(duration);
		// //console.log(progressBarWidth);
		// console.log("-----END-----");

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