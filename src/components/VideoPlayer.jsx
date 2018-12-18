import React from "react";
import Video from "./Video";
import Controls from "./Controls";
import { connect } from "react-redux";
import { sourcesChange, fullscreenEnter, fullscreenExit } from "../redux/actions";
import Fullscreen from "../common/Fullscreen";

class VideoPlayer extends React.Component
{
	constructor(props)
	{
		super(props);

		props.setSources(props.sources);
	}

	render()
	{
		var {proposedFullscreen} = this.props;

		return (
			<Fullscreen
				className="video-wrapper"
				tabIndex="-1"
				fullscreen={proposedFullscreen}
				onFullscreenEnter={fullscreenEnter}
				onFullscreenExit={fullscreenExit}
			>
				<Video ref={(ref) => {console.log(ref)}} />
				<Controls />
			</Fullscreen>
		);
	}
}

VideoPlayer = connect(
	state => ({
		proposedFullscreen: state.fullscreen.proposedState
	}),
	dispatch => ({
		setSources: sources => {dispatch(sourcesChange(sources))},
		fullscreenEnter: () => {dispatch(fullscreenEnter())}, 
		fullscreenExit: () => {dispatch(fullscreenExit())}
	})
)(VideoPlayer);

export default VideoPlayer;