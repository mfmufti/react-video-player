import React from "react";
import { connect } from "react-redux";

function TimeDisplay({time, duration})
{
	return (
		<div className="video-time">
			<span className="video-time-current">{time}</span>
			{" / "}
			<span className="video-time-total">{duration}</span>
		</div>
	);
}

TimeDisplay = connect(
	state => ({
		time: state.time.real.formattedTime(),
		duration: state.duration.formattedTime()
	})
)(TimeDisplay);

export default TimeDisplay;