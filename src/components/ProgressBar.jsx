import React from 'react';

class ProgressBar extends React.Component
{
	render()
	{
		return (
			<div className="video-progress-bar-group">
				<div className="video-progress-bar-padding">
					<div className="video-progress-bar">
						<div className="video-progress-bar-circle-follow"></div>
						<div className="video-progress-bar-buffer"></div>
					</div>
				</div>
				
				<div className="video-progress-bar-circle"></div>
			</div>
		);
	}
}

export default ProgressBar;