import React from "react";

class Controls extends React.Component
{
	render()
	{
		return (
			<div className="video-controls">
				<ProgressBar />
				
				<div className="video-controls-left-wrapper">
					<PlayControl />
					<VolumeControl />
					<TimeDisplay />
				</div>
				
				<div className="video-controls-right-wrapper">
					<FullscreenControl />
				</div>
			</div>
		);
	}
}

export default Controls;