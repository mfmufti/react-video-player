import React from "react";
import ProgressBar from "./ProgressBar";
import PlayControl from "./PlayControl";
import VolumeControl from "./VolumeControl";
import TimeDisplay from "./TimeDisplay";
import FullscreenControl from "./FullscreenControl";

function Controls()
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

export default Controls;