import React from "react";
import MiniPreview from "./MiniPreview";
import ProgressBar from "./ProgressBar";
import PlayControl from "./PlayControl";
import VolumeControl from "./VolumeControl";
import TimeDisplay from "./TimeDisplay";
import FullscreenControl from "./FullscreenControl";

class Controls extends React.Component
{
	/*constructor(props)
	{
		super(props);

		this.state = {
			progressBar: null
		}
	}*/

	render()
	{
		return (
			<div className="video-controls">
				<MiniPreview /*progressBar={this.state.progressBar}*/ />
				<ProgressBar /*setProgressBar={(progressBar) => {this.setState({progressBar})}}*/ />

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