import React from "react";
import { connect } from "react-redux";
import { getCircleOffset } from "../utils/videoUtils";

class ProgressBar extends React.Component
{
	constructor(props)
	{
		super(props);

		this.setProgressBarRef = progressBar =>
		{
			this.progressBar = progressBar;
		}

		this.state = {
			progressBarWidth: 0
		}

		// this.setCircleRef = circle =>
		// {
		// 	this.circle = circle;
		// }
	}

	componentDidUpdate()
	{
		var progressBarWidth = this.progressBar.clientWidth;

		if (this.state.progressBarWidth !== progressBarWidth)
		{
			this.setState({progressBarWidth});
		}
	}

	// componentDidMount()
	// {
	// 	this.circleRadius = this.circle.clientWidth / 2;
	// }

	render()
	{
		var {time, duration, bufferedAmount} = this.props;
		var circleOffset = getCircleOffset(time, duration, this.state.progressBarWidth);
		var bufferedWidth = getCircleOffset(bufferedAmount, duration, this.state.progressBarWidth);

		//console.log("CIRCLE OFFSET", circleOffset);

		//console.log(circleOffset, bufferedWidth);

		return (
			<div className="video-progress-bar-wrapper">
				<div className="video-progress-bar-group">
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
			</div>
		);
	}
}

ProgressBar = connect(
	state => ({
		time: state.time.real.time(),
		duration: state.duration.time(),
		bufferedAmount: state.bufferedAmount,
		fullscreen: state.fullscreen.engaged
	})
)(ProgressBar);

export default ProgressBar;