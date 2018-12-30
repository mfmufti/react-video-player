import React from "react";
import { connect } from "react-redux";
import { getOffset, getTimeFromMousePosition } from "../utils/math";
import { offsetLeft } from "../utils/elements";
import { proposeTimeUpdate, progressBarWidthChange, progressBarHoverStart, progressBarHoverEnd, progressBarMouseXChange} from "../redux/actions";

class ProgressBar extends React.Component
{
	constructor(props)
	{
		super(props);

		this.setProgressBarRef = progressBar =>
		{
			this.progressBar = progressBar;
		}
	}

	componentDidMount()
	{
		this.props.setProgressBarWidth(this.progressBar.clientWidth);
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

	render()
	{
		var {time, duration, bufferedAmount, progressBarWidth, progressBarMouseX, proposeTimeUpdate, startProgressBarHover, endProgressBarHover, changeProgressBarMouseX} = this.props;
		var circleOffset = getOffset(time, duration, progressBarWidth);
		var bufferedWidth = getOffset(bufferedAmount, duration, progressBarWidth);

		return (
			<div
				className="video-progress-bar-wrapper"
				onMouseEnter={startProgressBarHover}
				onMouseMove={event => {changeProgressBarMouseX(event.clientX, offsetLeft(this.progressBar))}}
				onMouseLeave={endProgressBarHover}
				onMouseUp={() => {proposeTimeUpdate(getTimeFromMousePosition(progressBarMouseX, progressBarWidth, duration))}}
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