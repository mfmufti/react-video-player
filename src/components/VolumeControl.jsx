import React from "react";
import { connect } from "react-redux";
import { getOffset, roundToNearest } from "../utils/video";

class VolumeControl extends React.Component
{
	render()
	{
		var circleOffset = roundToNearest(getOffset(this.props.volume, 1, 40), 2);

		console.log("--------------");
		console.log("THING:", circleOffset);
		console.log(this.props.volume);
		console.log(getOffset(this.props.volume, 1, 40));
		console.log("--------------");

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