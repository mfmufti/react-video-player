import React from "react";
import { connect } from "react-redux";
import { getOffset, offsetLeft, getTimeFromMousePosition } from "../utils/video";
import { proposeTimeUpdate, progressBarWidthChange, progressBarHoverStart, progressBarHoverEnd, progressBarMouseXChange } from "../redux/actions";
// import { elementStore } from "../utils/elementStore";

class ProgressBar extends React.Component
{
	constructor(props)
	{
		super(props);

		this.setProgressBarRef = progressBar =>
		{
			this.progressBar = progressBar;
		}

		// this.state = {
		// 	progressBarWidth: 0
		// }

		// this.setCircleRef = circle =>
		// {
		// 	this.circle = circle;
		// }
	}

	componentDidMount()
	{
		this.props.setProgressBarWidth(this.progressBar.clientWidth);
		console.log(this.progressBar.clientWidth);
	}

	componentDidUpdate()
	{
		var {progressBarWidth: oldProgressBarWidth, setProgressBarWidth} = this.props;
		var progressBarWidth = this.progressBar.clientWidth;

		if (oldProgressBarWidth !== progressBarWidth)
		{
			setProgressBarWidth(progressBarWidth);
		}
	}

	// componentDidMount()
	// {
	// 	this.circleRadius = this.circle.clientWidth / 2;
	// }

	// componentDidMount()
	// {
	// 	this.props.setProgressBar(this.progressBar);
	// }

	render()
	{
		var {time, duration, bufferedAmount, progressBarWidth, progressBarMouseX, proposeTimeUpdate, startProgressBarHover, endProgressBarHover, changeProgressBarMouseX} = this.props;
		var circleOffset = getOffset(time, duration, progressBarWidth);
		var bufferedWidth = getOffset(bufferedAmount, duration, progressBarWidth);

		//console.log("CIRCLE OFFSET", circleOffset);

		//console.log(circleOffset, bufferedWidth);

		return (
			<div
				className="video-progress-bar-wrapper"
				onMouseEnter={startProgressBarHover}
				onMouseMove={event => {changeProgressBarMouseX(event.clientX, offsetLeft(this.progressBar))}}
				onMouseLeave={endProgressBarHover}
				onMouseUp={() => {proposeTimeUpdate(getTimeFromMousePosition(progressBarMouseX, progressBarWidth, duration)); console.log(progressBarMouseX)}}
			>
				<div className="video-progress-bar-padding">
					<div className="video-progress-bar" ref={this.setProgressBarRef}>
						<div
							className="video-progress-bar-circle-follow"
							style={{width: circleOffset + 5}}
						/>
						<div
							className="video-progress-bar-buffer"
							style={{width: bufferedWidth}}
						/>
					</div>
				</div>
				
				<div
					className="video-progress-bar-circle"
					ref={this.setCircleRef}
					style={{left: circleOffset}}
				/>
			</div>
		);
	}
}

ProgressBar = connect(
	state => ({
		time: state.time.real.time,
		duration: state.duration.time,
		bufferedAmount: state.bufferedAmount,
		fullscreen: state.fullscreen.engaged,
		progressBarWidth: state.progressBar.width,
		progressBarMouseX: state.progressBar.mouseX
	}),
	dispatch => ({
		proposeTimeUpdate: newTime => {dispatch(proposeTimeUpdate(newTime))},
		setProgressBarWidth: progressBarWidth => {dispatch(progressBarWidthChange(progressBarWidth))},
		startProgressBarHover: () => {dispatch(progressBarHoverStart())},
		endProgressBarHover: () => {dispatch(progressBarHoverEnd())},
		changeProgressBarMouseX: (mouseX, progressBarOffsetLeft) => {dispatch(progressBarMouseXChange(mouseX, progressBarOffsetLeft))}
	})
)(ProgressBar);

export default ProgressBar;