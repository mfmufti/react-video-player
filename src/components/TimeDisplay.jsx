import React from 'react';

class TimeDisplay extends React.Component
{
	render()
	{
		<div className="video-time">
			<span className="video-time-current">0:00</span>
			{" / "}
			<span className="video-time-total">0:00</span>
		</div>
	}
}

export default TimeDisplay;