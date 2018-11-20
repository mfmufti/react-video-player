import React from "react";

class VolumeControl extends React.Component
{
	render()
	{
		return (
			<div className="video-volume-controls-wrapper">
				<div className="video-control video-control-volume-high"></div>
				
				<div className="video-volume-bar-wrapper">
					<div className="video-volume-bar-group">
						<div className="video-volume-bar-padding">
							<div className="video-volume-bar">
								<div className="video-volume-bar-circle-follow"></div>
							</div>
						</div>
					
						<div className="video-volume-bar-circle"></div>
					</div>
				</div>
			</div>
		);
	}
}

export default VolumeControl;