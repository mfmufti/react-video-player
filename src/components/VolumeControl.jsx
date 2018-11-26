import React from "react";
import { connect } from "react-redux";
import { getCircleOffset } from "../utils/videoUtils";

class VolumeControl extends React.Component
{
	render()
	{
		var circleOffset = getCircleOffset(this.props.volume, 1, 40);

		return (
			<div className="video-volume-controls-wrapper">
				<div className="video-control material-icons">
					volume_up
				</div>
				
				<div className="video-volume-bar-wrapper">
					<div className="video-volume-bar-group">
						<div className="video-volume-bar-padding">
							<div className="video-volume-bar">
								<div
									className="video-volume-bar-circle-follow"
									style={{width: circleOffset + 5}}
								/>
							</div>
						</div>
					
						<div
							className="video-volume-bar-circle"
							style={{left: circleOffset}}
						/>
					</div>
				</div>
			</div>
		);
	}
}

VolumeControl = connect(
	state => ({
		volume: state.volume
	})
)(VolumeControl);

export default VolumeControl;